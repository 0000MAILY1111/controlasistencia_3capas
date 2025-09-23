
import { Pool } from 'pg';

export class ConexionPostgres {
    private static instancia: Pool;

    static obtener(): Pool {
        if (!this.instancia) {
            this.instancia = new Pool({
                host: 'localhost',
                port: 5432,
                database: 'control_asistencia',
                user: 'postgres',
                password: 'password'
            });
        }
        return this.instancia;
    }
}