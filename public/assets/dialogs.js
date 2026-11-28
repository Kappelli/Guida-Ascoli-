
/* DATI DEL TITOLARE: compilare prima della pubblicazione.
   Compaiono nella privacy policy (italiano e inglese).
   Nome, indirizzo ed email sono obbligatori: se restano vuoti, la privacy policy mostra "[da completare]".
   Il telefono è facoltativo e non viene mostrato se vuoto. */
var HOSTING_RETENTION={it:"Informazioni Vercel sui Runtime Logs: Hobby 1 ora, Pro 1 giorno, Enterprise 3 giorni; fino a 30 giorni con Observability Plus su Pro/Enterprise. Vercel include nei Runtime Logs solo alcune richieste statiche servite dalla cache; un Log Drain configurato permette di esportare i log completi. Il piano e la configurazione del progetto vanno verificati nella dashboard.",en:"Vercel Runtime Logs information: Hobby 1 hour, Pro 1 day, Enterprise 3 days; up to 30 days with Observability Plus on Pro/Enterprise. Vercel includes only some static requests served from cache in Runtime Logs; a configured Log Drain can export complete logs. Check the project plan and configuration in the dashboard."};
var OWNER={
 name:"Valerio Simoni",    // nome e cognome del titolare
 address:"Via delle Donne 10", // domicilio o sede
 email:"latorreascoli@gmail.com",   // email per contatti e richieste privacy
 taxcode:"SMNVLR00M10D653H", // codice fiscale
 phone:""    // facoltativo
};
(function(){
 var dlg=document.getElementById("privacyDialog"),closeBtn=document.getElementById("pvClose"),root=document.documentElement,opener=null,REQUIRED={name:1,address:1,email:1};
 var arrival=document.getElementById("arrivalDialog"),arrivalOpen=document.getElementById("arrivalOpen"),arrivalClose=document.getElementById("arrivalClose"),arrivalOpener=null;
 var welcome=document.getElementById("welcomeDialog"),welcomeClose=document.getElementById("welcomeClose"),welcomeContinue=document.getElementById("welcomeContinue"),welcomeLang=document.getElementById("welcomeLang"),welcomeOpener=null;
 function openArrival(){if(arrival.open)return;arrivalOpener=document.activeElement;root.classList.add("pv-lock");if(typeof arrival.showModal==="function")arrival.showModal();else arrival.setAttribute("open","");arrival.querySelector(".pv-body").scrollTop=0;arrivalClose.setAttribute("aria-label",root.lang==="en"?"Close":"Chiudi");arrivalClose.focus()}
 function closeArrival(){if(typeof arrival.close==="function")arrival.close();else{arrival.removeAttribute("open");closedArrival()}}
 function closedArrival(){if(!dlg.open)root.classList.remove("pv-lock");if(arrivalOpener&&arrivalOpener.focus)arrivalOpener.focus();arrivalOpener=null}
 function closeWelcome(){if(typeof welcome.close==="function")welcome.close();else{welcome.removeAttribute("open");closedWelcome()}}
 function closedWelcome(){if(!dlg.open&&!arrival.open)root.classList.remove("pv-lock");if(welcomeOpener&&welcomeOpener.focus)welcomeOpener.focus();welcomeOpener=null}
 function openWelcome(){if(welcome.open)return;welcomeOpener=document.activeElement;root.classList.add("pv-lock");if(typeof welcome.showModal==="function")welcome.showModal();else welcome.setAttribute("open","");welcome.querySelector(".pv-body").scrollTop=0;welcomeClose.setAttribute("aria-label",root.lang==="en"?"Close":"Chiudi");welcomeLang.textContent=root.lang==="en"?"IT":"EN";welcomeLang.setAttribute("aria-label",root.lang==="en"?"Passa all’italiano":"Switch to English");welcomeClose.focus()}
 arrivalOpen.addEventListener("click",openArrival);arrivalClose.addEventListener("click",closeArrival);arrival.addEventListener("close",closedArrival);arrival.addEventListener("click",function(e){if(e.target===arrival)closeArrival()});
 document.querySelectorAll("#arrivalParkingLink,.arrivalParkingLink").forEach(function(link){link.addEventListener("click",function(e){e.preventDefault();closeArrival();setTimeout(function(){var target=document.getElementById("parkingInfo");if(target)target.scrollIntoView({behavior:"smooth",block:"start"})},0)})});
 welcomeClose.addEventListener("click",closeWelcome);welcomeContinue.addEventListener("click",closeWelcome);welcome.addEventListener("close",closedWelcome);welcome.addEventListener("click",function(e){if(e.target===welcome)closeWelcome()});
 welcomeLang.addEventListener("click",function(){document.getElementById("lang").click();welcomeLang.textContent=root.lang==="en"?"IT":"EN";welcomeLang.setAttribute("aria-label",root.lang==="en"?"Passa all’italiano":"Switch to English");welcomeClose.setAttribute("aria-label",root.lang==="en"?"Close":"Chiudi")});
 openWelcome();if(location.hash==="#privacy")welcome.addEventListener("close",openPrivacy,{once:true});
 document.querySelectorAll("[data-owner]").forEach(function(el){
  var key=el.getAttribute("data-owner"),value=(OWNER[key]||"").trim();
  if(!value){if(REQUIRED[key]){el.textContent=el.closest('[lang="en"]')?"[to be completed]":"[da completare]";el.className="pv-missing"}return}
  if(key==="email"){var mail=document.createElement("a");mail.href="mailto:"+value;mail.textContent=value;el.replaceChildren(mail)}else el.textContent=value;
 });
 document.querySelectorAll("[data-retention]").forEach(function(el){var value=(HOSTING_RETENTION[el.dataset.retention]||"").trim();if(value){el.textContent=value;el.classList.remove("pv-missing")}});
 document.querySelectorAll("[data-owner-line]").forEach(function(el){el.hidden=!(OWNER[el.getAttribute("data-owner-line")]||"").trim()});
 function openPrivacy(){
  if(dlg.open)return;
  opener=document.activeElement;
  closeBtn.setAttribute("aria-label",root.lang==="en"?"Close":"Chiudi");
  root.classList.add("pv-lock");
  if(typeof dlg.showModal==="function")dlg.showModal();else dlg.setAttribute("open","");
  dlg.querySelector(".pv-body").scrollTop=0;closeBtn.focus();
 }
 function closed(){
  root.classList.remove("pv-lock");
  if(location.hash==="#privacy")history.replaceState(null,"",location.pathname+location.search);
  if(opener&&opener.focus)opener.focus();opener=null;
 }
 function closePrivacy(){if(typeof dlg.close==="function")dlg.close();else{dlg.removeAttribute("open");closed()}}
 dlg.addEventListener("close",closed);
 closeBtn.addEventListener("click",closePrivacy);
 dlg.addEventListener("click",function(e){if(e.target===dlg)closePrivacy()});
 // Ogni link "#privacy" (barra in alto, avviso sulla posizione, footer) apre la privacy policy in finestra.
 document.addEventListener("click",function(e){var link=e.target.closest&&e.target.closest('a[href="#privacy"]');if(!link)return;e.preventDefault();openPrivacy()});
 window.addEventListener("hashchange",function(){if(location.hash==="#privacy")openPrivacy()});
 if(location.hash==="#privacy"&&!welcome.open)openPrivacy();
})();
