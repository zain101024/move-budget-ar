'use strict';
const labels=['الإيجار','الطعام والمستلزمات','المواصلات','الاتصالات والمرافق','مصروفات أخرى','التأسيس لمرة واحدة'];
const samples=[['1200','420','150','130','100','2000'],['1050','450','210','110','100','2600']];
function minor(value){
  const s=String(value).trim();
  if(!/^\d{1,9}(?:\.\d{1,2})?$/.test(s))throw Error('أدخل مبلغًا من صفر إلى 999999999.99 بخانتين عشريتين على الأكثر.');
  const [a,b='']=s.split('.');
  return Number(a+b.padEnd(2,'0'));
}
function calc(inputs,months){
  if(!Number.isInteger(months)||months<1||months>120)throw Error('اختر عدد شهور صحيحًا من 1 إلى 120.');
  if(inputs.length!==6)throw Error('أكمل البند الناقص.');
  const v=inputs.map(minor), monthly=v.slice(0,5).reduce((sum,x)=>sum+x,0);
  return {monthly,setup:v[5],total:monthly*months+v[5]};
}
if(typeof module==='object')module.exports={calc,minor};
if(typeof document!=='undefined'){
  const $=id=>document.getElementById(id);
  const el=(tag,text='')=>{const x=document.createElement(tag);x.textContent=text;return x;};
  const plans=samples.map((defaults,j)=>{
    const card=el('article'),name=el('input');
    name.type='text';name.value=j?'الخطة الثانية':'الخطة الأولى';name.maxLength=35;
    name.setAttribute('aria-label','اسم '+name.value);card.append(name);
    const fields=labels.map((key,i)=>{
      const row=el('label',key),x=el('input');
      x.type='number';x.step='0.01';x.min='0';x.max='999999999.99';x.value=defaults[i];x.required=true;
      row.append(x);card.append(row);return x;
    });
    const values=['الشهري','الفترة مع التأسيس'].map(title=>{
      const row=el('div',title),value=el('strong');row.className='line';row.append(value);card.append(row);return value;
    });
    $('plans').append(card);
    return {card,name,fields,values};
  });
  function refresh(){
    const money=n=>(n/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' '+$('currency').value;
    for(const p of plans)for(const v of p.values)v.textContent='—';
    try{
      const r=plans.map(p=>calc(p.fields.map(f=>f.value),Number($('months').value)));
      plans.forEach((p,i)=>{p.values[0].textContent=money(r[i].monthly);p.values[1].textContent=money(r[i].total);});
      const d=r[0].total-r[1].total, winner=d<0?0:1;
      const title=plans[winner].name.value.trim()||(winner?'الخطة الثانية':'الخطة الأولى');
      $('summary').textContent=d===0?'التكلفة الإجمالية متساوية.':title+' أوفر بمقدار '+money(Math.abs(d))+' خلال الفترة كلها.';
    }catch(e){$('summary').textContent=e.message;}
  }
  function reset(empty){
    plans.forEach((p,j)=>p.fields.forEach((f,i)=>{f.value=empty?'0':samples[j][i];}));
    if(!empty)$('months').value=3;
    refresh();
  }
  $('clear').onclick=()=>reset(true);$('demo').onclick=()=>reset(false);
  $('print').onclick=()=>window.print();
  document.addEventListener('input',refresh);refresh();
}
