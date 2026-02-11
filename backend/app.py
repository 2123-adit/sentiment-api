import tensorflow as tf
import numpy as np
import pickle
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from tensorflow.keras.preprocessing.sequence import pad_sequences
import os

# Inisialisasi FastAPI
app = FastAPI(
    title="Sentiment Analysis API - Isu 17+8 Tuntutan Rakyat",
    description="API untuk analisis sentimen pergeseran makna kata gaul pada isu 17+8 menggunakan LSTM + FastText (Two-Phase Training)",
    version="2.0"
)

# CORS Configuration - Allow Flutter app to access API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Untuk production, ganti dengan domain spesifik
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Konfigurasi Path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# Model Two-Phase Training (Optimized FastText)
MODEL_PATH = os.path.join(BASE_DIR, "model/lstm_fasttext_local_twophase_opt.keras")
TOKENIZER_PATH = os.path.join(BASE_DIR, "model/tokenizer_fasttext_local_twophase_opt.pkl")

# Load Model & Tokenizer saat startup agar performa cepat
print(f"Loading Model from {MODEL_PATH}...")
model = None
tokenizer = None

try:
    if os.path.exists(MODEL_PATH):
        model = tf.keras.models.load_model(MODEL_PATH, compile=False)
        print("✅ Model loaded successfully!")
    else:
        print(f"❌ Error: Model file not found at {MODEL_PATH}")
except Exception as e:
    print(f"❌ Error loading model: {e}")

try:
    if os.path.exists(TOKENIZER_PATH):
        with open(TOKENIZER_PATH, "rb") as f:
            tokenizer = pickle.load(f)
        print("✅ Tokenizer loaded successfully!")
    else:
        print(f"❌ Error: Tokenizer file not found at {TOKENIZER_PATH}")
except Exception as e:
    print(f"❌ Error loading tokenizer: {e}")

# Parameter padding (Sesuaikan dengan training)
MAX_LEN = 30  # Sama dengan MAX_LENGTH di training script
PADDING_TYPE = 'post'
TRUNCATING_TYPE = 'post'

# Label Mapping (HARUS SAMA dengan training script!)
# Training: label_map = {'negatif':0, 'netral':1, 'positif':2}
LABELS = ["Negatif", "Netral", "Positif"]  # Index: 0=Negatif, 1=Netral, 2=Positif

# Request Schema
class PredictRequest(BaseModel):
    text: str

