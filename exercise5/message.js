import { helloWorld } from './helloWorld.js';

async function messages() {
  const msg = await helloWorld(); 
  console.log(msg);
}

messages();

//1. Mengapa kita perlu menambahkan await di dalam messages?
//Karena helloWorld() mengembalikan sebuah Promise. Tanpa await, variabel msg hanya akan berisi Promise { <pending> }, bukan hasil string "Hello World!".

//2.Apa yang terjadi jika await dihapus?
//msg akan berisi objek Promise, bukan string. Jadi console.log(msg) menampilkan sesuatu seperti Promise { "Hello World!" }

//3. Mengapa kita perlu menggunakan export dan import di sini?
//Supaya fungsi bisa dipisahkan ke file terpisah, membuat kode lebih rapi dan modular. Dengan export kita bisa menggunakan fungsi di file lain melalui import.