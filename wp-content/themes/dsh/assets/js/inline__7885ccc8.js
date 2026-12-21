$(document).ready(function () {
    t569_init('11698207');
    t498_unifyHeights('11698856');
});

var t498__doResize;
$(window).resize(function () {
    clearTimeout(t498__doResize);
    t498__doResize = setTimeout(function () {
        t498_unifyHeights('11698856');
    }, 200);
});

$(window).load(function () {
    t498_unifyHeights('11698856');
});

$('.t498').bind('displayChanged', function () {
    t498_unifyHeights('11698856');
});

$(document).ready(function () {
    t_slidesInit('11523836');
    t142_checkSize('11523838');
});

