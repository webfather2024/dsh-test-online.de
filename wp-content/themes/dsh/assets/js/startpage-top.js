var dshSchoolOpen = true;
// TODO -> message text - ,<br/>da die Anmeldung für die DSH-Prüfung am 06.03.20 in Chemnitz bereits abgeschlossen ist
//var msgDshSchoolClosed = "Dieser Service ist zur Zeit nicht verfügbar.";
var msgDshSchoolClosed = "Die Anmeldung für die DSH-Prüfung ist bereits abgeschlossen.";

/* *** */
var dialog;
var dialogPay;
var nameId = "name";
var emailId = "email";
var emailRegex = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var nameRegex = /^[a-z]([0-9a-z_\s])+$/i;
var nameLengthMin = 2;
var nameLengthMax = 30;
var emailLengthMin = 6;
var emailLengthMax = 150;
var nameRegexErrorTxt = "Benutzername kann a-z, 0-9, Leerzeichen beinhalten und muss mit einem Buchstaben beginnen.";
var emailRegexErrorTxt = "Format der Email-Adresse: nobody@example.com";

function resetValidation(formId) {
    var form = $('#' + formId);
    var elmList = form.find(".ui-state-error");
    $.each(elmList, function(index, value ) {
        $(this).removeClass("ui-state-error");
    });
    form.find("#validationResult").text("").hide();
}

function updateTips(formId, txt) {
    var validationResult = $('#' + formId).find(".validationResult");
    validationResult.text(validationResult.text() + " " + txt + " ").show();
}

function checkLength(formId, oId, fieldName, min, max) {
    var o = $('#' + formId).find("#"+oId);
    if (o.val().length > max || o.val().length < min) {
        o.addClass("ui-state-error" );
        updateTips(formId, fieldName + " muss zwischen " + min + " und " + max + " Zeichen haben.");
        return false;
    } else {
        resetFieldValidation(o);
        return true;
    }
}

function checkRegexp(formId, oId, regexp, txt) {
    var o = $('#' + formId).find("#"+oId);
    if (!(regexp.test(o.val()))) {
        o.addClass( "ui-state-error" );
        updateTips(formId, txt);
        return false;
    } else {
        resetFieldValidation(o);
        return true;
    }
}

function resetFieldValidation(o) {
    o.removeClass( "ui-state-error" );
}

function doValidate(formId, nameId, emailId) {
    resetValidation(formId);
    var valid = true;

    valid = doValidateFieldName(formId, nameId) && valid;
    valid = doValidateFieldEmail(formId, emailId) && valid;
    valid = doValidateAgreement0() && valid;

    return valid;
}

function doValidateAgreement0() {
    var o = $('.agreement0');
    if($('#agreement0')[0].checked) {
        resetFieldValidation(o);
        return true;
    } else {
        o.addClass("ui-state-error" );
        return false;
    }
}

function bindChangeAgreement0() {
    $('#agreement0').bind('change', function() {
        doValidateAgreement0();
    });
}

function doValidatePay(formId, name1Id, name2Id, emailId, payTypeId) {
    resetValidation(formId);
    var valid = true;
    var payAnredeId = "payAnrede";
    var payFormatId = "payFormat";

    valid = doValidateSelect(formId, payAnredeId) && valid;
    valid = doValidateFieldName(formId, name1Id) && valid;
    valid = doValidateFieldName(formId, name2Id) && valid;
    valid = doValidateFieldEmail(formId, emailId) && valid;
    valid = doValidateSelect(formId, payFormatId) && valid;
    valid = doValidateSelect(formId, payTypeId) && valid;

    return valid;
}

function doValidateSelect(formId, fieldId) {
    var o = $('#' + formId).find("#"+fieldId);
    // if(o.val() > -1) {
    if(o.val() != -1) {
        resetFieldValidation(o);
        return true;
    } else {
        o.addClass( "ui-state-error" );
        return false;
    }
}

function doValidateField(formId, oId, fieldName, lengthMin, lengthMax, fieldRegex, regexErrorTxt) {
    return checkLength(formId, oId, fieldName, lengthMin, lengthMax) && checkRegexp(formId, oId, fieldRegex, regexErrorTxt);
}

function doValidateFieldName(formId, fieldId) {
    return doValidateField(formId, fieldId, "Benutzername", nameLengthMin, nameLengthMax, nameRegex, nameRegexErrorTxt);
}

function doValidateFieldEmail(formId, fieldId) {
    return doValidateField(formId, fieldId, "E-mail", emailLengthMin, emailLengthMax, emailRegex, emailRegexErrorTxt);
}

function login() {
    if (doValidate('dialog-form-form', nameId, emailId)) {
        $("#userEmail").val($("#email").val());
        $("#userName").val($("#name").val());
        $("#code").val($("#examCode").val());

        setFormAction();

        $('#form').submit();
    }
}

function callDoPay() {
    doPay($('#payAnrede').val(), $('#payVorname').val(), $('#payNachname').val(), $('#payEmail').val(), $('#payFormat').val());
    dialogPay.dialog( "close" );
}

