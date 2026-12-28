// Class Result & Rank System - logic (JavaScript)
// Developed by Krishna Kumar Bharti (BCA)
// Scratch se seekhne ke liye: data, calculations aur button actions yahin hain.
// Data browser ke LocalStorage me save hota hai, server ki zaroorat nahi.

function toast(m){let t=document.getElementById('toast');t.textContent=m;t.style.opacity=1;
setTimeout(()=>t.style.opacity=0,2600)}
function downloadCSV(name,rows){let csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
a.download=name;a.click();toast('CSV file download ho gayi')}
function barChart(id,labels,vals,color){let c=document.getElementById(id);if(!c)return;
let x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
let max=Math.max(...vals,1),bw=c.width/(labels.length*1.6);
vals.forEach((v,i)=>{let h=v/max*(c.height-55),px=30+i*(bw*1.6);
x.fillStyle=color||'#4f46e5';x.beginPath();x.roundRect(px,c.height-32-h,bw,h,5);x.fill();
x.fillStyle='#1e293b';x.font='bold 13px Arial';x.fillText(v,px,c.height-38-h);
x.font='12px Arial';x.fillText(labels[i],px,c.height-12);});}

const SUBS=['Computer','Programming','DBMS','Web Tech','Maths'];
let data=JSON.parse(localStorage.getItem('resultPro')||'null')||[
{name:'Priya Singh',roll:'102',m:[95,92,94,96,90]},
{name:'Krishna Kumar Bharti',roll:'101',m:[88,85,90,92,80]},
{name:'Anjali Gupta',roll:'106',m:[90,88,85,89,92]},
{name:'Sneha Kumari',roll:'104',m:[78,80,75,82,70]},
{name:'Aman Verma',roll:'103',m:[65,60,70,68,55]},
{name:'Vikash Yadav',roll:'105',m:[52,48,58,60,40]}];
function persist(){localStorage.setItem('resultPro',JSON.stringify(data))}
function clearDemo(){if(!confirm('Demo students hat jayenge. Apni class shuru karein?'))return;
 data=[];persist();render();toast('Demo band ho gaya — ab apna student add karo');
 document.getElementById('sname').scrollIntoView({behavior:'smooth',block:'center'})}
function loadDemo(){if(!confirm('Demo class wapas layein? Maujooda data demo se badal jayega.'))return;
 localStorage.removeItem('resultPro');location.reload()}
function total(s){return s.m.reduce((a,b)=>a+b,0)}
function grade(p){return p>=90?'A+':p>=80?'A':p>=70?'B':p>=60?'C':p>=40?'D':'F'}
function division(p){return p>=60?'First':p>=45?'Second':p>=40?'Third':'Fail'}
function addStudent(){
 let marks=[m1,m2,m3,m4,m5].map(x=>+x.value);
 if(!sname.value.trim()||!roll.value.trim())return toast('Name aur Roll bharein');
 if(marks.some(m=>isNaN(m)||m<0||m>100))return toast('Sab subjects ke marks 0-100 me bharein');
 if(data.some(s=>s.roll===roll.value))return toast('Ye Roll No pehle se hai!');
 data.push({name:sname.value,roll:roll.value,m:marks});persist();render();
 sname.value=roll.value=m1.value=m2.value=m3.value=m4.value=m5.value='';
 toast('Result add ho gaya, rank update ho gayi')}
function del(i){data.splice(i,1);persist();render()}
function exportCSV(){downloadCSV('class-result.csv',[['Rank','Roll','Name',...SUBS,'Total','%'],
 ...[...data].sort((a,b)=>total(b)-total(a)).map((s,i)=>
 [i+1,s.roll,s.name,...s.m,total(s),(total(s)/5).toFixed(1)])])}
function render(){
 let sorted=[...data].sort((a,b)=>total(b)-total(a));
 let pass=data.filter(s=>total(s)/5>=40).length;
 let classAvg=data.length?Math.round(data.reduce((a,s)=>a+total(s)/5,0)/data.length):0;
 stats.innerHTML=`<div class='stat'><b>${data.length}</b><span>Total Students</span></div>
 <div class='stat'><b>${data.length?Math.round(pass/data.length*100):0}%</b><span>Pass Percentage</span></div>
 <div class='stat'><b>${classAvg}%</b><span>Class Average</span></div>
 <div class='stat'><b style='font-size:18px'>${sorted[0]?sorted[0].name:'-'}</b><span>Class Topper</span></div>`;
 tb.innerHTML=sorted.map((s,i)=>{let p=total(s)/5;
  let medal=i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1);
  return `<tr><td><b>${medal}</b></td><td>${s.roll}</td><td>${s.name}</td>
  <td><b>${total(s)}</b></td><td>${p.toFixed(1)}%</td><td>${grade(p)}</td>
  <td>${division(p)==='Fail'?'<span class="badge redb">Fail</span>':'<span class="badge green">'+division(p)+'</span>'}</td>
  <td><button class='red' onclick='del(${data.indexOf(s)})'>X</button></td></tr>`}).join('');
 let avgs=SUBS.map((_,j)=>data.length?Math.round(data.reduce((a,s)=>a+s.m[j],0)/data.length):0);
 barChart('chart',SUBS,avgs,'#16a34a');
 toppers.innerHTML='<b>Subject Toppers:</b> '+SUBS.map((sub,j)=>{
  let t=data.reduce((a,s)=>s.m[j]>(a?a.m[j]:-1)?s:a,null);
  return sub+': '+(t?t.name+' ('+t.m[j]+')':'-')}).join(' &nbsp;|&nbsp; ');}
render();
