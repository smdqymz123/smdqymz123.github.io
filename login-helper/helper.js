const key='bluecat-login-status-v1';
const ids=['name','state','access','refresh'];
const el=id=>document.getElementById(id);
function report(){
 const state={unknown:'待确认',yes:'已登录（手动记录）',no:'已退出（手动记录）'};
 const lines=[(el('name').value||'未命名应用')+' · '+state[el('state').value]];
 for(const [id,title] of [['access','访问授权'],['refresh','刷新授权']]){
 const value=el(id).value,time=new Date(value).getTime();
 lines.push(title+'：'+(!value?'未记录':!Number.isFinite(time)?'时间无效':time<=Date.now()?'已到期，请到原应用重新确认':new Date(time).toLocaleString()+' 到期'));
 }
 el('status').textContent=lines.join('\n');
}
try{
 const data=JSON.parse(localStorage.getItem(key)||'{}');
 ids.forEach(id=>{if(typeof data[id]==='string')el(id).value=data[id]});
 if(!el('state').value)el('state').value='unknown';
}catch(e){el('note').textContent='未能读取本地记录，可以重新填写。'}
el('form').onsubmit=e=>{
 e.preventDefault();
 try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(ids.map(id=>[id,el(id).value]))));el('note').textContent='已保存，仅在此浏览器可见。';report()}
 catch(e){el('note').textContent='浏览器不允许保存，记录未持久化。'}
};
el('clear').onclick=()=>{
 try{localStorage.removeItem(key);el('form').reset();report();el('note').textContent='已清除本地记录。'}
 catch(e){el('note').textContent='无法清除，请通过浏览器站点设置删除数据。'}
};
report();setInterval(report,30000);
