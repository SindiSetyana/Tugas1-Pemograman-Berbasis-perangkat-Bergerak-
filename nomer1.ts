import * as readlineSync from 'readline-sync';

// Meminta input NIM dari pengguna
const nim: string = readlineSync.question("Masukkan NIM Anda: ");

// Ambil digit terakhir NIM dan ubah ke angka
const lastDigitStr: string = nim.slice(-1);
const triangleHeight: number = parseInt(lastDigitStr, 10);

console.log(`\nNIM : ${nim}`);
console.log(`Tinggi Segitiga : ${triangleHeight}\n`);

if (triangleHeight === 0) {
    console.log("Tinggi segitiga harus lebih dari 0 untuk mencetak pola.");
} else {
    console.log(`--- Pola Segitiga Angka (Tinggi ${triangleHeight}) ---`);
    
    // Loop luar (Baris)
    for (let i: number = 1; i <= triangleHeight; i++) {
        let row: string = "";

        // Loop dalam (Angka pada Baris)
        for (let j: number = 1; j <= i; j++) {
            row += j.toString();
            
            // Tambahkan spasi kecuali angka terakhir
            if (j < i) {
                row += " ";
            }
        }
        console.log(row);
    }
}
