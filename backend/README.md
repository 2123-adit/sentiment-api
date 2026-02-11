# Sentiment Analysis Backend API

Backend API untuk aplikasi mobile Flutter Sentiment Analysis menggunakan LSTM + FastText.

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
pip install -r requirements.txt

# Run server
python app.py
```

Server akan berjalan di: `http://localhost:8000`

### Docker

```bash
# Build image
docker build -t sentiment-api .

# Run container
docker run -p 8000:8000 sentiment-api
```

## 📡 API Endpoints

### 1. Health Check
```http
GET /health
```

Response:
```json
{
  "status": "ok",
  "model_loaded": true,
  "tokenizer_loaded": true,
  "tf_version": "2.15.0"
}
```

### 2. Predict Sentiment
```http
POST /predict
Content-Type: application/json

{
  "text": "Aplikasi ini sangat bagus dan mudah digunakan"
}
```

Response:
```json
{
  "text": "Aplikasi ini sangat bagus dan mudah digunakan",
  "sentiment": "Positif",
  "confidence": 87.56,
  "details": {
    "negatif": 5.12,
    "netral": 7.32,
    "positif": 87.56
  },
  "raw_probabilities": {
    "negatif": 0.0512,
    "netral": 0.0732,
    "positif": 0.8756
  }
}
```

## 🏗️ Tech Stack

- **Framework:** FastAPI
- **ML Model:** LSTM + FastText (Two-Phase Training)
- **Dependencies:** TensorFlow, NumPy, Uvicorn

## 📁 Project Structure

```
backend/
├── app.py                  # Main application
├── requirements.txt        # Python dependencies
├── Dockerfile             # Docker configuration
├── railway.json           # Railway deployment config
├── render.yaml            # Render deployment config
└── model/                 # ML model files
    ├── lstm_fasttext_local_twophase_opt.keras
    └── tokenizer_fasttext_local_twophase_opt.pkl
```

## 🌐 Deployment

### Railway (Recommended)

1. Push to GitHub
2. Connect repository to Railway
3. Deploy automatically!

See [DEPLOYMENT_CHECKLIST.md](../DEPLOYMENT_CHECKLIST.md) for detailed instructions.

### Render

See `render.yaml` for configuration.

### VPS/Cloud

Use Docker for easy deployment on any VPS.

## 📊 Model Information

- **Architecture:** LSTM with FastText embeddings
- **Training Data:** Isu 17+8 Tuntutan Rakyat (Indonesian slang)
- **Categories:** Positif, Netral, Negatif
- **Max Sequence Length:** 30 tokens

## 🔧 Configuration

- **Port:** 8000 (configurable via environment)
- **CORS:** Enabled for all origins (update for production)
- **Model Path:** `model/` directory

## 📝 License

MIT License

## 👥 Contact

For questions or support, please contact the development team.
