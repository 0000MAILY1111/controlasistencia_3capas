import { Request, Response, NextFunction } from 'express';

export class ManejadorErrores {
    public static manejarError(error: Error, req: Request, res: Response, next: NextFunction): void {
        console.error('Error:', error);

        // Determinar tipo de error y enviar respuesta apropiada
        if (error.name === 'ValidationError') {
            res.status(400).json({
                error: 'Error de validación',
                mensaje: error.message
            });
            return;
        }

        if (error.name === 'NotFoundError') {
            res.status(404).json({
                error: 'Recurso no encontrado',
                mensaje: error.message
            });
            return;
        }

        // Error por defecto
        res.status(500).json({
            error: 'Error interno del servidor',
            mensaje: 'Ha ocurrido un error inesperado'
        });
    }

    public static asyncHandler(fn: Function) {
        return (req: Request, res: Response, next: NextFunction) => {
            Promise.resolve(fn(req, res, next)).catch(next);
        };
    }
}