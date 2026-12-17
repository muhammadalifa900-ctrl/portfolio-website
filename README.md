# Alif — Portfolio Website

Website portfolio statis (HTML, CSS, JavaScript murni) tanpa build step.

## Struktur

```
.
├── index.html      # Halaman utama
├── styles.css      # Semua styling
├── script.js       # Interaksi (menu, animasi, validasi form)
├── netlify.toml    # Konfigurasi deploy Netlify
└── README.md
```

## Menjalankan lokal

Cukup buka `index.html` di browser, atau jalankan server statis:

```bash
npx serve .
```

## Kustomisasi

- **Nama, tagline, project** → edit `index.html`
- **Warna & font** → ubah variabel di `:root` pada `styles.css`
- **Email kontak** → ganti `halo@alif.dev` di `index.html` dan `script.js`

## Deploy ke Netlify

### Opsi A — Lewat Git (disarankan, auto-deploy tiap push)

1. Push repo ini ke GitHub.
2. Buka [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Pilih repo GitHub kamu.
4. Build command: kosongkan. Publish directory: `.`
5. Klik **Deploy site**.

### Opsi B — Lewat CLI

```bash
npm i -g netlify-cli
netlify login
netlify init      # hubungkan ke site / buat site baru
netlify deploy --prod --dir .
```
