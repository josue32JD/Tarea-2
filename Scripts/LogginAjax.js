$(document).ready(function () {

    $('#formularioLoggin').submit(function (e) {
        e.preventDefault();

        if (!window.ValidarLoggin()) {
            return;
        }

        var datosUsuario = {
            NombreUsuario: $('#NombreUsuario').val(),
            Contrasena: $('#Contrasena').val(),
        };

        $.ajax({
            url: '/Loggin/Create',
            type: 'POST',
            data: datosUsuario,
            success: function (response) {
                if (response.success) {
                    window.location.href = response.redirectUrl;
                } else {
                    alert(response.mensaje);
                }
            },
            error: function (xhr, status, error) {
                alert('Error al enviar los datos: ' + error);
            }
        });
    });
});
