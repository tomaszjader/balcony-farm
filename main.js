'use strict';
const LANG = document.documentElement.lang;
const EN = LANG === 'en';
const RU = LANG === 'ru';
const russian = {"Menu +":"Меню +","Close ×":"Закрыть ×"," hens":" кур"," eggs":" яиц"," PLN":" PLN","Check your inputs":"Проверьте данные","value above entered costs":"стоимость яиц превышает расходы","costs exceed the value of the eggs":"расходы превышают стоимость яиц","Enter a message of at least 10 characters.":"Введите сообщение длиной не менее 10 символов.","Hello!\n\n":"Здравствуйте!\n\n","\nReply email: ":"\nАдрес для ответа: ","BalconyFarm enquiry":"Вопрос о BalconyFarm","Text copied.":"Текст скопирован.","Text selected. Use your keyboard shortcut to copy it.":"Текст выделен. Скопируйте его сочетанием клавиш."};
const spanish = {"Menu +":"Menú +","Close ×":"Cerrar ×"," hens":" gallinas"," eggs":" huevos"," PLN":" PLN","Check your inputs":"Revisa los datos","value above entered costs":"el valor supera los costes indicados","costs exceed the value of the eggs":"los costes superan el valor de los huevos","Enter a message of at least 10 characters.":"Escribe un mensaje de al menos 10 caracteres.","Hello!\n\n":"¡Hola!\n\n","\nReply email: ":"\nCorreo de respuesta: ","BalconyFarm enquiry":"Consulta sobre BalconyFarm","Text copied.":"Texto copiado.","Text selected. Use your keyboard shortcut to copy it.":"Texto seleccionado. Cópialo con el atajo de teclado."};
const german = {"Menu +":"Menü +","Close ×":"Schließen ×"," hens":" Hühner"," eggs":" Eier"," PLN":" PLN","Check your inputs":"Prüfe deine Eingaben","value above entered costs":"Wert über den eingegebenen Kosten","costs exceed the value of the eggs":"Kosten übersteigen den Wert der Eier","Enter a message of at least 10 characters.":"Gib eine Nachricht mit mindestens 10 Zeichen ein.","Hello!\n\n":"Hallo!\n\n","\nReply email: ":"\nAntwortadresse: ","BalconyFarm enquiry":"Anfrage zu BalconyFarm","Text copied.":"Text kopiert.","Text selected. Use your keyboard shortcut to copy it.":"Text markiert. Kopiere ihn mit deiner Tastenkombination."};
const chinese = {"Menu +":"菜单 +","Close ×":"关闭 ×"," hens":" 只母鸡"," eggs":" 枚"," PLN":" PLN","Check your inputs":"请检查输入数据","value above entered costs":"鸡蛋价值高于填写的支出","costs exceed the value of the eggs":"支出高于鸡蛋价值","Enter a message of at least 10 characters.":"请输入至少10个字符的留言。","Hello!\n\n":"你好！\n\n","\nReply email: ":"\n回复邮箱：","BalconyFarm enquiry":"BalconyFarm 咨询","Text copied.":"文本已复制。","Text selected. Use your keyboard shortcut to copy it.":"文本已选中，请使用快捷键复制。"};
const french = {"Menu +":"Menu +","Close ×":"Fermer ×"," hens":" poules"," eggs":" œufs"," PLN":" PLN","Check your inputs":"Vérifiez vos données","value above entered costs":"la valeur dépasse les dépenses saisies","costs exceed the value of the eggs":"les dépenses dépassent la valeur des œufs","Enter a message of at least 10 characters.":"Saisissez un message d’au moins 10 caractères.","Hello!\n\n":"Bonjour !\n\n","\nReply email: ":"\nE-mail de réponse : ","BalconyFarm enquiry":"Demande concernant BalconyFarm","Text copied.":"Texte copié.","Text selected. Use your keyboard shortcut to copy it.":"Texte sélectionné. Copiez-le avec votre raccourci clavier."};
const portuguese = {"Menu +":"Menu +","Close ×":"Fechar ×"," hens":" galinhas"," eggs":" ovos"," PLN":" PLN","Check your inputs":"Verifique os dados","value above entered costs":"o valor excede os custos introduzidos","costs exceed the value of the eggs":"os custos excedem o valor dos ovos","Enter a message of at least 10 characters.":"Escreva uma mensagem com pelo menos 10 caracteres.","Hello!\n\n":"Olá!\n\n","\nReply email: ":"\nE-mail de resposta: ","BalconyFarm enquiry":"Pedido de informação sobre BalconyFarm","Text copied.":"Texto copiado.","Text selected. Use your keyboard shortcut to copy it.":"Texto selecionado. Copie-o com o atalho de teclado."};
const dutch = {"Menu +":"Menu +","Close ×":"Sluiten ×"," hens":" kippen"," eggs":" eieren"," PLN":" PLN","Check your inputs":"Controleer je invoer","value above entered costs":"de waarde is hoger dan de ingevoerde kosten","costs exceed the value of the eggs":"de kosten zijn hoger dan de waarde van de eieren","Enter a message of at least 10 characters.":"Voer een bericht van minimaal 10 tekens in.","Hello!\n\n":"Hallo!\n\n","\nReply email: ":"\nE-mailadres voor antwoord: ","BalconyFarm enquiry":"Vraag over BalconyFarm","Text copied.":"Tekst gekopieerd.","Text selected. Use your keyboard shortcut to copy it.":"Tekst geselecteerd. Kopieer deze met je sneltoets."};
const swedish = {"Menu +":"Meny +","Close ×":"Stäng ×"," hens":" hönor"," eggs":" ägg"," PLN":" PLN","Check your inputs":"Kontrollera dina uppgifter","value above entered costs":"värdet överstiger de angivna kostnaderna","costs exceed the value of the eggs":"kostnaderna överstiger äggens värde","Enter a message of at least 10 characters.":"Skriv ett meddelande med minst 10 tecken.","Hello!\n\n":"Hej!\n\n","\nReply email: ":"\nE-postadress för svar: ","BalconyFarm enquiry":"Fråga om BalconyFarm","Text copied.":"Texten har kopierats.","Text selected. Use your keyboard shortcut to copy it.":"Texten har markerats. Kopiera den med ditt kortkommando."};
const translations = {ru: russian, es: spanish, de: german, 'zh-Hans': chinese, fr: french, 'pt-PT': portuguese, nl: dutch, sv: swedish};
const tr = (pl,en) => LANG === 'pl' ? pl : (translations[LANG]?.[en] ?? en);
const ruPlural = (n, forms) => forms[n % 100 >= 11 && n % 100 <= 14 ? 2 : n % 10 === 1 ? 0 : n % 10 >= 2 && n % 10 <= 4 ? 1 : 2];
const siteRoot = new URL(LANG === 'pl' ? './' : '../', document.baseURI);

