export interface WorldContent {
  n: string
  name: string
  tagline: string
  size: string
  title: string
  body: string
  fact: string
  question: string
}

/** Teks ditulis sendiri, angka dibulatkan dari NASA/ESA; semua bersifat perkiraan. */
export const CONTENT: WorldContent[] = [
  {
    n: '00',
    name: 'Tata Surya',
    tagline: 'Satu bintang, delapan planet, miliaran batu.',
    size: '≈ 100 AU (heliopause ≈ 120 AU)',
    title: 'Rumah kita, dilihat dari luar',
    body: 'Matahari menampung lebih dari 99% massa seluruh Tata Surya. Delapan planet mengorbitnya, diselingi sabuk asteroid antara Mars dan Jupiter. Pada gambar ini ukuran planet dan jarak orbit disederhanakan agar tetap terlihat.',
    fact: 'Cahaya Matahari butuh sekitar 8 menit 20 detik untuk sampai ke Bumi, dan lebih dari 4 jam untuk sampai ke Neptunus.',
    question: 'Seberapa jauh tepi Tata Surya sebenarnya?',
  },
  {
    n: '01',
    name: 'Ruang Antar Bintang',
    tagline: 'Jarak terdekat pun diukur dalam tahun.',
    size: '≈ 20 tahun cahaya',
    title: 'Gelembung kecil di lautan gas tipis',
    body: 'Angin Matahari meniup gelembung bernama heliosfer. Di luarnya, bintang tetangga terdekat, Proxima Centauri, berada sekitar 4,2 tahun cahaya. Jarak bintang di gambar dipetakan tidak linear supaya semuanya muat.',
    fact: 'Dengan kecepatan Voyager 1 (sekitar 17 km/s), perjalanan ke bintang tetangga terdekat memakan puluhan ribu tahun.',
    question: 'Berapa banyak bintang yang mengorbit Bima Sakti?',
  },
  {
    n: '02',
    name: 'Bima Sakti',
    tagline: 'Ratusan miliar matahari dalam satu cakram.',
    size: '≈ 100.000 tahun cahaya',
    title: 'Galaksi spiral berpalang',
    body: 'Bima Sakti berisi sekitar 100 sampai 400 miliar bintang. Matahari berada di lengan kecil yang disebut Lengan Orion, sekitar 26.000 tahun cahaya dari pusat. Titik di pusat adalah lubang hitam supermasif Sagittarius A*.',
    fact: 'Satu kali putaran Matahari mengelilingi pusat galaksi memakan sekitar 230 juta tahun.',
    question: 'Apakah galaksi lain mirip dengan galaksi kita?',
  },
  {
    n: '03',
    name: 'Gugus Galaksi',
    tagline: 'Galaksi berkumpul seperti kota.',
    size: '≈ 500 juta tahun cahaya',
    title: 'Dari Local Group ke Laniakea',
    body: 'Bima Sakti dan Andromeda memimpin Local Group, kumpulan puluhan galaksi. Local Group termasuk anggota Supergugus Laniakea yang berisi sekitar 100.000 galaksi, semuanya mengalir menuju daerah bernama Great Attractor.',
    fact: 'Andromeda mendekati kita sekitar 110 km/s dan diperkirakan bertabrakan dengan Bima Sakti dalam beberapa miliar tahun.',
    question: 'Apa yang ada di antara kumpulan galaksi?',
  },
  {
    n: '04',
    name: 'Alam Semesta Teramati',
    tagline: 'Sejauh cahaya sempat sampai.',
    size: '≈ 93 miliar tahun cahaya',
    title: 'Jaring kosmik dan cahaya tertua',
    body: 'Galaksi tersusun dalam filamen dengan rongga raksasa di antaranya. Di batas pandangan kita, cahaya tertua yang bisa dilihat dikenal sebagai latar gelombang mikro kosmik, dilepas sekitar 380.000 tahun setelah Big Bang.',
    fact: 'Perkiraan jumlah galaksi di alam semesta teramati mencapai ratusan miliar sampai sekitar dua triliun, tergantung metode hitungnya.',
    question: 'Mau kembali ke rumah?',
  },
]
