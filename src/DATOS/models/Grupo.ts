export class Grupo extends EntidadBase {
    public materiaId: number;
    public nombreGrupo: string;
    public semestre: number;
    public gestion: number;
    public estado: EstadoGrupo;

    constructor(
        id: number,
        materiaId: number,
        nombreGrupo: string,
        semestre: number,
        gestion: number
    ) {
        super(id);
        this.materiaId = materiaId;
        this.nombreGrupo = nombreGrupo;
        this.semestre = semestre;
        this.gestion = gestion;
        this.estado = EstadoGrupo.ACTIVO;
    }
}