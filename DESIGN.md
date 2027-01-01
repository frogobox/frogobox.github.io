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

- **Marcellus** (`.display`): judul dan nama. Hanya satu ketebalan; jangan ditebalkan.
- **Hanken Grotesk**: isi, tombol, label, formulir.
- Angka `1` dan `0` pada Marcellus mirip huruf `I` dan `O`. Judul atau kutipan yang memuat angka penting memakai Hanken Grotesk.
- Skala: `.display-xl` (hero, CTA), `.display-lg` (judul bagian), `.display-md` (judul butir).
- Tanpa label kecil huruf kapital di atas judul bagian.
- Jangan memakai karakter em dash.

## 3. Emblem

Logo katak dipakai sebagai mask CSS (`.emblem`), sehingga bisa memakai warna apa pun. Versi besar (`.emblem-relief`) hanya muncul di hero dan CTA; cahayanya mengikuti kursor di hero.

## 4. Bentuk dan tata letak

- Sudut `2px` untuk tombol dan kontrol. Ikon aplikasi mempertahankan sudut khas Android.
- Isi tidak dibungkus kartu. Pemisahnya adalah ruang, garis tipis, dan pergantian latar.
- Portofolio mengikuti jenis karyanya: situs web sebagai gambar besar, aplikasi sebagai ikon, sumber terbuka sebagai daftar.
- Lebar isi diatur `.shell`, jarak bagian diatur `.section-padding`.

## 5. Gerak

- Judul hero muncul sekali saat halaman dibuka; bagian lain muncul sekali saat digulir.
- Hover hanya mengubah warna atau garis.
- `prefers-reduced-motion` dihormati, termasuk tidak memuat film hero.
