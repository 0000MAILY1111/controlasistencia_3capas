import { Pool } from 'pg';
import { Grupo } from '../Grupo';
import { IGrupoDato } from './IGrupoDato';
import { connectDB } from '../../config/database/db';

export class GrupoDatoPostgres implements IGrupoDato {
    private static pool: Pool | null = null;

    private async getPool(): Promise<Pool> {
        if (!GrupoDatoPostgres.pool) {
            GrupoDatoPostgres.pool = await connectDB();
        }
        return GrupoDatoPostgres.pool;
    }

    async obtenerTodos(): Promise<Grupo[]> {
        try {
            const pool = await this.getPool();
            const query = `
                SELECT id, nombre, descripcion, sigla
                FROM grupos 
                ORDER BY nombre ASC
            `;
            const result = await pool.query(query);
            
            return result.rows.map(row => new Grupo(
                row.id,
                row.nombre,
                row.descripcion || '',
                row.sigla || ''
            ));
        } catch (error) {
            console.error('Error en GrupoDatoPostgres.obtenerTodos:', error);
            throw new Error('Error al obtener los grupos de la base de datos');
        }
    }

    async obtenerPorId(id: number): Promise<Grupo | null> {
        try {
            const pool = await this.getPool();
            const query = `
                SELECT id, nombre, descripcion, sigla
                FROM grupos 
                WHERE id = $1
            `;
            const result = await pool.query(query, [id]);
            
            if (result.rows.length === 0) {
                return null;
            }

            const row = result.rows[0];
            return new Grupo(
                row.id,
                row.nombre,
                row.descripcion || '',
                row.sigla || ''
            );
        } catch (error) {
            console.error('Error en GrupoDatoPostgres.obtenerPorId:', error);
            throw new Error('Error al obtener el grupo de la base de datos');
        }
    }

    async crear(datos: Omit<Grupo, 'id'>): Promise<Grupo> {
        try {
            const pool = await this.getPool();
            const query = `
                INSERT INTO grupos (nombre, descripcion, sigla)
                VALUES ($1, $2, $3)
                RETURNING id, nombre, descripcion, sigla
            `;
            const values = [
                datos.nombre,
                datos.descripcion || '',
                datos.sigla || ''
            ];
            
            const result = await pool.query(query, values);
            const row = result.rows[0];
            
            return new Grupo(
                row.id,
                row.nombre,
                row.descripcion || '',
                row.sigla || ''
            );
        } catch (error) {
            console.error('Error en GrupoDatoPostgres.crear:', error);
            if (error.code === '23505') { // Unique constraint violation
                throw new Error('Ya existe un grupo con ese nombre o sigla');
            }
            throw new Error('Error al crear el grupo en la base de datos');
        }
    }

    async actualizar(id: number, datos: Partial<Omit<Grupo, 'id'>>): Promise<Grupo | null> {
        try {
            const pool = await this.getPool();
            const setClauses: string[] = [];
            const values: any[] = [];
            let paramCount = 1;

            if (datos.nombre !== undefined) {
                setClauses.push(`nombre = $${paramCount}`);
                values.push(datos.nombre);
                paramCount++;
            }

            if (datos.descripcion !== undefined) {
                setClauses.push(`descripcion = $${paramCount}`);
                values.push(datos.descripcion);
                paramCount++;
            }

            if (datos.sigla !== undefined) {
                setClauses.push(`sigla = $${paramCount}`);
                values.push(datos.sigla);
                paramCount++;
            }

            if (setClauses.length === 0) {
                return this.obtenerPorId(id);
            }

            values.push(id);
            const query = `
                UPDATE grupos 
                SET ${setClauses.join(', ')}
                WHERE id = $${paramCount}
                RETURNING id, nombre, descripcion, sigla
            `;

            const result = await pool.query(query, values);
            
            if (result.rows.length === 0) {
                return null;
            }

            const row = result.rows[0];
            return new Grupo(
                row.id,
                row.nombre,
                row.descripcion || '',
                row.sigla || ''
            );
        } catch (error) {
            console.error('Error en GrupoDatoPostgres.actualizar:', error);
            if (error.code === '23505') { // Unique constraint violation
                throw new Error('Ya existe un grupo con ese nombre o sigla');
            }
            throw new Error('Error al actualizar el grupo en la base de datos');
        }
    }

    async eliminar(id: number): Promise<boolean> {
        try {
            const pool = await this.getPool();
            const query = 'DELETE FROM grupos WHERE id = $1';
            const result = await pool.query(query, [id]);
            
            return result.rowCount > 0;
        } catch (error) {
            console.error('Error en GrupoDatoPostgres.eliminar:', error);
            throw new Error('Error al eliminar el grupo de la base de datos');
        }
    }
}