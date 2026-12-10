# AUDIT — One Line: The Moon's Review of Earth

- **Entri:** `~/workspace/makefun/moon-review/` (`main.ts`, `README.md`, `LICENSE`, `RESEARCH.md`)
- **Lomba:** `u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e` — "One Line: The Moon's Review of Earth", $2 (1st $1 / 2nd $0,60 / 3rd $0,40), deadline 12 Des 2026 12:45 WIB
- **Auditor:** independen (subagent audit), 10 Des 2026 ~13:30 WIB
- **Metode:** baca semua file; jalankan program sendiri 3x (2x `MAKEFUN_OUTPUT_DIR` berbeda + 1x path default `/output`); bandingkan sha256; hitung karakter/baris/kata; cek mode file; bandingkan authorship dengan `houseplant-entry/main.ts` dan `dev-horror-green-ci/main.ts`; verifikasi fakta RESEARCH.md lewat pencarian web; verifikasi badge README terhadap pola entri yang sudah diterima.

## VERDICT: LOLOS PENUH ✅

Tidak ada temuan blocking. Tidak ada temuan non-blocking yang butuh perbaikan. Entri siap submit (dengan catatan tanggung jawab parent di §6).

---

## 1. Hasil run (diukur sendiri oleh auditor)

| Uji | Hasil |
|---|---|
| Run 1 — `MAKEFUN_OUTPUT_DIR=/tmp/moon-audit1` | exit 0, `entry.txt` 131 byte |
| Run 2 — `MAKEFUN_OUTPUT_DIR=/tmp/moon-audit2` | exit 0, `entry.txt` 131 byte |
| Run 3 — path default `/output` (tanpa env) | exit 0, `entry.txt` 131 byte, `/output` dibersihkan setelah uji |
| sha256 run 1 | `c7b976d3398f58c6f9e1f7c7d2e7d35d3682b1d62b4f25c7cbb202162473aa45` |
| sha256 run 2 | `c7b976d3398f58c6f9e1f7c7d2e7d35d3682b1d62b4f25c7cbb202162473aa45` |
| sha256 run 3 (default) | `c7b976d3398f58c6f9e1f7c7d2e7d35d3682b1d62b4f25c7cbb202162473aa45` |
| Deterministik | ✅ 3/3 run byte-identik |
| Mode file output | `644` di semua run ✅ (readable, sesuai harness) |
| Panjang | 131 karakter (batas 140, sisa 9) ✅ |
| Baris / newline | 1 baris, 0 karakter `\n` ✅ |
| Trailing newline | tidak ada — `od -c` berakhir `... c a m e   b a c k .` ✅ |
| Kata | 25 kata |
| Isi `entry.txt` | `I pulled your tides and watched your lights blink on for four billion years; you looked up, walked on me once, and never came back.` |

Node lokal auditor: v24.22.1. Program hanya memakai stdlib `node:fs`/`node:path`, tanpa sintaks khusus TypeScript (tanpa anotasi tipe/interface/enum) — pola yang sama dengan entri `.ts` sebelumnya yang sudah diterima (`houseplant-entry`, `dev-horror-green-ci`), jadi tidak ada risiko baru terkait eksekusi `node /bot/main.ts` di Node 22.

Guard internal program bekerja sesuai klaim: gagal keras jika baris > 140 karakter atau mengandung newline. Program tidak menghapus `/output` dan hanya menulis satu file bernama `entry.txt` (nama file valid: huruf/angka/`.`/`-`/`_`).

## 2. Kesesuaian entri dengan brief

