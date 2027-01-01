'use strict';
(()=>{
const records=[
{date:'2027-01-01',tag:'КРАФТЫ',title:'Добавлен крафт красной флешки (80 рецептов)',description:'',image:'zone-zone6.jpg',page:'craft',action:'Открыть крафты'},
{date:'2027-01-01',tag:'КРАФТЫ',title:'Добавлен просмотр результата крафта',description:'',image:'zone-zone4.jpg',page:'craft',action:'Открыть крафты'},
{date:'2026-12-31',tag:'СООБЩЕСТВО',title:'Добавлена регистрация пользователей',description:'',image:'zone-zone4.jpg',page:'home',action:'На главную'},
{date:'2026-12-31',tag:'СООБЩЕСТВО',title:'Добавлен счётчик пользователей онлайн',description:'',image:'zone-zone2.jpg',page:'home',action:'На главную'},
{date:'2026-12-31',tag:'СООБЩЕСТВО',title:'Добавлено управление ролями пользователей',description:'',image:'zone-zone5.jpg',page:'home',action:'На главную'},
{date:'2026-12-31',tag:'СООБЩЕСТВО',title:'Добавлен общий чат со смайликами',description:'',image:'zone-zone3.jpg',page:'home',action:'На главную'},
{date:'2026-12-31',tag:'НОВОСТИ',title:'Добавлена лента новостей КПК',description:'',image:'zone-zone1.jpg',page:'news',action:'Открыть новости'},
{date:'2026-12-31',tag:'АВТОМОБИЛИ',title:'Добавлена вкладка «Автомобили» (22 машины)',description:'',image:'zone-zone5.jpg',page:'cars',action:'Открыть автомобили'},
{date:'2026-12-31',tag:'АРТЕФАКТЫ',title:'Добавлена вкладка «Артефакты»',description:'',image:'zone-zone7.jpg',page:'artifact',action:'Открыть артефакты'},
{date:'2026-12-31',tag:'ИНТЕРФЕЙС',title:'Обновлён дизайн КПК CULT',description:'',image:'zone-zone4.jpg',page:'home',action:'На главную'},
{date:'2026-12-31',tag:'МОНИТОРИНГ',title:'Добавлен таймер рестарта серверов',description:'',image:'zone-zone2.jpg',page:'home',action:'Посмотреть таймер'},
{date:'2026-12-31',tag:'В РАЗРАБОТКЕ',title:'Добавлена вкладка «Торговцы» (цены ожидаются)',description:'',image:'zone-zone3.jpg',page:'trade',action:'Раздел торговцев'},
{date:'2026-12-30',tag:'ПУБЛИКАЦИЯ',title:'Сайт опубликован на GitHub Pages',description:'',image:'zone-zone1.jpg',page:'home',action:'На главную'},
{date:'2026-12-30',tag:'КРАФТЫ',title:'Добавлены 79 крафтов и калькулятор',description:'',image:'zone-zone6.jpg',page:'craft',action:'Открыть крафты'}
];
const date=s=>new Date(s+'T12:00:00+03:00').toLocaleDateString('ru-RU',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Europe/Moscow'});
document.getElementById('homeNews').innerHTML=records.slice(0,3).map(n=>'<article class="card news-card"><img src="'+n.image+'" alt="Скриншот игровой Зоны"><div><small>'+n.tag+' · <time datetime="'+n.date+'">'+date(n.date)+'</time></small><h3>'+n.title+'</h3><button data-page="news" class="link-button">Подробнее</button></div></article>').join('');
document.getElementById('siteNews').innerHTML=records.map(n=>'<article class="card timeline-card"><img loading="lazy" src="'+n.image+'" alt="Скриншот игровой Зоны"><div class="news-content"><div class="news-meta"><span class="tag">'+n.tag+'</span><time datetime="'+n.date+'">'+date(n.date)+'</time></div><h2>'+n.title+'</h2><button class="link-button" data-page="'+n.page+'">'+n.action+'</button></div></article>').join('');
document.querySelector('.news-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-news-filter]');if(!b)return;const site=b.dataset.newsFilter==='site';document.getElementById('siteNews').hidden=!site;document.getElementById('officialNews').hidden=site;for(const x of document.querySelectorAll('.news-tabs button'))x.classList.toggle('active',x===b)});
})();
