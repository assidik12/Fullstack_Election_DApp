# Sample Hardhat Project

Proyek ini adalah contoh proyek Hardhat untuk keperluan belajar

## Installation 👨‍💻

- download repository ini di local laptop dengan : `git clone https://github.com/0xVishal/hardhat-project.git`
- Install dependencies : `npm install`

## Usage 🐈‍⬛

- jalankan node : `npx hardhat node --hostname 127.0.0.1 --port 8545`

- deploy smart contract : `npx hardhat run scripts/block_vote/Deploy.js --network localhost`

- tambah candidate (hanya panitia pemilu): `npx hardhat run scripts/block_vote/addCandidate.js --network localhost`

- voting candidate : `npx hardhat run scripts/block_vote/vote.js --network localhost`

- lihat list semua kandidat : `npx hardhat run scripts/block_vote/getAllCandidate.js --network localhost`

- register user : `npx hardhat run scripts/block_vote/registerUser.js --network localhost`

## Notes 🙌

- pastikan sudah menginstall extensi metamask pada browser kalian
- jalankan node dan deploy smart contract terlebih dahulu
- akun metamask yang digunakan untuk deploy smart contract dalam jaringan local

## Contributing✍️

- Fork proyek ini
- Buat branch fitur (`git checkout -b fitur/fiturKeren`)
- Commit perubahan (`git commit -m 'Tambahkan fitur keren'`)
- Push ke branch (`git push origin fitur/fiturKeren`)
- Buka pull request
