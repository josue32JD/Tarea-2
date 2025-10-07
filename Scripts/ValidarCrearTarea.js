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

    function validarTituloT() {

        var titulo = $('#TituloTarea').val().trim();

        if (!titulo || titulo.length < 3) {
            muestraError('#TituloTarea', 'El Nombre complero es obligatorio (mínimo 3 caracteres)');
            return false;
        }
        limpiar('#TituloTarea');
        return true;
    }

    function validarDescripcion() {

        var descripcionT = $('#Descripcion').val().trim();

        if (!descripcionT || descripcionT.length < 3) {
            muestraError('#Descripcion', 'La descripción es obligatoria (mínimo 3 caracteres)');
            return false;
        }
        limpiar('#Descripcion');
        return true;
    }

    function validarLenguajes() {

        var lenguaje = $('#Lenguajes').val().trim();

        if (!lenguaje) {
            muestraError('#Lenguajes', 'Debes seleccionar un lenguaje');
            return false;
        }
        limpiar('#Lenguajes');
        return true;
    }

    function validarUrl() {

        var url = $('#UrlRopo').val().trim();

        if (!url) {
            muestraError('#UrlRopo', 'La URL es obligatoria');
            return false;
        }
        limpiar('#UrlRopo');
        return true;
    }

    function validarCategorias() {

        var categoria = $('#Categorias').val().trim();

        if (!categoria) {
            muestraError('#Categorias', 'Debes seleccionar una categoría');
            return false;
        }
        limpiar('#Categorias');
        return true;
    }

    //Eventos en tiempo real
    $('#TituloTarea').blur(validarTituloT).keyup(validarTituloT);
    $('#Descripcion').blur(validarDescripcion).keyup(validarDescripcion);
    $('#Lenguajes').change(validarLenguajes);
    $('#UrlRopo').blur(validarUrl).keyup(validarUrl);
    $('#Categorias').change(validarCategorias);

    //Funcion gloval de validaciones
    window.ValidarTareaCompleta = function () {
        return validarTituloT() && validarDescripcion() && validarLenguajes() &&
            validarUrl() && validarCategorias();
    }
});
