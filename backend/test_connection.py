import requests
import json

# Test koneksi ke API
url = "http://localhost:8000/health"

print("="*70)
print("🔍 TESTING API CONNECTION")
print("="*70)
print()

try:
    print(f"Testing: {url}")
    response = requests.get(url, timeout=5)
    print(f"✅ Connection successful!")
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    # Test prediction
    print("="*70)
    print("🧪 TESTING PREDICTION")
    print("="*70)
    
    test_text = "mantap warja jaga warga dan aksi damai"
    print(f"Text: {test_text}")
    
    pred_url = "http://localhost:8000/predict"
    pred_response = requests.post(pred_url, json={"text": test_text}, timeout=10)
    
    result = pred_response.json()
    print(f"\n✅ Prediction successful!")
    print(f"Sentiment: {result['sentiment']}")
    print(f"Confidence: {result['confidence']}%")
    print(f"Details:")
    print(f"  Negatif: {result['details']['negatif']}%")
    print(f"  Netral:  {result['details']['netral']}%")
    print(f"  Positif: {result['details']['positif']}%")
    
except requests.exceptions.ConnectionError:
    print("❌ Connection failed!")
    print("Server might not be running or wrong URL")
    print("\nCheck:")
    print("1. Is 'python backend/app.py' still running?")
    print("2. Try URL: http://localhost:8000")
    print("3. Try URL: http://127.0.0.1:8000")
    
except requests.exceptions.Timeout:
    print("❌ Request timeout!")
    print("Server is too slow to respond")
    
except Exception as e:
    print(f"❌ Error: {e}")

print()
print("="*70)
