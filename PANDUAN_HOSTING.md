# 🚀 PANDUAN LENGKAP HOSTING APLIKASI SENTIMENT ANALYSIS

## 📊 STATUS KESIAPAN APLIKASI

### ✅ **SUDAH SIAP:**
- ✅ Backend API dengan FastAPI sudah production-ready
- ✅ Model LSTM + FastText sudah trained dan siap digunakan
- ✅ Flutter app sudah terintegrasi dengan API
- ✅ Error handling sudah ada
- ✅ CORS akan dikonfigurasi untuk production

### ⚠️ **PERLU DIPERBAIKI SEBELUM HOSTING:**
1. **CORS (Cross-Origin)** - Harus ditambahkan untuk keamanan
2. **Environment Variables** - Base URL harus configurable
3. **Production Config** - Debug mode harus dimatikan
4. **HTTPS** - Untuk keamanan data
5. **Model Size** - File model ~19MB, pastikan hosting support

---

## 🎯 PILIHAN HOSTING

### **OPSI 1: Railway (RECOMMENDED - Gratis & Mudah)**
- ✅ Free tier tersedia
- ✅ Support Python & TensorFlow
- ✅ Auto SSL/HTTPS
- ✅ Deployment sangat mudah
- ⚠️ Batasan: 500 jam/bulan (cukup untuk demo)

### **OPSI 2: Render**
- ✅ Free tier tersedia
- ✅ Support Docker
- ✅ Auto SSL/HTTPS
- ⚠️ Batasan: Sleep setelah 15 menit tidak aktif

### **OPSI 3: Google Cloud Run**
- ✅ Scalable
- ✅ Pay per use (murah untuk traffic kecil)
- ⚠️ Perlu credit card untuk sign up

### **OPSI 4: VPS (Contabo/DigitalOcean)**
- ✅ Full control
- ✅ Tidak ada batasan
- ⚠️ Berbayar (~$5/bulan)
- ⚠️ Perlu konfigurasi manual

---

## 📦 PERSIAPAN SEBELUM HOSTING

### 1. **Update Backend untuk Production**

File yang akan dibuat:
- `requirements.txt` - sudah ada ✅
- `.env` - konfigurasi environment
- `Dockerfile` - untuk containerization
- `railway.json` atau `render.yaml` - platform config

### 2. **Update Flutter App**

File yang perlu diubah:
- `lib/services/api_service.dart` - Base URL dari environment

---

## 🔧 LANGKAH-LANGKAH HOSTING

---

## 🚀 **METODE 1: HOSTING DI RAILWAY (TERCEPAT & GRATIS)**

### **STEP 1: Persiapan Backend**

#### A. Tambahkan CORS ke app.py
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Untuk production, ganti dengan domain spesifik
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

#### B. Buat file `.gitignore`
```
__pycache__/
*.pyc
*.pyo
.env
*.log
```

#### C. Pastikan `requirements.txt` lengkap
```
tensorflow==2.15.0
numpy==1.24.3
fastapi==0.104.1
uvicorn[standard]==0.24.0
pydantic==2.5.0
python-multipart==0.0.6
```

### **STEP 2: Upload ke GitHub**

```bash
cd C:\laragon\www\MARDIAH\MOBILE\backend

# Initialize git (jika belum)
git init
git add .
git commit -m "Initial commit - Sentiment Analysis API"

# Buat repository baru di GitHub
# Kemudian push
git remote add origin https://github.com/USERNAME/sentiment-api.git
git branch -M main
git push -u origin main
```

### **STEP 3: Deploy ke Railway**

1. **Buka:** https://railway.app/
2. **Sign up** dengan GitHub
3. **Click:** "New Project" → "Deploy from GitHub repo"
4. **Pilih:** repository yang sudah dibuat
5. **Railway akan auto-detect** Python app
6. **Settings:**
   - **Start Command:** `uvicorn app:app --host 0.0.0.0 --port $PORT`
   - **Root Directory:** `/` (atau `/backend` jika upload full project)

7. **Deploy!** Railway akan:
   - Install dependencies dari `requirements.txt`
   - Download model files (~19MB)
   - Start server

8. **Dapatkan URL:** 
   - Railway akan memberikan URL seperti: `https://sentiment-api-production-xxxx.up.railway.app`

### **STEP 4: Update Flutter App**

Edit file: `lib/services/api_service.dart`

