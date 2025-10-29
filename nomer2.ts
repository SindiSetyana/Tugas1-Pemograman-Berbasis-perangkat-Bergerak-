import * as readlineSync from 'readline-sync';

// Meminta input NIM dari pengguna
const nim: string = readlineSync.question("Masukkan NIM Anda : ");

// 1. Ambil 2 digit terakhir NIM untuk nilai Awal (a)
// slice(-2) mengambil dua karakter terakhir dari string NIM.
const startValueStr: string = nim.slice(-2);
const a: number = parseInt(startValueStr, 10);

// 2. Ambil digit ke-3 dari belakang untuk Beda (step) (b)
// slice(-3) mengambil tiga karakter terakhir: [digit3, digit2, digit1]
// [0] mengambil karakter pada indeks 0 dari string 3-digit tersebut (yaitu digit ke-3 dari belakang).
const thirdLastDigitStr: string = nim.slice(-3, -2); 
let stepDigit: number = parseInt(thirdLastDigitStr, 10);

// Tambahkan 1 ke digit ke-3 dari belakang sesuai contoh
const b: number = stepDigit + 1;

// Jumlah suku yang akan dicetak
const numTerms: number = 10;
let currentTerm: number = a;
let arithmeticSeries: string = "";

console.log(`\nNIM : ${nim}`);
console.log(`Angka 2 digit terakhir : ${a}`);
console.log(`Digit ke-3 dari belakang : ${stepDigit}`);
console.log(`Beda step (Digit ke-3 yaitu ${thirdLastDigitStr} + 1) : ${b} Step\n`);

// 3. Hitung dan Cetak Deret Aritmatika
// Deret aritmatika: U_n = a + (n - 1) * b

for (let n: number = 1; n <= numTerms; n++) {
    // Rumus deret: suku = a + (n - 1) * b
    currentTerm = a + (n - 1) * b;
    // Tambahkan suku ke string hasil
    arithmeticSeries += currentTerm.toString();

    // Tambahkan koma dan spasi, kecuali untuk suku terakhir
    if (n < numTerms) {
        arithmeticSeries += ", ";
    }
}

console.log(`--- Deret Aritmatika ${numTerms} Angka Pertama ---`);
console.log(arithmeticSeries);

