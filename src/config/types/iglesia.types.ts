export interface IEntity {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
}

export interface IMiembro extends IEntity {
    nombre: string;
    email: string;
    telefono: string;
    fechaIngreso: Date;
    activo: boolean;
    ministerioId?: string;
}

export interface IEvento extends IEntity {
    nombre: string;
    email: string;
    telefono: string;
    lugar: string;
    fechaVisita: Date;
    interes: boolean;
    seguimiento: boolean;
    tipoEventoId: string;
    ministerioId?: string;
}

export interface ITipoEvento extends IEntity {
    nombre: string;
    descripcion?: string;
}

export interface IVisitante extends IEntity {
    nombre: string;
    email: string;
    telefono: string;
    fechaVisita: Date;
    interes: boolean;
    seguimiento: boolean;
    eventoId?: string;
    referidoPor?: string;
}

export interface IMinisterio extends IEntity {
    nombre: string;
    cargo: string;
    areaMinisterial: string;
    telefono: string;
    email: string;
    estado: boolean;
}

export interface IMembresia extends IEntity {
    nombre: string;
    descripcion?: string;
    fechaCreacion: Date;
    activo: boolean;
}

export interface IMiembroEvento {
    idMiembro: string;
    idEvento: string;
    fechaIngreso: Date;
    activo: boolean;
}

export interface IEstadisticas {
    totalMiembros: number;
    totalVisitantes: number;
    totalEventos: number;
    totalMinisterios: number;
    eventosActivos: number;
    visitantesRecientes: number;
    miembrosPorFecha: Record<string, number>;
    eventosPorTipo: Record<string, number>;
}

export type NivelInteres = 'alto' | 'medio' | 'bajo';
export type EstadoEvento = 'programado' | 'en_curso' | 'finalizado' | 'cancelado';
export type TipoSeguimiento = 'llamada' | 'visita' | 'email' | 'whatsapp';
