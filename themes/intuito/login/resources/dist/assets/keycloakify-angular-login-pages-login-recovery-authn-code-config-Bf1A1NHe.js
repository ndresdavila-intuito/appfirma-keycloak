import{i as C,aY as y,az as k,ɵ as L,ad as R,ae as w,an as b,aC as S,a$ as A,ag as s,at as l,ai as i,b as a,ah as x,as as B,aI as I,ao as N,ak as e,al as r,ax as d,b6 as T,am as E,ar as D,aZ as m,a_ as $,ap as f,bs as F,aL as v,b0 as O,aF as P,aG as U,b7 as J}from"./index-VA4WHvBx.js";import{K as j,L as G,U as q,a as K}from"./keycloakify-angular-login-tokens-make-user-confirm-password-DHqAAgVN.js";import{C as _,L as M,K as V}from"./KcPage-C0I8bYWN.js";import{L as z}from"./keycloakify-angular-login-components-logout-other-sessions-C3L8NdG7.js";import"./getI18n-CAvVhwAw.js";const H=["headerNode"],Q=["infoNode"],W=["socialProvidersNode"],Z=()=>["kcButtonClass","kcButtonPrimaryClass","kcButtonLargeClass"],X=()=>["kcButtonClass","kcButtonDefaultClass","kcButtonLargeClass"],Y=()=>["kcButtonClass","kcButtonPrimaryClass","kcButtonBlockClass","kcButtonLargeClass"];function ee(o,u){if(o&1&&a(0),o&2){const n=f();d(" ",n.i18n.msgStr("recovery-code-config-header"),`
`)}}function oe(o,u){if(o&1&&(s(0,"li")(1,"span"),a(2),i(),a(3),i()),o&2){const n=u.$implicit,c=u.$index;e(2),d("",c+1,":"),e(),F(" ",n.slice(0,4),"-",n.slice(4,8),"-",n.slice(8)," ")}}function te(o,u){if(o&1&&(l(0,"input",22),s(1,"button",23),a(2),i()),o&2){const n=f();r("kcClass",v(5,Z))("value",n.i18n.msgStr("recovery-codes-action-complete"))("disabled",!n.toggleRecoveryCodesConfirmation()),e(),r("kcClass",v(6,X)),e(),d(" ",n.i18n.msgStr("recovery-codes-action-cancel")," ")}}function ne(o,u){if(o&1&&l(0,"input",22),o&2){const n=f();r("kcClass",v(3,Y))("value",n.i18n.msgStr("recovery-codes-action-complete"))("disabled",!n.toggleRecoveryCodesConfirmation())}}let de=(()=>{class o extends _{constructor(){super(),this.kcContext=C(j),this.i18n=C(G),this.loginResourceInjectorService=C(M),this.doUseDefaultCss=C(q),this.classes=C(K),this.displayRequiredFields=!1,this.displayInfo=!0,this.displayMessage=this.kcContext.messagesPerField.existsError("password"),this.headerNode=y("headerNode"),this.infoNode=y("infoNode"),this.socialProvidersNode=y("socialProvidersNode"),this.toggleRecoveryCodesConfirmation=k(!1),this.olRecoveryCodesListId="kc-recovery-codes-list"}ngAfterViewInit(){this.loginResourceInjectorService.insertAdditionalScripts([{type:"text/javascript",id:`${this.olRecoveryCodesListId}-script`,textContent:`
                    /* copy recovery codes  */
                    function copyRecoveryCodes() {
                        var tmpTextarea = document.createElement("textarea");
                        var codes = document.querySelectorAll("#${this.olRecoveryCodesListId} li");
                        for (i = 0; i < codes.length; i++) {
                            tmpTextarea.value = tmpTextarea.value + codes[i].innerText + "\\n";
                        }
                        document.body.appendChild(tmpTextarea);
                        tmpTextarea.select();
                        document.execCommand("copy");
                        document.body.removeChild(tmpTextarea);
                    }

                    var copyButton = document.getElementById("copyRecoveryCodes");
                    copyButton && copyButton.addEventListener("click", function () {
                        copyRecoveryCodes();
                    });

                    /* download recovery codes  */
                    function formatCurrentDateTime() {
                        var dt = new Date();
                        var options = {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: 'numeric',
                            timeZoneName: 'short'
                        };

                        return dt.toLocaleString('en-US', options);
                    }

                    function parseRecoveryCodeList() {
                        var recoveryCodes = document.querySelectorAll("#${this.olRecoveryCodesListId} li");
                        var recoveryCodeList = "";

                        for (var i = 0; i < recoveryCodes.length; i++) {
                            var recoveryCodeLiElement = recoveryCodes[i].innerText;
                            recoveryCodeList += recoveryCodeLiElement + "\\r\\n";
                        }

                        return recoveryCodeList;
                    }

                    function buildDownloadContent() {
                        var recoveryCodeList = parseRecoveryCodeList();
                        var dt = new Date();
                        var options = {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: 'numeric',
                            timeZoneName: 'short'
                        };

                        return fileBodyContent =
                            ${JSON.stringify(this.i18n.msgStr("recovery-codes-download-file-header"))} + "\\n\\n" +
                            recoveryCodeList + "\\n" +
                            ${JSON.stringify(this.i18n.msgStr("recovery-codes-download-file-description"))} + "\\n\\n" +
                            ${JSON.stringify(this.i18n.msgStr("recovery-codes-download-file-date"))} + " " + formatCurrentDateTime();
                    }

                    function setUpDownloadLinkAndDownload(filename, text) {
                        var el = document.createElement('a');
                        el.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
                        el.setAttribute('download', filename);
                        el.style.display = 'none';
                        document.body.appendChild(el);
                        el.click();
                        document.body.removeChild(el);
                    }

                    function downloadRecoveryCodes() {
                        setUpDownloadLinkAndDownload('kc-download-recovery-codes.txt', buildDownloadContent());
                    }

                    var downloadButton = document.getElementById("downloadRecoveryCodes");
                    downloadButton && downloadButton.addEventListener("click", downloadRecoveryCodes);

                    /* print recovery codes */
                    function buildPrintContent() {
                        var recoveryCodeListHTML = document.getElementById('${this.olRecoveryCodesListId}').innerHTML;
                        var styles =
                            \`@page { size: auto;  margin-top: 0; }
                            body { width: 480px; }
                            div { list-style-type: none; font-family: monospace }
                            p:first-of-type { margin-top: 48px }\`;

                        return printFileContent =
                            "<html><style>" + styles + "</style><body>" +
                            "<title>kc-download-recovery-codes</title>" +
                            "<p>" + ${JSON.stringify(this.i18n.msgStr("recovery-codes-download-file-header"))} + "</p>" +
                            "<div>" + recoveryCodeListHTML + "</div>" +
                            "<p>" + ${JSON.stringify(this.i18n.msgStr("recovery-codes-download-file-description"))} + "</p>" +
                            "<p>" + ${JSON.stringify(this.i18n.msgStr("recovery-codes-download-file-date"))} + " " + formatCurrentDateTime() + "</p>" +
                            "</body></html>";
                    }

                    function printRecoveryCodes() {
                        var w = window.open();
                        w.document.write(buildPrintContent());
                        w.print();
                        w.close();
                    }

                    var printButton = document.getElementById("printRecoveryCodes");
                    printButton && printButton.addEventListener("click", printRecoveryCodes);
                `}])}static{this.ɵfac=function(c){return new(c||o)}}static{this.ɵcmp=L({type:o,selectors:[["kc-login-recovery-authn-code-config"]],viewQuery:function(c,t){c&1&&(m(t.headerNode,H,5),m(t.infoNode,Q,5),m(t.socialProvidersNode,W,5)),c&2&&$(3)},features:[R([{provide:_,useExisting:b(()=>o)}]),w],decls:36,vars:19,consts:[["headerNode",""],["aria-label","Warning alert",1,"pf-c-alert","pf-m-warning","pf-m-inline",3,"kcClass"],[1,"pf-c-alert__icon"],["aria-hidden","true",1,"pficon-warning-triangle-o"],[1,"pf-c-alert__title"],[1,"pf-screen-reader"],[1,"pf-c-alert__description"],[3,"id","kcClass"],[3,"kcClass"],["id","printRecoveryCodes","type","button",1,"pf-c-button","pf-m-link"],["aria-hidden","true",1,"pficon-print"],["id","downloadRecoveryCodes","type","button",1,"pf-c-button","pf-m-link"],["aria-hidden","true",1,"pficon-save"],["id","copyRecoveryCodes","type","button",1,"pf-c-button","pf-m-link"],["aria-hidden","true",1,"pficon-blueprint"],[1,"checkbox",3,"kcClass"],["for","kcRecoveryCodesConfirmationCheck"],["type","checkbox","id","kcRecoveryCodesConfirmationCheck","name","kcRecoveryCodesConfirmationCheck",3,"change","kcClass","checked"],["id","kc-recovery-codes-settings-form","method","post",3,"action","kcClass"],["type","hidden","name","generatedRecoveryAuthnCodes",3,"value"],["type","hidden","name","generatedAt",3,"value"],["type","hidden","id","userLabel","name","userLabel",3,"value"],["type","submit","id","saveRecoveryAuthnCodesBtn",3,"kcClass","value","disabled"],["type","submit","id","cancelRecoveryAuthnCodesBtn","name","cancel-aia","value","true",3,"kcClass"]],template:function(c,t){if(c&1){const p=S();A(0,ee,1,1,"ng-template",null,0,O),s(2,"div",1)(3,"div",2),l(4,"i",3),i(),s(5,"h4",4)(6,"span",5),a(7,"Warning alert:"),i(),a(8),i(),s(9,"div",6)(10,"p"),a(11),i()()(),s(12,"ol",7),x(13,oe,4,4,"li",null,B),i(),s(15,"div",8)(16,"button",9),l(17,"i",10),a(18),i(),s(19,"button",11),l(20,"i",12),a(21),i(),s(22,"button",13),l(23,"i",14),a(24),i()(),s(25,"div",15)(26,"label",16)(27,"input",17),I("change",function(h){return P(p),U(t.toggleRecoveryCodesConfirmation.set(h.target.checked))}),i(),a(28),i()(),s(29,"form",18),l(30,"input",19)(31,"input",20)(32,"input",21)(33,"kc-logout-other-sessions"),N(34,te,3,7)(35,ne,1,4,"input",22),i()}if(c&2){const p=t.kcContext.recoveryAuthnCodesConfigBean,g=t.kcContext.isAppInitiatedAction;e(2),r("kcClass","kcRecoveryCodesWarning"),e(6),d(" ",t.i18n.msgStr("recovery-code-config-warning-title")," "),e(3),T(t.i18n.msgStr("recovery-code-config-warning-message")),e(),r("id",t.olRecoveryCodesListId)("kcClass","kcRecoveryCodesList"),e(),E(p.generatedRecoveryAuthnCodesList),e(2),r("kcClass","kcRecoveryCodesActions"),e(3),d(" ",t.i18n.msgStr("recovery-codes-print")," "),e(3),d(" ",t.i18n.msgStr("recovery-codes-download")," "),e(3),d(" ",t.i18n.msgStr("recovery-codes-copy")," "),e(),r("kcClass","kcFormOptionsClass"),e(2),r("kcClass","kcCheckInputClass")("checked",t.toggleRecoveryCodesConfirmation()),e(),d(" ",t.i18n.msgStr("recovery-codes-confirmation-message")," "),e(),r("action",t.kcContext.url.loginAction,J)("kcClass","kcFormGroupClass"),e(),r("value",p.generatedRecoveryAuthnCodesAsString),e(),r("value",p.generatedAt),e(),r("value",t.i18n.msgStr("recovery-codes-label-default")),e(2),D(g?34:35)}},dependencies:[V,z],encapsulation:2,changeDetection:0})}}return o})();export{de as LoginRecoveryAuthnCodeConfigComponent};
