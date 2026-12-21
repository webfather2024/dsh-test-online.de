var cbpAnimatedHeader = (function() {

    var docElem = document.documentElement,
        //header = document.querySelector( '.header' ),
        //header = $('.header'),
        didScroll = false,
        changeHeaderOn = 40;

    function init() {
        window.addEventListener( 'scroll', function( event ) {
            if( !didScroll ) {
                didScroll = true;
                setTimeout( scrollPage, 250 );
            }
        }, false );
    }

    function scrollPage() {
        var sy = scrollY();
        if ( sy >= changeHeaderOn ) {
            //classie.add( header, 'cbp-af-header-shrink' );
            $('.header').addClass('header-shrink');
        }
        else {
            //classie.remove( header, 'cbp-af-header-shrink' );
            $('.header').removeClass('header-shrink');
        }
        didScroll = false;
    }

    function scrollY() {
        return window.pageYOffset || docElem.scrollTop;
    }
    init();

})();

function bindSlimMenu() {
    $('#navigation').slimmenu(
        {
            resizeWidth: '893',
            collapserTitle: '',
            animSpeed: 'medium',
            easingEffect: null,
            indentChildren: false,
            childrenIndenter: '&nbsp;'
    });
}

function unbindSlimMenu() {

}

//function fixPositionMainTitle() {
//    $('.section-01-01').removeClass('fix-main-title-position');
//    if($('.t182__title > div').offset().top < 112) {
//        $('.section-01-01').addClass('fix-main-title-position');
//    }
//}

$(document).ready(function () {
    $(window).resize(function() {
        //if($(window).innerWidth() < 747) {
        if($('.header').width() < 829) {
            $('#navigation').addClass('slimmenu');
        } else {
            $('#navigation').removeClass('slimmenu');
        }

        //fixPositionMainTitle();
        //
        //$('.section-01-01').height($(window).height()-99);
        //$('.section-01-01').offset({top: 99});
    });

    bindSlimMenu();

});