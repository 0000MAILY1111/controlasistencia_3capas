import { ServicioGrupo } from '../src/NEGOCIO/services/ServicioGrupo';

async function probarServicioGrupo() {
    console.log('🧪 Iniciando pruebas del ServicioGrupo...\n');
    
    const servicioGrupo = new ServicioGrupo();

    try {
        // Prueba 1: Crear un grupo
        console.log('📝 Prueba 1: Creando grupo...');
        const resultadoCreacion = await servicioGrupo.crearGrupo({
            nombre: 'Grupo A - Mañana',
            descripcion: 'Grupo de estudiantes del turno mañana',
            sigla: 'GA-M'
        });

        if (resultadoCreacion.exito) {
            console.log('✅ Grupo creado exitosamente:', resultadoCreacion.datos);
        } else {
            console.log('❌ Error al crear grupo:', resultadoCreacion.mensaje);
        }

        // Prueba 2: Obtener todos los grupos
        console.log('\n📋 Prueba 2: Obteniendo todos los grupos...');
        const resultadoObtener = await servicioGrupo.obtenerTodosLosGrupos();
        
        if (resultadoObtener.exito) {
            console.log('✅ Grupos obtenidos:', resultadoObtener.datos?.length || 0, 'grupos encontrados');
            resultadoObtener.datos?.forEach(grupo => {
                console.log(`   - ${grupo.nombre} (${grupo.sigla}): ${grupo.descripcion}`);
            });
        } else {
            console.log('❌ Error al obtener grupos:', resultadoObtener.mensaje);
        }

        // Prueba 3: Crear otro grupo con solo nombre
        console.log('\n📝 Prueba 3: Creando grupo solo con nombre...');
        const resultadoCreacion2 = await servicioGrupo.crearGrupo({
            nombre: 'Grupo B Tarde'
        });

        if (resultadoCreacion2.exito) {
            console.log('✅ Segundo grupo creado exitosamente:', resultadoCreacion2.datos);
        } else {
            console.log('❌ Error al crear segundo grupo:', resultadoCreacion2.mensaje);
        }

        // Prueba 4: Buscar grupos
        console.log('\n🔍 Prueba 4: Buscando grupos con "Grupo"...');
        const resultadoBusqueda = await servicioGrupo.buscarGruposPorNombre('Grupo');
        
        if (resultadoBusqueda.exito) {
            console.log('✅ Búsqueda completada:', resultadoBusqueda.datos?.length || 0, 'grupos encontrados');
        } else {
            console.log('❌ Error en búsqueda:', resultadoBusqueda.mensaje);
        }

    } catch (error) {
        console.error('💥 Error durante las pruebas:', error);
    }

    console.log('\n🏁 Pruebas completadas');
}

// Ejecutar las pruebas
probarServicioGrupo().catch(console.error);