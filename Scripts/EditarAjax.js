$(document).ready(function () {
    $('#formEditar').submit(function (e) {
        e.preventDefault();

        if (!window.ValidarEditar()) {
            return;
        }

        var id = $('#IdTarea').val();
        var datos = {
            id: id,
            titulo: $('#Titulo').val(),
            descripcion: $('#Descripcion').val(),
            lenguajes: $('#Lenguajes').val(),
            urlRepo: $('#UrlRopo').val(),
            categoria: $('#Categorias').val()
        };

        $.ajax({
            url: '/Estudiantes/Edit/' + id,
            type: 'POST',
            data: datos,
            success: function (response) {
                if (response.success) {
                    mostrarMensaje(response.mensaje, true);
                } else {
                    mostrarMensaje(response.mensaje, false);;
                }
            },
            error: function (xhr, status, error) {
                mostrarMensaje('danger', 'Error al actualizar: ' + error);
            }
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
});


