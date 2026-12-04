const $=s=>document.querySelector(s), main=$('main'),nav=$('nav'),sheet=$('dialog'),ic=k=>icons[k]
let d={en:false,fav:[],bag:[],orders:[],name:'',pickup:false,note:'',memo:{}}
try{Object.assign(d,JSON.parse(localStorage.getItem('nexo1')))}catch{}
const t=(fa,en)=>d.en?en:fa, num=n=>n.toLocaleString(t('fa-IR','en-US')),money=p=>num(p*1000)+' '+t('تومان','T'),nameOf=i=>items[i][d.en?3:0]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
let timer
function toast(s){$('output').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('output').textContent='',1800)}
function save(){try{localStorage.setItem('nexo1',JSON.stringify(d))}catch{toast(t('ذخیره در دستگاه ممکن نیست','Device storage unavailable'))}}
const btn=(action,body,cl='',label='')=>`<button class="${cl}" onclick="${action}" ${label?'aria-label="'+esc(label)+'"':''}>${body}</button>`
const round=(a,k,l)=>btn(a,ic(k),'round',l)
const pages=['home','menu','order','profile','crm']
const titles=()=>t(['خانه','منو','سفارش','پروفایل','مشتریان'],['Home','Menu','Order','Profile','Customers'])
const cats=()=>t(['همه','قهوه','ماچا و اوبه','چای و دمنوش','نوشیدنی گرم','شیک','نوشیدنی سرد','اسموتی','ساندویچ','محبوب‌ها'],['All','Coffee','Matcha & ube','Tea','Hot drinks','Shakes','Coolers','Smoothies','Sandwiches','Favorites'])
const group=i=>[14,17,23,30,36,43,46,49].findIndex(v=>i<v)+1
let page,category=0,q='',slide=0,last=0
const go=p=>location.hash==='#'+p?render():location.hash=p
function browse(c=0){category=c;q='';go('menu')}
function dock(){
 const count=d.bag.reduce((a,b)=>a+b.n,0)
 nav.innerHTML=pages.slice(0,4).map((p,j)=>`<a href="#${p}" onclick="if(this.hash===location.hash){if(page==='menu')browse();else render()}" aria-label="${titles()[j]}" ${(page===p||page==='crm'&&j===3)?'aria-current="page"':''}>${ic(['House','BookOpen','ShoppingBag','UserRound'][j])}<span>${titles()[j]}</span>${j===2&&count?'<b>'+num(count)+'</b>':''}</a>`).join('')
}
addEventListener('scroll',()=>{
 let y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight))
 if(sheet.open||Math.abs(y-last)<10&&y>5)return
 nav.classList.toggle('compact',y>65&&y>last);last=y
},{passive:true})
function render(){
 page=pages.includes(location.hash.slice(1))?location.hash.slice(1):'home'
 sheet.close();document.documentElement.dir=t('rtl','ltr');document.documentElement.lang=t('fa','en')
 $('header').innerHTML=`<a href="#home"><img width="112" alt="Nexo" src="media/word.svg"></a><div class="flex">${btn('visit()',ic('MapPin')+t('رشدیه، تبریز','Roshdiyeh, Tabriz'),'location') }${btn('d.en=!d.en;save();render()',t('EN','فا'),'round lang')}</div>`
 dock();nav.classList.remove('compact');last=0
 main.className=page;({home,menu,order,profile,crm})[page]()
 scrollTo(0,0)
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)main.animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})
}
function modal(title,body){
 sheet.innerHTML=`<div class="bar"><h2 id="sheetTitle">${title}</h2>${round('sheet.close()','X',t('بستن','Close'))}</div>${body}`
 sheet.setAttribute('aria-labelledby','sheetTitle');sheet.showModal();sheet.scrollTop=0
}
sheet.onclose=()=>{if(!sheet.open)sheet.replaceChildren()}
sheet.onclick=e=>{if(e.target===sheet&& (e.clientY<sheet.getBoundingClientRect().top||e.clientX<sheet.getBoundingClientRect().left||e.clientX>sheet.getBoundingClientRect().right||e.clientY>sheet.getBoundingClientRect().bottom))sheet.close()}
function statusText(){
 let clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit'}).format()
 return clock>='08:00'&&clock<'23:30'?'<i></i>'+t('باز تا ۲۳:۳۰','Open until 23:30'):t('شروع از ۸ صبح','Opens at 08:00')
}
setInterval(()=>{if($('.hours'))$('.hours').innerHTML=statusText()},30000)
function visit(){modal(t('کافه نکسو','Visit Nexo'),`<img class="poster" src="media/6.jpg" alt="Nexo"><p>${t('تبریز، شهرک رشدیه، بعد از کوی دوم','Tabriz, Roshdiyeh, past the second alley')}</p><p>${t('هر روز ۸ تا ۲۳:۳۰','Daily 08:00–23:30')}</p><a class="primary" href="tel:+989002868555">${ic('Phone')} <bdi>0900 286 8555</bdi></a><a class="link" href="https://www.instagram.com/nexo.connection/" target="_blank" rel="noopener">@nexo.connection ↗</a>`)}
function home(){
 main.innerHTML=`<section class="hero" dir="ltr"><div class="photos">${[5,4,8].map((v,j)=>`<img class="${j===slide?'visible':''}" src="media/${v}.jpg" alt="">`).join('')}</div><div class="heroText"><small>NEXO CONNECTION</small><h1>${t('<span dir="rtl">اینجا قصه‌ها<br>شروع می‌شن.</span>','Where stories<br><em>start.</em>')}</h1>${btn('browse()',t('دیدن منو','Explore menu')+ic('ArrowUpRight'),'white')}</div>${btn('visit()',statusText(),'hours')}<div class="dots">${[0,1,2].map(j=>btn('changeSlide('+j+')','',slide===j?'current':'',t('عکس ','Photo ')+num(j+1))).join('')}</div></section>
 <div class="bar section"><h2>${t('انتخاب نکسو','Nexo picks')}</h2>${btn('browse()',t('همه منو','Full menu')+ic(t('ChevronLeft','ChevronRight')),'link')}</div>
 <div class="picks">${[46,2,14].map((i,j)=>`<button onclick="detail(${i})"><img src="media/${[4,3,5][j]}.jpg" alt=""><div class="bar"><div><strong>${nameOf(i)}</strong><small>${price(i)}</small></div><span class="round">${ic('Plus')}</span></div></button>`).join('')}</div>
 <h2 class="section">${t('لحظه‌های نکسو','At Nexo')}</h2><div class="films">${[8,7].map((v,j)=>btn('film('+v+')',`<img src="media/${v}.jpg" alt=""><span>${ic('Play')} ${j?t('گرانولا','Granola'):t('کنار هم','Together')}</span>`)).join('')}</div>
 ${btn('visit()',ic('MapPin')+t('آدرس و ساعت کاری','Location & hours')+ic('ArrowUpRight'),'row') }`
 let start;$('.hero').ontouchstart=e=>start=e.touches[0].clientX
 $('.hero').ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50)changeSlide((slide+(dx<0?1:2))%3)}
}
function changeSlide(j){slide=j;['.photos','.dots'].forEach((s,k)=>Array.from($(s).children).forEach((el,n)=>el.classList.toggle(k?'current':'visible',n===j)))}
function film(v){modal('Nexo Connection',`<video src="media/${v}.mp4" poster="media/${v}.jpg" controls autoplay playsinline onerror="this.after(t('برای پخش ویدیو به اینترنت وصل شوید','Connect to play this film'))"></video>`)}
const price=i=>(i<3?t('از ','From '):'')+money(parseInt(items[i][2]))
const norm=s=>s.toLowerCase().replace(/[\u064b-\u065f\u200c]/g,'').replaceAll('ي','ی').replaceAll('ك','ک')
function menu(){
 main.innerHTML=`<h1>${titles()[1]}</h1><div class="sticky"><label class="search">${ic('Search')}<input type="search" value="${esc(q)}" placeholder="${t('جستجو در منو','Search the menu')}" oninput="q=this.value;filter(true)"></label><div class="chips">${cats().map((x,j)=>btn('category='+j+';filter(true)',x)).join('')}</div></div><div id="results"></div><p class="muted">${t('قیمت‌های کوتاه منوی نکسو در این دمو هزار تومان در نظر گرفته شده‌اند.','Demo pricing interprets Nexo’s short prices as thousands of tomans. T = toman.')} <a href="https://nexoconnection.com" target="_blank" rel="noopener">Nexo ↗</a></p>`
 filter()
}
function filter(reset){
 Array.from($('.chips').children).forEach((b,j)=>b.classList.toggle('on',j===category))
 let b=$('.chips .on');$('.chips').scrollBy({left:b.getBoundingClientRect().left+b.offsetWidth/2-innerWidth/2,behavior:'auto'})
 let html=''
 for(let g=1;g<=8;g++){
 let rows=items.map((r,i)=>group(i)===g&&(!category||category===g||category===9&&d.fav.includes(i))&&norm(r[0]+' '+r[3]).includes(norm(q.trim()))?`<button class="row" onclick="detail(${i})"><div><strong>${nameOf(i)} ${d.fav.includes(i)?'♥':''}</strong><small>${d.en?r[0]:r[3]}</small></div><span class="cost">${price(i)}</span><span class="round">${ic('Plus')}</span></button>`:'').join('')
 if(rows)html+=`<h2>${ic(['','Coffee','CupSoda','Coffee','Coffee','CupSoda','CupSoda','CupSoda','Sandwich'][g])}${cats()[g]}</h2><div class="panel">${rows}</div>`
 }
 $('#results').innerHTML=html||`<p>${t('موردی پیدا نشد','No matches')}</p>${btn('browse()',t('نمایش همه','Show all'),'primary')}`
 if(reset)scrollTo(0,0)
}

