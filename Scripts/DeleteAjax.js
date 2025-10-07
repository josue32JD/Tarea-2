$(document).ready(function () {
    $('#btnEliminar').click(function () {
        var id = $(this).data('id');

        if (!confirm('¿Seguro que deseas eliminar esta tarea?')) {
            return;
        }

        $.ajax({
            url: '/Estudiantes/Delete/' + id, 
            type: 'POST',
            success: function (response) {
                if (response.success) {
                    //  mensaje de éxito sin recargar la página
                    mostrarMensaje(response.mensaje, true);
                } else {
                    mostrarMensaje(response.mensaje, false);
                }
            },
            error: function (xhr, status, error) {
                mostrarMensaje('Error al eliminar: ' + error, false);
            }
        });
    });


    //cambiar o no 
    // Función para mostrar mensajes bonitos sin recargar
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
});
