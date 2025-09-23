import * as http from 'http';
import { AsistenciaControllerNegocio } from 'NEGOCIO/controllers/Asistencia_controller_Negocio';
import * as url from 'url';

export class ServidorHTTP {
    constructor(private asistenciaControlador: AsistenciaControllerNegocio) {}

    iniciar(puerto: number) {
        const servidor = http.createServer(async (req, res) => {
            const parsedUrl = url.parse(req.url!, true);
            const ruta = parsedUrl.pathname;
            const metodo = req.method;

            res.setHeader('Content-Type', 'application/json');

            if (ruta === '/asistencia/registrar' && metodo === 'POST') {
                let body = '';
                req.on('data', chunk => body += chunk);
                req.on('end', async () => {
                    const { codigoQR, claseId } = JSON.parse(body);
                    const resultado = await this.asistenciaControlador.registrar(codigoQR, claseId);
                    res.end(JSON.stringify(resultado));
                });
            } else if (ruta?.startsWith('/asistencia/clase/') && metodo === 'GET') {
                const claseId = parseInt(ruta.split('/')[3]);
                const resultado = await this.asistenciaControlador.listarPorClase(claseId);
                res.end(JSON.stringify(resultado));
            } else {
                res.statusCode = 404;
                res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
            }
        });

        servidor.listen(puerto, () => {
            console.log(`Servidor corriendo en puerto ${puerto}`);
        });
    }
}