```dart
class ApiService {
  // PRODUCTION URL dari Railway
  static const String _baseUrl = 'https://sentiment-api-production-xxxx.up.railway.app';
  
  // Atau gunakan environment variable
  static String get baseUrl {
    const bool isProduction = bool.fromEnvironment('dart.vm.product');
    return isProduction 
        ? 'https://sentiment-api-production-xxxx.up.railway.app'
        : 'http://10.0.2.2:8000'; // localhost untuk development
  }

  static Future<Map<String, dynamic>> analyzeText(String text) async {
    try {
      final response = await http.post(
        Uri.parse('${baseUrl}/predict'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'text': text}),
      ).timeout(const Duration(seconds: 30)); // Tambahkan timeout

      if (response.statusCode == 200) {
        return jsonDecode(response.body);
      } else {
        throw Exception('Failed to analyze text: ${response.statusCode}');
      }
    } catch (e) {
      throw Exception('Error connecting to server: $e');
    }
  }
}
```

### **STEP 5: Build Flutter APK Production**

```bash
cd C:\Users\acere\MARDIAH\sentiment_mobile

# Build APK release
flutter build apk --release

# Atau build App Bundle untuk Google Play
flutter build appbundle --release
```

APK akan ada di: `build/app/outputs/flutter-apk/app-release.apk`

---

## 🚀 **METODE 2: HOSTING DI RENDER**

### **STEP 1: Buat Dockerfile**

Buat file `Dockerfile` di folder `backend/`:

```dockerfile
FROM python:3.10-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY . .

# Expose port
EXPOSE 8000

# Run application
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
```

### **STEP 2: Buat render.yaml**

```yaml
services:
  - type: web
    name: sentiment-api
    env: docker
    dockerfilePath: ./Dockerfile
    dockerContext: ./
    plan: free
    envVars:
      - key: PYTHON_VERSION
        value: 3.10.0
```

### **STEP 3: Deploy**

1. Push ke GitHub (sama seperti di Railway)
2. Buka https://render.com/
3. Sign up dengan GitHub
4. "New" → "Web Service"
5. Connect repository
6. Pilih "Docker"
7. Deploy!

URL akan seperti: `https://sentiment-api-xxxx.onrender.com`

---

## 🚀 **METODE 3: HOSTING DI VPS (Manual - Full Control)**

### **Contoh: DigitalOcean/Contabo/Linode**

#### **STEP 1: Setup Server**

```bash
# SSH ke server
ssh root@your-server-ip

# Update system
apt update && apt upgrade -y

# Install Python & dependencies
apt install python3 python3-pip nginx -y

# Install virtualenv
pip3 install virtualenv
```

#### **STEP 2: Upload Backend**

```bash
# Di server
cd /var/www/
git clone https://github.com/USERNAME/sentiment-api.git
cd sentiment-api

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

#### **STEP 3: Setup Systemd Service**

Buat file `/etc/systemd/system/sentiment-api.service`:

```ini
[Unit]
Description=Sentiment Analysis FastAPI
After=network.target

[Service]
User=www-data
WorkingDirectory=/var/www/sentiment-api
Environment="PATH=/var/www/sentiment-api/venv/bin"
ExecStart=/var/www/sentiment-api/venv/bin/uvicorn app:app --host 0.0.0.0 --port 8000

[Install]
WantedBy=multi-user.target
```

```bash
# Enable & start service
systemctl enable sentiment-api
systemctl start sentiment-api
systemctl status sentiment-api
```

#### **STEP 4: Setup Nginx Reverse Proxy**

Buat file `/etc/nginx/sites-available/sentiment-api`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# Enable site
ln -s /etc/nginx/sites-available/sentiment-api /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

#### **STEP 5: Setup SSL (HTTPS)**

```bash
# Install Certbot
apt install certbot python3-certbot-nginx -y

# Get SSL certificate
certbot --nginx -d your-domain.com

# Auto-renewal
certbot renew --dry-run
```

---

## 📱 **KONFIGURASI FLUTTER UNTUK PRODUCTION**

### **1. Environment-based Configuration**

Buat file `lib/config/app_config.dart`:

```dart
class AppConfig {
  static const String apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'http://10.0.2.2:8000', // Development default
  );
  
  static const bool isProduction = bool.fromEnvironment('dart.vm.product');
  
  static String get baseUrl {
    return isProduction 
        ? 'https://sentiment-api-production.up.railway.app'  // Production URL
        : apiBaseUrl;  // Development URL
  }
}
```

Update `lib/services/api_service.dart`:

```dart
import '../config/app_config.dart';