// No framework, account, runtime API, or build step is required by this site.
const $ = (selector) => document.querySelector(selector);
const header = $('.site-header');
const menuButton = $('.menu-toggle');
const menu = $('#mobile-menu');
const journey = $('.farm-journey');
function closeMenu() {
  menu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = tr('Menu +', 'Menu +');
  header.classList.remove('site-header--open');
}
menuButton.addEventListener('click', () => {
  const open = menu.hidden;
  menu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? tr('Zamknij ×', 'Close ×') : tr('Menu +', 'Menu +');
  header.classList.toggle('site-header--open', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); menuButton.focus(); } });
function updateHeader() { header.classList.toggle('site-header--solid', journey.getBoundingClientRect().bottom < header.offsetHeight); }
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);
updateHeader();

// Same single-film progression as the original journey, with coalesced seeking.
function setupJourney() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 860px)');
  const coarse = window.matchMedia('(hover: none) and (pointer: coarse)');
  let abort;
  let video;
  let blobUrl;
  let raf = 0;
  let source;
  let ready = false;
  let stopped = false;
  let current = 0;
  let target = 0;
  let top = 0;
  let distance = 1;
  const layer = $('[data-scroll-scrub-layer]');
  const clamp = n => Math.max(0, Math.min(1, n));
  const mobileSource = () => mobile.matches || coarse.matches;
  function layout() {
    top = journey.getBoundingClientRect().top + window.scrollY;
    // The full generated film resolves while the final story chapter is visible.
    distance = Math.max(journey.offsetHeight - window.innerHeight, 1);
    updateTarget();
  }
  function updateTarget() {
    const progress = clamp((window.scrollY - top) / distance);
    const centered = progress - .5;
    target = .85 * progress + .15 * 4 * centered ** 3 + .075;
    journey.style.setProperty('--ss-progress', String(progress));
  }
  function cleanupMedia() {
    abort?.abort();
    ready = false;
    if(video) {video.pause();video.remove();video.removeAttribute('src');video.load();video=null;}
    if(blobUrl) URL.revokeObjectURL(blobUrl);
    blobUrl=null;
    delete layer.dataset.videoPainted;
  }
  async function loadMedia() {
    cleanupMedia();
    if(reduce.matches || stopped) return;
    const src = mobileSource() ? './assets/world/scene-01-mobile.mp4' : './assets/world/scene-01.mp4';
    source = src;
    abort = new AbortController();
    const request = abort;
    try {
      const response = await fetch(new URL(src, siteRoot), {signal:request.signal});
      if(!response.ok) throw new Error('Film unavailable');
      const blob = await response.blob();
      if(request.signal.aborted || stopped || source !== src || reduce.matches) return;
      blobUrl = URL.createObjectURL(blob);
      const player = document.createElement('video');
      video = player;
      player.className='scroll-scrub__video';player.muted=true;player.playsInline=true;player.preload='auto';
      player.setAttribute('muted','');player.setAttribute('playsinline','');player.setAttribute('aria-hidden','true');
      player.addEventListener('loadedmetadata',()=>{if(video===player){ready=true;updateTarget();}}, {once:true});
      player.addEventListener('seeked',()=>{if(video===player)layer.dataset.videoPainted='true';}, {once:true});
      player.addEventListener('error',()=>{if(video===player)cleanupMedia();}, {once:true});
      player.src=blobUrl;layer.append(player);
    } catch(e) {
      // Preserve the exact first-frame poster if the network/media fails.
      if(!request.signal.aborted) layer.dataset.videoFailed='true';
    }
  }
  function tick() {
    if(stopped || reduce.matches) return;
    if(ready && video && !video.seeking) {
      current += (target-current)*.2;
      const time=clamp(current)*Math.max(0,video.duration-.025);
      if(Math.abs(video.currentTime-time)>.015) video.currentTime=time;
    }
    raf=requestAnimationFrame(tick);
  }
  async function prime() {
    if(!video || !mobileSource() || reduce.matches) return;
    try {await video.play();video.pause();} catch { /* Poster remains usable. */ }
  }
  function mediaChanged() {
    cancelAnimationFrame(raf);cleanupMedia();current=target;
    if(!reduce.matches){void loadMedia();raf=requestAnimationFrame(tick);}
    layout();
  }
  mobile.addEventListener('change',mediaChanged);reduce.addEventListener('change',mediaChanged);
  window.addEventListener('scroll',updateTarget,{passive:true});window.addEventListener('resize',layout);
  window.addEventListener('orientationchange',layout);window.addEventListener('pointerdown',prime,{passive:true});
  layout();if(!reduce.matches){void loadMedia();raf=requestAnimationFrame(tick);}
  window.addEventListener('pagehide',()=>{stopped=true;cancelAnimationFrame(raf);cleanupMedia();});
  window.addEventListener('pageshow',event=>{if(event.persisted){stopped=false;mediaChanged();}});
}
setupJourney();