const english=['','','','','','','','','','','','','Cold espresso with silky foam','Espresso and pomegranate','','','','Premium black tea','Mango, pineapple, strawberry, apple, aloe and papaya','Yellow apple, clove, vanilla, cinnamon and licorice','Quince, apple and cinnamon','Mango and green tea','Peppermint and green tea','','','','','','','','Rich chocolate shake with caramel and chocolate sauce','Vanilla, banana and a creamy finish','Pineapple and coconut','Fresh strawberry and vanilla ice cream','Rich chocolate, coconut and Irish flavor','Creamy with a cocoa finish','Classic mojito with lime and fresh mint','Sparkling strawberry, blueberry and mint','Clear, light lemonade','Lemonade with pineapple and grenadine','Pomegranate, apple and fresh lime','Passion fruit, pineapple and brown sugar boba','Tropical iced tea','Apple, mint and lemon','Mango and pineapple smoothie','Creamy with warm autumn spices',...['Beef','Beef and chicken','Turkey'].map(s=>s+' bacon, Gouda, dried tomato and Italian basil on brioche')]
function choices(i){
 let sets=[]
 if(i<3)sets.push([t('دانه','Beans'),t(['ترکیبی','عربیکا'],['Blend','Arabica']),+items[i][2].split('/')[1]-parseInt(items[i][2])])
 if(i<9)sets.push([t('سرو','Serve'),t(['گرم','سرد'],['Hot','Iced'])])
 if(items[i][1].includes('+50'))sets.push([t('شیر','Milk'),t(['پیش‌فرض','نارگیل','بادام','فندق','بدون لاکتوز'],['House','Coconut','Almond','Hazelnut','Lactose-free']),50])
 if(i===15)sets.push([t('طعم','Flavor'),t(['توت فرنگی','انبه','وانیل','نارگیل','فندق'],['Strawberry','Mango','Vanilla','Coconut','Hazelnut'])])
 return sets
}
function unit({i,opts}){return choices(i).reduce((p,x,k)=>p+(opts[k]?x[2]||0:0),parseInt(items[i][2]))}
const sum=bag=>bag.reduce((s,l)=>s+unit(l)*l.n,0)
let draft
function detail(i){
 const sets=choices(i)
 draft={i,opts:sets.map(()=>0),n:1}
 let desc=t(items[i][1],english[i])
 modal(nameOf(i),`<div class="bar"><small>${cats()[group(i)]}</small>${btn('like('+i+',this)',ic('Heart'),'round '+(d.fav.includes(i)?'liked':''),t('محبوب‌ها','Favorite'))}</div>
 ${desc&&!sets.length?'<p>'+esc(desc)+'</p>':''}
 ${sets.map(([title,options,extra],k)=>`<fieldset><legend>${title}</legend><div class="options">${options.map((v,j)=>`<label><input type="radio" name="opt${k}" value="${j}" ${j?'':'checked'} onchange="draft.opts[${k}]=+this.value;updatePrice()"><span>${v}${j&&extra?'<small><bdi>+'+money(extra)+'</bdi></small>':''}</span></label>`).join('')}</div></fieldset>`).join('')}
 ${btn('add()',t('افزودن به سفارش','Add to order')+' · <span id="unit"></span>','primary')}`)
 updatePrice()
}
function updatePrice(){$('#unit').textContent=money(unit(draft))}
function like(i,b){if(b.classList.toggle('liked'))d.fav.push(i);else d.fav=d.fav.filter(v=>v!==i);save();if(page==='menu')filter()}
function merge(line){
 const old=d.bag.find(l=>l.i===line.i&&String(l.opts)===String(line.opts))
 if(old)old.n+=line.n;else d.bag.push({...line})
}
function add(){merge(draft);save();dock();sheet.close();toast(t('به سفارش اضافه شد','Added to order'))}
const demo=()=>t('دموی محلی • سفارشی به کافه ارسال نمی‌شود و پرداختی انجام نمی‌شود.','Local demo • No orders are sent or payments taken.')
const method=p=>p?t('بیرون‌بر','Pickup'):t('در کافه','Dine in')
function lines(bag,edit=false){
 return '<div class="panel">'+bag.map((l,j)=>`<div class="row"><div><strong>${edit?'':num(l.n)+' × '}${nameOf(l.i)}</strong><small>${choices(l.i).map((a,k)=>a[1][l.opts[k]]).join(' · ')}</small><small>${money(unit(l)*l.n)}</small></div>${edit?`<div dir="ltr" class="flex">${round('qty('+j+',-1)','Minus',t('کاهش','Decrease'))}${num(l.n)}${round('qty('+j+',1)','Plus',t('افزایش','Increase'))}</div>`:''}</div>`).join('')+'</div>'
}
function qty(j,v){if(!(d.bag[j].n+=v))d.bag.splice(j,1);save();dock();order()}
function order(){
 main.innerHTML=`<h1>${titles()[2]}</h1>`+(d.bag.length?`<div class="segment">${[false,true].map(p=>btn('d.pickup='+p+';save();order()',method(p),p===d.pickup?'selected':'')).join('')}</div>
 ${lines(d.bag,true)}${btn('browse()',ic('Plus')+t('افزودن آیتم','Add items'),'link')}
 <label class="field">${t('یادداشت سفارش','Order note')}<textarea maxlength="240" oninput="d.note=this.value;save()">${esc(d.note)}</textarea></label>
 <h2 class="bar">${t('جمع','Total')} <span>${money(sum(d.bag))}</span></h2>
 <p class="muted">${demo()}</p>${btn('submitDemo()',t('ثبت سفارش آزمایشی','Place demo order'),'primary')}`:`<div class="empty">${ic('ShoppingBag')}<h2>${t('سفارش شما خالی است','Your bag is empty')}</h2>${btn('browse()',t('دیدن منو','Explore menu'),'primary')}</div>${historyList()}`)
}
function submitDemo(){
 if(!d.bag.length)return
 d.orders.unshift({bag:d.bag,total:sum(d.bag),pickup:d.pickup,note:d.note,date:Date.now(),id:d.orders.length+1})
 d.bag=[];d.note='';save();render();receipt(0,true)
}
const date=v=>new Date(v).toLocaleString(t('fa-IR','en-GB'),{dateStyle:'medium',timeStyle:'short'})
function receipt(j,newOrder=false){
 let o=d.orders[j]
 modal((newOrder?t('ثبت آزمایشی','Demo saved'):titles()[2])+' #'+num(o.id),`<p>${method(o.pickup)} · ${date(o.date)}</p>${lines(o.bag)}<p>${esc(o.note)}</p><h2>${money(o.total)}</h2><p class="muted">${demo()}</p>${btn('repeat('+j+')',ic('RotateCcw')+t('افزودن دوباره','Add again'),'primary')}`)
}
function repeat(j){d.orders[j].bag.forEach(merge);save();go('order')}
function historyList(){
 return d.orders.length?`<h2 class="section">${t('سفارش‌های قبلی','Past orders')}</h2><div class="panel">${d.orders.map((o,j)=>btn('receipt('+j+')',`<div>#${num(o.id)} · ${method(o.pickup)}<small>${date(o.date)}</small></div>${money(o.total)}`,'row')).join('')}</div>`:''
}
const me=()=>d.name||t('مهمان نکسو','Nexo guest')
const entry=(act,k,s)=>btn(act,ic(k)+`<div>${s}</div>`+ic(t('ChevronLeft','ChevronRight')),'row')
function profile(){
 main.innerHTML=`<div class="bar"><h1>${esc(me())}</h1>${round('editName()','Pencil',t('ویرایش','Edit'))}</div>
 <div class="club"><div class="bar"><img src="media/mark.svg" width="52" alt="Nexo"><small>${t('باشگاه نکسو · نمونه','Nexo club · demo')}</small></div><div class="stamps">${Array.from({length:6},(_,j)=>`<span class="${j<(d.orders.length%6)?'earned':''}">${j<(d.orders.length%6)?ic('Check'):num(j+1)}</span>`).join('')}</div>${t('هر سفارش آزمایشی یک مهر','One stamp per demo order')} · ${num(Math.floor(d.orders.length/6))} ${t('کارت کامل','completed cards')}</div>
 <div class="panel">${entry('browse(9)','Heart',cats()[9]+' · '+num(d.fav.length))}${entry("go('crm')",'UsersRound',t('مدیریت مشتریان · دمو','Customer CRM · demo'))}${entry('installHelp()','Download',t('نصب وب‌اپ','Install app'))}</div>${historyList()}<p class="muted">${demo()}</p>`
}
function editName(){modal(t('نام نمایشی','Display name'),`<input id="nickname" maxlength="32" value="${esc(d.name)}" placeholder="${t('نام مستعار','Nickname')}">${btn("d.name=$('#nickname').value.trim();save();render()",t('ذخیره','Save'),'primary')}`)}
function installHelp(){modal(t('نصب نکسو','Install Nexo'),`<p>${t('در سافاری آیفون، اشتراک‌گذاری و سپس افزودن به صفحه اصلی را بزنید. در کروم اندروید از منوی مرورگر نصب برنامه را انتخاب کنید.','On iPhone, open in Safari and choose Share → Add to Home Screen. On Android, choose Install app from the Chrome menu.')}</p>`)}
function people(){return [[me(),d.orders.length,d.orders.reduce((s,o)=>s+o.total,0)],[t('رها','Raha'),4,1820],[t('سام','Sam'),7,3420],[t('نیکا','Nika'),2,760]]}
function crm(){
 main.innerHTML=`${btn("go('profile')",ic(t('ChevronRight','ChevronLeft'))+titles()[3],'link')}<h1>${titles()[4]}</h1><p class="muted">${t('سه مشتری فرضی و پروفایل این دستگاه. اطلاعات واقعی وارد نکنید.','Three fictional customers and this device’s profile. Use sample data only.')}</p><input type="search" placeholder="${t('جستجوی نام','Find a customer')}" oninput="customers(this.value)"><div id="people" class="panel"></div>`
 customers('')
}
function customers(s){
 $('#people').innerHTML=people().map(([who,n,total],j)=>norm(who).includes(norm(s))?btn('customer('+j+')',`<div>${esc(who)}<small>${j?t('نمونه','Sample'):t('این دستگاه','This device')} · ${num(n)} ${t('سفارش','orders')}</small></div>${money(total)}`,'row'):'').join('')||t('پیدا نشد','No matches')
}
function customer(j){
 const [who,n,total]=people()[j]
 modal(esc(who),`<p>${num(n)} ${t('سفارش','orders')} · ${money(total)}</p><label class="field">${t('یادداشت محلی','Device note')}<textarea id="memo" maxlength="240">${esc(d.memo[j]||'')}</textarea></label>${btn("d.memo["+j+"]=$('#memo').value;save();sheet.close()",t('ذخیره','Save'),'primary')}${j?'':historyList()}`)
}
const splash=$('#splash')
splash.addEventListener('animationend',e=>{if(e.target===splash)splash.remove()})
addEventListener('hashchange',render)
render()
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js')

