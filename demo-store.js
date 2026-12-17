const key='winter-public-demo-v1';
export function read(){try{return JSON.parse(localStorage.getItem(key)||'[]');}catch{return [];}}
export function tables(){const list=read();return Array.from({length:7},(_,i)=>({number:i+1,booked:list.some(x=>x.table===i+1&&x.status==='confirmed')}));}
export function save(table){if(!Number.isInteger(table)||table<1||table>7||tables().find(x=>x.number===table).booked)throw Error('Этот стол занят в вашем демосценарии. Выберите другой.');const data=read(),id='DEMO-'+Date.now().toString(36);data.push({id,table,status:'pending',paid:0});try{localStorage.setItem(key,JSON.stringify(data));}catch{throw Error('Браузер запрещает локальное хранение. Разрешите его для демонстрации.');}return {id};}
export function confirm(id){const data=read(),b=data.find(x=>x.id===id);if(!b)throw Error('Демозаявка не найдена');if(data.some(x=>x.id!==id&&x.table===b.table&&x.status==='confirmed'))throw Error('Стол уже занят в вашем демосценарии.');b.status='confirmed';b.paid=1500;localStorage.setItem(key,JSON.stringify(data));}
export function reset(){localStorage.removeItem(key);location.reload();}
