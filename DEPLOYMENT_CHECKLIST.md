# ✅ CHECKLIST DEPLOYMENT - SENTIMENT ANALYSIS APP

## 📋 PRE-DEPLOYMENT CHECKLIST

### ✅ Backend (Python/FastAPI)
- [x] CORS middleware sudah ditambahkan
- [x] Model files tersedia (~19MB)
- [x] requirements.txt lengkap
- [x] Dockerfile sudah dibuat
- [x] railway.json & render.yaml sudah dibuat
- [x] .gitignore sudah dibuat
- [ ] Test endpoint /health dan /predict
- [ ] Push ke GitHub repository

### ✅ Flutter App
- [x] AppConfig sudah dibuat
- [x] ApiService sudah update dengan AppConfig
- [x] Timeout handling sudah ada
- [ ] Update productionApiUrl di AppConfig setelah deploy backend
- [ ] Test di emulator
- [ ] Build APK production

---

## 🚀 LANGKAH MUDAH DEPLOY (RAILWAY - GRATIS)

### STEP 1: Setup GitHub Repository

```bash
# Di folder backend
cd C:\laragon\www\MARDIAH\MOBILE\backend

# Initialize Git
git init
git add .
git commit -m "Initial commit - Sentiment Analysis API"

# Buat repository di GitHub.com
# Lalu push:
git remote add origin https://github.com/USERNAME/sentiment-api.git
git branch -M main
git push -u origin main
```

### STEP 2: Deploy ke Railway

1. Buka: https://railway.app/
2. Sign in dengan GitHub
3. Click "New Project"
4. Pilih "Deploy from GitHub repo"
5. Pilih repository "sentiment-api"
6. Railway akan otomatis detect dan deploy!

**Settings yang perlu dicek:**
- Start Command: `uvicorn app:app --host 0.0.0.0 --port $PORT`
- Build: Automatic (dari requirements.txt)

7. Tunggu deploy selesai (~5-10 menit)
8. Copy URL yang diberikan (misal: `https://sentiment-api-production-xxxx.up.railway.app`)

### STEP 3: Update Flutter App

1. Buka file: `lib/config/app_config.dart`
2. Update line 11:
```dart
static const String productionApiUrl = 'https://sentiment-api-production-xxxx.up.railway.app';
```
3. Save!

### STEP 4: Build APK

```bash
cd C:\Users\acere\MARDIAH\sentiment_mobile

# Clean build
flutter clean
flutter pub get

# Build release APK
flutter build apk --release
```

APK location: `build/app/outputs/flutter-apk/app-release.apk`

### STEP 5: Test!

1. Install APK di device Android
2. Buka app
3. Test analisis sentimen
4. Pastikan terkoneksi ke backend production

---

## 🔍 TESTING CHECKLIST

### Backend Testing (Railway)

Test menggunakan browser atau Postman:

1. **Health Check:**
   ```
   GET https://your-api-url.up.railway.app/health
   
   Expected Response:
   {
     "status": "ok",
     "model_loaded": true,
     "tokenizer_loaded": true,
     "tf_version": "2.15.0"
   }
   ```

2. **Prediction Test:**
   ```
   POST https://your-api-url.up.railway.app/predict
   Content-Type: application/json
   
   Body:
   {
     "text": "Aplikasi ini sangat bagus dan mudah digunakan"
   }
   
   Expected Response:
   {
     "text": "...",
     "sentiment": "Positif",
     "confidence": 87.56,
     "details": {...}
   }
   ```

### Flutter App Testing

- [ ] Test di Android Emulator
- [ ] Test di device fisik
- [ ] Test analisis teks panjang
- [ ] Test analisis teks pendek
- [ ] Test error handling (matikan internet)
- [ ] Test loading state
- [ ] Test hasil tampilan (sentiment, confidence, details)

---

## 📊 MONITORING

### Railway Dashboard:
- **Metrics:** CPU, Memory, Network usage
- **Logs:** Real-time application logs
- **Deployments:** History dan rollback

### Akses Logs:
1. Buka Railway dashboard
2. Pilih project
3. Tab "Deployments" → Click deployment → "View Logs"

---

## ⚠️ TROUBLESHOOTING

### Problem: Backend deploy gagal

**Cek:**
1. Apakah requirements.txt ada?
2. Apakah model files ter-upload? (~19MB)
3. Cek logs di Railway dashboard

**Solusi:**
- Pastikan semua files committed ke Git
- Model files harus ada di folder `model/`

### Problem: Flutter app tidak bisa connect

**Cek:**
1. Apakah backend URL sudah benar di AppConfig?
2. Apakah ada typo di URL?
3. Apakah backend masih running?

**Test:**
```bash
# Test backend dari browser
curl https://your-api-url.up.railway.app/health
```

### Problem: Timeout

**Solusi:**
- Backend mungkin cold start (15-30 detik pertama kali)
- Coba lagi setelah 30 detik
- Increase timeout di Flutter jika perlu

---

## 💰 BIAYA

### Railway Free Tier:
- ✅ 500 jam execution/bulan
- ✅ Shared CPU & Memory
- ✅ Cukup untuk demo/skripsi

**Estimasi:**
- App aktif 24/7 = 720 jam/bulan
- Dengan 500 jam free = ~16.5 hari full time
- **Rekomendasi:** Matikan app saat tidak digunakan

### Alternatif jika habis:
1. Buat account Railway baru (email berbeda)
2. Pindah ke Render (free tier unlimited, tapi sleep after 15min)
3. Upgrade Railway ($5/bulan untuk unlimited)

---

## 📞 SUPPORT

Jika ada masalah:
1. Cek logs di Railway dashboard
2. Test endpoint dengan Postman/browser
3. Cek Flutter app logs (flutter logs)

---

## 🎯 QUICK COMMANDS

```bash
# Backend - Test local
cd C:\laragon\www\MARDIAH\MOBILE
python backend/app.py

# Flutter - Test local
cd C:\Users\acere\MARDIAH\sentiment_mobile
flutter run

# Flutter - Build production
flutter build apk --release

# Flutter - Build in release mode for testing
flutter run --release
```

---

## ✨ SETELAH DEPLOYMENT

### Update README.md untuk dokumentasi:
- [ ] Add API URL
- [ ] Add testing instructions
- [ ] Add screenshots

### Optional - Analytics:
- [ ] Add Firebase Analytics
- [ ] Track usage metrics
- [ ] Monitor errors

---

**Good luck dengan deployment! 🚀**
