"""
Script untuk menganalisis distribusi sentimen pada dataset
dan mendiagnosis masalah prediksi
"""
import pandas as pd

# Load dataset
print("="*70)
print("📊 ANALISIS DISTRIBUSI DATASET")
print("="*70)
print()

# Path dataset
train_path = r"C:\laragon\www\MARDIAH\MOBILE\INI RUN MODEL\DATASET\train_data.csv"

try:
    df = pd.read_csv(train_path)
    print(f"✅ Dataset loaded: {len(df)} rows")
    print()
    
    # Distribusi sentimen
    print("📈 DISTRIBUSI SENTIMEN:")
    print("-"*70)
    sentiment_counts = df['sentiment_auto'].value_counts()
    print(sentiment_counts)
    print()
    
    # Persentase
    print("📊 PERSENTASE:")
    print("-"*70)
    sentiment_pct = df['sentiment_auto'].value_counts(normalize=True) * 100
    for sentiment, pct in sentiment_pct.items():
        print(f"{sentiment}: {pct:.2f}%")
    print()
    
    # Contoh data per sentimen
    print("📝 CONTOH DATA PER SENTIMEN:")
    print("-"*70)
    for sentiment in ['Positif', 'Negatif', 'Netral']:
        print(f"\n{sentiment}:")
        samples = df[df['sentiment_auto'] == sentiment]['clean_text'].head(3).tolist()
        for i, sample in enumerate(samples, 1):
            print(f"  {i}. {sample[:80]}...")
    
    print()
    print("="*70)
    print("💡 DIAGNOSIS:")
    print("="*70)
    
    # Check imbalance
    max_count = sentiment_counts.max()
    min_count = sentiment_counts.min()
    imbalance_ratio = max_count / min_count
    
    if imbalance_ratio > 2:
        print(f"⚠️  DATA IMBALANCE DETECTED!")
        print(f"   Ratio: {imbalance_ratio:.2f}x")
        print(f"   Model cenderung predict class mayoritas (Netral)")
        print()
        print("🔧 SOLUSI:")
        print("   1. Gunakan class_weight saat training")
        print("   2. Data augmentation untuk class minoritas")
        print("   3. Oversampling/undersampling")
    else:
        print("✅ Data relatif seimbang")
        print("   Masalah mungkin pada:")
        print("   1. Preprocessing berbeda antara train-inference")
        print("   2. Text yang di-test terlalu pendek/ambigu")
        print("   3. Model underfitting (perlu training lebih lama)")
    
except FileNotFoundError:
    print(f"❌ File tidak ditemukan: {train_path}")
except Exception as e:
    print(f"❌ Error: {e}")
