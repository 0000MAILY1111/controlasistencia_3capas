export interface IMateria {
    id: number;
    nombre: string;
}

export interface IClase {
    id: number;
    nombre: string;
    materia: IMateria;
    fecha: Date;
    horaInicio: string;
    horaFin: string;
}

export interface IAsistencia {
    id: number;
    estudianteId: number;
    claseId: number;
    fecha: Date;
    estado: 'Presente' | 'Ausente';
}

export interface IEstudiante {
    id: number;
    nombre: string;
    apellido: string;
    codigo: string;
    email: string;
}

export interface IRegistroAsistencia {
    codigoQR: string;
    claseId: number;
}

export interface IRespuestaAsistencia {
    exito: boolean;
    datos?: IAsistencia[];
    mensaje?: string;
}