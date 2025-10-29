"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readlineSync = require("readline-sync");
// Meminta input NIM dari pengguna
var nim = readlineSync.question("Masukkan NIM Anda: ");
// Ambil digit terakhir NIM dan ubah ke angka
var lastDigitStr = nim.slice(-1);
var triangleHeight = parseInt(lastDigitStr, 10);
console.log("\nNIM : ".concat(nim));
console.log("Tinggi Segitiga : ".concat(triangleHeight, "\n"));
if (triangleHeight === 0) {
    console.log("Tinggi segitiga harus lebih dari 0 untuk mencetak pola.");
}
else {
    console.log("--- Pola Segitiga Angka (Tinggi ".concat(triangleHeight, ") ---"));
    // Loop luar (Baris)
    for (var i = 1; i <= triangleHeight; i++) {
        var row = "";
        // Loop dalam (Angka pada Baris)
        for (var j = 1; j <= i; j++) {
            row += j.toString();
            // Tambahkan spasi kecuali angka terakhir
            if (j < i) {
                row += " ";
            }
        }
        console.log(row);
    }
}
