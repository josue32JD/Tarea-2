$(document).ready(function () {

    $('#FormularioRegistro').submit(function (e) {
        e.preventDefault();

        if (!window.ValidarUsuarioCompleto()) {
            return;
        }

        var usuario = {
            NombreCompleto: $('#NombreCompleto').val(),
            NombreUsuario: $('#NombreUsuario').val(),
            Contrasena: $('#Contrasena').val()
        };

         // Se envian los datos al servidor mediante Ajax
        $.ajax({
            url: '/Usuarios/Create', // URL del controlador
            type: 'POST', // Tipo de petición
            data: usuario, // Datos enviados
            success: function (response) {
                // si el registro fue exitoso muestra el mensaje
                if (response.success) {
                    mostrarMensaje(response.mensaje, true);
                    window.location.href = response.redirectUrl;
                    $('#FormularioRegistro')[0].reset(); // Limpiar formulario
                } else {
                    mostrarMensaje(response.mensaje, false);
                }
            },
            error: function (err) {
                alert("Error al registrar usuario: " + err.statusText);
            }
        });
    });
});


// Metodo que funciona para mostrar un mensaje dinámico en la interfaz
function mostrarMensaje(texto, exito) {

    // Variable que ayuda a determinar el tipo de alerta (éxito o error)
    var tipo = exito ? 'alert-success' : 'alert-danger';

    // Eliminar mensaje previo (si existe)
    $('.alert').remove();

      // Crear un nuevo mensaje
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