# --- TAMPILAN HTML SEDERHANA UNTUK TESTER ---
@app.get("/", response_class=HTMLResponse)
async def read_root():
    return """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Sentiment Analysis Tester</title>
        <style>
            body { font-family: sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; background-color: #f4f4f9; }
            h1 { color: #333; text-align: center; }
            .container { background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            textarea { width: 100%; height: 100px; padding: 10px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; font-size: 16px; }
            button { background-color: #4CAF50; color: white; padding: 12px 20px; border: none; border-radius: 4px; cursor: pointer; font-size: 16px; margin-top: 10px; width: 100%; transition: background 0.3s; }
            button:hover { background-color: #45a049; }
            #result { margin-top: 20px; padding: 20px; border-radius: 4px; display: none; }
            .positif { background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
            .negatif { background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
            .netral { background-color: #d1ecf1; color: #0c5460; border: 1px solid #bee5eb; }
            .loading { text-align: center; color: #666; display: none; margin-top: 10px; }
            pre { background: #f8f9fa; padding: 10px; border-radius: 4px; overflow-x: auto; }
            .footer { margin-top: 30px; text-align: center; font-size: 0.9em; color: #777; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🧠 AI Sentiment Analysis - Isu 17+8</h1>
            <p style="text-align: center; color: #666;">Analisis sentimen kata gaul pada isu tuntutan rakyat menggunakan LSTM + FastText (Two-Phase Training).</p>
            
            <textarea id="inputText" placeholder="Contoh: mantap warja jaga warga dan aksi damai 🔥"></textarea>
            <button onclick="analyze()">Analisis Sekarang</button>
            <div id="loading" class="loading">Sedang menganalisis... ⏳</div>

            <div id="result">
                <h2 id="sentimentTitle"></h2>
                <p>Confidence: <strong id="confidenceVal"></strong></p>
                <div style="margin-top: 15px;">
                    <small>Raw Probabilities:</small>
                    <pre id="rawDetails"></pre>
                </div>
            </div>
        </div>
        
        <div class="footer">
            API Documentation available at <a href="/docs">/docs</a>
        </div>

        <script>
            async function analyze() {
                const text = document.getElementById('inputText').value;
                const resultDiv = document.getElementById('result');
                const loadingDiv = document.getElementById('loading');
                
                if (!text.trim()) {
                    alert("Mohon masukkan teks terlebih dahulu!");
                    return;
                }

                loadingDiv.style.display = 'block';
                resultDiv.style.display = 'none';

                try {
                    const response = await fetch('/predict', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ text: text }),
                    });

                    const data = await response.json();
                    
                    if (data.error) {
                        alert("Error: " + data.error);
                        return;
                    }

                    // Tampilkan Hasil
                    const sentiment = data.sentiment;
                    const confidence = data.confidence + "%";
                    const details = JSON.stringify(data.details, null, 2);

                    const title = document.getElementById('sentimentTitle');
                    title.innerText = sentiment.toUpperCase();
                    
                    // Reset class
                    resultDiv.className = '';
                    resultDiv.classList.add(sentiment.toLowerCase());

                    document.getElementById('confidenceVal').innerText = confidence;
                    document.getElementById('rawDetails').innerText = details;

                    resultDiv.style.display = 'block';
                } catch (error) {
                    alert("Gagal menghubungi server: " + error);
                } finally {
                    loadingDiv.style.display = 'none';
                }
            }
        </script>
    </body>
    </html>
    """

@app.get("/health")
def health():
    return {
        "status": "ok",
        "model_loaded": model is not None,
        "tokenizer_loaded": tokenizer is not None,
        "tf_version": tf.__version__
    }

@app.post("/predict")
def predict(req: PredictRequest):
    if not model or not tokenizer:
        return {"error": "Model or Tokenizer is not initialized properly."}

    # 1. Cleaning & Lowercase
    clean_text = req.text.lower().strip()
    
    if not clean_text:
        return {"error": "Text cannot be empty.", "sentiment": "Netral", "confidence": 0.0}

    # 2. Tokenisasi
    seq = tokenizer.texts_to_sequences([clean_text])
    print(f"DEBUG - Input: {clean_text}")
    print(f"DEBUG - Sequence: {seq}")
    
    # 3. Padding
    padded = pad_sequences(
        seq, 
        maxlen=MAX_LEN, 
        padding=PADDING_TYPE, 
        truncating=TRUNCATING_TYPE
    )
    print(f"DEBUG - Padded: {padded}")
    
    # 4. Prediksi
    prediction = model.predict(padded)
    print(f"DEBUG - Prediction: {prediction}")
    
    # 5. Interpretasi
    # Label Mapping dari Training Script:
    # label_map = {'negatif':0, 'netral':1, 'positif':2}
    # Jadi: Index 0 = Negatif, Index 1 = Netral, Index 2 = Positif
    
    class_idx = np.argmax(prediction[0])
    confidence = float(np.max(prediction[0]))
    sentiment = LABELS[class_idx]  # Menggunakan LABELS global yang sudah didefinisikan
    
    return {
        "text": req.text,
        "sentiment": sentiment,
        "confidence": round(confidence * 100, 2),
        "details": {
            "negatif": round(float(prediction[0][0]) * 100, 2),  # Index 0 = Negatif
            "netral": round(float(prediction[0][1]) * 100, 2),   # Index 1 = Netral
            "positif": round(float(prediction[0][2]) * 100, 2)   # Index 2 = Positif
        },
        "raw_probabilities": {
            "negatif": float(prediction[0][0]),
            "netral": float(prediction[0][1]),
            "positif": float(prediction[0][2])
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