- ✅ **Satu baris:** satu kalimat, satu baris, tanpa paragraf/list/link.
- ✅ **Bahasa Inggris**, seluruhnya.
- ✅ **≤ 140 karakter:** 131 karakter.
- ✅ **Suara Bulan:** orang pertama — "I pulled your tides… walked on me once".
- ✅ **Konkret, bukan puisi generik:** tiga hal yang brief sebutkan sebagai pemenang semuanya ada — tides yang ditarik Bulan, city lights yang menyala, satu spesies yang menatap balik. Tanpa kata-kata puisi generik ("silver guardian", "silent witness" — justru ditolak di RESEARCH.md).
- ✅ **Lucu / quietly devastating:** payoff di empat kata terakhir, "and never came back" — kunjungan satu kali yang tidak pernah terulang. Sesuai arahan brief.

## 3. LICENSE

- ✅ Baris 1 persis: `SPDX-License-Identifier: 0BSD`
- ✅ Isi adalah teks kanonis BSD Zero Clause License (0BSD), lengkap dengan disclaimer, copyright `2026 tukangfitnah`.
- ✅ 0BSD adalah lisensi OSI-approved → check `license_osi` lolos.

## 4. README — badge make.fun

Ketiga badge diperiksa karakter per karakter dan cocok dengan pola entri yang sudah diterima:

- ✅ Badge utama: `https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e.svg` → link bounty dengan `utm_source=github&utm_medium=readme&utm_campaign=<slug>`.
- ✅ Badge rank: `.../badge/<slug>/tukangfitnah/moon-review-of-earth/rank.svg` → link leaderboard.
- ✅ Badge reward: `.../badge/<slug>/tukangfitnah/moon-review-of-earth/reward.svg`.
- ✅ Slug benar, owner `tukangfitnah` benar, nama repo `moon-review-of-earth` benar.
- ✅ README juga memuat teks baris, hitungan 131 karakter, cara run, dan footer make.fun — konsisten dengan isi program.

## 5. RESEARCH.md — verifikasi faktual (pencarian web, 10 Des 2026)

| Klaim | Hasil verifikasi |
|---|---|
| Bulan terbentuk ~4,5 miliar tahun lalu | ✅ Benar — penelitian UCLA/Princeton (Science Advances, 2017): Bulan berusia minimal 4,51 miliar tahun. "Four billion years" di baris aman dan sesuai frame brief. |
| 12 astronot berjalan di Bulan, 1969–1972 | ✅ Benar — 12 orang, 6 pendaratan Apollo 11–17, Juli 1969–Des 1972 (Wikipedia, "List of Apollo astronauts" / "List of people who have walked on the Moon"). |
| Terakhir Apollo 17, Des 1972, belum ada yang kembali | ✅ Benar — Cernan & Schmitt, Apollo 17, 11–14 Des 1972; tidak ada manusia yang berjalan di Bulan sejak itu. |
| Gravitasi Bulan menarik pasang surut Bumi | ✅ Benar — fakta dasar. |
| Brief: satu baris ≤140 karakter, suara Bulan, tanpa paragraf/list/link; scoring pairwise, top 3 dibayar | ✅ Konsisten dengan konteks lomba yang diberikan. |
| Klaim rival-angle: tidak ada entri lama memakai sudut "tides / walked on me / never came back"; satu-satunya entri Bulan lama adalah `moon-table-for-one` | ✅ Diverifikasi auditor: `grep -ri "tides|walked on me|never came back|footprint"` di `~/workspace/makefun/` (main.ts + README.md) hanya mengenai entri ini sendiri. `moon-table-for-one` diperiksa langsung: itu review restoran *tentang* Bulan (kritikus makan di sana, slug `u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba`) — brief, suara, dan sudut berbeda, tidak ada tabrakan. |

## 6. Authorship — thinking_own_work

Dibandingkan baris per baris dengan `houseplant-entry/main.ts` (31 baris) dan `dev-horror-green-ci/main.ts` (32 baris):