class ApiService {
  static String get _baseUrl => AppConfig.baseUrl;
  
  // ... rest of the code
}
```

### **2. Build Commands**

```bash
# Development build (localhost)
flutter build apk

# Production build (hosted API)
flutter build apk --release --dart-define=API_BASE_URL=https://your-api-url.com

# Atau langsung production
flutter build apk --release
```

---

## 🔒 **SECURITY CHECKLIST**

### **Backend Security:**

- [ ] CORS dikonfigurasi dengan domain spesifik
- [ ] Rate limiting untuk prevent abuse
- [ ] Input validation
- [ ] HTTPS enabled
- [ ] Environment variables untuk sensitive data

### **Flutter Security:**

- [ ] Obfuscate code saat build release
- [ ] ProGuard rules untuk Android
- [ ] API keys tidak hardcoded

---

## 📊 **MONITORING & MAINTENANCE**

### **Backend Monitoring:**

1. **Railway/Render:** Built-in monitoring dashboard
2. **VPS:** Install monitoring tools:
   ```bash
   # Uptime monitoring
   apt install monit
   
   # Log monitoring
   tail -f /var/log/nginx/access.log
   ```

### **Flutter Analytics:**

Tambahkan Firebase Analytics:

```yaml
# pubspec.yaml
dependencies:
  firebase_core: ^2.24.2
  firebase_analytics: ^10.8.0
```

---

## 💰 **ESTIMASI BIAYA**

| Platform | Biaya/Bulan | Traffic | Keterangan |
|----------|-------------|---------|------------|
| **Railway** | $0 (Free) | 500 jam | Cukup untuk demo/testing |
| **Render** | $0 (Free) | Unlimited | Sleep after 15 min idle |
| **Google Cloud Run** | ~$1-5 | Pay per use | Scalable otomatis |
| **VPS (Contabo)** | ~$5 | Unlimited | Full control |
| **DigitalOcean** | ~$6 | Unlimited | Managed database available |

---

## ✅ **CHECKLIST DEPLOYMENT**

### **Pre-Deployment:**
- [ ] Test backend di localhost
- [ ] Test Flutter app di emulator
- [ ] Model files tersedia (~19MB)
- [ ] requirements.txt lengkap
- [ ] CORS dikonfigurasi
- [ ] Error handling lengkap

### **Deployment:**
- [ ] Backend deployed dan running
- [ ] Health check endpoint (`/health`) response OK
- [ ] SSL/HTTPS enabled
- [ ] Flutter app updated dengan production URL
- [ ] APK build dan tested

### **Post-Deployment:**
- [ ] Test dari device fisik
- [ ] Monitor error logs
- [ ] Setup analytics (opsional)
- [ ] Backup strategy

---

## 🆘 **TROUBLESHOOTING**

### **Problem: Model gagal load di hosting**

**Solusi:**
```python
# Gunakan lazy loading
@app.on_event("startup")
async def startup_event():
    global model, tokenizer
    model = tf.keras.models.load_model(MODEL_PATH, compile=False)
    with open(TOKENIZER_PATH, "rb") as f:
        tokenizer = pickle.load(f)
```

### **Problem: Timeout saat prediksi**

**Solusi:**
- Increase timeout di Flutter: `timeout(Duration(seconds: 30))`
- Optimize model (quantization)
- Use caching

### **Problem: CORS error**

**Solusi:**
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Ganti dengan domain spesifik
)
```

---

## 📞 **SUPPORT & RESOURCES**

- Railway Docs: https://docs.railway.app/
- Render Docs: https://render.com/docs
- FastAPI Docs: https://fastapi.tiangolo.com/
- Flutter Deployment: https://docs.flutter.dev/deployment

---

## 🎯 **REKOMENDASI SAYA:**

**Untuk Skripsi/Demo:**
- ✅ Gunakan **Railway** (gratis, mudah, cepat)
- ✅ Build Flutter APK production
- ✅ Test dengan device fisik

**Untuk Production/Long-term:**
- ✅ Gunakan **VPS** (Contabo $5/bulan)
- ✅ Setup proper monitoring
- ✅ Implement caching & optimization

---

**Note:** Saya akan membantu Anda setup step-by-step! 🚀
