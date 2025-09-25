import { IAsistencia } from '../../PRESENTACION/types/asistencia.types';

export class ServicioAsistencia {
    constructor() {}

    public async registrarAsistencia(estudianteId: number, claseId: number): Promise<IAsistencia> {
        try {
            const nuevaAsistencia: IAsistencia = {
                id: Date.now(), 
                estudianteId,
                claseId,
                fecha: new Date(),
                estado: 'Presente'
            };
            
            return nuevaAsistencia;
        } catch (error) {
            throw new Error('Error al registrar asistencia');
        }
    }

    public async obtenerAsistenciasPorClase(claseId: number): Promise<IAsistencia[]> {
        try {
            return [];
        } catch (error) {
            throw new Error('Error al obtener asistencias por clase');
        }
    }

    public async obtenerAsistenciasPorEstudiante(estudianteId: number): Promise<IAsistencia[]> {
        try {
            return [];
        } catch (error) {
            throw new Error('Error al obtener asistencias por estudiante');
        }
    }
}