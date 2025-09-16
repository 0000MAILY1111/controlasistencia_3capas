import { Router } from 'express';
import path from 'path';

export class RutasViews {
    private router: Router;

    constructor() {
        this.router = Router();
        this.configurarRutasViews();
    }

    private configurarRutasViews(): void {
        const rutaViews = path.join(__dirname, '../../views');

        // Rutas principales del sistema
        this.router.get('/materias', (req, res) => {
            res.sendFile(path.join(rutaViews, 'materias.html'));
        });

        this.router.get('/docentes', (req, res) => {
            res.sendFile(path.join(rutaViews, 'docentes.html'));
        });

        this.router.get('/estudiantes', (req, res) => {
            res.sendFile(path.join(rutaViews, 'estudiantes.html'));
        });

        this.router.get('/clases', (req, res) => {
            res.sendFile(path.join(rutaViews, 'clases.html'));
        });

        this.router.get('/asistencia', (req, res) => {
            res.sendFile(path.join(rutaViews, 'asistencia.html'));
        });

        this.router.get('/reportes', (req, res) => {
            res.sendFile(path.join(rutaViews, 'reportes.html'));
        });

        this.router.get('/login', (req, res) => {
            res.sendFile(path.join(rutaViews, 'auth/login.html'));
        });

        // Ruta para escaneo QR
        this.router.get('/escanear-qr', (req, res) => {
            res.sendFile(path.join(rutaViews, 'asistencia/escanear-qr.html'));
        });
    }

    public obtenerRouter(): Router {
        return this.router;
    }
}