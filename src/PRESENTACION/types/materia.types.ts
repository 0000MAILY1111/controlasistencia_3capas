export interface IMateria {
    id: number;
    nombre: string;
    descripcion?: string;
    creditos: number;
    nivel: string;
}

export interface IMateriaForm {
    nombre: string;
    descripcion: string;
    creditos: number;
    nivel: string;
}

export interface IMateriaState {
    materias: IMateria[];
    mensaje: string;
    error: string;
    materiaSeleccionada?: IMateria;
}