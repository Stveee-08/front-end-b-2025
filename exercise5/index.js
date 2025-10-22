import { ambilDataUser } from './ambilDataUser.js';

ambilDataUser();

//1. Mengapa kita butuh .json() setelah fetch()?
//Karena fetch() hanya mengembalikan response stream (raw data). .json() digunakan untuk mengubah response tersebut menjadi JavaScript object yang bisa diolah.

//2.Jika API gagal merespons, bagaimana cara menambahkan error handling?
//Gunakan .catch(error => {...}) pada Promise chaining, atau try...catch kalau pakai async/await.