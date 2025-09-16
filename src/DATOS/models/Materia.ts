export class Materia extends EntidadBase {
    public nombreMateria: string;
    public numeroCreditos: number;
    public estado: EstadoMateria;

    constructor(
        id: number,
        nombreMateria: string,
        numeroCreditos: number,
        estado: EstadoMateria = EstadoMateria.ACTIVO
    ) {
        super(id);
        this.nombreMateria = nombreMateria;
        this.numeroCreditos = numeroCreditos;
        this.estado = estado;
    }
}