import { Request, Response, NextFunction } from 'express';
import { ErrorNegocio } from '../../negocio/exceptions/ErrorNegocio';
import { ErrorValidacion } from '../../negocio/exceptions/ErrorValidacion';

export class ManejadorErrores {
    public static manejarError(
        error: Error,
        req: Request,
        res: Response,
        next: NextFunction
    ): void {
        console.error('❌ Error capturado:', {
            mensaje: error.message,
            stack: error.stack,
            url: req.originalUrl,
            metodo: req.method,
            timestamp: new Date().toISOString()
        });

        // Error de validación de negocio
        if (error instanceof ErrorValidacion) {
            res.status(400).json({
                error: 'Error de validación',
                mensaje: error.message,
                detalles: error.errores,
                timestamp: new Date().toISOString()
            });
            return;
        }

        // Error de lógica de negocio
        if (error instanceof ErrorNegocio) {
            res.status(422).json({
                error: 'Error de negocio',
                mensaje: error.message,
                codigo: error.codigo,
                timestamp: new Date().toISOString()
            });
            return;
        }

        // Error interno del servidor
        res.status(500).json({
            error: 'Error interno del servidor',
            mensaje: 'Ha ocurrido un error inesperado',
            timestamp: new Date().toISOString(),
            ...(process.env.NODE_ENV === 'development' && { 
                detalleError: error.message,
                stack: error.stack
            })
        });
    }

    public static manejarRutaNoEncontrada(
        req: Request,
        res: Response,
        next: NextFunction
    ): void {
        const esRutaAPI = req.path.startsWith('/api');
        
        if (esRutaAPI) {
            res.status(404).json({
                error: 'Ruta no encontrada',
                mensaje: `La ruta ${req.method} ${req.path} no existe`,
                timestamp: new Date().toISOString(),
                rutasDisponibles: [
                    '/api/v1/materias',
                    '/api/v1/docentes',
                    '/api/v1/estudiantes',
                    '/api/v1/clases',
                    '/api/v1/asistencia'
                ]
            });
        } else {
            res.status(404).sendFile(
                path.join(__dirname, '../views/errors/404.html')
            );
        }
    }
}