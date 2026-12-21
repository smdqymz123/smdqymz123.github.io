const apps=window.catalog, page=document.querySelector('main');
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const lines=s=>esc(s).replaceAll('\n','<br>');
const url=s=>/^https:\/\/[^\s]+$/i.test(s||'');
const live=a=>a.status==='可下载'&&url(a.link);
const anchor=(href,text)=>url(href)?'<a href="'+esc(href)+'">'+esc(text)+' ↗</a>':'';
function icon(a){
 const [color,bg,path]=icons[a.icon]||icons[0];
 return '<span class="icon" style="--c:'+color+';--t:'+bg+'"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="'+path+'"/></svg></span>';
}
function actions(a,home){
 const button=live(a)?'<a class="btn" href="'+esc(a.link)+'">↓　下载 '+esc(a.platform||'软件')+'</a>':'';
 return '<div class="actions">'+button+(home?'<a href="#'+esc(a.id)+'">查看详情 →</a>':anchor(a.checksum,'校验值'))+'</div><small>'+esc([a.version&&'v'+a.version,a.size,a.platform].filter(Boolean).join(' · '))+'</small>';
}
function hero(a){
 if(!a)return '';
 return '<section class="hero"><div><span class="eyebrow">首页推荐　/　'+esc(a.status)+'</span><h1>'+esc(a.alias||a.name)+'</h1><h2>'+esc(a.alias?a.name:'')+'</h2><p>'+esc(a.summary)+'</p>'+actions(a,true)+'</div><div class="demo">'+icon(a)+'<h2 style="margin:16px 0">'+esc(a.name)+'</h2>'+[['运行平台',a.platform],['当前版本',a.version],['更新日期',a.date],['发布状态',a.status]].filter(x=>x[1]).map(([k,v])=>'<div class="row">'+k+'<i class="ok">'+esc(v)+'</i></div>').join('')+'</div></section>';
}
function cards(filter){
 const list=apps.filter(a=>filter==='all'||live(a)===(filter==='live'));
 document.querySelector('#cards').innerHTML=list.map(a=>'<a class="card" href="#'+esc(a.id)+'"><div class="row">'+icon(a)+'<span class="chip '+(live(a)?'live':'')+'">'+esc(a.status)+'</span></div><h3>'+esc(a.name)+' <small>'+esc(a.alias)+'</small></h3><p>'+esc(a.summary)+'</p><strong>'+(live(a)?'详情与下载':'了解计划')+' →</strong></a>').join('')||'<p>此分类暂无软件。</p>';
 document.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.value===filter)));
}
function detail(a){
 const faq=(a.faq||'').split('\n').filter(Boolean).map(row=>{const [q,...ans]=row.split('｜');return '<details><summary>'+esc(q)+'</summary><p>'+esc(ans.join('｜'))+'</p></details>'}).join('');
 return icon(a)+'<h1>'+esc(a.name)+'</h1><p>'+esc(a.summary)+'</p>'+(live(a)?actions(a,false):'<p>开发中，暂未开放下载。</p>')+
 (a.guide?'<h2>使用说明</h2><p>'+lines(a.guide)+'</p>':'')+(faq?'<h2>常见问题</h2>'+faq:'')+anchor(a.feedback,'反馈问题');
}
function render(){
 const key=location.hash.slice(1),a=apps.find(x=>x.id===key);
 let body=a?detail(a):'',title=a?.name||'软件下载中心';
 if(key==='updates'){
  title='更新日志';
  const logs=apps.flatMap(a=>[a,...(a.history||[])].filter(v=>v.notes).map(v=>({a,v}))).sort((x,y)=>String(y.v.date).localeCompare(String(x.v.date)));
  body='<h1>更新日志</h1>'+(logs.map(({a,v})=>'<h2><a href="#'+esc(a.id)+'">'+esc(a.name)+'</a> '+esc(v.version)+'</h2><small>'+esc(v.date)+'</small><p>'+lines(v.notes)+'</p>').join('')||'暂无更新');
 }
 if(key==='about'){title='关于蓝眼猫';body='<img src="cat.png" width="88" alt="蓝眼猫" style="border-radius:50%"><h1>你好，我是蓝眼猫。</h1><p>我把日常工作中重复的步骤做成小工具。这里可以找到软件、使用说明与更新记录。</p><a href="https://github.com/smdqymz123">GitHub 主页 ↗</a>'}
 document.title=title+' · 蓝眼猫';
 if(body)page.innerHTML='<article><a href="#library">← 软件库</a><br><br>'+body+'</article>';
 else{
 page.innerHTML=hero(apps[0])+'<section id="library"><div class="row"><h2>软件库</h2><div class="switch"><button value="all">全部</button><button value="live">可下载</button><button value="soon">开发中</button></div></div><div class="grid" id="cards"></div></section>';
 cards('all');document.querySelectorAll('button').forEach(b=>b.onclick=()=>cards(b.value));
 }
 if(key==='library')document.querySelector('#library').scrollIntoView();else window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);render();
