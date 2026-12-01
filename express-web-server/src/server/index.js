// mengimpor dotenv dan menjalankan konfigurasinya
import 'dotenv/config';

import express from 'express';
import routes from '../routes/index.js';
import ErrorHandler from '../middlewares/error.js';
//Agar response API konsisten, di error-handling middleware kita menggunakan arrow function response yang akan kita tulis di utils.
// Oleh karena itu, buatlah berkas baru bernama response.js di direktori utils.
const app = express();

app.use(express.json());
app.use(routes);
app.use(ErrorHandler);

export default app;
// Kode tersebut untuk menyiapkan server Express agar bisa menerima data JSON dan mengatur alamat (endpoint) API secara rapi dan terpisah.