export class Docente   {
    public codigo: number;
    public nombre: string;
    public correo: string;

    constructor(
        codigo: number,
        nombre: string,
        correo: string
    ) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.correo = correo;
    }
  
}