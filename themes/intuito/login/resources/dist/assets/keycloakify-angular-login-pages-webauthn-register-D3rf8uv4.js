import{i as r,aY as l,ɵ as B,ad as $,ae as x,an as w,af as J,a$ as E,ag as h,at as p,ai as _,ao as K,aj as P,ak as s,al as a,b7 as g,aL as C,ar as W,aZ as d,a_ as j,b as f,ap as y,ax as S,aq as F,b0 as D}from"./index-VA4WHvBx.js";import{K as T,L as q,U,a as G}from"./keycloakify-angular-login-tokens-make-user-confirm-password-DHqAAgVN.js";import{C as m,L as Q,K as V}from"./KcPage-C0I8bYWN.js";import{L as z}from"./keycloakify-angular-login-components-logout-other-sessions-C3L8NdG7.js";import"./getI18n-CAvVhwAw.js";const M=["headerNode"],X=["infoNode"],Y=["socialProvidersNode"],Z=()=>["kcButtonClass","kcButtonPrimaryClass","kcButtonBlockClass","kcButtonLargeClass"],H=()=>["kcButtonClass","kcButtonDefaultClass","kcButtonBlockClass","kcButtonLargeClass"];function tt(t,k){if(t&1&&(p(0,"span",2),f(1)),t&2){const n=y();a("kcClass","kcWebAuthnKeyIcon"),s(),S(" ",n.i18n.msgStr("webauthn-registration-title"),`
`)}}function et(t,k){if(t&1&&(h(0,"form",10)(1,"button",11),f(2),_()()),t&2){const n=y(),e=F(0);a("action",e.loginAction,g)("kcClass","kcFormClass"),s(),a("kcClass",C(4,H)),s(),S(" ",n.i18n.msgStr("doCancel")," ")}}let ot=(()=>{class t extends m{constructor(){super(),this.kcContext=r(T),this.loginResourceInjectorService=r(Q),this.i18n=r(q),this.doUseDefaultCss=r(U),this.classes=r(G),this.displayRequiredFields=!1,this.displayInfo=!1,this.displayMessage=!0,this.headerNode=l("headerNode"),this.infoNode=l("infoNode"),this.socialProvidersNode=l("socialProvidersNode"),this.authButtonId="authenticateWebAuthnButton";const{url:n,challenge:e,userid:i,username:o,signatureAlgorithms:c,rpEntityName:u,rpId:b,attestationConveyancePreference:N,authenticatorAttachment:I,requireResidentKey:v,userVerificationRequirement:A,createTimeout:L,excludeCredentialIds:O}=this.kcContext,R=[{type:"module",id:"WebAuthnRegisterScript",textContent:`
              import { registerByWebAuthn } from "${n.resourcesPath}/js/webauthnRegister.js";
              const registerButton = document.getElementById('${this.authButtonId}');
              registerButton.addEventListener("click", function() {
                  const input = {
                      challenge : '${e}',
                      userid : '${i}',
                      username : '${o}',
                      signatureAlgorithms : ${JSON.stringify(c)},
                      rpEntityName : ${JSON.stringify(u)},
                      rpId : ${JSON.stringify(b)},
                      attestationConveyancePreference : ${JSON.stringify(N)},
                      authenticatorAttachment : ${JSON.stringify(I)},
                      requireResidentKey : ${JSON.stringify(v)},
                      userVerificationRequirement : ${JSON.stringify(A)},
                      createTimeout : ${L},
                      excludeCredentialIds : ${JSON.stringify(O)},
                      initLabel : ${JSON.stringify(this.i18n.msgStr("webauthn-registration-init-label"))},
                      initLabelPrompt : ${JSON.stringify(this.i18n.msgStr("webauthn-registration-init-label-prompt"))},
                      errmsg : ${JSON.stringify(this.i18n.msgStr("webauthn-unsupported-browser-text"))}
                  };
                  registerByWebAuthn(input);
              });
          `}];this.loginResourceInjectorService.insertAdditionalScripts(R)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=B({type:t,selectors:[["kc-webauthn-register"]],viewQuery:function(e,i){e&1&&(d(i.headerNode,M,5),d(i.infoNode,X,5),d(i.socialProvidersNode,Y,5)),e&2&&j(3)},features:[$([{provide:m,useExisting:w(()=>t)}]),x],decls:14,vars:9,consts:[["headerNode",""],["id","register","method","post",3,"kcClass","action"],[3,"kcClass"],["type","hidden","id","clientDataJSON","name","clientDataJSON"],["type","hidden","id","attestationObject","name","attestationObject"],["type","hidden","id","publicKeyCredentialId","name","publicKeyCredentialId"],["type","hidden","id","authenticatorLabel","name","authenticatorLabel"],["type","hidden","id","transports","name","transports"],["type","hidden","id","error","name","error"],["type","submit",3,"kcClass","id","value"],["id","kc-webauthn-settings-form","method","post",3,"action","kcClass"],["type","submit","id","cancelWebAuthnAIA","name","cancel-aia","value","true",3,"kcClass"]],template:function(e,i){if(e&1&&(J(0),E(1,tt,2,2,"ng-template",null,0,D),h(3,"form",1)(4,"div",2),p(5,"input",3)(6,"input",4)(7,"input",5)(8,"input",6)(9,"input",7)(10,"input",8)(11,"kc-logout-other-sessions"),_()(),p(12,"input",9),K(13,et,3,5,"form",10)),e&2){const o=P(i.kcContext.url),c=i.kcContext.isSetRetry,u=i.kcContext.isAppInitiatedAction;s(3),a("kcClass","kcFormClass")("action",o.loginAction,g),s(),a("kcClass","kcFormGroupClass"),s(8),a("kcClass",C(8,Z))("id",i.authButtonId)("value",i.i18n.msgStr("doRegisterSecurityKey")),s(),W(!c&&u?13:-1)}},dependencies:[V,z],encapsulation:2,changeDetection:0})}}return t})();export{ot as WebauthnRegisterComponent};
