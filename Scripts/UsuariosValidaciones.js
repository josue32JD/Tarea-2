$(document).ready(function () {

    function muestraError(input, mensaje) {

        $(input).addClass('is-invalid');

        if ($(input).next('.error-msg').length === 0) {
            $(input).after('<span class="error-msg text-danger">' + mensaje + '</span>');
        } else {
            $(input).next('.error-msg').text(mensaje);
        }
    }

    function limpiar(input) {
        $(input).removeClass('is-invalid');
        $(input).next('.error-msg').remove();
    }

    //Validaciones generales

    function validarNombreC() {

        var NombreCompleto = $('#NombreCompleto').val().trim();

        if (!NombreCompleto || NombreCompleto.length < 3) {
            muestraError('#NombreCompleto', 'El Nombre completo es obligatorio');
            return false;
        }
        limpiar('#NombreCompleto');
        return true;
    }

    function validarUsuario() {

        var NombreUsuario = $('#NombreUsuario').val().trim();

        if (!NombreUsuario || NombreUsuario.length < 3) {
            muestraError('#NombreUsuario', 'El nombre de usuario es obligatorio');
            return false;
        }
        limpiar('#NombreUsuario');
        return true;
    }

    function validarContrasena() {

        var Contrasena = $('#Contrasena').val().trim();

        if (!Contrasena) {
            muestraError('#Contrasena', 'Contraseña obligatoria');
            return false;
        }
        limpiar('#Contrasena');
        return true;
    }

    //Eventos en tiempo real
    $('#NombreCompleto').blur(validarNombreC).keyup(validarNombreC);
    $('#NombreUsuario').blur(validarUsuario).keyup(validarUsuario);
    $('#Contrasena').blur(validarContrasena).keyup(validarContrasena);
  
    //Funcion gloval de validaciones
    window.ValidarUsuarioCompleto = function () {
        return validarNombreC() && validarUsuario() && validarContrasena();
    }
});
