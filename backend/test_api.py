import requests
import json

# Test API
url = "http://localhost:8000/predict"

test_cases = [
    "selama dpr berdiri gk kan makmur rakyat",
    "mantap warja jaga warga",
    "kak please",
]

print("="*70)
print("🧪 TESTING API PREDICTIONS")
print("="*70)

for text in test_cases:
    print(f"\n📝 Text: {text}")
    print("-"*70)
    
    response = requests.post(url, json={"text": text})
    result = response.json()
    
    print(f"Sentiment: {result['sentiment']}")
    print(f"Confidence: {result['confidence']}%")
    print(f"Details:")
    print(f"  Negatif: {result['details']['negatif']}%")
    print(f"  Netral:  {result['details']['netral']}%")
    print(f"  Positif: {result['details']['positif']}%")
    
    if 'raw_probabilities' in result:
        print(f"Raw: {result['raw_probabilities']}")
