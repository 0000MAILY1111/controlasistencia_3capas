import { Pool } from 'pg';
import { Materia } from '../Materia';
import { IMateriaDato } from './IMateriaDato';
import { connectDB } from '../../config/database/db';

export class MateriaDatoPostgres implements IMateriaDato {
    private static pool: Pool | null = null;

    private async getPool(): Promise<Pool> {
        if (!MateriaDatoPostgres.pool) {
            MateriaDatoPostgres.pool = await connectDB();
        }
        return MateriaDatoPostgres.pool;
    }

    async obtenerTodos(): Promise<Materia[]> {
        try {
            const pool = await this.getPool();
            const query = `
                SELECT id, nombre, descripcion, creditos, grupo_id as grupoId
                FROM materias 
                ORDER BY nombre ASC
            `;
            const result = await pool.query(query);
            
            return result.rows.map(row => new Materia(
                row.id,
                row.nombre,
            ));
        } catch (error) {
            console.error('Error en MateriaDatoPostgres.obtenerTodos:', error);
            throw new Error('Error al obtener las materias de la base de datos');
        }
    }

    async obtenerPorId(id: number): Promise<Materia | null> {
        try {
            const pool = await this.getPool();
            const query = `
                SELECT id, nombre, descripcion, creditos, grupo_id as grupoId
                FROM materias 
                WHERE id = $1
            `;
            const result = await pool.query(query, [id]);
            
            if (result.rows.length === 0) {
                return null;
            }

            const row = result.rows[0];
            return new Materia(
                row.id,
                row.nombre,
                
            );
        } catch (error) {
            console.error('Error en MateriaDatoPostgres.obtenerPorId:', error);
            throw new Error('Error al obtener la materia de la base de datos');
        }
    }

    async crear(datos: { 
        nombre: string; 
        descripcion?: string; 
        creditos: number; 
        grupoId: number; 
    }): Promise<Materia> {
        try {
            const pool = await this.getPool();
            const query = `
                INSERT INTO materias (nombre, descripcion, creditos, grupo_id)
                VALUES ($1, $2, $3, $4)
                RETURNING id, nombre, descripcion, creditos, grupo_id as grupoId
            `;
            const values = [
                datos.nombre,
                datos.descripcion || '',
                datos.creditos,
                datos.grupoId
            ];
            
            const result = await pool.query(query, values);
            const row = result.rows[0];
            
            return new Materia(
                row.id,
                row.nombre,
                
            );
        } catch (error) {
            console.error('Error en MateriaDatoPostgres.crear:', error);
            if (error.code === '23505') { 
                throw new Error('Ya existe una materia con ese nombre');
            }
            throw new Error('Error al crear la materia en la base de datos');
        }
    }

    async actualizar(id: number, datos: { 
        nombre?: string; 
        descripcion?: string; 
        creditos?: number; 
        grupoId?: number; 
    }): Promise<Materia | null> {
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

            if (datos.creditos !== undefined) {
                setClauses.push(`creditos = $${paramCount}`);
                values.push(datos.creditos);
                paramCount++;
            }

            if (datos.grupoId !== undefined) {
                setClauses.push(`grupo_id = $${paramCount}`);
                values.push(datos.grupoId);
                paramCount++;
            }

            if (setClauses.length === 0) {
                return this.obtenerPorId(id);
            }

            values.push(id);
            const query = `
                UPDATE materias 
                SET ${setClauses.join(', ')}
                WHERE id = $${paramCount}
                RETURNING id, nombre, descripcion, creditos, grupo_id as grupoId
            `;

            const result = await pool.query(query, values);
            
            if (result.rows.length === 0) {
                return null;
            }

            const row = result.rows[0];
            return new Materia(
                row.id,
                row.nombre,
                
            );
        } catch (error) {
            console.error('Error en MateriaDatoPostgres.actualizar:', error);
            if (error.code === '23505') { 
                throw new Error('Ya existe una materia con ese nombre');
            }
            throw new Error('Error al actualizar la materia en la base de datos');
        }
    }

    async eliminar(id: number): Promise<boolean> {
        try {
            const pool = await this.getPool();
            const query = 'DELETE FROM materias WHERE id = $1';
            const result = await pool.query(query, [id]);
            
            return result.rowCount > 0;
        } catch (error) {
            console.error('Error en MateriaDatoPostgres.eliminar:', error);
            throw new Error('Error al eliminar la materia de la base de datos');
        }
    }

    async obtenerPorGrupo(grupoId: number): Promise<Materia[]> {
        try {
            const pool = await this.getPool();
            const query = `
                SELECT id, nombre, descripcion, creditos, grupo_id as grupoId
                FROM materias 
                WHERE grupo_id = $1
                ORDER BY nombre ASC
            `;
            const result = await pool.query(query, [grupoId]);
            
            return result.rows.map(row => new Materia(
                row.id,
                row.nombre,
              
            ));
        } catch (error) {
            console.error('Error en MateriaDatoPostgres.obtenerPorGrupo:', error);
            throw new Error('Error al obtener las materias del grupo de la base de datos');
        }
    }

    async buscarPorNombre(nombre: string): Promise<Materia[]> {
        try {
            const pool = await this.getPool();
            const query = `
                SELECT id, nombre, descripcion, creditos, grupo_id as grupoId
                FROM materias 
                WHERE nombre ILIKE $1
                ORDER BY nombre ASC
            `;
            const result = await pool.query(query, [`%${nombre}%`]);
            
            return result.rows.map(row => new Materia(
                row.id,
                row.nombre,
                
            ));
        } catch (error) {
            console.error('Error en MateriaDatoPostgres.buscarPorNombre:', error);
            throw new Error('Error al buscar materias en la base de datos');
        }
    }
}