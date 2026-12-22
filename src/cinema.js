const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const tabs = $$('.scene-tabs [role=tab]');
const panels = $$('.scene-panel');
let scene = 0;
function showScene(index, focus = false) {
  scene = (index + tabs.length) % tabs.length;
  tabs.forEach((tab,i) => {
    tab.setAttribute('aria-selected', String(i === scene));
    tab.tabIndex = i === scene ? 0 : -1;
    panels[i].hidden = i !== scene;
  });
  $('#scene-counter').textContent = 'SCENE 0' + (scene + 1) + ' / 04';
  if (focus) tabs[scene].focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => showScene(i));
  tab.addEventListener('keydown', e => {
    const target = {ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
    if (target !== undefined) { e.preventDefault(); showScene(target,true); }
  });
});
$('#prev-scene').addEventListener('click', () => showScene(scene-1));
$('#next-scene').addEventListener('click', () => showScene(scene+1));
const matches = {
  consulting:['Graduate Technology Consultant / Business Analyst','Systems literacy from my degree, cross-cultural communication from mentoring and practical workflow improvement from Amazon.'],
  support:['IT Service Desk / Support Analyst · IT Training & Adoption · CRM Administration','Hardware and OS troubleshooting, structured technical communication, visual teaching and patient, learner-centred support. I am interested in developing CRM administration expertise.'],
  accounts:['Technical Account Management / Customer Support','Frontline customer service, clear communication, active listening, cross-cultural collaboration and calm judgment under pressure.'],
  operations:['Operations Graduate Scheme','Process-driven fulfilment experience, a submitted workflow improvement proposal, team coordination through mentoring and a strong focus on safety and accuracy.']
};
$$('[data-role]').forEach(button => button.addEventListener('click', () => {
  $$('[data-role]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const [title,description]=matches[button.dataset.role];
  $('#role-match h4').textContent=title;
  $('#role-match p').textContent=description;
}));
$('#print-profile').addEventListener('click',()=>window.print());
const trailer = $('#trailer');
const frames = [
  {tone:'intro',kicker:'THE OPENING',line:'The human side of technology.',detail:'Adithyan Santhakumar · Computer Science graduate · Sheffield'},
  {tone:'stage',kicker:'SCENE 01 / LEADERSHIP',line:'A room full of strangers. A reason to connect.',detail:'International Student Ambassador & Super Mentor · Sheffield Hallam University'},
  {tone:'classroom',kicker:'SCENE 02 / TRAINING',line:'Make the complicated feel simple.',detail:'One-to-one conversational English tutoring · Visual teaching'},
  {tone:'operations',kicker:'SCENE 03 / OPERATIONS',line:'There has to be a clearer way.',detail:'Amazon fulfilment · Submitted workflow improvement proposal'},
  {tone:'human',kicker:'SCENE 04 / CUSTOMER CARE',line:'Calm is a skill.',detail:'Person-centred care · Frontline customer service'},
  {tone:'final',kicker:'THE NEXT CHAPTER',line:'People. Systems. Possibilities.',detail:'Graduate consulting · IT support & adoption · Operations · Customer-facing technology'}
];
let elapsed=0, running=false, interval=null, lastTime=0, current=-1;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
function draw() {
  const index=Math.min(frames.length-1,Math.floor(elapsed/5));
  if (index!==current) {
    current=index; const f=frames[index];
    $('.trailer-screen').dataset.tone=f.tone;
    $('#trailer-kicker').textContent=f.kicker;
    $('#trailer-line').textContent=f.line;
    $('#trailer-detail').textContent=f.detail;
    const el=$('.trailer-text'); el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter');
  }
  $('#progress-fill').style.width=(elapsed/30*100)+'%';
  $('.trailer-progress').setAttribute('aria-valuenow',String(Math.floor(elapsed)));
  $('#timecode').textContent='00:'+String(Math.floor(elapsed)).padStart(2,'0')+' / 00:30';
  $('#trailer-toggle').textContent=elapsed>=30?'Replay':running?'Pause':'Play';
}
function pause(){running=false;clearInterval(interval);interval=null;draw();}
function start(){if(elapsed>=30)elapsed=0;running=true;lastTime=performance.now();clearInterval(interval);interval=setInterval(()=>{const now=performance.now();elapsed=Math.min(30,elapsed+(now-lastTime)/1000);lastTime=now;if(elapsed>=30)pause();else draw();},100);draw();}
$('#play').addEventListener('click',()=>{ elapsed=0;current=-1;trailer.showModal();document.body.classList.add('modal-open');draw();if(!reduced.matches)start();$('#close-trailer').focus(); });
$('#close-trailer').addEventListener('click',()=>trailer.close());
trailer.addEventListener('close',()=>{pause();document.body.classList.remove('modal-open');$('#play').focus();});
$('#trailer-toggle').addEventListener('click',()=>running?pause():start());
$('#trailer-prev').addEventListener('click',()=>{elapsed=Math.max(0,(current-1)*5);lastTime=performance.now();draw();});
$('#trailer-next').addEventListener('click',()=>{elapsed=Math.min(25,(current+1)*5);lastTime=performance.now();draw();});
$('#trailer-skip').addEventListener('click',()=>{trailer.close();setTimeout(()=>$('#recruiter').scrollIntoView(),0);});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause();});
