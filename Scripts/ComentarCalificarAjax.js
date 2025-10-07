$(document).ready(function () {

    $('#formComentar').submit(function (e) {
        e.preventDefault();

        if (!window.validarComentarioYCalificacion()) {
            return;
        }

        var comentario = $('#textoComentario').val().trim();
        var calificacion = parseFloat($('#calificacion').val());
        var idTarea = $('#formComentar').data('idtarea');

        $.ajax({
            url: '/Estudiantes/ComentarCalificar',
            type: 'POST',
            data: {
                idTarea: idTarea,
                textoComentario: comentario,
                calificacion: calificacion
            },
            success: function (response) {
                if (response.success) {
                    $('#listaComentarios').prepend(
                        '<div><strong>' + response.usuario + '</strong> (' +
                        new Date().toLocaleString() + '): ' + comentario + '</div>'
                    );
                    $('#promedio').text(response.calificacionPromedio);
                    $('#textoComentario').val('');
                    $('#calificacion').val('');
                    mostrarMensaje(response.mensaje, true);
                } else {
                    mostrarMensaje(response.mensaje, false);
                }
            },
            error: function (xhr, status, error) {
                alert('Error: ' + error);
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
