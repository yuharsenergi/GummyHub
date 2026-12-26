# GummyHub — My Department Application

Landing page portal minimalis untuk menggabungkan akses ke beberapa aplikasi departemen (`GummyJay`, `GummyFrog`, `GummyStore`, `GummyAnt`, `GummyMark`, `GummyBat`) dalam satu tampilan bersih, adaptif (Light / Dark mode), dan **100% siap berjalan offline di jaringan intranet kantor**.

Setiap kotak aplikasi berfungsi sebagai tautan redirect ke masing-masing aplikasi standalone sehingga cache `localStorage`, tab internal, dan versi library tiap proyek tetap terisolasi tanpa bentrok.

---

## 1. Struktur Folder Utama

```text
.
├── index.html                  # Tanpa link CDN eksternal
├── package.json                # Dependencies Tailwind CSS v4 & font offline
├── vite.config.ts              # Build Vite + plugin @tailwindcss/vite
└── src/
    ├── main.tsx                # Entry React
    ├── index.css               # Tema CSS adaptif (Light/Dark), dot grid & efek hover
    ├── App.tsx                 # Grid 3x2 tombol redirect + toggle tema
    ├── data/
    │   └── appsConfig.ts       # Edit nama, deskripsi hover, URL, & warna di sini
    └── utils/
        ├── theme.ts            # Logika tema & sanitasi URL
        └── theme.test.ts       # Unit test (node:test)
```

---

## 2. Mengapa 100% Offline (Tanpa CDN)?

Proyek ini **tidak memakai CDN** seperti `cdn.tailwindcss.com` atau Google Fonts:

- **Tailwind CSS v4** sudah terpasang sebagai paket lokal (`tailwindcss` + `@tailwindcss/vite`) dan dikompilasi menjadi file CSS statis di `dist/assets/`.
- **Font** (`Bricolage Grotesque` & `Plus Jakarta Sans`) sudah terpasang sebagai paket lokal (`@fontsource/*`) dan ikut ter-bundle ke dalam `dist/assets/` sebagai file `.woff2`.
- **Ikon** (`lucide-react`) dan **animasi** (`framer-motion`) juga ter-bundle langsung ke dalam JS statis.

Saat di-build, folder `dist/` tidak melakukan request ke internet sama sekali.

> **Penting:** Jangan menambahkan tag `<link href="https://fonts.googleapis.com/...">` atau `<script src="https://cdn.tailwindcss.com">` ke `index.html`, karena akan gagal dimuat di staging server yang 100% offline.

---

## 3. Panduan Install & Download Dependencies (Di Mesin Ber-internet)

Lakukan langkah ini **di laptop / mesin build yang punya koneksi internet**:

```bash
# 1. Clone repo dari GitHub
git clone https://github.com/<username>/<nama-repo>.git
cd <nama-repo>

# 2. Install semua package (termasuk Tailwind CSS v4 & font lokal)
npm install
```

Jika kamu memulai dari repo baru atau memastikan paket Tailwind & font lokal tersedia:

```bash
npm install tailwindcss @tailwindcss/vite @fontsource/bricolage-grotesque @fontsource/plus-jakarta-sans
```

*(Pastikan `package-lock.json` ikut di-commit ke GitHub agar versi package selalu konsisten.)*

---

## 4. Panduan Deploy ke Staging Server 100% Offline (Intranet)

### Opsi A — Build di Laptop, Upload Folder `dist/` (Paling Direkomendasikan)

Server staging kantor **tidak butuh internet maupun Node.js** dengan cara ini:

1. Di mesin yang punya internet, jalankan:
   ```bash
   npm run build
   ```
2. Folder **`dist/`** akan terbentuk berisi file statis (`index.html` dan folder `assets/` berisi CSS, JS, dan font `.woff2`).
3. Salin isi folder **`dist/`** ke staging server (via SCP, SFTP, atau media transfer internal yang disetujui kantor):
   ```bash
   scp -r dist/* user@server-staging:/var/www/gummyhub/
   ```
4. Arahkan web server (Nginx / Caddy / Apache / IIS) ke `/var/www/gummyhub/`.

### Opsi B — Jika Staging Server Harus Menjalankan `npm install` / Build Offline

Jika kebijakan kantor mewajibkan proses build di dalam server offline:

