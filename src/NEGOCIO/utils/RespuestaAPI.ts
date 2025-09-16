export class RespuestaAPI<T> {
    public readonly codigoEstado: number;
    public readonly datos?: T;
    public readonly mensaje?: string;
    public readonly errores?: string[];

    private constructor(codigoEstado: number, datos?: T, mensaje?: string, errores?: string[]) {
        this.codigoEstado = codigoEstado;
        this.datos = datos;
        this.mensaje = mensaje;
        this.errores = errores;
    }

    static ok<T>(datos: T, mensaje?: string): RespuestaAPI<T> {
        return new RespuestaAPI(200, datos, mensaje);
    }

    static created<T>(datos: T, mensaje?: string): RespuestaAPI<T> {
        return new RespuestaAPI(201, datos, mensaje);
    }

    static badRequest<T>(errores: string[]): RespuestaAPI<T> {
        return new RespuestaAPI(400, undefined, 'Solicitud inválida', errores);
    }

    static internalError<T>(error: string): RespuestaAPI<T> {
        return new RespuestaAPI(500, undefined, 'Error interno del servidor', [error]);
    }
}
