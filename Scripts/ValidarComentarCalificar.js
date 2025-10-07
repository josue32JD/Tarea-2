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

    //Validaciones

    function ValidarComentario() {
        var comentario = $('#textoComentario').val().trim();

        if (comentario.length < 3) {
            muestraError('#textoComentario','El comentario debe tener al menos 3 caracteres.');
            return false;
        }
        limpiar('#textoComentario');
        return true;
    };

    function ValidarCalificacion() {
        var calificacion = parseFloat($('#calificacion').val());

        if (isNaN(calificacion) || calificacion < 1 || calificacion > 5) {
            muestraError('#calificacion','Ingresa una calificación válida entre 1 y 5.');
            return false;
        }
        limpiar('#calificacion');
        return true;
    }

    //Eventos en tiempo real
    $('#textoComentario').blur(ValidarComentario).keyup(ValidarComentario);
    $('#calificacion').blur(ValidarCalificacion).keyup(ValidarCalificacion);


    //Funcion gloval de validaciones
    window.validarComentarioYCalificacion = function () {
        return ValidarComentario() && ValidarCalificacion();
    }
});
