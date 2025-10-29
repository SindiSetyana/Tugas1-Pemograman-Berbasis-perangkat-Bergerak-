import * as readlineSync from 'readline-sync';

/**
 * Memeriksa apakah suatu angka adalah bilangan prima.
 * @param num Angka yang akan diuji.
 * @returns true jika num adalah bilangan prima, false jika tidak.
 */
function isPrime(num: number): boolean {
    // Bilangan kurang dari atau sama dengan 1 BUKAN prima.
    if (num <= 1) {
        return false;
    }
    // Bilangan 2 dan 3 adalah prima.
    if (num <= 3) {
        return true;
    }
    // Bilangan genap selain 2 BUKAN prima.
    if (num % 2 === 0 || num % 3 === 0) {
        return false;
    }
    
    // Pengecekan hanya perlu dilakukan hingga akar kuadrat (sqrt) dari num.
    // Iterasi dimulai dari 5, dengan langkah 6 (i, i+2) untuk efisiensi (6k +/- 1 optimization).
    for (let i = 5; i * i <= num; i = i + 6) {
        if (num % i === 0 || num % (i + 2) === 0) {
            return false;
        }
    }
    
    return true;
}

// Input dan Penentuan Batas Akhir 

const nim: string = readlineSync.question("Masukkan NIM Anda : ");

// 1. Ambil 2 digit terakhir NIM
const lastTwoDigitsStr: string = nim.slice(-2);
const lastTwoDigits: number = parseInt(lastTwoDigitsStr, 10);

// 2. Tentukan Batas Akhir Pencarian
// Batas Akhir = (2 digit terakhir NIM) + 10
const upperBound: number = lastTwoDigits + 10;
let primeNumbers: number[] = []; // Array untuk menyimpan bilangan prima

console.log(`\nNIM : ${nim}`);
console.log(`Angka 2 Digit Terakhir : ${lastTwoDigits}`);
console.log(`Batas Akhir Pencarian (Batas = ${lastTwoDigits} + 10) : ${upperBound}\n`);

// --- Bagian 3: Pencarian dan Pencetakan Bilangan Prima ---

console.log(`--- Bilangan Prima dari 1 sampai ${upperBound} ---`);

// Loop untuk menguji setiap angka dari 1 hingga batas akhir
for (let n: number = 1; n <= upperBound; n++) {
    if (isPrime(n)) {
        primeNumbers.push(n);
    }
}

// Mencetak semua bilangan prima dalam format string terpisah koma
console.log(primeNumbers.join(", "));
