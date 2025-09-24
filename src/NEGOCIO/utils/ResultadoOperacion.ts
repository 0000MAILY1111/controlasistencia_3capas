/**
 * Clase genérica para representar el resultado de una operación
 * Incluye información sobre si la operación fue exitosa, los datos y un mensaje descriptivo
 */
export class ResultadoOperacion<T> {
    public readonly exito: boolean;
    public readonly datos: T;
    public readonly mensaje: string;
    public readonly codigoError?: string;
    public readonly detallesError?: any;

    constructor(
        exito: boolean,
        datos: T,
        mensaje: string,
        codigoError?: string,
        detallesError?: any
    ) {
        this.exito = exito;
        this.datos = datos;
        this.mensaje = mensaje;
        this.codigoError = codigoError;
        this.detallesError = detallesError;
    }

    /**
     * Método estático para crear un resultado exitoso
     */
    static exitoso<T>(datos: T, mensaje: string = 'Operación completada exitosamente'): ResultadoOperacion<T> {
        return new ResultadoOperacion(true, datos, mensaje);
    }

    /**
     * Método estático para crear un resultado de error
     */
    static error<T>(
        datos: T, 
        mensaje: string, 
        codigoError?: string, 
        detallesError?: any
    ): ResultadoOperacion<T> {
        return new ResultadoOperacion(false, datos, mensaje, codigoError, detallesError);
    }

    /**
     * Método para verificar si el resultado es exitoso
     */
    esExitoso(): boolean {
        return this.exito;
    }

    /**
     * Método para verificar si el resultado es un error
     */
    esError(): boolean {
        return !this.exito;
    }

    /**
     * Método para obtener los datos si la operación fue exitosa
     * Lanza una excepción si la operación falló
     */
    obtenerDatos(): T {
        if (!this.exito) {
            throw new Error(`No se pueden obtener datos de una operación fallida: ${this.mensaje}`);
        }
        return this.datos;
    }

    /**
     * Método para obtener los datos de forma segura
     * Retorna undefined si la operación falló
     */
    obtenerDatosSeguro(): T | undefined {
        return this.exito ? this.datos : undefined;
    }

    /**
     * Método para transformar los datos usando una función
     */
    mapear<U>(fn: (datos: T) => U): ResultadoOperacion<U> {
        if (this.exito) {
            try {
                const datosMapeados = fn(this.datos);
                return ResultadoOperacion.exitoso(datosMapeados, this.mensaje);
            } catch (error) {
                return ResultadoOperacion.error(
                    undefined as any,
                    'Error al mapear los datos',
                    'MAPPING_ERROR',
                    error
                );
            }
        } else {
            return ResultadoOperacion.error(
                undefined as any,
                this.mensaje,
                this.codigoError,
                this.detallesError
            );
        }
    }

    /**
     * Método para encadenar operaciones
     */
    encadenar<U>(fn: (datos: T) => ResultadoOperacion<U>): ResultadoOperacion<U> {
        if (this.exito) {
            try {
                return fn(this.datos);
            } catch (error) {
                return ResultadoOperacion.error(
                    undefined as any,
                    'Error al encadenar operación',
                    'CHAINING_ERROR',
                    error
                );
            }
        } else {
            return ResultadoOperacion.error(
                undefined as any,
                this.mensaje,
                this.codigoError,
                this.detallesError
            );
        }
    }

    /**
     * Método para convertir el resultado a un objeto JSON
     */
    toJSON(): object {
        return {
            exito: this.exito,
            datos: this.datos,
            mensaje: this.mensaje,
            codigoError: this.codigoError,
            detallesError: this.detallesError
        };
    }

    /**
     * Método para obtener una representación string del resultado
     */
    toString(): string {
        const estado = this.exito ? 'ÉXITO' : 'ERROR';
        let resultado = `[${estado}] ${this.mensaje}`;
        
        if (this.codigoError) {
            resultado += ` (Código: ${this.codigoError})`;
        }
        
        return resultado;
    }
}