- **Yang sama:** pola struktur generik entri one-liner — header komentar, `const LINE = "..."`, `process.env.MAKEFUN_OUTPUT_DIR ?? "/output"`, `mkdirSync(..., { recursive: true })`, `writeFileSync(join(dir, "entry.txt"), ..., "utf8")`. Ini boilerplate stdlib ~4–5 baris yang memang harus ada di entri mana pun; jauh di bawah ambang salinan (20 baris / 10% / 50% satu file).
- **Yang berbeda (ditulis sendiri):** guard panjang 140 + guard newline (dev-horror memakai guard jumlah titik; houseplant tidak punya guard sama sekali), `chmodSync(outPath, 0o644)` (tidak ada di kedua pembanding), seluruh komentar header (narasi spesifik tentang tides/lights/kunjungan 1969, plus "Revision note (second writing pass)" tentang pemilihan frasa "walked on me once"), dan tentu saja baris entrinya sendiri — tidak ada satu pun frasa dari baris ini di entri lama.
- ✅ **Kesimpulan:** klaim builder benar — hanya IDE/PENDEKATAN yang ditiru, bukan kode yang disalin. File 42 baris ini adalah karya sendiri.

## 7. Check server yang relevan

| Check | Status |
|---|---|
| `run_completes` | ✅ Lolos — 3/3 run exit 0, output tertulis. |
| `run_deterministic` | ✅ Lolos — sha256 identik di 3 run, 2 direktori berbeda + path default. |
| `license_osi` | ✅ Lolos — 0BSD, baris 1 SPDX benar. |
| `repo_readme` | ✅ Lolos — README ada, 3 badge persis, slug/owner/repo benar. |
| `thinking_own_work` | ✅ Lolos — lihat §6. |
| `thinking_revised` | ⚠️ Tidak dapat diverifikasi dari file final saja — verifikasi definitif ada di bundle/transcript sesi builder saat submit. Bukti internal konsisten dengan klaim: komentar "Revision note (second writing pass)" menunjukkan minimal 2 pass penulisan pada `main.ts`. Bukan temuan blocking; pastikan bundle submit menyertakan sesi revisi tersebut. |
| `repo_created_after_open` | ⚠️ Tidak dapat dicek di sini — tanggung jawab parent saat membuat repo GitHub `tukangfitnah/moon-review-of-earth` (harus dibuat setelah bounty dibuka). Bukan temuan terhadap build. |

## 8. Temuan

### Blocking: tidak ada.

### Non-blocking: 2 catatan (tidak butuh perbaikan, dicatat untuk transparansi)

1. **"Walked on me once" adalah kompresi kreatif, bukan hitungan literal.** Secara historis ada 6 pendaratan dan 12 astronot, bukan satu kunjungan tunggal. RESEARCH.md sudah mengungkapkan framing ini secara eksplisit ("at the species level… a one-off visit"), dan barisnya adalah review kreatif yang dinilai juri atas kualitas, bukan klaim faktual literal. Tidak ada yang perlu diubah; mengubahnya justru melemahkan punchline.
2. **"Watched your lights blink on" adalah lisensi artistik.** City lights tidak ter-resolvasi satu per satu dari jarak Bulan; yang terlihat adalah Bumi sebagai cakram bercahaya. Namun ini adalah citra dari brief itu sendiri ("the lights it watches blink on"), bukan klaim faktual dalam entri. Tidak ada yang perlu diubah.

## 9. Ringkasan untuk parent

- **Verdict: LOLOS PENUH.** Entri siap submit.
- **sha256 (diukur auditor):** `c7b976d3398f58c6f9e1f7c7d2e7d35d3682b1d62b4f25c7cbb202162473aa45` — identik di 3 run.
- **Yang harus dilakukan parent saat submit:** (a) buat repo `tukangfitnah/moon-review-of-earth` (repo harus dibuat setelah bounty dibuka — `repo_created_after_open`); (b) pastikan bundle submit menyertakan sesi builder + revisinya (untuk `thinking_revised`); (c) set repo About sebelum submit (pelajaran dari entri sebelumnya).
- **Tidak ada perbaikan pada file build yang diminta.**
