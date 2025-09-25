import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/database/db';
import { corsConfig } from './config/cors';
import cors from 'cors';
import path from 'path';
import { RutasAPI } from './PRESENTACION/routes/RutasAPI';

dotenv.config(); 
connectDB(); 
const app = express();  
app.use(cors(corsConfig));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configurar rutas de la API
const rutasAPI = new RutasAPI();
app.use('/api', rutasAPI.getRutas());
// Servir archivos estáticos desde la carpeta 'public'  //esto es para el frontend
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.static(path.join(__dirname, 'views/resources')));

const PORT: number = parseInt(process.env.PORT || '4000', 10);
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

// Rutas 

// Ruta para la página principal - Control de Asistencia
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Ruta para la gestión de asistencias
app.get('/asistencia', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/asistencia.html'));
});

// Ruta para la gestión de clases
app.get('/clases', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/clases.html'));
});

// Ruta para la gestión de materias
app.get('/materias', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/materia.html'));
});

// Ruta para usuarios/estudiantes
app.get('/users', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/estudiantes.html'));
});

// Ruta alternativa para estudiantes
app.get('/estudiantes', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/estudiantes.html'));
});

// Ruta para reportes/eventos
app.get('/events', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Ruta para eventos/reportes
app.get('/events', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/resources'));
});

// Ruta para visitantes/invitados
app.get('/visitors', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/resources'));
});

// Ruta para login/autenticación
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/resources'));
});

export default app;