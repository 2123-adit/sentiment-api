# 🔧 PERBAIKAN FLUTTER BUILD ERROR

## ✅ LANGKAH-LANGKAH PERBAIKAN:

### 1. pubspec.yaml sudah diupdate ✅
- file_picker: ^6.1.1 → ^8.0.0 ✅
- pdf_text: ^0.5.0 → di-comment ✅

### 2. Bersihkan Cache Flutter
```bash
cd C:\Users\acere\MARDIAH\sentiment_mobile
flutter clean
```

### 3. Hapus pubspec.lock
```bash
del pubspec.lock
```

### 4. Get Dependencies Baru
```bash
flutter pub get
```

### 5. Update Android Build Configuration

Edit file: `android/app/build.gradle`

Cari bagian:
```gradle
android {
    compileSdkVersion 34  // atau versi lainnya
    
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_1_8
        targetCompatibility JavaVersion.VERSION_1_8
    }
```

Ganti dengan:
```gradle
android {
    compileSdkVersion 34
    
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17
        targetCompatibility JavaVersion.VERSION_17
    }
```

### 6. Jalankan Lagi
```bash
flutter run
```

---

## 🚨 JIKA MASIH ERROR:

### Update Gradle Wrapper:
```bash
cd android
gradlew wrapper --gradle-version=8.3
cd ..
```

### Update android/gradle/wrapper/gradle-wrapper.properties:
```properties
distributionUrl=https\://services.gradle.org/distributions/gradle-8.3-all.zip
```

### Update android/build.gradle:
```gradle
buildscript {
    ext.kotlin_version = '1.9.0'
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:8.1.0'
        classpath "org.jetbrains.kotlin:kotlin-gradle-plugin:$kotlin_version"
    }
}
```

---

## 💡 ALTERNATIF: Hapus file_picker Jika Tidak Digunakan

Jika aplikasi sentiment analysis tidak perlu upload file, bisa hapus saja:

Edit `pubspec.yaml`:
```yaml
dependencies:
  # file_picker: ^8.0.0  # Dihapus jika tidak digunakan
```

Lalu hapus semua import di kode:
```dart
// import 'package:file_picker/file_picker.dart';  // Hapus
```

---

## ✅ CHECKLIST:

- [x] pubspec.yaml updated
- [ ] flutter clean
- [ ] del pubspec.lock
- [ ] flutter pub get
- [ ] Update android/app/build.gradle (Java 17)
- [ ] flutter run

---

**Jalankan command-command di atas satu per satu!**
