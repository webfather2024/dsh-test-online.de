function showStartVideo() {
    $("#start-video").click(function() {
        $.fancybox({
            'padding': 2,
            'autoScale'		: false,
            'transitionIn'	: 'none',
            'transitionOut'	: 'none',
            'fitToView': false,
            'width'	: '100%',
            'height': '100%',
            'autoSize': false,
            'type': "iframe",
            'overlayShow': true,
            'overlayOpacity': 0.5,
            'overlayColor': '#000000',
            'href': this.href
        });

        return false;
    });
}

function showMessageUnderConstruction() {
    var msgTxt = "<div class='msg'><img src='style/img/logo.png' alt='DSH4YOU Logo' />Vielen Dank für dein Interesse an unserem DSH-Online-Projekt. Momentan ist dieser Service nicht verfügbar. Wir arbeiten daran, das so schnell wie möglich zu realisieren.<br/>Bei Rückfragen stehen wir gerne zur Verfügung.<br/>Dein DSH4YOU-Online-Team.</div>";
    var elm = '.underconstruction';
    showMessage(elm, msgTxt);
}

function showMessage(elm, msgTxt, fnAfterShow) {
    $(elm).click(function() {
        $.fancybox({
            'padding': 40,
            'autoScale'		: false,
            'transitionIn'	: 'elastic',
            'transitionOut'	: 'elastic',
            'fitToView': false,
            'autoSize': true,
            'width'	: '60%',
            'type': "iframe",
            'overlayShow': true,
            'overlayOpacity': 0.5,
            'overlayColor': '#000000',
            'content': msgTxt,
            afterShow: function() {
                if(fnAfterShow && $.isFunction(fnAfterShow)) {
                    fnAfterShow();
                }
            }
        });
        $('.fancybox-inner').css('max-width', '100%');
        $('.fancybox-wrap').addClass('msg');
        return false;
    });
}

$(document).ready(function() {
    showStartVideo();
    showMessageUnderConstruction();
});
