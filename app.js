const $=id=>document.getElementById(id)
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('links').classList.toggle('open'))
$('links').onclick=()=>{$('links').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
const cards=values=>Object.entries(values).map(([label,value])=>'<div><b>'+value+'</b>'+label+'</div>').join('')
const tabs=[...$('tabs').children]
function render(i){
 const [spend,values,note]=[[30000,[9,11,13,17],'Google delivered qualified leads at ₹600 each. Meta matched that cost, so compare bookings before shifting spend.'],[18000,[5,7,8,10],'Google produced 30 qualified leads. Check the search terms behind the booked events.'],[12000,[4,4,5,7],'Meta produced 20 qualified leads. Compare which creative brought in the most bookings.']][i]
 tabs.forEach((t,j)=>t.setAttribute('aria-pressed',i===j))
 const count=values.reduce((a,b)=>a+b)
 $('metrics').innerHTML=cards({'Ad spend':'₹'+spend.toLocaleString('en-IN'),'Qualified leads':count,'Cost per lead':'₹'+spend/count})
 $('bars').innerHTML=values.map((v,j)=>'<div title="Week '+(j+1)+'" style="height:'+v*5.8+'%">'+v+'</div>').join('')
 $('insight').textContent=note
}
tabs.forEach((t,i)=>t.onclick=()=>render(i));render(0)
const fmt=n=>new Intl.NumberFormat($('currency').value==='USD'?'en-US':'en-IN',{style:'currency',currency:$('currency').value,maximumFractionDigits:2,minimumFractionDigits:0}).format(n)
function calc(){
 const ok=$('calc').checkValidity()
 $('use').disabled=!ok
 const clicks=$('budget').value/$('cost').value, ratio=$('rate').value/100
 $('estimate').innerHTML=ok?cards({'Clicks':Math.round(clicks).toLocaleString(),'Leads':Math.round(clicks*ratio).toLocaleString(),'Cost per lead':fmt($('cost').value/ratio)}):'Enter a positive spend and click cost, and a conversion rate between 0.01 and 100%.'
}
$('currency').onchange=()=>{const usd=$('currency').value==='USD';$('budget').value=usd?1000:30000;$('cost').value=usd?2:25;calc()}
$('calc').oninput=calc;$('calc').onsubmit=e=>e.preventDefault();calc()
$('use').onclick=()=>{$('amount').value=fmt(+$('budget').value);location.hash='brief'}
$('contact').oninput=()=>$('status').textContent=''
$('contact').onsubmit=async e=>{
 e.preventDefault()
 const data='AdVichaar campaign brief\n'+[...new FormData(e.target)].map(([k,v])=>k+': '+(v||'To discuss')).join('\n')
 if(e.submitter?.value==='email'){location.href='mailto:mayankpandey198@gmail.com?subject=AdVichaar%20campaign%20enquiry&body='+encodeURIComponent(data);$('status').textContent='Send the draft in your email app. If it did not open, copy the brief and email it directly.';return}
 if(e.submitter?.value!=='download'){
 try{await navigator.clipboard.writeText(data);$('status').textContent='Brief copied. Paste it into your message to share.'}
 catch{$('status').textContent='Clipboard unavailable. Download your brief instead.'}
 }else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/plain'}));a.download='AdVichaar-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);$('status').textContent='Brief prepared for download. No details were sent.'}
}
