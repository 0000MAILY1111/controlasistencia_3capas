export class ResultadoOperacion<T> {
    public readonly fueExitoso: boolean;
    public readonly datos?: T;
    public readonly error?: string;
    public readonly mensaje?: string;

    private constructor(fueExitoso: boolean, datos?: T, error?: string, mensaje?: string) {
        this.fueExitoso = fueExitoso;
        this.datos = datos;
        this.error = error;
        this.mensaje = mensaje;
    }

    static exitoso<T>(datos: T, mensaje?: string): ResultadoOperacion<T> {
        return new ResultadoOperacion(true, datos, undefined, mensaje);
    }

    static error<T>(error: string): ResultadoOperacion<T> {
        return new ResultadoOperacion<T>(false, undefined, error);
    }
}