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

    function validarTitulo() {

        var titulo = $('#Titulo').val().trim();

        if (!titulo || titulo.length < 2) {
            muestraError('#Titulo', 'Campo obligatorio, mínimo 2 caracteres');
            return false;
        }
        limpiar('#Titulo');
        return true;
    }

    function validarDescri() {

        var descrip = $('#Descripcion').val().trim();

        if (!descrip || descrip.length < 2) {
            muestraError('#Descripcion', 'Campo obligatorio, mínimo 2 caracteres');
            return false;
        }
        limpiar('#Descripcion');
        return true;
    }

    function validarLenguaje() {

        var lenguaje = $('#Lenguajes').val().trim();

        if (!lenguaje) {
            muestraError('#Lenguajes', 'Debes seleccionar un lenguaje');
            return false;
        }
        limpiar('#Lenguajes');
        return true;
    }

    function validarUrl() {

        var Url = $('#UrlRopo').val().trim();

        if (!Url || Url.length < 2) {
            muestraError('#UrlRopo', 'Campo obligatorio, mínimo 2 caracteres');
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
    $('#Titulo').blur(validarTitulo).keyup(validarTitulo);
    $('#Descripcion').blur(validarDescri).keyup(validarDescri);
    $('#Lenguajes').change(validarLenguaje)
    $('#UrlRopo').blur(validarUrl).keyup(validarUrl);
    $('#Categorias').change(validarCategorias);

    window.ValidarEditar = function () {
        return validarTitulo() && validarDescri() && validarLenguaje() && validarUrl() && validarCategorias();
    }
});