function setPayForm2Val() {
    $('#payAnredeVal').text($('#payAnrede option:selected').text());
    $('#payVornameVal').text($('#payVorname').val());
    $('#payNachnameVal').text($('#payNachname').val());
    $('#payEmailVal').text($('#payEmail').val());
    $('#payFormatVal').text($('#payFormat option:selected').text());
}

function getPayForm2() {
    if(doValidatePay('dialogPayForm', 'payVorname', 'payNachname', 'payEmail', 'payType')) {
        disablePayBtns();
        setPayForm2Val();
        var dialogPay = $('#dialogPay');
        dialogPay.parent().find('.ui-dialog-buttonset').find('button').eq(0).hide();
        dialogPay.parent().find('.ui-dialog-buttonset').find('button').eq(1).show();
        dialogPay.find('.payForm1').hide();
        dialogPay.find('.payForm2').removeClass('hidden').show();
        dialogPay.find('.validateTips1').hide();
        dialogPay.find('.validateTips2').removeClass('hidden').show();
        $('#agreement2').focus();
        dialogPay.dialog({
            position: { my: "center", at: "center", of: window }
        });
    }
}


$(document).ready(function() {
    dialog = $( "#dialog-form" ).dialog({
        autoOpen: false,
        width: 350,
        resizable: false,
        modal: true,
        buttons: {
            "Anmelden": login,
            "Abbrechen": function() {
                dialog.dialog( "close" );
            }
        },
        close: function() {
            $('#dialog-form-form')[0].reset();
        },
        open: function(event, ui) {
            $('#dialog-form-form')[0].reset();
            resetValidation('dialog-form-form');
            bindChangeAgreement0();
			$('#name').focus();
        }
    });


    dialogPay = $( "#dialogPay" ).dialog({
        autoOpen: false,
        width: 450,
        resizable: false,
        modal: true,
        buttons: {
            "Weiter": function() {
                getPayForm2();
                checkDialogPayPosition();
            },
            "JETZT KAUFEN": function() {
                callDoPay();
            },
            "Abbrechen": function() {
                dialogPay.dialog( "close" );
            }
        },
        close: function() {
            $('#dialogPayForm')[0].reset();
        },
        open: function(event, ui) {
            var dialogPay = $('#dialogPay');
            dialogPay.find('.payForm2').addClass('hidden');
            dialogPay.find('.validateTips2').addClass('hidden');
            dialogPay.parent().find('.ui-dialog-buttonset').find('button').eq(0).show();
            dialogPay.parent().find('.ui-dialog-buttonset').find('button').eq(1).hide();
            dialogPay.find('.payForm1').show();
            dialogPay.find('.validateTips1').show();
            disablePayBtns();
            bindPayAgreementCheckbox();
            bindPayAgreement2CheckboxList();
            $('#dialogPayForm')[0].reset();
            resetValidation('dialogPayForm');

            $('#payAnrede').focus();

            dialogPay.dialog({
                position: { my: "center", at: "center", of: window }
            });
            checkDialogPayPosition();
        }
    });
});

function showFancyboxMsg(msgTxt, fnAfterClose) {
    var msg = "<div class='msg'><img src='wp-content/themes/dsh/assets/css/img/logo.png' alt='DSH4YOU Logo' />" + msgTxt + "</div>";
    $.fancybox({
        'padding': 40,
        'autoScale'		: false,
        'transitionIn'	: 'none',
        'transitionOut'	: 'none',
        'fitToView': false,
        'autoSize': true,
        'width'	: '60%',
        'type': "iframe",
        'overlayShow': true,
        'overlayOpacity': 0.5,
        'overlayColor': '#000000',
        'content': msg,
        //'onClose' : function(){

        //},
        'afterClose': function() {
            if($.isFunction(fnAfterClose)) {
                fnAfterClose();
            }
        }
    });
    $('.fancybox-inner').css('max-width', '100%');
    $('.fancybox-wrap').addClass('msg');

    return false;
}

function showFBLoginWrongResponseAlert() {
    var msgTxt = "Leider hat uns Facebook deine E-Mail beim Anmelden über Facebook-Connect nicht zur Verfügung gestellt. Bitte trage diese in das dafür vorgesehene Feld.";
    showFancyboxMsg(msgTxt, fnAfterCloseFBLoginWrong);
}

function fnAfterCloseFBLoginWrong() {
    dialog.dialog( "open" );
}

function checkFBResponse(response) {
    if(response.name && response.email) {
        return true;
    } else {
        return false;
    }
}

function submitFBParams(response) {
    $("#userId").val(response.userID);
    $("#userName").val(response.name);
    $("#userEmail").val(response.email);
    //logout();

    setFormAction();

    $('#form').submit();
}

function setFormAction() {
    var formAction = 'https://dsh4you-online.de/dsh/exam/login.action';
    $('#form').attr('action', formAction);
}