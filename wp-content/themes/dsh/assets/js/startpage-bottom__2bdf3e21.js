function bindExamLinksEvent() {
    $('.exam-link').click(function() {
        dialog.dialog( "open" );
    });

    $('#fb-login-link').click(function() {
        if(doValidateAgreement0()) {
            dialog.dialog("close");

            FB.login(function (response) {
                //if (checkFBResponse(response)) {
                doRedirect('dsh-auto-voll-001');
                //} else {
                //    showFBLoginWrongResponseAlert();
                //}
            }, {
                scope: 'public_profile,email',
                return_scopes: true
            });
        } else {
            return false;
        }
    });
}

function fixDialogPosition() {
    $(window).resize(function() {
        $("#dialogPay").dialog("option", "position", {my: "center", at: "center", of: window});
        checkDialogPayPosition();
    });
}

function checkDialogPayPosition() {
    var dialogPay = $("#dialogPay");
    if(dialogPay.length > 0) {
        if(dialogPay.parent().offset().top < 0) {
            dialogPay.parent().css('top', 0);
        }
    }
}

$(document).ready(function() {
    bindExamLinksEvent();
    fixDialogPosition();
});