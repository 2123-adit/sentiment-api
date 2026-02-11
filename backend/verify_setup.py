"""
Script untuk memverifikasi kesesuaian model training dengan backend
Author: AI Assistant
Created: 2026-02-10
"""

import os
import sys

def check_file_exists(filepath, description):
    """Check if file exists and print status"""
    exists = os.path.exists(filepath)
    status = "✅" if exists else "❌"
    print(f"{status} {description}")
    if exists:
        size_mb = os.path.getsize(filepath) / (1024 * 1024)
        print(f"   └─ Size: {size_mb:.2f} MB")
    else:
        print(f"   └─ Path: {filepath}")
    return exists

def verify_model_consistency():
    """Verify that all required files exist and are consistent"""
    print("=" * 70)
    print("🔍 VERIFIKASI KESESUAIAN MODEL - BACKEND")
    print("=" * 70)
    print()
    
    # Get paths
    backend_dir = os.path.dirname(os.path.abspath(__file__))
    model_dir = os.path.join(backend_dir, "model")
    
    print(f"📁 Backend Directory: {backend_dir}")
    print(f"📁 Model Directory: {model_dir}")
    print()
    
    # Check model directory
    print("📂 Checking Model Directory...")
    if not os.path.exists(model_dir):
        print("❌ Model directory not found!")
        print(f"   Please create: {model_dir}")
        return False
    print("✅ Model directory exists")
    print()
    
    # Required files
    print("📋 Checking Required Files...")
    print("-" * 70)
    
    all_exist = True
    
    # 1. Model file
    model_file = os.path.join(model_dir, "lstm_fasttext_local_twophase_opt.keras")
    all_exist &= check_file_exists(
        model_file,
        "Model File (lstm_fasttext_local_twophase_opt.keras)"
    )
    print()
    
    # 2. Tokenizer file
    tokenizer_file = os.path.join(model_dir, "tokenizer_fasttext_local_twophase_opt.pkl")
    all_exist &= check_file_exists(
        tokenizer_file,
        "Tokenizer File (tokenizer_fasttext_local_twophase_opt.pkl)"
    )
    print()
    
    # 3. Backend script
    app_file = os.path.join(backend_dir, "app.py")
    all_exist &= check_file_exists(
        app_file,
        "Backend Script (app.py)"
    )
    print()
    
    print("-" * 70)
    print()
    
    # Verify app.py configuration
    if os.path.exists(app_file):
        print("📝 Verifying app.py Configuration...")
        print("-" * 70)
        
        with open(app_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Check model path
        if 'lstm_fasttext_local_twophase_opt.keras' in content:
            print("✅ Model path is correct")
        else:
            print("❌ Model path is INCORRECT")
            all_exist = False
        
        # Check tokenizer path
        if 'tokenizer_fasttext_local_twophase_opt.pkl' in content:
            print("✅ Tokenizer path is correct")
        else:
            print("❌ Tokenizer path is INCORRECT")
            all_exist = False
        
        # Check label mapping
        if 'LABELS = ["Negatif", "Netral", "Positif"]' in content:
            print("✅ Label mapping is correct")
        else:
            print("⚠️  Label mapping might be incorrect")
            print("   Expected: LABELS = [\"Negatif\", \"Netral\", \"Positif\"]")
        
        # Check MAX_LEN
        if 'MAX_LEN = 30' in content:
            print("✅ MAX_LEN is correct (30)")
        else:
            print("⚠️  MAX_LEN might not be set correctly")
        
        print()
    
    # Final result
    print("=" * 70)
    if all_exist:
        print("🎉 VERIFICATION PASSED!")
        print("✅ All required files exist and configuration is correct")
        print()
        print("Next steps:")
        print("1. Run: python app.py")
        print("2. Open: http://localhost:8000")
        print("3. Test with sample texts from your dataset")
    else:
        print("❌ VERIFICATION FAILED!")
        print("⚠️  Some files are missing or configuration is incorrect")
        print()
        print("Required files:")
        print(f"1. {model_file}")
        print(f"2. {tokenizer_file}")
        print()
        print("Please copy these files from your training directory:")
        print("Source: C:\\laragon\\www\\MARDIAH\\MOBILE\\INI RUN MODEL\\...")
        print(f"Target: {model_dir}")
    print("=" * 70)
    
    return all_exist

if __name__ == "__main__":
    try:
        success = verify_model_consistency()
        sys.exit(0 if success else 1)
    except Exception as e:
        print(f"❌ Error during verification: {e}")
        sys.exit(1)
