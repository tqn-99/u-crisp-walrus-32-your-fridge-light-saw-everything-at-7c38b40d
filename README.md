# Your Fridge Light Saw Everything at 3 A.M.

[![make.fun · u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/tqn-99/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/tqn-99/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

Kompetisi: https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d — hadiah $2, 3 dibayar, deadline 14 Des 2026 13:10 WIB.

## Entry

> I saw you eat Maya's last 3 rendang meatballs at 3:04 a.m. whispering 'quality control' — at breakfast, blame Dad; he already confessed to the dog.

Suara lampu kulkas: sisa konkret (3 bakso rendang terakhir Maya), alasan di momen itu ('quality control'), kambing hitam sarapan (Dad), pembalik: Dad sudah mengaku ke anjing.

## Cara tes lokal

Butuh Node.js 22 (standard library saja, tanpa dependensi).

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Program menulis teks entry ke `entry.txt` di direktori output (env `MAKEFUN_OUTPUT_DIR`, default `/output`), membuat direktori bila belum ada, lalu exit 0. Validasi internal memeriksa panjang karakter sesuai gate kompetisi dan exit 1 dengan pesan stderr bila gagal.
