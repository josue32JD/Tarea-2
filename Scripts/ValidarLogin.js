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

    function validarUsuario() {

        var Usuario = $('#NombreUsuario').val().trim();

        if (!Usuario || Usuario.length < 2) {
            muestraError('#NombreUsuario', 'Campo obligatorio, mínimo 2 caracteres');
            return false;
        }
        limpiar('#NombreUsuario');
        return true;
    }

    function validarContra() {

        var contra = $('#Contrasena').val().trim();

        if (!contra || contra.length < 2) {
            muestraError('#Contrasena', 'Campo obligatorio, mínimo 2 caracteres');
            return false;
        }
        limpiar('#Contrasena');
        return true;
    }

    //Eventos en tiempo real
    $('#NombreUsuario').blur(validarUsuario).keyup(validarUsuario);
    $('#Contrasena').blur(validarContra).keyup(validarContra);
  
    window.ValidarLoggin = function () {
        //si ambas fuciones son verdaderas retorna true 
        return validarUsuario() && validarContra();
    }
});
