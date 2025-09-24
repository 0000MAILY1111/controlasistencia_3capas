import { IAsistencia, IClase, IEstudiante } from '../types/asistencia.types';


interface IAsistenciaViewProps {
    asistencias: IAsistencia[];
    clases: IClase[];
    estudiantes: IEstudiante[];
    onRegistrarAsistencia: (estudianteId: number, claseId: number) => Promise<void>;
    onCargarAsistencias: (claseId: number) => Promise<void>;
    error?: string;
    mensaje?: string;
}

export class AsistenciaView {
    constructor(private props: IAsistenciaViewProps) {}
    render() {
        console.log("Renderizando vista de asistencias");
    }
}