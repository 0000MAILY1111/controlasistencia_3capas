export class ValidadorAsistencia {
    public validarRegistroAsistencia(estudianteId: number, claseId: number): boolean {
        if (!estudianteId || !claseId) {
            return false;
        }
        
        if (typeof estudianteId !== 'number' || typeof claseId !== 'number') {
            return false;
        }

        if (estudianteId <= 0 || claseId <= 0) {
            return false;
        }

        return true;
    }
}