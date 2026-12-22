'use strict';
const get = id => document.getElementById(id);
const questions = [
  {a:2,b:3,options:[4,5,6]},
  {a:3,b:1,options:[4,3,5]},
  {a:2,b:4,options:[7,5,6]}
];
const answers = document.querySelector('.answers');
const choices = Array.from(answers.querySelectorAll('button'));
const steps = Array.from(document.querySelectorAll('.steps b'));
let question = 0;
function showQuestion() {
  const {a,b,options} = questions[question];
  get('count').textContent = 'Question ' + (question+1) + ' of ' + questions.length;
  steps.forEach((dot,i) => dot.classList.toggle('active',i<=question));
  for (const [element,n] of [['left',a],['right',b]]) {
    get(element).replaceChildren(...Array.from({length:n},()=>document.createElement('i')));
  }
  get('code').querySelectorAll('b').forEach((num,i) => num.textContent=[a,b][i]);
  choices.forEach((button,i) => {
    button.disabled=false;
    button.textContent=options[i];
    button.className='';
  });
  answers.setAttribute('aria-label','What is '+a+' plus '+b+'? Choose a number.');
  get('next').hidden=true;
  get('hint').textContent='Count the dots, then pick a number.';
}
choices.forEach(button => button.addEventListener('click',()=>{
  const {a,b}=questions[question];
  if (Number(button.textContent)!==a+b) {
    button.className='retry';
    get('hint').textContent='Try again. Count all '+a+' blue and '+b+' orange dots.';
    return;
  }
  choices.forEach(el=>{el.disabled=true;el.className='';});
  button.className='correct';
  get('hint').textContent='Yes! '+a+' + '+b+' = '+(a+b)+'.';
  get('next').textContent=question===questions.length-1?'Try again ↻':'Next sum →';
  get('next').hidden=false;
  get('next').focus({preventScroll:true});
}));
get('next').addEventListener('click',()=>{
  question=(question+1)%questions.length;
  showQuestion();
  choices[0].focus({preventScroll:true});
});
showQuestion();
answers.hidden=false;
const dialog=document.querySelector('dialog');
const titles=['What is Python?','Try Python online','Add two numbers','Check your answers'];
let previewPage=1;
function turnTo(n) {
  previewPage=Math.min(titles.length,Math.max(1,n));
  get('sheet').src='page-'+previewPage+'.webp';
  get('sheet').alt='Page '+previewPage+'. '+titles[previewPage-1]+'. Open the PDF for selectable text and form fields.';
  get('page-number').textContent=previewPage+' / '+titles.length;
  get('prev-page').disabled=previewPage===1;
  get('next-page').disabled=previewPage===titles.length;
}
get('preview').addEventListener('click',e=>{
  if (!dialog.showModal || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  turnTo(1);
  dialog.showModal();
});
get('close').addEventListener('click',()=>dialog.close());
get('prev-page').addEventListener('click',()=>turnTo(previewPage-1));
get('next-page').addEventListener('click',()=>turnTo(previewPage+1));
dialog.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft') turnTo(previewPage-1);
  if(e.key==='ArrowRight') turnTo(previewPage+1);
});
dialog.addEventListener('click',e=>{
  if (e.target===dialog) dialog.close();
});
const release=document.querySelector('.release');
const product=release.dataset.workbookUrl.trim();
if(product && /^https:\/\/(?:www\.)?topmate\.io\//i.test(product)){
  const a=release.querySelector('a');
  a.href=product;
  a.hidden=false;
  release.querySelector('span').hidden=true;
}
