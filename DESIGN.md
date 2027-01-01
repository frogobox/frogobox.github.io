# DESIGN.md - Arah Desain Frogobox

> **Identitas:** Frogobox, studio rekayasa perangkat lunak (PT Frogobox Media Indonesia)
> **Arah:** mewah lewat pengendalian. Hijau lak yang dalam, aksen kuningan, tipografi besar, ruang lega.
> **Dial:** ENERGY 2 / RHYTHM 2 / MOTION 1

Kemewahan di situs ini datang dari proporsi, bahan, dan ketelitian, bukan dari ornamen. Kalau ragu, kurangi.

## 1. Warna

Token ada di `src/app/globals.css`. Jangan memakai kelas warna bawaan Tailwind (`slate`, `emerald`, dan lain-lain) di halaman publik.

| Peran | Terang | Gelap |
|---|---|---|
| Latar utama `--bg-primary` | `#f4f7f5` | `#061c17` |
| Latar selang-seling `--bg-secondary` | `#e9efec` | `#0b2a23` |
| Teks utama `--text-primary` | `#0b2a23` | `#eef4f1` |
| Teks sekunder `--text-secondary` | `#3d5a50` | `#b7c9c2` |
| Aksen `--accent-text` | `#6c5330` | `#cdb277` |

- **Ink** (`ink-50` s.d. `ink-950`): netral yang diwarnai hijau katak Frogobox.
- **Brass** (`brass-200` s.d. `brass-950`): satu-satunya aksen. Dipakai untuk aksi utama, garis bawah tautan, status aktif, dan emblem.
- **`.lacquer`**: permukaan hijau tua yang sama di kedua tema, untuk navbar, hero, CTA, dan footer.
- Tidak ada gradien warna-warni atau glow. Satu-satunya gradien adalah cahaya pada emblem.

## 2. Tipografi

- **Jost** (`.display`): judul dan nama. Ketebalan 300 untuk ukuran besar, 400 untuk ukuran kecil; jangan ditebalkan.
- **Hanken Grotesk**: isi, tombol, label, formulir.
- Skala: `.display-xl` (hero, CTA), `.display-lg` (judul bagian), `.display-md` (judul butir).
- Tanpa label kecil huruf kapital di atas judul bagian.
- Jangan memakai karakter em dash.

## 3. Emblem

Logo katak dipakai sebagai mask CSS (`.emblem`), sehingga bisa memakai warna apa pun. Versi besar (`.emblem-relief`) hanya dipakai di atas latar polos, yaitu CTA, dan tidak di atas video.

Hero selalu memakai video YouTube sebagai latar penuh, dengan lapisan hijau tua agar teks terbaca.

## 4. Ilustrasi

Tiap bagian beranda punya satu gambar isometrik dari `src/components/Illustration.tsx`: lapisan layanan, kolom yang tumbuh, deretan layar, panel percakapan, dan surat yang keluar dari kotak katak. Semuanya memakai proyeksi dan nada warna yang sama (`.illustration` di `globals.css`). Kuningan hanya untuk satu atau dua bidang per gambar. Hero dan CTA tidak memakai ilustrasi karena sudah punya video dan emblem.

## 5. Bentuk dan tata letak

- Sudut `2px` untuk tombol dan kontrol. Ikon aplikasi mempertahankan sudut khas Android.
- Isi tidak dibungkus kartu. Pemisahnya adalah ruang, garis tipis, dan pergantian latar.
- Portofolio mengikuti jenis karyanya: situs web sebagai gambar besar, aplikasi sebagai ikon, sumber terbuka sebagai daftar.
- Lebar isi diatur `.shell`, jarak bagian diatur `.section-padding`.

## 6. Gerak

- Judul hero muncul sekali saat halaman dibuka; bagian lain muncul sekali saat digulir.
- Hover hanya mengubah warna atau garis.
- Animasi antarmuka menghormati `prefers-reduced-motion`.
