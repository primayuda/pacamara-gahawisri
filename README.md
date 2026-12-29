# Gahawisri Labuan Bajo

Website resmi **Gahawisri DPC Labuan Bajo**, cabang Labuan Bajo dari **Gabungan Usaha Wisata Bahari dan Tirta Indonesia (GAHAWISRI)**.

Live site: [www.gahawisrikomodo.com](https://www.gahawisrikomodo.com/)

![Beranda Gahawisri](docs/home-light.png)

![Contoh artikel blog](docs/post-light.png)

## Tentang Gahawisri

GAHAWISRI adalah organisasi non-profit yang mewadahi pelaku usaha wisata bahari dan tirta di Indonesia. Organisasi ini bekerja langsung bersama industri, pemerintah, masyarakat, media, dan akademisi untuk mengembangkan wisata bahari yang berkelanjutan.

- **Didirikan:** Jakarta, 11 Maret 1990, dan dikukuhkan oleh Menteri Pariwisata Pos dan Telekomunikasi.
- **Badan hukum:** Akta pendirian Perkumpulan Usaha Wisata Bahari dan Tirta Indonesia tahun 2017, dengan pengesahan Kementerian Hukum dan Hak Asasi Manusia (AHU-006841.AH.01.07.Tahun 2017).
- **Konsep organisasi:** dari member untuk member. Anggota ikut berperan di setiap bagian dan menjadi pengurus yang mendukung sesama anggota.

### Visi

Memberdayakan dan menguatkan seluruh aspek kegiatan wisata bahari, serta mengembangkan penegakan hukum maritim di wilayah NKRI, bekerja sama dengan badan internasional di bidang konservasi.

### Misi

- Menjaga konservasi laut, pantai, dan daerah sekitarnya secara berkelanjutan.
- Memilih metode konservasi yang sesuai dengan kondisi tiap daerah.
- Melibatkan masyarakat pesisir dan pulau-pulau kecil dalam kegiatan Gahawisri.
- Menciptakan kegiatan wisata bahari yang berkelanjutan dan bernilai tambah tanpa merusak lingkungan.
- Membantu pemerintah, swasta, dan masyarakat dalam pengembangan wisata bahari Indonesia.

### Keanggotaan

Anggota mendapatkan:

- Masuk ke grup WhatsApp member sebagai media komunikasi dan informasi kebijakan kepariwisataan Labuan Bajo.
- Pertemuan bulanan untuk bertatap muka dengan sesama member.
- Surat rekomendasi keanggotaan yang dikeluarkan setahun sekali.
- Potongan harga dengan beberapa perusahaan mitra.
- Kesempatan mengikuti pameran bersama dan kegiatan yang diselenggarakan Gahawisri.
- Kaos seragam dan bendera keanggotaan.

Keuntungan, persyaratan, hak, dan kewajiban anggota, serta formulir pendaftaran, ada di halaman [Keanggotaan](https://www.gahawisrikomodo.com/keanggotaan).

### Kegiatan Terbaru

- **Audiensi dengan instansi keselamatan:** pertemuan dengan Basarnas, BTKP, dan KSOP Labuan Bajo untuk memperkuat keselamatan wisatawan dan kesiapsiagaan SAR.
- **Apresiasi kepada Ditpolairud Polda NTT** atas penindakan penangkapan ikan dengan bahan peledak di Perairan Gilimotang.
- **Bantuan pemulihan pascagempa di Flores:** penyaluran 600 sak semen.
- **Marine education:** artikel pelatihan tentang EPIRB dan SART, gelombang angin dan gelombang laut, serta ETA.
- **Safety training** dan pertemuan bulanan anggota.

## Fitur Website

- Tampilan terang dan gelap yang mengikuti pengaturan perangkat, dengan pilihan manual.
- **Pencarian artikel** dari header, dengan saran yang cocok sebagian kata (misalnya `pelat` menemukan artikel pelatihan).
- Halaman blog dengan artikel, tag, dan tanggal terbit.
- Gambar yang dioptimalkan untuk setiap ukuran layar.
- Umpan RSS di `/rss.xml`.
- SEO dan metadata untuk berbagi di media sosial.
- Transisi halaman yang halus di browser yang mendukung View Transitions.
- Aksesibilitas: navigasi keyboard, tautan lewati ke konten, dan kontras warna yang memadai.
- Bahasa Indonesia (`lang="id"`).

## Teknologi

- [Astro](https://astro.build/) untuk situs statis dan koleksi konten.
- [Tailwind CSS](https://tailwindcss.com/) dengan `@tailwindcss/typography`.
- MDX untuk artikel dan halaman.
- Hosting di [Vercel](https://vercel.com/), dengan header keamanan di `vercel.json`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev       # server pengembangan di http://localhost:4321
npm run build     # hasil build di folder dist/
npm run preview   # melihat hasil build secara lokal
```

## Mengelola Konten

Semua konten berada di `src/content/`:

| Folder | Isi |
| --- | --- |
| `src/content/blog/` | Artikel blog (`.mdx`) |
| `src/content/page/` | Halaman statis, misalnya Tentang Kami (`.mdx`) |
| `src/content/author/` | Profil penulis atau pengelola (`.json`) |

Contoh frontmatter artikel baru:

```mdx
---
title: "Judul Artikel"
intro: "Ringkasan singkat yang tampil di daftar artikel."
pubDate: 2027-01-15
tag: organization   # organization, training, atau history
author: pr
image: ../../assets/nama-gambar.jpg
imagePosition: "50% 50%"   # opsional: posisi crop gambar
featured: false             # opsional: tampil di beranda
---

Isi artikel dalam Markdown atau MDX.
```

Pengaturan umum seperti judul situs, jumlah artikel di beranda, dan media sosial ada di `src/config.mjs`. Warna dan font ada di `tailwind.config.cjs`.

## Struktur Proyek

```
src/
  components/   # komponen Astro (header, beranda, blog, footer)
  content/      # artikel, halaman, dan profil
  layouts/      # tata letak utama (Base.astro)
  pages/        # rute halaman dan rss.xml
  utils/        # bantuan gambar dan tag
  css/          # gaya global
public/         # favicon, ikon, font, dan berkas statis lainnya
```

## Catatan

Tampilan situs ini dikembangkan dari template blog Astro **Pacamara** oleh Maciek Palmowski.
