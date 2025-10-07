$(document).ready(function () {

    // Carga los datos guardados temporalmente en localStorage

    // Variable se recuperan los datos de la tarea que estaba siendo escrita por el usuario
    var tareaGuardada = localStorage.getItem('tareaTemp');
    if (tareaGuardada) {
        tareaGuardada = JSON.parse(tareaGuardada);
        $('#TituloTarea').val(tareaGuardada.TituloTarea);
        $('#Descripcion').val(tareaGuardada.Descripcion);
        $('#Lenguajes').val(tareaGuardada.Lenguajes);
        $('#UrlRopo').val(tareaGuardada.UrlRopo);
        $('#Categorias').val(tareaGuardada.Categorias);
    }

    // Guardar datos en localStorage al escribir
    // Metodo que funciona para guardar datos temporalmente mientras el usuario escribe

    // Variable que ayuda a mantener los valores actuales de los inputs en localStorage
    $('#TituloTarea, #Descripcion, #Lenguajes, #UrlRopo, #Categorias').on('input', function () {
        var tareaTemp = {
            TituloTarea: $('#TituloTarea').val(),
            Descripcion: $('#Descripcion').val(),
            Lenguajes: $('#Lenguajes').val(),
            UrlRopo: $('#UrlRopo').val(),
            Categorias: $('#Categorias').val()
        };
        localStorage.setItem('tareaTemp', JSON.stringify(tareaTemp));
    });

    $('#CrearTarea').submit(function (e) {

        e.preventDefault();

        // Validaciones
        if (!window.ValidarTareaCompleta()) {
            return;
        }

        // Preparar datos a enviar: exceto estudiantes ya que se asigna del lado del servidor
        var datosTarea = {
            TituloTarea: $('#TituloTarea').val(),
            Descripcion: $('#Descripcion').val(),
            Lenguajes: $('#Lenguajes').val(),
            UrlRopo: $('#UrlRopo').val(),
            Categorias: $('#Categorias').val()
        };

        // Enviar por Ajax
        $.ajax({
            url: '/Estudiantes/Create',
            type: 'POST',
            data: datosTarea,
            success: function (response) {
                if (response.success) {
                    $('#CrearTarea')[0].reset();
                    localStorage.removeItem('tareaTemp'); 
                    mostrarMensaje(response.mensaje, true);
                } else {
                    mostrarMensaje(response.mensaje, false);
                }
            },
            error: function (xhr, status, error) {
                alert('Error al enviar la tarea: ' + error);
            }
        });
    });
});

function mostrarMensaje(texto, exito) {
    var tipo = exito ? 'alert-success' : 'alert-danger';

    // Eliminar mensaje previo (si existe)
    $('.alert').remove();

    // Crear nuevo mensaje
    var alerta = $('<div class="alert ' + tipo + ' text-center mt-3" role="alert"></div>')
        .text(texto)
        .hide()
        .appendTo('.card')
        .fadeIn(300)
        .delay(2000)
        .fadeOut(600, function () {
            $(this).remove();
        });
}