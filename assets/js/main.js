$(document).ready(function () {

    // Ocultamos la carta al iniciar
    $('#card').css({
        'visibility': 'hidden',
        'opacity': 0,
        'transform': 'scale(0.1)'
    });

    // Evento táctil optimizado (mejor que solo click en celular)
    $('.valentines-day').on('click touchstart', function () {

        // Evitar que se ejecute varias veces
        if ($(this).hasClass('open')) return;
        $(this).addClass('open');

        // Animación del sobre
        $('.envelope').css({
            'animation': 'fall 1.5s ease forwards'
        });

        $('.envelope').fadeOut(800, function () {

            // Ocultar elementos del sobre
            $('.valentines-day .heart, .valentines-day .text, .valentines-day .front').hide();

            // Mostrar carta con efecto rebote suave
            $('#card').css('visibility', 'visible');

            $('#card').animate({ opacity: 1 }, {
                duration: 800,
                step: function (now) {
                    let scale = 0.1 + (0.9 * now);
                    $(this).css('transform', 'scale(' + scale + ')');
                }
            });

        });

    });

});
