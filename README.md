# CVIsion

Website pembuatan CV gratis menggunakan Next.js, TypeScript, Tailwind CSS, dan komponen `components/ui` bergaya RetroUI / NeoBrutalism.

## Fitur
- Landing page lengkap: Hero, About, Features, Steps, CTA, Footer style 2.
- `/create` untuk membuat CV.
- `/history` untuk melihat CV yang tersimpan di localStorage.
- Pilihan model CV, font title/body, background style, warna, aspect ratio.
- Upload gambar CV dengan style Rounded, Circle, Box, Frame.
- Text editor basic: Bold, Italic, Underline, List.
- Limit 10 CV per browser/localStorage.
- Setting landing page berada di `lib/site-settings.ts`.
- Tanpa autentikasi.

## Install
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run start
```

## Shadcn / CLI
Project sudah punya `components.json` dan folder `components/ui`.

```bash
npm run ui:init
npm run ui:add
```

Komponen UI di project ini dibuat dengan gaya RetroUI/NeoBrutalism supaya siap dipakai tanpa perlu koneksi CLI lagi.