1. Di mesin ber-internet, jalankan `npm ci` lalu arsipkan cache npm atau folder `node_modules` yang sesuai OS/arsitektur server (Linux/Windows):
   ```bash
   # Contoh arsip cache npm offline
   npm ci --cache .npm-cache --prefer-offline
   tar -czf gummyhub-offline-bundle.tar.gz .npm-cache package.json package-lock.json src index.html vite.config.ts tsconfig.json
   ```
2. Pindahkan file `gummyhub-offline-bundle.tar.gz` ke staging server.
3. Di staging server offline, ekstrak lalu install & build tanpa internet:
   ```bash
   tar -xzf gummyhub-offline-bundle.tar.gz
   npm ci --offline --cache .npm-cache
   npm run build
   ```

---

## 5. Cara Edit Deskripsi Hover, Nama, Warna, dan URL Redirect

Semua konfigurasi ada di satu file: **`src/data/appsConfig.ts`**.

```ts
{
  id: 'gummyjay',
  label: 'GummyJay',
  description: 'Editor JSON dengan tab dan simpan sesi terakhir', // <-- teks saat hover
  url: '/gummyjay/',                                           // <-- alamat redirect
  accentHex: '#1D4ED8',                                        // <-- warna hover mode terang
  accentDarkHex: '#60A5FA',                                    // <-- warna hover mode gelap
  openInNewTab: false,                                         // <-- ubah true jika mau tab baru
},
```

- **Mengubah deskripsi hover**: edit properti `description`.
- **Mengubah URL tujuan**: edit properti `url` (bisa subpath seperti `'/gummyjay/'` atau URL lengkap intranet seperti `'http://10.10.0.15:5174'`).
- **Menambah aplikasi baru**: tambahkan 1 objek baru ke array `APPS_CONFIG` (grid otomatis menyesuaikan responsif).

---

## 6. Contoh Setup 1 Server Intranet / 1 Port (Nginx Subpath)

Jika semua aplikasi (`GummyHub`, `GummyJay`, `GummyFrog`, dll.) di-host pada satu server intranet dan satu port (`80` / `443`):

1. Di tiap repo aplikasi standalone (misalnya `gummyjay/vite.config.ts`), tambahkan `base`:
   ```ts
   export default defineConfig({
     base: '/gummyjay/',
     // ... konfigurasi lain
   });
   ```
   Lalu jalankan `npm run build` di masing-masing repo.
2. Pastikan key `localStorage` tiap aplikasi diberi prefix unik (misal `gummyjay_last_session`, `gummyfrog_last_session`) supaya cache tidak saling menimpa di satu domain intranet.
3. Contoh konfigurasi Nginx:
   ```nginx
   server {
     listen 80;
     server_name intranet.kantor.local;

     # Landing page utama
     location / {
       root /var/www/gummyhub;
       try_files $uri $uri/ /index.html;
     }

     # Aplikasi GummyJay
     location /gummyjay/ {
       alias /var/www/gummyjay/;
       try_files $uri $uri/ /gummyjay/index.html;
     }

     # Aplikasi GummyFrog
     location /gummyfrog/ {
       alias /var/www/gummyfrog/;
       try_files $uri $uri/ /gummyfrog/index.html;
     }
   }
   ```

*(Jika tiap aplikasi di-host di IP/port/subdomain terpisah, cukup isi `url` penuh di `src/data/appsConfig.ts` dan `localStorage` otomatis terisolasi oleh browser.)*

---

## 7. Checklist Push ke GitHub

Pastikan file berikut **tidak ikut** ter-commit (sudah diatur di `.gitignore`):
- `node_modules/`
- `dist/`
- `.env` (jika ada)

Pastikan file berikut **ikut** ter-commit:
- `package.json` dan `package-lock.json`
- `src/`, `index.html`, `vite.config.ts`, `tsconfig.json`, `README.md`

Perintah push pertama kali:

```bash
git init
git add .
git commit -m "feat: offline department application launcher"
git branch -M main
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

---

## 8. Verifikasi & Perintah Pengembangan

```bash
npm run dev                        # Jalankan lokal (port 3000)
npm run lint                       # Cek tipe TypeScript (tsc --noEmit)
npm run build                      # Build statis offline ke dist/
npx tsx --test src/utils/theme.test.ts  # Jalankan unit test tema & URL
```
