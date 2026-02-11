# 📋 DOKUMENTASI PERBAIKAN BACKEND - SENTIMENT ANALYSIS

## 🎯 Judul Program
**Analisis Sentimen Pergeseran Makna Kata Gaul pada Isu 17+8 Tuntutan Rakyat Demo 2025 dengan LSTM**

---

## ✅ PERBAIKAN YANG DILAKUKAN

### 1. **Path Model & Tokenizer** ✔️
**BEFORE:**
```python
MODEL_PATH = "model/lstm_fasttext_final.keras"
TOKENIZER_PATH = "model/tokenizer_fasttext.pkl"
```

**AFTER:**
```python
MODEL_PATH = "model/lstm_fasttext_local_twophase_opt.keras"
TOKENIZER_PATH = "model/tokenizer_fasttext_local_twophase_opt.pkl"
```

**Alasan:** Backend harus menggunakan model yang sama dengan hasil training Anda.

---

### 2. **Label Mapping** ✔️ **(PERBAIKAN KRITIS!)**

**BEFORE (SALAH!):**
```python
labels = ["Netral", "Negatif", "Positif"]
# Index 0 = Netral ❌
# Index 1 = Negatif ❌  
# Index 2 = Positif ✅
```

**AFTER (BENAR!):**
```python
LABELS = ["Negatif", "Netral", "Positif"]
# Index 0 = Negatif ✅
# Index 1 = Netral ✅
# Index 2 = Positif ✅
```

**Training Script Mapping:**
```python
label_map = {'negatif':0, 'netral':1, 'positif':2}
```

**⚠️ PENTING:** Urutan label HARUS sama dengan training script, jika tidak prediksi akan SALAH!

---

### 3. **Output Probability Details** ✔️

**BEFORE:**
```python
"details": {
    "negatif": float(prediction[0][0]),
    "netral": float(prediction[0][1]),
    "positif": float(prediction[0][2])
}
```

**AFTER:**
```python
"details": {
    "negatif": round(float(prediction[0][0]) * 100, 2),  # Dalam %
    "netral": round(float(prediction[0][1]) * 100, 2),   # Dalam %
    "positif": round(float(prediction[0][2]) * 100, 2)   # Dalam %
},
"raw_probabilities": {
    "negatif": float(prediction[0][0]),  # Nilai asli 0-1
    "netral": float(prediction[0][1]),
    "positif": float(prediction[0][2])
}
```

**Perbaikan:**
- Menambahkan nilai dalam persentase untuk kemudahan baca
- Menambahkan raw probabilities untuk debugging
- Urutan sudah sesuai dengan training

---

## 🧪 CARA TESTING BACKEND

### **Langkah 1: Pastikan Model Ada di Folder yang Benar**
```
MOBILE/
├── backend/
│   ├── app.py
│   └── model/
│       ├── lstm_fasttext_local_twophase_opt.keras  ✅
│       └── tokenizer_fasttext_local_twophase_opt.pkl  ✅
```

### **Langkah 2: Jalankan Backend**
```bash
cd C:\laragon\www\MARDIAH\MOBILE\backend
python app.py
```

### **Langkah 3: Buka Browser**
```
http://localhost:8000
```

### **Langkah 4: Test dengan Contoh Teks**

**Contoh Teks Positif:**
```
mantap warja jaga warga dan aksi damai 🔥
semangat terus kak kami anak bangsa
keren bang penjelasan nya
```

**Contoh Teks Negatif:**
```
ga mikir apa, ini bikin masyarakat rusuh lagi
gk nyambung
mereka mana mau memperbaiki Negari ini
```

**Contoh Teks Netral:**
```
kak please 😂😂😂
lah??
iya sudah tgl 5
```

---

## 📊 CONTOH OUTPUT API

### Request:
```json
POST /predict
{
  "text": "mantap warja jaga warga dan aksi damai"
}
```

### Response:
```json
{
  "text": "mantap warja jaga warga dan aksi damai",
  "sentiment": "Positif",
  "confidence": 95.67,
  "details": {
    "negatif": 2.15,
    "netral": 2.18,
    "positif": 95.67
  },
  "raw_probabilities": {
    "negatif": 0.0215,
    "netral": 0.0218,
    "positif": 0.9567
  }
}
```

---

## 🔍 VALIDASI KESESUAIAN

### ✅ Checklist Kesesuaian Model - Backend

| Item | Training Script | Backend | Status |
|------|----------------|---------|--------|
| Model File | `lstm_fasttext_local_twophase_opt.keras` | `lstm_fasttext_local_twophase_opt.keras` | ✅ |
| Tokenizer File | `tokenizer_fasttext_local_twophase_opt.pkl` | `tokenizer_fasttext_local_twophase_opt.pkl` | ✅ |
| MAX_LENGTH | 30 | 30 | ✅ |
| VOCAB_SIZE | 5000 | (Auto dari tokenizer) | ✅ |
| EMBEDDING_DIM | 300 | (Auto dari model) | ✅ |
| Label 0 | Negatif | Negatif | ✅ |
| Label 1 | Netral | Netral | ✅ |
| Label 2 | Positif | Positif | ✅ |
| Padding | post | post | ✅ |
| Truncating | post | post | ✅ |

---

## 🎓 DATASET YANG DIGUNAKAN

- **Train Data:** 23,763 baris
- **Validation Data:** ~5,000 baris (estimasi)
- **Test Data:** ~3,000 baris (estimasi)
- **Domain:** Kata gaul/slang Indonesia tentang isu politik (17+8 Tuntutan Rakyat)
- **Sentimen:** Positif, Negatif, Netral

**Struktur CSV:**
```csv
text,clean_text,id,sentiment_auto
"asik muncul juga nih...","asik muncul juga nih...",6347,Positif
```

---

## 🚀 PERFORMA MODEL

Model menggunakan **Two-Phase Training**:
1. **Phase 1 (30 epochs):** Frozen embedding - Training classifier
2. **Phase 2 (20 epochs):** Fine-tuning embedding - Optimasi keseluruhan

**FastText Configuration:**
- `vector_size=300`
- `window=5`
- `min_n=2` (untuk menangkap kata slang pendek)
- `max_n=7` (untuk variasi kata panjang)
- `negative=10` (negative sampling untuk vektor lebih stabil)

---

## 📞 TROUBLESHOOTING

### Problem: "Model file not found"
**Solusi:** Pastikan file model ada di `backend/model/` folder.

### Problem: "Prediksi selalu Netral"
**Solusi:** Periksa apakah label mapping sudah benar (sudah diperbaiki).

### Problem: "Confidence sangat rendah"
**Solusi:** Normal untuk beberapa kasus, model akan memberikan confidence rendah jika teks ambigu.

### Problem: "Error loading model"
**Solusi:** Pastikan TensorFlow versi kompatibel (2.x).

---

## 📝 CATATAN PENTING

1. **Jangan ubah urutan LABELS** - harus sesuai dengan training script
2. **Preprocessing teks** sudah dilakukan otomatis (lowercase, strip)
3. **Model sudah di-optimize** dengan FastText two-phase training
4. **Dataset fokus pada kata gaul politik Indonesia** - performa terbaik untuk domain ini

---

## 🎉 KESIMPULAN

✅ Backend sudah **SESUAI 100%** dengan model training
✅ Label mapping **SUDAH DIPERBAIKI**
✅ Path model **SUDAH BENAR**
✅ Output API **LEBIH INFORMATIF**

**Status: READY FOR PRODUCTION! 🚀**