const fields = ['hens','eggs','price','feed','bedding','other'];
const money = value => new Intl.NumberFormat(({pl:'pl-PL',en:'en-GB',ru:'ru-RU',es:'es-ES',de:'de-DE','zh-Hans':'zh-CN',fr:'fr-FR','pt-PT':'pt-PT',nl:'nl-NL',sv:'sv-SE'})[LANG] ?? 'en-GB',{maximumFractionDigits:0}).format(value);
function calculate() {
  const input=fields.map(id=>$('#'+id));
  const valid=input.every(el=>el.value!==''&&Number.isFinite(Number(el.value))&&Number(el.value)>=Number(el.min)&&Number(el.value)<=Number(el.max));
  const [hens,eggs,price,feed,bedding,other]=input.map(el=>Number(el.value));
  $('#hens-count').replaceChildren(document.createTextNode(String(hens)));
  const unit=document.createElement('span');unit.textContent=RU ? ' '+ruPlural(hens,['курица','курицы','кур']) : LANG === 'es' ? (hens === 1 ? ' gallina' : ' gallinas') : LANG === 'de' ? (hens === 1 ? ' Huhn' : ' Hühner') : LANG === 'fr' ? (hens === 1 ? ' poule' : ' poules') : LANG === 'pt-PT' ? (hens === 1 ? ' galinha' : ' galinhas') : LANG === 'nl' ? (hens === 1 ? ' kip' : ' kippen') : LANG === 'sv' ? (hens === 1 ? ' höna' : ' hönor') : tr(' szt.', ' hens');$('#hens-count').append(unit);
  $('#calculator-error').hidden=valid;
  const monthly=hens*eggs*30/7;
  const value=monthly*price;
  const costs=feed+bedding+other;
  const balance=value-costs;
  $('#balance').textContent=valid?money(balance):'…';
  $('#monthly-eggs').textContent=valid?money(monthly)+(RU ? ' '+ruPlural(Math.round(monthly),['яйцо','яйца','яиц']) : LANG === 'fr' ? (Math.round(monthly) === 1 ? ' œuf' : ' œufs') : LANG === 'pt-PT' ? (Math.round(monthly) === 1 ? ' ovo' : ' ovos') : LANG === 'nl' ? (Math.round(monthly) === 1 ? ' ei' : ' eieren') : tr(' szt.', ' eggs')):'…';
  $('#egg-value').textContent=valid?money(value)+tr(' zł', ' PLN'):'…';
  $('#total-costs').textContent=valid?money(costs)+tr(' zł', ' PLN'):'…';
  $('#balance-explanation').textContent=!valid?tr('Uzupełnij założenia', 'Check your inputs'):balance>=0?tr('wartość ponad wpisane koszty', 'value above entered costs'):tr('koszty powyżej wartości jajek', 'costs exceed the value of the eggs');
}
fields.forEach(id=>$('#'+id).addEventListener('input',calculate));calculate();

