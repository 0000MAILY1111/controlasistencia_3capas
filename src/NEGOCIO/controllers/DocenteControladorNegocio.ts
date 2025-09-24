

export class DocenteControladorNegocio {
    // Implementación del controlador de negocio para docentes
    public asignarClase(docenteId: number, claseId: number): void {
        console.log(`Docente ${docenteId} asignado a la clase ${claseId}`);
    }
    public obtenerClasesAsignadas(docenteId: number): number[] {
        console.log(`Obteniendo clases asignadas para el docente ${docenteId}`);
        return [101, 102, 103]; // Ejemplo de IDs de clases
    }



}




