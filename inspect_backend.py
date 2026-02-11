import tensorflow as tf
import pickle
import numpy as np
from tensorflow.keras.preprocessing.sequence import pad_sequences
import os

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "backend/model/lstm_fasttext_final.keras")
TOKENIZER_PATH = os.path.join(BASE_DIR, "backend/model/tokenizer_fasttext.pkl")

print("--- INSPECTING TOKENIZER ---")
try:
    with open(TOKENIZER_PATH, "rb") as f:
        tokenizer = pickle.load(f)
    print("Tokenizer loaded!")
    
    # Check vocabulary size
    vocab_size = len(tokenizer.word_index)
    print(f"Vocabulary Size: {vocab_size}")
    
    # Print first 20 words
    print("First 20 words in index:")
    for word, index in list(tokenizer.word_index.items())[:20]:
        print(f"  {index}: {word}")
        
    # Test Tokenization
    test_text = "aplikasi ini sangat bagus"
    seq = tokenizer.texts_to_sequences([test_text])
    print(f"\nTest Text: '{test_text}'")
    print(f"Sequence: {seq}")
    
except Exception as e:
    print(f"Error loading tokenizer: {e}")

print("\n--- INSPECTING MODEL ---")
try:
    model = tf.keras.models.load_model(MODEL_PATH, compile=False)
    print("Model loaded!")
    model.summary()
    
    # Test Prediction with valid sequence
    # Assuming the tokenizer worked, use that sequence. If not, use dummy.
    if 'seq' in locals() and seq and seq[0]:
        padded = pad_sequences(seq, maxlen=30, padding='post', truncating='post')
    else:
        print("Using dummy input (all ones)")
        padded = np.ones((1, 30))
        
    print(f"Input shape: {padded.shape}")
    print(f"Input data: {padded}")
    
    pred = model.predict(padded)
    print(f"Raw Prediction: {pred}")
    print(f"Argmax: {np.argmax(pred)}")
    
except Exception as e:
    print(f"Error loading/running model: {e}")