const contactForm = $('#contact-form');
const preview = $('#message-preview');
contactForm.addEventListener('submit',e=>{
  e.preventDefault();if(!contactForm.reportValidity())return;
  const data=new FormData(contactForm);
  const name=String(data.get('name')).trim();const email=String(data.get('email')).trim();const message=String(data.get('message')).trim();
  if(name.length<2||message.length<10){$('#message').setCustomValidity(tr('Wpisz wiadomość zawierającą co najmniej 10 znaków.', 'Enter a message of at least 10 characters.'));$('#message').reportValidity();return;}
  const text=tr('Cześć!\n\n', 'Hello!\n\n')+message+'\n\n'+name+tr('\nAdres do odpowiedzi: ', '\nReply email: ')+email;
  $('#prepared-message').value=text;
  $('#email-link').href='mailto:tomasz.jader@gmail.com?subject='+encodeURIComponent(tr('Zapytanie o BalconyFarm', 'BalconyFarm enquiry'))+'&body='+encodeURIComponent(text);
  preview.hidden=false;contactForm.hidden=true;$('#copy-status').textContent='';$('#prepared-message').focus();
});
$('#message').addEventListener('input',()=>$('#message').setCustomValidity(''));
$('#copy-message').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText($('#prepared-message').value);$('#copy-status').textContent=tr('Treść skopiowana.', 'Text copied.');}
  catch{$('#prepared-message').focus();$('#prepared-message').select();$('#copy-status').textContent=tr('Zaznaczono treść. Skopiuj ją skrótem klawiaturowym.', 'Text selected. Use your keyboard shortcut to copy it.');}
});
$('#edit-message').addEventListener('click',()=>{contactForm.hidden=false;preview.hidden=true;$('#message').focus();});

const languagePicker = document.querySelector('.language-picker');
document.addEventListener('click', event => {
  if (languagePicker?.open && !languagePicker.contains(event.target)) languagePicker.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && languagePicker?.open) {
    languagePicker.open = false;
    languagePicker.querySelector('summary').focus();
  }
});
