$(document).ready(function () {
  
    var usuario = window.usuarioActual; // Se optiene el usuario loguado

    if (!usuario) {
        return;
    }

    // Guarda los filtros seleccionados por el usuario
    // Se mantienen los datos persistentes los filtros tipo y lenguaje en localStorage
    function guardarFiltros() {

        if (!usuario) {
            return;
        }
      
        var filtros = {
            tipo: $('#filtroTipo').val(),
            lenguaje: $('#filtroLenguaje').val()
        };
        localStorage.setItem('filtros_' + usuario, JSON.stringify(filtros));
    }

    // Se cargan los filtros previamente guardados
    // Variable para recuperar filtros al volver a la página
    function cargarFiltros() {

        if (!usuario) {
            return;
        }

        var filtrosGuardados = localStorage.getItem('filtros_' + usuario);
        if (filtrosGuardados) {
            filtrosGuardados = JSON.parse(filtrosGuardados);
            $('#filtroTipo').val(filtrosGuardados.tipo);
            $('#filtroLenguaje').val(filtrosGuardados.lenguaje);
        }
    }

    // Metodo que funciona para agregar una tarea al historial de tareas recientes
    // Variable que ayuda a limitar y evitar duplicados en el historial de tareas
    function agregarTareaReciente(tarea) {

        if (!usuario) {
            return;
        } 

        var tareas = JSON.parse(localStorage.getItem('tareasRecientes_' + usuario) || '[]');

        // Evitar duplicados
        tareas = tareas.filter(t => t.Id !== tarea.Id);

        // Agregar al inicio
        tareas.unshift(tarea);

        // Limitar a 5 tareas
        if (tareas.length > 5) {
            tareas = tareas.slice(0, 5);
        } 

        localStorage.setItem('tareasRecientes_' + usuario, JSON.stringify(tareas));
        mostrarTareasRecientes();
    }

    function mostrarTareasRecientes() {
        if (!usuario) {
            return;
        } 
        //Se obtene las tareas recientes guardadas para el usuario actual
        // Variable que ayuda a cargar el historial de últimas tareas vistas desde localStorage
        var tareas = JSON.parse(localStorage.getItem('tareasRecientes_' + usuario) || '[]');
        var $lista = $('#tareasRecientes');
        $lista.empty();

        tareas.forEach(function (t) {
            $lista.append($('<li class="list-group-item"></li>').text(t.TituloTarea));
        });
    }

    //Filtros para hacer el cambio
    $('#filtroTipo, #filtroLenguaje').on('change', function () {
        guardarFiltros();
        aplicarFiltros();
    });

    //Marca la tarea ya vista
    $('.tarea-card').on('click', function () {
        var tarea = {
            Id: $(this).data('id'),
            TituloTarea: $(this).data('titulo')
        };
        agregarTareaReciente(tarea);
    });

    // Este método funciona para mostrar u ocultar filas según los filtros seleccionados
    // Variable que ayuda a mantener la tabla dinámica según tipo y lenguaje
    function aplicarFiltros() {
        var tipo = $('#filtroTipo').val();
        var lenguaje = $('#filtroLenguaje').val();

        $('.tarea-card').each(function () {
            var tareaTipo = $(this).data('tipo');
            var tareaLenguaje = $(this).data('lenguaje');
            var mostrar = true;

            if (tipo && tareaTipo !== tipo) {
                mostrar = false;
            }
            
            if (lenguaje && tareaLenguaje !== lenguaje) {
                mostrar = false;
            } 

            $(this).toggle(mostrar);
        });
    }

    cargarFiltros(); // Cargar filtros previamente guardados
    mostrarTareasRecientes(); // Mostrar historial de tareas vistas
    aplicarFiltros(); // Aplicar filtros actuales a la tabla
});
