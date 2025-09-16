export class RepositorioMateria implements IRepositorioMateria {
    private conexionDB: any; // PostgreSQL connection

    constructor(conexionDB: any) {
        this.conexionDB = conexionDB;
    }

    async obtenerTodos(): Promise<Materia[]> {
        const consulta = 'SELECT * FROM materia WHERE estado = $1';
        const resultado = await this.conexionDB.query(consulta, [EstadoMateria.ACTIVO]);
        return resultado.rows.map(this.mapearAEntidad);
    }

    async obtenerPorId(id: number): Promise<Materia | null> {
        const consulta = 'SELECT * FROM materia WHERE materia_id = $1';
        const resultado = await this.conexionDB.query(consulta, [id]);
        return resultado.rows.length > 0 ? this.mapearAEntidad(resultado.rows[0]) : null;
    }

    async crear(materia: Omit<Materia, 'id' | 'fechaCreacion' | 'fechaActualizacion'>): Promise<Materia> {
        const consulta = `
            INSERT INTO materia (nombre_materia, numero_creditos, estado)
            VALUES ($1, $2, $3) RETURNING *
        `;
        const resultado = await this.conexionDB.query(consulta, [
            materia.nombreMateria,
            materia.numeroCreditos,
            materia.estado
        ]);
        return this.mapearAEntidad(resultado.rows[0]);
    }

    async actualizar(id: number, materia: Partial<Materia>): Promise<Materia | null> {
        const consulta = `
            UPDATE materia 
            SET nombre_materia = $1, numero_creditos = $2, estado = $3, fecha_actualizacion = NOW()
            WHERE materia_id = $4 RETURNING *
        `;
        const resultado = await this.conexionDB.query(consulta, [
            materia.nombreMateria,
            materia.numeroCreditos,
            materia.estado,
            id
        ]);
        return resultado.rows.length > 0 ? this.mapearAEntidad(resultado.rows[0]) : null;
    }

    async eliminar(id: number): Promise<boolean> {
        const consulta = 'UPDATE materia SET estado = $1 WHERE materia_id = $2';
        const resultado = await this.conexionDB.query(consulta, [EstadoMateria.INACTIVO, id]);
        return resultado.rowCount > 0;
    }

    async buscarPorNombre(nombre: string): Promise<Materia[]> {
        const consulta = 'SELECT * FROM materia WHERE nombre_materia ILIKE $1';
        const resultado = await this.conexionDB.query(consulta, [`%${nombre}%`]);
        return resultado.rows.map(this.mapearAEntidad);
    }

    async obtenerPorEstado(estado: EstadoMateria): Promise<Materia[]> {
        const consulta = 'SELECT * FROM materia WHERE estado = $1';
        const resultado = await this.conexionDB.query(consulta, [estado]);
        return resultado.rows.map(this.mapearAEntidad);
    }

    private mapearAEntidad(fila: any): Materia {
        return new Materia(
            fila.materia_id,
            fila.nombre_materia,
            fila.numero_creditos,
            fila.estado
        );
    }
}
