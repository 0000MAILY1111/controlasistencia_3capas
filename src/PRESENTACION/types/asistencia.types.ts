export interface IClase {
    id: number;
    materia: string;
    fecha: string;
}

export interface IAsistencia {
    nombreEstudiante: string;
    fechaRegistro: string;
    horaRegistro: string;
    nombreClase: string;
    qrVerificado: string;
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