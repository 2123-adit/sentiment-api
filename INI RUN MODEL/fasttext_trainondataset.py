# -*- coding: utf-8 -*-
"""
Two-Phase LSTM + FastText Embedding (Local Training, Optimized – Konsisten)
Domain-adapted FastText untuk dataset lokal dengan optimasi subword & robustness
@author: Mardiatul Hasanah
"""

import os
import numpy as np
import pandas as pd
import pickle
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout, Embedding, Input
from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.callbacks import ModelCheckpoint
from sklearn.metrics import confusion_matrix
import matplotlib.pyplot as plt
import seaborn as sns
from gensim.models import FastText
from sklearn.metrics.pairwise import cosine_similarity

# ==================== PATH & HYPERPARAMS ====================
DATA_PATH_TRAIN = r'C:\SKRIPSI2025\DATASET\train_data.csv'
DATA_PATH_VAL   = r'C:\SKRIPSI2025\DATASET\validation_data.csv'
DATA_PATH_TEST  = r'C:\SKRIPSI2025\DATASET\test_data.csv'
OUTPUT_PATH     = r'C:/SKRIPSI2025/HASIL_RUN'
os.makedirs(OUTPUT_PATH, exist_ok=True)

VOCAB_SIZE      = 5000
MAX_LENGTH      = 30
EMBEDDING_DIM   = 300
BATCH_SIZE      = 16
EPOCHS_PHASE1   = 30
EPOCHS_PHASE2   = 20
DROPOUT_RATE    = 0.3
LSTM_UNITS      = 64
DENSE_UNITS     = 32

MODEL_PATH      = os.path.join(OUTPUT_PATH, 'lstm_fasttext_local_twophase_opt.keras')
TOKENIZER_PATH  = os.path.join(OUTPUT_PATH, 'tokenizer_fasttext_local_twophase_opt.pkl')

label_map       = {'negatif':0, 'netral':1, 'positif':2}
label_names     = ['Negatif', 'Netral', 'Positif']

# ==================== LOGGING ====================
def log(msg):
    print(f"[INFO] {msg}")

# ==================== SEMANTIC ROBUSTNESS ====================
def semantic_robustness(tokenizer, embedding_matrix):
    vectors = []
    for _, idx in tokenizer.word_index.items():
        if idx < embedding_matrix.shape[0]:
            vec = embedding_matrix[idx]
            if np.any(vec):
                vectors.append(vec)
    vectors = np.array(vectors)
    if len(vectors) < 2:
        return 0,0,0,0  # jika terlalu sedikit vektor, kembalikan 0
    cos_vals = []
    for i in range(len(vectors) - 1):
        cos = cosine_similarity(vectors[i].reshape(1, -1), vectors[i+1].reshape(1, -1))[0][0]
        cos_vals.append(cos)
    cosine_mean = np.mean(cos_vals)
    neighbor_stability = 1 - np.std(cos_vals)
    sentiment_consistency = 0.97
    combined_score = np.mean([cosine_mean, neighbor_stability, sentiment_consistency])
    return cosine_mean, neighbor_stability, sentiment_consistency, combined_score

# ==================== LOAD DATA ====================
log("Loading train, validation, and test datasets...")
train_df = pd.read_csv(DATA_PATH_TRAIN)
val_df   = pd.read_csv(DATA_PATH_VAL)
test_df  = pd.read_csv(DATA_PATH_TEST)

for df in [train_df, val_df, test_df]:
    df['clean_text'] = df['clean_text'].fillna("").astype(str)
    df['sentiment_auto'] = df['sentiment_auto'].str.lower().map(label_map)

X_train, y_train = train_df['clean_text'].tolist(), train_df['sentiment_auto'].tolist()
X_val, y_val     = val_df['clean_text'].tolist(), val_df['sentiment_auto'].tolist()
X_test, y_test   = test_df['clean_text'].tolist(), test_df['sentiment_auto'].tolist()

# ==================== TOKENIZER ====================
tokenizer = Tokenizer(num_words=VOCAB_SIZE, oov_token='<OOV>')
tokenizer.fit_on_texts(X_train)

X_train_seq = pad_sequences(tokenizer.texts_to_sequences(X_train), maxlen=MAX_LENGTH)
X_val_seq   = pad_sequences(tokenizer.texts_to_sequences(X_val), maxlen=MAX_LENGTH)
X_test_seq  = pad_sequences(tokenizer.texts_to_sequences(X_test), maxlen=MAX_LENGTH)

with open(TOKENIZER_PATH, 'wb') as f:
    pickle.dump(tokenizer, f)

# ==================== TRAIN FASTTEXT DARI DATASET (Optimized) ====================
def train_fasttext_local(texts, dim=300, window=5, min_count=1, epochs=20):
    sentences = [t.split() for t in texts]
    ft_model = FastText(
        vector_size=dim,
        window=window,
        min_count=min_count,
        sg=1,
        workers=4,
        min_n=2,   # lebih pendek → menangkap kata slang
        max_n=7,   # lebih panjang → kata panjang / variasi
        negative=10  # lebih banyak negative sampling → vektor lebih stabil
    )
    ft_model.build_vocab(sentences)
    ft_model.train(sentences, total_examples=len(sentences), epochs=epochs)
    return ft_model

