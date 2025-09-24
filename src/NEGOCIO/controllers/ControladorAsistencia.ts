import { Request, Response } from 'express';
import { ServicioAsistencia } from '../services/ServicioAsistencia';
import { ServicioNotificacion } from '../services/ServicioNotificacion';
import { ValidadorAsistencia } from '../validators/ValidadorAsistencia';
import { IAsistencia } from '../../PRESENTACION/types/asistencia.types';


///clase del controller para la validacion de asistencia en grupos con servicios de notificacion
export class ControladorAsistencia {
    private servicioAsistencia: ServicioAsistencia;
    private servicioNotificacion: ServicioNotificacion;
    private validador: ValidadorAsistencia;

    constructor() {
        this.servicioAsistencia = new ServicioAsistencia();
        this.servicioNotificacion = new ServicioNotificacion();
        this.validador = new ValidadorAsistencia();
    }

    public registrarAsistencia = async (req: Request, res: Response): Promise<void> => {
        try {
            const { estudianteId, claseId } = req.body;

            // Validar datos
            const datosValidos = this.validador.validarRegistroAsistencia(estudianteId, claseId);
            if (!datosValidos) {
                res.status(400).json({ error: 'Datos de asistencia inválidos' });
                return;
            }

            // Registrar asistencia
            const asistencia = await this.servicioAsistencia.registrarAsistencia(estudianteId, claseId);
            
            // Notificar
            await this.servicioNotificacion.notificarRegistroAsistencia(asistencia);

            res.status(201).json(asistencia);
        } catch (error) {
            console.error('Error al registrar asistencia:', error);
            res.status(500).json({ error: 'Error al registrar asistencia' });
        }
    }

    public obtenerAsistenciasPorClase = async (req: Request, res: Response): Promise<void> => {
        try {
            const claseId = parseInt(req.params.claseId);
            const asistencias = await this.servicioAsistencia.obtenerAsistenciasPorClase(claseId);
            res.json(asistencias);
        } catch (error) {
            console.error('Error al obtener asistencias:', error);
            res.status(500).json({ error: 'Error al obtener asistencias' });
        }
    }

    public obtenerAsistenciasPorEstudiante = async (req: Request, res: Response): Promise<void> => {
        try {
            const estudianteId = parseInt(req.params.estudianteId);
            const asistencias = await this.servicioAsistencia.obtenerAsistenciasPorEstudiante(estudianteId);
            res.json(asistencias);
        } catch (error) {
            console.error('Error al obtener asistencias:', error);
            res.status(500).json({ error: 'Error al obtener asistencias' });
        }
    }
}