// Примеры данных (можно загружать JSON с сервера)
const timelineData = [
   {id:1,date:'2024-08-01',type:'court',title:'Подача иска',text:'Исковое заявление подано к дилеру.'},
   {id:2,date:'2024-09-10',type:'expert',title:'Назначена экспертиза',text:'Техническая экспертиза по двигателю.'},
   {id:3,date:'2024-10-05',type:'comm',title:'Переписка',text:'Переписка между сторонами.'}
 ];
 
 const docsData = [
   {id:1,type:'claims',title:'Исковое заявление №1',file:'#'},
   {id:2,type:'expert',title:'Отчёт эксперта',file:'#'}
 ];
 
 function renderTimeline(filter='all'){
   const container = document.getElementById('timelineContainer');
   container.innerHTML='';
   timelineData.filter(e => filter==='all' || e.type===filter).forEach(e=>{
     const el = document.createElement('div'); el.className='event';
     el.innerHTML = `<div class="small text-muted">${e.date}</div><h3 class="h6">${e.title}</h3><p>${e.text}</p>`;
     container.appendChild(el);
   });
 }
 
 function renderDocs(){
   const grid = document.getElementById('docsGrid'); grid.innerHTML='';
   docsData.forEach(d=>{
     const col = document.createElement('div'); col.className='col-12 col-md-6 col-lg-4';
     col.innerHTML = `<div class="card h-100"><div class="card-body"><h3 class="h6">${d.title}</h3><p class="small text-muted">${d.type}</p><a href="${d.file}" class="btn btn-sm btn-outline-primary">Открыть</a></div></div>`;
     grid.appendChild(col);
   })
 }
 
 // Поиск (клиентский пример)
 document.getElementById('siteSearch').addEventListener('input', function(e){
   const q = this.value.trim().toLowerCase();
   const res = [];
   // поиск по простым датасетам
   timelineData.forEach(t=>{ if((t.title+t.text).toLowerCase().includes(q)) res.push(`<div>Хронология: ${t.title} — ${t.date}</div>`);});
   docsData.forEach(d=>{ if((d.title).toLowerCase().includes(q)) res.push(`<div>Документ: ${d.title}</div>`);});
   document.getElementById('searchResults').innerHTML = q? res.join('') : '';
 });
 
 // Фильтры
 document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click', function(){
   const type = this.dataset.type;
   document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
   this.classList.add('active');
   // простой фильтр client-side
   document.getElementById('docsGrid').querySelectorAll('.card').forEach(card=>card.parentElement.style.display='');
   if(type!=='all'){
     // скрываем не подходящие (demo)
     Array.from(document.getElementById('docsGrid').children).forEach(col=>{
       const t = col.querySelector('.small').textContent;
       if(t!==type) col.style.display='none';
     })
   }
 }));
 
 // Подписка и отправка форм (используем fetch -> submit.php)
 document.getElementById('subscribeForm').addEventListener('submit', async function(e){
   e.preventDefault();
   const data = new FormData(this);
   const resp = await fetch(this.action, {method:'POST', body:data});
   const json = await resp.json();
   document.getElementById('sub-msg').textContent = json.message || 'Спасибо!';
   if(json.ok) document.getElementById('count-subs').textContent = json.subs || document.getElementById('count-subs').textContent;
 });
 
 document.getElementById('storyForm').addEventListener('submit', async function(e){
   e.preventDefault();
   const data = new FormData(this);
   const resp = await fetch(this.action, {method:'POST', body:data});
   const json = await resp.json();
   document.getElementById('story-msg').textContent = json.message || 'Спасибо, история принята.';
   if(json.ok) this.reset();
 });
 
 // Инициализация
 renderTimeline(); renderDocs();
 
 document.getElementById('timelineFilter').addEventListener('change', (e)=>renderTimeline(e.target.value));