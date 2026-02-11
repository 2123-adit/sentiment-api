# 📋 CONTOH TEXT ASLI DARI DATASET TRAINING

## ✅ GUNAKAN TEXT INI UNTUK TESTING (DARI DATASET ASLI)

### ❌ **NEGATIF (dari dataset asli):**

```
1. mewakili saya. jika kakak merasa tidak terwakili, boleh cari wakil yang lain kak untuk menghadap dpr juga jika perlu.

2. jangan denial lah bro, aktivis yang katanya "peduli" indonesia aja sendiri blunder dengan terang terangan bilang ada ngo ( kl gatau cari tau sendiri) itu udah jelas banget. akar masalah ya mereka sendiri, buat masalah sendiri,korbannya rakyat. ini terlepas dari pembahasan dpr ya, karena si influencer itu aja tidak ada tuh "nyenggol" dpr hahaha, jadi, itu tuntutan nya siapa?

3. poin poin nya tidak begini ... masa pelaku penjarahan dan kerusuhan di bebasin terus yg meninggal di makasar apa tidak di usut?

4. ya tidak usah didengerin kalau tidak suka,tinggal skip kan bisa.ngapain lu komen

5. tidak mikir apa, ini bikin masyarakat rusuh lagi, senang banget liat ada kerusuhan

6. ga usah asbun!

7. selagi uud perampasan aset tidak di sahkan berarti mereka masih bisa menikmati uang rakyat gila gilaan.

8. kenapa mereka nuntut pengesahan ruu pemberantasan aset disahkan. sedangkan hukum masih bisa di beli? dan ruu pembatasan uang kartal tidak ikut di serukan... kocak kocak 🤣

9. cape banget tidak si kak t_t tidak nyambung banget padahal udah jelas mau kita apa

10. takut nya tuntutan yang jangka panjang itu bakal terlupakan oleh kasus baru yang akan ada kedepannya sehingga berpotensi tidak akan terealisasi
```

### ✅ **POSITIF (dari dataset asli):**

```
1. asik muncul juga nih pendukung % gmn ni mas keributan ini salah satu nya disebabkan oleh pilihan anda ni

2. mana yg tidak setujunya ada buktinya?

3. betul, pemerintah itu cerminan rakyatnya kalao rakyatnya baik tentu pemerintah juga akan baik, karna yang di pemerintahan itu dulunya juga rakyat

4. kerenn udah cantik pinter berani

5. mantap warja jaga warga dan aksi damai

6. setuju ini negara apa ❓

7. saya dukung demo dengan cara damai,semoga tuntutan hak rakyat akan segera diwujudkan

8. nah ketegasan gini sih yang di butuhkan kita semua, yuk konsisten dalam menjalankan tugas nya yg baikk

9. semangat terus kak kami anak bangsa terutama saya anak bangsa yg berada di kota tangerang selatan selalu mendukung masukan dan perlawanan kk untuk membela bangsa ini

10. mantap 🤙 semoga perjuangan kalian para mahasiswa berhasil dan bermanfaat untuk seluruh rakyat indonesia...
```

### ⚖️ **NETRAL (dari dataset asli):**

```
1. jalanin aja ka . kan rakyat lebih milih naek pajak 🤣

2. kak please

3. jgn memperkeruh suasana lagi dongg

4. wkwkwkwk

5. ikut campur banget

6. telat dikit

7. cobak di baca lagi

8. up teruuuus

9. lah??

10. iya sudah tgl
```

---

## 🎯 **KESIMPULAN:**

### **Model BAIK jika text mirip dengan training data:**
- ✅ Text dari dataset → Akurasi tinggi
- ✅ Pola kalimat yang dipelajari → Akurasi tinggi

### **Model BURUK jika text sangat berbeda:**
- ❌ Text tidak pernah dilihat saat training → Bisa salah prediksi
- ❌ Kata-kata yang tidak ada di vocabulary → Prediksi random

---

## 📋 **REKOMENDASI:**

### **Untuk Testing:**
Gunakan HANYA text dari contoh di atas (asli dari dataset)

### **Untuk Production:**
Jika ingin model handle text di luar dataset, perlu:
1. Tambahkan data training yang lebih beragam
2. Lakukan re-training dengan data baru
3. Atau gunakan pre-trained model (seperti IndoBERT) yang lebih general

---

**Silakan test ulang dengan contoh ASLI di atas!**
Model seharusnya prediksi dengan benar karena sudah belajar pola tersebut. 🎯
