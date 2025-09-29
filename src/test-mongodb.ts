import { ConexionMongoDB } from './DATOS/ConexionMongoDB';
import { MateriaDatoMongoDB } from './DATOS/infrastructure/MateriaDatoMongoDB';

async function probarConexionMongoDB() {
    console.log('🧪 Iniciando prueba de conexión a MongoDB...\n');

    try {
        // Probar conexión
        await ConexionMongoDB.conectar();
        console.log('✅ Conexión a MongoDB exitosa\n');

        // Probar operaciones CRUD básicas
        const materiaDato = new MateriaDatoMongoDB();

        // Crear una materia de prueba
        console.log('📝 Creando materia de prueba...');
        const nuevaMateria = await materiaDato.crear('Matemáticas - Prueba');
        console.log('✅ Materia creada:', nuevaMateria);

        // Obtener todas las materias
        console.log('\n📋 Obteniendo todas las materias...');
        const todasLasMaterias = await materiaDato.obtenerTodos();
        console.log('✅ Materias encontradas:', todasLasMaterias.length);
        todasLasMaterias.forEach(materia => {
            console.log(`   - ${materia.nombre} (ID: ${materia.id})`);
        });

        // Obtener materia por ID
        console.log('\n🔍 Obteniendo materia por ID...');
        const materiaPorId = await materiaDato.obtenerPorId(nuevaMateria.id);
        console.log('✅ Materia encontrada:', materiaPorId);

        // Actualizar materia
        console.log('\n✏️ Actualizando materia...');
        const materiaActualizada = await materiaDato.actualizar(nuevaMateria.id, 'Matemáticas Avanzadas - Actualizada');
        console.log('✅ Materia actualizada:', materiaActualizada);

        // Eliminar materia de prueba
        console.log('\n🗑️ Eliminando materia de prueba...');
        const eliminada = await materiaDato.eliminar(nuevaMateria.id);
        console.log('✅ Materia eliminada:', eliminada);

        console.log('\n🎉 ¡Todas las pruebas pasaron exitosamente!');

    } catch (error) {
        console.error('❌ Error durante las pruebas:', error);
    } finally {
        // Cerrar conexión
        await ConexionMongoDB.desconectar();
        console.log('\n🔌 Conexión cerrada');
        process.exit(0);
    }
}

// Ejecutar pruebas
probarConexionMongoDB();
