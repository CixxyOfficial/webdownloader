# TT/YT.Downloader

Web downloader video TikTok (tanpa watermark) + video & audio MP3 dari YouTube. Frontend statis + serverless functions, siap deploy ke Vercel.

## Struktur
```
tiktok-downloader/
├── index.html            # frontend (tab TikTok & YouTube)
├── api/
│   ├── download.js       # serverless function TikTok (proxy ke tikwm.com)
│   ├── youtube.js        # serverless function YouTube (metadata + link video)
│   └── youtube-audio.js  # serverless function YouTube (stream konversi MP3 via ffmpeg)
├── package.json
└── vercel.json
```

## 1. Push ke GitHub

```bash
cd tiktok-downloader
git init
git add .
git commit -m "Initial commit: TT.Downloader"
git branch -M main
git remote add origin https://github.com/CixxyOfficial/NAMA-REPO.git
git push -u origin main
```

Ganti `NAMA-REPO` dengan nama repo yang sudah kamu buat di GitHub.

## 2. Deploy ke Vercel

**Cara termudah (lewat web):**
1. Buka https://vercel.com/new
2. Import repo GitHub yang barusan di-push
3. Framework preset: pilih **Other** (tidak perlu build command, project ini statis + serverless function)
4. Klik **Deploy**

**Cara lewat CLI:**
```bash
npm i -g vercel
cd tiktok-downloader
vercel login
vercel --prod
```

Vercel otomatis mendeteksi folder `api/` sebagai serverless functions dan `index.html` sebagai static file — tidak perlu konfigurasi tambahan.

## Catatan
- Fungsi `api/download.js` memanggil endpoint publik pihak ketiga (tikwm.com) untuk mengambil link video tanpa watermark. Endpoint ini bisa berubah sewaktu-waktu — kalau suatu saat berhenti bekerja, tinggal ganti URL endpoint di file tersebut.
- Fungsi `api/youtube.js` dan `api/youtube-audio.js` memakai library `@distube/ytdl-core` (ekstraksi langsung dari YouTube, tanpa API pihak ketiga). Library ini kadang perlu update kalau YouTube mengubah sistemnya — jalankan `npm update @distube/ytdl-core` sesekali kalau mulai gagal.
- `api/youtube-audio.js` mengonversi audio ke MP3 secara real-time pakai `ffmpeg-static` + `fluent-ffmpeg`, jadi proses download MP3 sedikit lebih lambat dibanding video (tergantung durasi video). Timeout function ini di-set 60 detik di `vercel.json` — kalau project di plan Hobby dan sering timeout untuk video panjang, mungkin perlu upgrade ke plan Pro atau batasi durasi video yang didukung.
- Gunakan untuk keperluan pribadi dan hormati hak cipta pembuat konten TikTok/YouTube.
