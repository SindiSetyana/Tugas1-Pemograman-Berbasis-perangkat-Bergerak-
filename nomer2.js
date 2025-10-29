"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readlineSync = require("readline-sync");
// Meminta input NIM dari pengguna
var nim = readlineSync.question("Masukkan NIM Anda : ");
// 1. Ambil 2 digit terakhir NIM untuk nilai Awal (a)
// slice(-2) mengambil dua karakter terakhir dari string NIM.
var startValueStr = nim.slice(-2);
var a = parseInt(startValueStr, 10);
// 2. Ambil digit ke-3 dari belakang untuk Beda (step) (b)
// slice(-3) mengambil tiga karakter terakhir: [digit3, digit2, digit1]
// [0] mengambil karakter pada indeks 0 dari string 3-digit tersebut (yaitu digit ke-3 dari belakang).
var thirdLastDigitStr = nim.slice(-3, -2);
var stepDigit = parseInt(thirdLastDigitStr, 10);
// Tambahkan 1 ke digit ke-3 dari belakang sesuai contoh
var b = stepDigit + 1;
// Jumlah suku yang akan dicetak
var numTerms = 10;
var currentTerm = a;
var arithmeticSeries = "";
console.log("\nNIM : ".concat(nim));
console.log("Angka 2 digit terakhir : ".concat(a));
console.log("Digit ke-3 dari belakang : ".concat(stepDigit));
console.log("Beda step (Digit ke-3 yaitu ".concat(thirdLastDigitStr, " + 1) : ").concat(b, " Step\n"));
// 3. Hitung dan Cetak Deret Aritmatika
// Deret aritmatika: U_n = a + (n - 1) * b
for (var n = 1; n <= numTerms; n++) {
    // Rumus deret: suku = a + (n - 1) * b
    currentTerm = a + (n - 1) * b;
    // Tambahkan suku ke string hasil
    arithmeticSeries += currentTerm.toString();
    // Tambahkan koma dan spasi, kecuali untuk suku terakhir
    if (n < numTerms) {
        arithmeticSeries += ", ";
    }
}
console.log("--- Deret Aritmatika ".concat(numTerms, " Angka Pertama ---"));
console.log(arithmeticSeries);
