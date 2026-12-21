const repo="https://github.com/smdqymz123/VideoQC";
const release=repo+"/releases/download/v1.0.0/";
const apps=[
 ["video","视频质检工具","VideoQC","批量检查视频规格与解码错误，按结果分类整理。","#265ee9","#e4eeff","M3 5h18v14H3z M7 12l3 3 7-7"],
 ["photo","拾光照片整理","PhotoSort","按人物和拍摄场景整理照片，减少逐张筛选的时间。","#9c53ce","#f4eaff","M3 3h18v18H3z M3 17l6-7 5 6 3-3 4 4 M16 7h1"],
 ["rename","文件批量改名","ExcelRenamer","用 Excel 对照新旧文件名，确认后一次完成改名。","#087d64","#dff7ed","M3 5h18v14H3z M3 10h18 M3 15h18 M10 5v14"],
 ["movie","电影管理器","MovieShelf","浏览本地影片缩略图，从多个硬盘目录里找到想看的电影。","#ad5e17","#fff0d9","M3 4h18v16H3z M10 8l6 4-6 4z"]
];
const page=document.querySelector("main");
const icon=a=>'<span class="icon" style="--c:'+a[4]+';--t:'+a[5]+'"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="'+a[6]+'"/></svg></span>';
const download='<div class="actions"><a class="btn" href="'+release+'VideoQC-v1.0.0-win-x64.zip">↓　下载 Windows 版</a><a href="#video">查看详情 →</a></div><small>v1.0.0　·　126.75 MiB　·　x64 便携版</small><small class="phone">可在手机上保存，需在 Windows 电脑解压运行。</small>';
const hero='<section class="hero"><div><span class="eyebrow">已发布　/　免费工具</span><h1>VideoQC</h1><h2>交片前，批量核对视频规格</h2><p>选好文件夹，检查时长、分辨率、码率、帧率和画幅。每条视频哪里没达标，一眼就能看清。</p>'+download+'</div><div class="demo"><div class="row"><b>质检报告</b><small>示例 · 竖屏素材</small></div><small>12 个视频　 /　 9 个合格　 /　 3 个待复核</small><div class="bar"></div><div class="row">片头_01.mp4<i class="ok">✓ 合格</i></div><div class="row">采访_02.mov<i>短边仅 720 px</i></div><div class="row">花絮_03.mp4<i>画幅为 16:9</i></div><div class="row">片尾_04.mp4<i>时长仅 6 秒</i></div></div></section>';
function cards(filter){
 document.querySelector('#cards').innerHTML=apps.filter(a=>filter==='all'||(a===apps[0])===(filter==='live')).map(a=>{
 const live=a===apps[0];
 return '<a class="card" href="#'+a[0]+'"><div class="row">'+icon(a)+'<span class="chip '+(live?'live':'')+'">'+(live?'可下载':'开发中')+'</span></div><h3>'+a[1]+' <small>'+a[2]+'</small></h3><p>'+a[3]+'</p><strong>'+(live?'详情与下载':'了解计划')+' →</strong></a>'
 }).join('');
 document.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.value===filter)));
}
const video=download.replace('<a href="#video">查看详情 →</a>','<a href="'+release+'SHA256SUMS.txt">SHA256 校验值</a>')+
'<h2>三步开始检测</h2><ol><li>完整解压 ZIP，保留 _internal 目录，双击 VideoQC.exe。无需另装 Python 或 FFmpeg。</li><li>选择待检文件夹，设置交付标准。默认时长 10–600 秒、短边至少 1080 px、视频码率至少 8 Mbps、平均帧率至少 24 fps，画幅为 16:9 或 9:16。</li><li>点击「开始质检」，在结果表查看原因。默认不移动视频，在待检文件夹上一级生成 JSONL 清单。</li></ol><h2>常见问题</h2><details><summary>如何自动分类？</summary><p>先备份重要素材。勾选「检查后自动分类移动」并选择待检目录以外的目标。合格文件不动，其余按不符合、损坏、无法检测分别归档。停止不会撤销已完成的移动。</p></details><details><summary>快速检测能发现所有坏帧吗？</summary><p>不能。快速检测主要核对参数，勾选完整解码可以发现更多解码错误，但耗时更久。</p></details><details><summary>Windows 提示发布者未知怎么办？</summary><p>此版本未签名。请核对下载来源和 SHA256，有疑虑请勿运行，无需关闭系统防护。</p></details><a href="'+repo+'/issues">反馈问题 ↗</a>';
function render(){
 const key=location.hash.slice(1),a=apps.find(x=>x[0]===key);
 let body='',title='软件下载中心';
 if(a){title=a[1];body=icon(a)+'<h1>'+title+' · '+a[2]+'</h1><p>'+a[3]+'</p>'+(a===apps[0]?video:'<p>正在开发，暂未提供公开下载。发布后可在这里获取最新版。</p>')}
 if(key==='updates'){title='更新日志';body='<h1>更新日志</h1><small>2026 年 12 月 14 日</small><h2>VideoQC v1.0.0 · 首次发布</h2><p>新增递归目录检测、可选完整解码、分类移动与 JSONL 记录。默认保留原视频。</p><a href="#video">下载与使用说明 →</a>　<a href="'+repo+'/releases/tag/v1.0.0">发行记录 ↗</a>'}
 if(key==='about'){title='关于蓝眼猫';body='<img src="cat.png" alt="蓝眼猫" width="96" style="border-radius:50%"><h1>你好，我是蓝眼猫。</h1><p>我把自己整理照片、检查视频和批量改名时遇到的重复工作，做成 Windows 桌面工具。这里是它们的下载和使用说明站。</p><h2>支持开发</h2><p>如果 VideoQC 帮你省下了时间，欢迎在 GitHub 点个 Star。遇到问题请留下系统版本、检测参数和实际结果，记得隐去私人路径。</p><a href="'+repo+'">项目主页 ↗</a>　<a href="https://github.com/smdqymz123">开发者主页 ↗</a>'}
 document.title=title+' · 蓝眼猫';
 if(body)page.innerHTML='<article><a href="#library">← 软件库</a><br><br>'+body+'</article>';
 else{
 page.innerHTML=hero+'<section id="library"><div class="row"><h2>软件库</h2><div class="switch"><button value="all">全部</button><button value="live">可下载</button><button value="soon">开发中</button></div></div><div class="grid" id="cards"></div></section>';
 cards('all');document.querySelectorAll('button').forEach(b=>b.onclick=()=>cards(b.value));
 }
 if(key==='library')document.querySelector('#library').scrollIntoView();else window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);render();
