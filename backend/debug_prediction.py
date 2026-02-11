"""
Debug script untuk mengecek kenapa model predict Netral untuk text Negatif
"""
import tensorflow as tf
import numpy as np
import pickle
from tensorflow.keras.preprocessing.sequence import pad_sequences
import os

# Path
MODEL_PATH = r"C:\laragon\www\MARDIAH\MOBILE\backend\model\lstm_fasttext_local_twophase_opt.keras"
TOKENIZER_PATH = r"C:\laragon\www\MARDIAH\MOBILE\backend\model\tokenizer_fasttext_local_twophase_opt.pkl"

print("="*70)
print("🔍 DEBUG MODEL PREDICTION")
print("="*70)
print()

# Load model dan tokenizer
print("📥 Loading model...")
model = tf.keras.models.load_model(MODEL_PATH, compile=False)
print("✅ Model loaded")

print("📥 Loading tokenizer...")
with open(TOKENIZER_PATH, "rb") as f:
    tokenizer = pickle.load(f)
print("✅ Tokenizer loaded")
print()

# Test cases
test_cases = [
    ("selama DPR berdiri gk kan makmur rakyat jdi bubarkan sja DPR", "Negatif"),
    ("gausah diladenin bro para pemakan uang haram ga pantas utk diladenin", "Negatif"),
    ("ga mikir apa ini bikin masyarakat rusuh lagi senang banget liat ada kerusuhan", "Negatif"),
    ("mantap warja jaga warga dan aksi damai", "Positif"),
    ("kak please", "Netral"),
]

LABELS = ["Negatif", "Netral", "Positif"]
MAX_LEN = 30

print("🧪 TEST PREDICTIONS:")
print("="*70)

for text, expected in test_cases:
    print(f"\n📝 Text: {text}")
    print(f"   Expected: {expected}")
    print("-"*70)
    
    # Preprocessing
    clean_text = text.lower().strip()
    print(f"   Clean: {clean_text}")
    
    # Tokenize
    seq = tokenizer.texts_to_sequences([clean_text])
    print(f"   Sequence: {seq}")
    
    # Check OOV
    if seq[0]:
        oov_count = sum(1 for idx in seq[0] if idx == 1)  # 1 adalah OOV token
        total_words = len(clean_text.split())
        recognized_words = len(seq[0]) - oov_count
        print(f"   Words: {total_words} | Recognized: {recognized_words} | OOV: {oov_count}")
    else:
        print("   ⚠️ WARNING: No tokens recognized!")
    
    # Padding
    padded = pad_sequences(seq, maxlen=MAX_LEN, padding='post', truncating='post')
    print(f"   Padded shape: {padded.shape}")
    print(f"   Padded: {padded[0][:15]}...")  # Show first 15
    
    # Predict
    prediction = model.predict(padded, verbose=0)
    print(f"   Raw prediction: {prediction[0]}")
    
    # Interpret
    class_idx = np.argmax(prediction[0])
    confidence = float(np.max(prediction[0]))
    sentiment = LABELS[class_idx]
    
    print(f"   📊 Prediction: {sentiment} ({confidence*100:.2f}%)")
    print(f"      Negatif: {prediction[0][0]*100:.2f}%")
    print(f"      Netral:  {prediction[0][1]*100:.2f}%")
    print(f"      Positif: {prediction[0][2]*100:.2f}%")
    
    if sentiment == expected:
        print(f"   ✅ CORRECT")
    else:
        print(f"   ❌ WRONG! Expected: {expected}")

print()
print("="*70)
print("📊 DIAGNOSIS:")
print("="*70)

# Check tokenizer stats
print(f"Vocabulary size: {len(tokenizer.word_index)}")
print(f"First 20 words in vocab:")
items = list(tokenizer.word_index.items())[:20]
for word, idx in items:
    print(f"  '{word}': {idx}")

print()
print("🔍 Check if common words are in vocabulary:")
common_words = ["dpr", "rakyat", "makmur", "gk", "ga", "tidak", "mantap", "bagus", "jelek"]
for word in common_words:
    if word in tokenizer.word_index:
        print(f"  ✅ '{word}' → index {tokenizer.word_index[word]}")
    else:
        print(f"  ❌ '{word}' NOT in vocabulary!")