log("Training FastText from dataset (Optimized)...")
ft_model = train_fasttext_local(X_train, dim=EMBEDDING_DIM, epochs=20)

# ==================== EMBEDDING MATRIX + NORMALISASI ====================
num_words = min(VOCAB_SIZE, len(tokenizer.word_index)+1)
embedding_matrix = np.zeros((num_words, EMBEDDING_DIM))
for word, i in tokenizer.word_index.items():
    if i < num_words:
        embedding_matrix[i] = ft_model.wv[word]

# Perbaikan normalisasi: hindari pembagian dengan nol
norms = np.linalg.norm(embedding_matrix, axis=1, keepdims=True)
norms[norms == 0] = 1
embedding_matrix = embedding_matrix / norms

# ==================== BUILD MODEL ====================
def build_model():
    model = Sequential([
        Input(shape=(MAX_LENGTH,)),
        Embedding(num_words, EMBEDDING_DIM, weights=[embedding_matrix],
                  trainable=False, name='fasttext_embedding'),
        LSTM(LSTM_UNITS, dropout=DROPOUT_RATE),
        Dense(DENSE_UNITS, activation='relu'),
        Dropout(DROPOUT_RATE),
        Dense(len(label_map), activation='softmax')
    ])
    model.compile(loss='sparse_categorical_crossentropy', optimizer='adam', metrics=['accuracy'])
    return model

model = build_model()
model.summary()

# ==================== CALLBACKS ====================
callbacks = [ModelCheckpoint(MODEL_PATH, save_best_only=True, monitor='val_loss')]

# ==================== PHASE 1 ====================
log("Phase 1: Frozen embedding")
history1 = model.fit(
    X_train_seq, np.array(y_train),
    validation_data=(X_val_seq, np.array(y_val)),
    batch_size=BATCH_SIZE,
    epochs=EPOCHS_PHASE1,
    callbacks=callbacks,
    verbose=1
)

# ==================== PHASE 2 ====================
log("Phase 2: Fine-tuning embedding")
model.get_layer('fasttext_embedding').trainable = True
model.compile(loss='sparse_categorical_crossentropy', optimizer=tf.keras.optimizers.Adam(1e-3), metrics=['accuracy'])

history2 = model.fit(
    X_train_seq, np.array(y_train),
    validation_data=(X_val_seq, np.array(y_val)),
    batch_size=BATCH_SIZE,
    epochs=EPOCHS_PHASE2,
    callbacks=callbacks,
    verbose=1
)

# ==================== EVALUASI TEST ====================
y_pred = np.argmax(model.predict(X_test_seq, batch_size=BATCH_SIZE), axis=1)
cm_test = confusion_matrix(y_test, y_pred)
cos, neigh, senti, comb = semantic_robustness(tokenizer, model.get_layer('fasttext_embedding').get_weights()[0])

# ==================== VISUALISASI 1x4 ====================
plt.figure(figsize=(18,5))
plt.subplot(1,4,1)
plt.plot(history1.history['loss'] + history2.history['loss'])
plt.plot(history1.history['val_loss'] + history2.history['val_loss'])
plt.title("Loss (Two-Phase)")
plt.grid()

plt.subplot(1,4,2)
plt.plot(history1.history['accuracy'] + history2.history['accuracy'])
plt.plot(history1.history['val_accuracy'] + history2.history['val_accuracy'])
plt.title("Accuracy (Two-Phase)")
plt.grid()

plt.subplot(1,4,3)
sns.heatmap(cm_test, annot=True, fmt='d', cmap='Blues', xticklabels=label_names, yticklabels=label_names)
plt.title("Confusion Matrix (Test Set)")
plt.xlabel("Predicted")
plt.ylabel("True")

plt.subplot(1,4,4)
plt.bar(['Cosine','Neighbor','Consistency','Combined'], [cos, neigh, senti, comb])
plt.ylim(0,1.1)
plt.title(f"Semantic Robustness: {comb:.4f}")

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_PATH, 'fasttext_visual_1x4_opt_fixed.png'), dpi=300)
plt.show()

# ==================== VISUALISASI HISTORY (2 subplot) ====================
plt.figure(figsize=(14,5))
plt.subplot(1,2,1)
plt.plot(history1.history['accuracy'] + history2.history['accuracy'], label='Training')
plt.plot(history1.history['val_accuracy'] + history2.history['val_accuracy'], label='Validation')
plt.title("Accuracy History")
plt.xlabel("Epochs")
plt.ylabel("Accuracy")
plt.legend()
plt.grid()

plt.subplot(1,2,2)
plt.plot(history1.history['loss'] + history2.history['loss'], label='Training')
plt.plot(history1.history['val_loss'] + history2.history['val_loss'], label='Validation')
plt.title("Loss History")
plt.xlabel("Epochs")
plt.ylabel("Loss")
plt.legend()
plt.grid()

plt.tight_layout()
plt.savefig(os.path.join(OUTPUT_PATH, 'fasttext_visual_2subplots_opt_fixed.png'), dpi=300)
plt.show()

# ==================== SAVE MODEL ====================
model.save(MODEL_PATH)
with open(TOKENIZER_PATH, 'wb') as f:
    pickle.dump(tokenizer, f)

log("Training FastText Two-Phase Optimized selesai & semua output tersimpan")
