# TT.Downloader

Web downloader video TikTok (tanpa watermark) + audio MP3. Frontend statis + 1 serverless function, siap deploy ke Vercel.

## Struktur
```
tiktok-downloader/
├── index.html        # frontend
├── api/
│   └── download.js   # serverless function (proxy ke API pengambil data TikTok)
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
- Gunakan untuk keperluan pribadi dan hormati hak cipta pembuat konten TikTok.
