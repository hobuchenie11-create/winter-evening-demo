import {dialogue} from './dialogue.js?v=menu-food-2';import {reset} from './demo-store.js';
const state={},$=s=>document.querySelector(s);$('#reset-demo').onclick=reset;
function bubble(text,guest=false){const p=document.createElement('p');p.className=guest?'bubble guest':'bubble';p.textContent=text;$('#messages').append(p);p.scrollIntoView({block:'nearest'});}
function reply(text,initial=false){$('#choices').replaceChildren();if(!initial)bubble(text,true);try{const result=dialogue(state,text);bubble(result.text);for(const c of result.choices||[]){const b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=()=>reply(c);$('#choices').append(b);}}catch{bubble('Не удалось выполнить локальную демонстрацию. Разрешите хранение данных браузером или начните заново.');}}
$('#chat-form').onsubmit=e=>{e.preventDefault();const input=$('#reply');if(input.value.trim()){reply(input.value);input.value='';}};reply('/start',true);

