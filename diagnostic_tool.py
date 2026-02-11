import tensorflow as tf
import pickle
import numpy as np
from tensorflow.keras.preprocessing.sequence import pad_sequences
import os

LOG_FILE = "diagnostic_output.txt"

def log(msg):
    print(msg)
    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(str(msg) + "\n")

# Clear old log
with open(LOG_FILE, "w", encoding="utf-8") as f:
    f.write("=== DIAGNOSTIC REPORT ===\n")

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "backend/model/lstm_fasttext_final.keras")
TOKENIZER_PATH = os.path.join(BASE_DIR, "backend/model/tokenizer_fasttext.pkl")

log(f"TensorFlow Version: {tf.__version__}")

log("\n--- I. INSPECTING TOKENIZER ---")
try:
    with open(TOKENIZER_PATH, "rb") as f:
        tokenizer = pickle.load(f)
    log("✅ Tokenizer loaded!")
    
    # Check vocabulary size
    vocab_size = len(tokenizer.word_index)
    log(f"Vocabulary Size: {vocab_size}")
    
    # Print first 20 words
    log("First 20 words in index:")
    for word, index in list(tokenizer.word_index.items())[:20]:
        log(f"  {index}: {word}")
        
    # Test Tokenization with varied sentences
    test_texts = [
        "aplikasi ini sangat bagus", 
        "jelek sekali tidak berguna",
        "biasa saja lumayan"
    ]
    
    for txt in test_texts:
        seq = tokenizer.texts_to_sequences([txt])
        log(f"\nTest Text: '{txt}'")
        log(f"Sequence: {seq}")
        if not seq or not seq[0]:
            log("⚠️ WARNING: Empty sequence! Words not in vocabulary.")
            
except Exception as e:
    log(f"❌ Error loading tokenizer: {e}")

log("\n--- II. INSPECTING MODEL ---")
try:
    model = tf.keras.models.load_model(MODEL_PATH, compile=False)
    log("✅ Model loaded!")
    
    # Get model summary into string
    stringlist = []
    model.summary(print_fn=lambda x: stringlist.append(x))
    summary_str = "\n".join(stringlist)
    log(f"Model Summary:\n{summary_str}")
    
    # Test Prediction
    log("\n--- III. TEST PREDICTION ---")
    
    # Use the sequences from above test
    seq = tokenizer.texts_to_sequences(["aplikasi sangat bagus"])
    padded = pad_sequences(seq, maxlen=30, padding='post', truncating='post')
    
    log(f"Input Data (Padded):\n{padded}")
    
    pred = model.predict(padded)
    log(f"Raw Prediction Output:\n{pred}")
    
    idx = np.argmax(pred)
    log(f"Argmax Index: {idx}")
    
    labels = ["Negatif", "Netral", "Positif"]  # Default assumption
    if idx < len(labels):
        log(f"Predicted Label (Assumption): {labels[idx]}")
    
except Exception as e:
    log(f"❌ Error loading/running model: {e}")
