import mongoose from 'mongoose';
import express from 'express'; 
import cors from 'cors';
import dotenv from 'dotenv'; 
import { test } from './backend/controllers/animalitos.controllers.js'; 
import { test2 } from './backend/controllers/dueño.controllers.js';

dotenv.config();
mongoose.connect(process.env.url_bd)
.then(() => console.log('Funciono la base de datos'))
.catch((error) => console.log('No jalo esta madre'));

const app = express();
app.use(cors());

app.listen(4000, () => console.log('Funciona el servidor'));

test();
test2();