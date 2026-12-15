/* Материал можно заменить, сохранив уникальные id и баланс двух звуков. */
const WORDS = ['Мячик','Кисть','Бычок','Кочка','Утёнок','Чайка','Тюлень','Чек','Тюбик','Чайник','Винтик','Бабочка','Пять','Телега','Черепаха','Утюг','Чулки','Тюльпан','Чашка','Тяпка','Ключ','Телефон','Печка','Ботинки','Бочка'];
const PHRASES = ['У учителя ботиночки.','В тачке аптечка.','На тучке птичка.','У учителя выключатель.','В тачке ботиночки.','У птички перчатки.','У учителя печать.','У птички ботиночки.','В тачке выключатель.','У учителя котёночек.','На печке птичка.','В тачке котёночек.','На аптечке птичка.','Учитель в тачке.','У котёночка ботиночки.','В тачке водичка.','У птички водичка.','Учитель на печке.','У котёночка водичка.','Птичка в тенёчке.'];
const MATERIAL = [WORDS,PHRASES].map((items,l)=>items.map((name,i)=>({
 id:(l?'p':'w')+(i+1), name, level:l+1, image:'assets/'+(l?'phrases':'words')+'/'+(i+1)+'.webp'+(!l&&i===7?'?v=2':''),
 sound:l?'Ч и Ть':[2,5,7,9,11,13,14,16,18,20,22,24].includes(i+1)?'Ть':'Ч'
})));
const COLORS=['#ff4543','#228bf9','#ffda25','#6acb35'];
const COLORNAMES=['Красный','Синий','Жёлтый','Зелёный'];
const PAINTS=['#fb383e','#ff8826','#ffde28','#abeb3e','#30bb59','#62cbff','#2262e9','#7a39db','#c49afb','#ff81bd','#965335','#f2cc99','#9faabd','#202134','#ffffff','#18d2bc'];
const NAMES=['Красный','Оранжевый','Жёлтый','Салатовый','Зелёный','Голубой','Синий','Фиолетовый','Сиреневый','Розовый','Коричневый','Бежевый','Серый','Чёрный','Белый','Бирюзовый'];
const STORIES=['Прогулка с птичкой','Чаепитие','Готовим печенье','Игра в мяч','Звонок со льдины'];
function shuffled(arr){
 let a=arr.slice();
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function deck(level,n){
 const pool=MATERIAL[level-1],items=level===1?shuffled(['Ч','Ть'].flatMap(s=>shuffled(pool.filter(v=>v.sound===s)).slice(0,n/2))):shuffled(pool).slice(0,n);
 const cols=n===20?5:4,left=Array(4).fill(n/4),list=[];
 function place(i){
   if(i===n)return true;
   for(let c of shuffled([0,1,2,3]).sort((a,b)=>left[b]-left[a])){
     if(!left[c]||list[i-cols]===c||(i%cols&&list[i-1]===c))continue;
     list[i]=c;left[c]--;if(place(i+1))return true;left[c]++
   }
 }
 place(0);return items.map((item,i)=>({...item,color:list[i]}))
}
function pref(key,fallback){try{return localStorage.getItem('klyaksa.'+key)??fallback}catch{return fallback}}
function remember(key,value){try{localStorage.setItem('klyaksa.'+key,value)}catch{}}
