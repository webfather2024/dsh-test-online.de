function createChargeForm(userAnrede, userVorname, userNachname, email, payFormat) {
    var src = 'https://checkout.stripe.com/checkout.js';
    var dataKey = 'pk_live_etbgG94xEpMDNzl452AairdB';
    var dataAmount = 5999;
    var dataName = 'dsh-test-online.de';
    var dataDescription = 'DSH Test Online';
    var dataImage = 'style/img/logo.png';
    var dataCurrency = 'eur';
    var dataLocale = 'auto';
    //userName = userName ? userName : '';
    email = email ? email : '';

    var formAction = 'charge.php';

    var form = $('<form action="' + formAction + '" method="POST"/>');
	var inputUserAnrede = $('<input type="hidden" name="stripeAnrede" id="stripeAnrede" value="' + userAnrede + '"/>');
	var inputUserVorname = $('<input type="hidden" name="stripeVorname" id="stripeVorname" value="' + userVorname + '"/>');
	var inputUserNachname = $('<input type="hidden" name="stripeNachname" id="stripeNachname" value="' + userNachname + '"/>');
	var inputPayFormat = $('<input type="hidden" name="stripeFormat" id="stripeFormat" value="' + payFormat + '"/>');
	var script = '<script id="stripeScript" src="' + src + '" class="stripe-button" data-key="' + dataKey
        + '" data-amount="' + dataAmount + '" data-name="' + dataName + '" data-description="' + dataDescription
        + '" data-image="' + dataImage + '" data-currency="' + dataCurrency + '" data-locale="' + dataLocale
        + '" data-email="' + email + '"></script>';

    form.html(script);

    form.prepend(inputPayFormat);
    form.prepend(inputUserNachname);
    form.prepend(inputUserVorname);
    form.prepend(inputUserAnrede);

    return form;
}

function doPay(userAnrede, userVorname, userNachname, email, payFormat) {
    // $('body').append($('<div class="fancybox-overlay fancybox-overlay-fixed" style="display: block; width: 100%; height: 100%;"/>'));

    if($('#stripeScript').length > 0) {
        $('#stripeScript').remove();
        $('.stripe_checkout_app').remove();
        $('.stripe-button-el').remove();
    }

    var chargeForm = createChargeForm(userAnrede, userVorname, userNachname, email, payFormat);
    $('body').append(chargeForm);

    // var stripeScript = $('#stripeScript');
    // stripeScript.attr('data-username', userName);
    // stripeScript.attr('data-email', email);
    // $('.stripe-button-el').trigger('click');

    var intr = setInterval(function() {
        var stripeButton = $('.stripe-button-el');
        var isBtnCreated = stripeButton.length;
        stripeButton.trigger('click');

        // clear the interval if isBtnCreated and clicked
        if(isBtnCreated) {
            //$('.fancybox-overlay').remove();
            clearInterval(intr);
        }
    }, 100);
}

function initTestPay() {
    $('.test-pay-01').click(function() {
        if(dshSchoolOpen) {
            dialogPay.dialog("open");
        } else {
            showFancyboxMsg(msgDshSchoolClosed, false);
        }
    });

    // var chargeForm = createChargeForm("", "");
    // $('body').append(chargeForm);
}

function bindPayAgreementCheckbox() {
    var agbCheckboxItem = $('#dialogPayForm').find('#agreement1');

    agbCheckboxItem.each(function(index) {
        $(this).unbind('change');
        $(this).bind('change', function() {
            if(this.checked) {
                enablePayBtn(index);
            } else {
                disablePayBtn(index);
            }
        });
    });

    // enablePayBtn(0);
}

// function bindDialogFormAgreementCheckbox() {
//     var dialogForm = $('#dialog-form');
//     var agbCheckboxItem = dialogForm.find('#agreement0');
//     var btn = dialogForm.parent().find('.ui-dialog-buttonset').find('button').eq(index);
//
//     agbCheckboxItem.each(function(index) {
//         $(this).unbind('change');
//         $(this).bind('change', function() {
//             if(this.checked) {
//                 enableBtn(btn);
//             } else {
//                 disableBtn(btn);
//             }
//         });
//     });
// }

function bindPayAgreement2CheckboxList() {
    var items = $('#dialogPayForm').find('.agreement-group-2').find('.agreement');

    items.each(function(index) {
        $(this).unbind('change');

        $(this).bind('change', function() {
            if(this.checked && isAllCheckboxChecked(items)) {
                enablePayBtn(1);
            } else {
                disablePayBtn(1);
            }
        });
    });
}

function isAllCheckboxChecked(items) {
    var allChecked = true;
    items.each(function(index) {
        if(!this.checked) {
            allChecked =  false;
        }
    });

    return allChecked;
}

function disablePayBtn(index) {
    var btn = $('#dialogPay').parent().find('.ui-dialog-buttonset').find('button').eq(index);
    disableBtn(btn);
    // btn.prop("disabled", true);
    // btn.attr( "disabled", 'disabled');
}

function disableBtn(btn) {
    btn.prop("disabled", true);
    btn.attr( "disabled", 'disabled');
}

function disablePayBtns() {
    disablePayBtn(0);
    disablePayBtn(1);
}

function enablePayBtn(index) {
    var btn = $('#dialogPay').parent().find('.ui-dialog-buttonset').find('button').eq(index);
    enableBtn(btn);
    // btn.prop("disabled", false);
    // btn.removeAttr("disabled");
}

function enableBtn(btn) {
    btn.prop("disabled", false);
    btn.removeAttr("disabled");
}

$(document).ready(function() {
    initTestPay();
});