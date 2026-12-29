// 표시와 입력 처리는 공통 화면 기능(common.js)을 사용한다.
const living = (() => {
  const el = id => document.getElementById(id);
  const value = id => el(id).value;
  const page = document.body.dataset.tool;
  const format = n => n.toLocaleString('ko-KR',{maximumFractionDigits:4});
  const big = (label,amount) => `<p class="caption">${label}</p><div class="big">${amount}</div>`;
  const cost = (label,amount) => kv(label,won(amount));
  const hint = text => `<p class="insight">${text}</p>`;
  const sum = items => items.reduce((s,[,n])=>s+n,0);
  const rows = items => items.map(([label,n])=>cost(label,n)).join('');
  const section = (id,on) => {
    const block=el(id);
    if(!block) return;
    block.hidden=!on;
    block.querySelectorAll('input,select').forEach(field=>field.disabled=!on);
  };
  function breakdown(items) {
    const total=sum(items);
    if(!total) return rows(items);
    const data=items.filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]);
    const bar=data.map(([,amount],i)=>`<span class="band band${i}" style="width:${100*amount/total}%"></span>`).join('');
    return `<div class="bands" aria-hidden="true">${bar}</div>` + data.map(([name,n],i)=>
      kv(`<i class="band${i}" aria-hidden="true"></i>${name} · ${Math.round(n/total*100)}%`,won(n))).join('');
  }

  const dateText = time => {
    const d = new Date(time);
    return d.toISOString().slice(0,10).replaceAll('-','.')+' ('+'일월화수목금토'[d.getUTCDay()]+')';
  };
  const today = new Date();
  const midnight = new Date(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate()));
  const countdown = left => left===0?'오늘':left>0?'D-'+left:'D+'+(-left);
  function anniversary() {
    const {elapsed,dates,next}=livingMath.calendar(value('start'),midnight,num('nth'));
    const target=dates.find(item=>item.label===format(num('nth'))+'일');
    return big(elapsed<0?'시작일까지':'시작일부터 오늘까지',elapsed<0?countdown(-elapsed):format(elapsed+1)+'일째')
      + kv('가장 가까운 날',next.label+' · '+countdown(next.left))
      + kv('해당 날짜',dateText(next.time))
      + kv('지정한 '+target.label,dateText(target.time))
      + '<h2 class="subhead">기념일 달력</h2>'
      + dates.map(d=>`<div class="milestone${d.time===next.time?' nearest':''}"><strong>${d.label}</strong><time>${dateText(d.time)}</time><small>${countdown(d.left)}</small></div>`).join('');
  }
  function electric() {
    const kwh=num('kwh'), month=num('month'), voltage=value('contract');
    const calculate = (usage,kind=voltage,benefit=value('benefit')) =>
      livingMath.power(usage,month,kind,benefit,num('discount'));
    const bill=calculate(kwh), other=calculate(kwh,voltage==='low'?'high':'low');
    const steps=bill.units.map((u,i)=>u?kv((i===3?'초과':(i+1)+'단계')+' · '+format(u)+'kWh',format(bill.price[i]/10)+'원/kWh'):'').join('');
    let tips='';
    if(bill.next!==null) tips+=hint(`${bill.next}kWh까지 ${bill.next-kwh}kWh 남았어요. ${bill.next+1}kWh 사용 시 예상액은 ${won(calculate(bill.next+1).total)}이에요.`);
    if(bill.prev!==null) tips+=cost(bill.prev+'kWh로 줄이면 절약',bill.total-calculate(bill.prev).total);
    return big(month+'월 주택용 '+(voltage==='low'?'저압':'고압')+' · '+bill.step+'단계', '약 '+won(bill.total))
      + rows([['기본요금',bill.base],['전력량요금',bill.energy],['기후환경·연료비',bill.adjustment]])
      + (bill.discount?kv('할인','−'+won(bill.discount))+cost('할인 전 예상 청구액',calculate(kwh,voltage,'none').total):'')
      + cost('부가세·전력기금',bill.vat+bill.fund)
      + cost('같은 사용량의 '+(voltage==='low'?'고압':'저압')+' 예상액',other.total)
      + '<h2 class="subhead">구간별 사용량과 단가</h2>'+steps+tips;
  }
  function appliance() {
    const w=num('watts'), h=num('hours'), d=num('days'), base=num('baseline');
    const forecast = hours => livingMath.appliance(w,hours,d,base,num('month'),value('contract'));
    const {use,before,after,increase}=forecast(h);
    const hours = [...new Set([h, Math.max(0,h-1), h/2])].sort((a,b)=>b-a);
    const comparisons = hours.map(time => {
      const bill = forecast(time);
      const saving = increase - bill.increase;
      return cost('하루 '+format(time)+'시간 · 월 '+format(bill.use)+'kWh 추가',bill.increase)
        + (time<h ? hint('현재보다 월 '+won(saving)+' 절약 · 가구 전체 '+bill.after.step+'단계') : '');
    }).join('');
    return big('한 달 추가 전기료','약 '+won(increase))
      + kv('기기 사용량',format(use)+'kWh')+kv('누진 구간',before.step+'단계 → '+after.step+'단계')
      + cost('사용 전 · '+format(base)+'kWh',before.total)
      + cost('사용 후 · '+format(base+Math.round(use))+'kWh',after.total)
      + (hours.length > 1 ? '<h2 class="subhead">사용 시간별 월 추가 요금</h2>'+comparisons : '')
      + hint(`${format(w)}W × ${format(h)}시간 × ${d}일 ÷ 1,000 = ${format(use)}kWh. 요금에는 반올림한 월 사용량을 적용했어요.`);
  }
  function gas() {
    const rate=num('gasRate'), base=num('gasFixed'), extra=num('replacement');
    const forecast = amount => livingMath.gas(amount,num('factor'),num('heat'),rate,base,extra);
    const b=forecast(num('volume'));
    return big('예상 도시가스 요금','약 '+won(b.total))
      + kv('적용 단가',format(rate)+'원/MJ')
      + kv('사용 열량',format(b.mj)+' MJ')+cost('가스 사용료',b.energy)
      + cost('기본료·교체비',base+extra)+cost('부가세',b.vat)
      + cost('사용량 10% 줄이면 절약',b.total-forecast(num('volume')*0.9).total)
      + hint('고지서의 보정계수와 평균열량을 입력할수록 실제 요금에 가까워져요.');
  }
  function water() {
    const forecast = amount => livingMath.water(value('city'),amount,num('size'),num('levyPrice'),
      {supply:num('supply'),sewer:num('sewer'),fixed:num('waterFixed'),levy:num('levy')});
    const amount=num('waterUse'), b=forecast(amount);
    return big('한 달 예상 수도요금','약 '+won(b.total))
      + kv('적용 요율',el('city').selectedOptions[0].textContent)
      + rows([['계량기 기본요금',b.fixed],['상수도',b.supply],['하수도',b.sewer],['물이용부담금',b.levy]])
      + cost('한 달에 1㎥ 더 쓰면 추가',forecast(amount+1).total-b.total)
      + hint('물 1㎥는 1,000L예요. 하루 30L씩 30일을 줄이면 0.9㎥를 아낄 수 있어요.');
  }
  function management() {
    const list=[['일반·공용 관리비',num('commonFee')],['전기',num('electricFee')],['수도',num('waterFee')],
      ['가스',num('gasFee')],['난방·온수',num('heatFee')],['기타',num('otherFee')]];
    const total=sum(list), count=num('people'), share=Math.floor(total/count), rest=total%count;
    return big('관리비와 별도 공과금 합계',won(total))+breakdown(list)
      + cost('1인당 · '+count+'명',share)+(rest?hint(rest+'명이 1원씩 더 내면 합계가 맞아요.'):'')
      + cost('같은 금액으로 1년',total*12);
  }
  function budget() {
    const list=[['월세',num('rent')],['관리비·공과금',num('fees')],['식비',num('food')],['교통',num('transport')],
      ['통신',num('phone')],['그 밖의 생활비',num('other')]];
    const total=sum(list), balance=num('income')-total, spare=balance-num('goal');
    return big('한 달 생활비',won(total))+cost(balance<0?'월 소득 대비 부족액':'지출 후 남는 금액',Math.abs(balance))
      + cost(spare<0?'저축 목표까지 부족한 금액':'목표 저축 후 여유 자금',Math.abs(spare))
      + (num('goal')>num('income')?hint('저축 목표가 월 소득보다 커요. 저축 목표와 소득을 다시 확인해 보세요.'):
        spare<0?hint('30일 동안 매일 '+won(Math.ceil(-spare/30))+'씩 지출을 줄이면 목표에 닿아요.'):cost('하루 여유 예산 · 30일 기준',Math.floor(spare/30)))
      + breakdown(list)+cost('연간 생활비',total*12);
  }
  function car() {
    const km=num('km'), eff=num('efficiency'), price=num('fuelPrice'), insurance=num('insurance'),
      tax=num('tax'), repairs=num('repairs'), parking=num('parking'), toll=num('toll');
    const {fuel,monthly,annual}=livingMath.vehicle(km,eff,price,insurance,tax,repairs,parking,toll);
    return big('월평균 유지비',won(monthly))+cost('1년 합계',annual)
      + kv('한 달 주유량',format(km/eff)+'L')+cost('월 유류비',fuel)
      + (km?cost('1km당 유지비',annual/(km*12)):'')
      + '<h2 class="subhead">연간 비용 구성</h2>'
      + breakdown([['주유',fuel*12],['주차·통행',12*(parking+toll)],['보험',insurance],['자동차세',tax],['정비',repairs]])
      + cost('유가가 L당 100원 오르면 월 추가',Math.round(km/eff*(price+100))-fuel);
  }

  // 선택하지 않은 지역이나 할인 방식의 숨은 입력은 검증에서 제외한다.
  function settings() {
    if(page==='electric') section('discountFields',value('benefit')==='custom');
    if(page==='water') {
      section('meterFields',value('city')!=='custom');
      section('riverFields',value('city')==='busan');
      section('manualFields',value('city')==='custom');
    }
  }
  if(page==='anniversary') el('start').value=midnight.toISOString().slice(0,10);
  if(el('month')) el('month').value=String(today.getMonth()+1);
  if(page==='gas') {
    const loadRates=()=>{
      const city=value('gasCity');
      if(city==='custom') return;
      el('gasRate').value=city==='seoul'?'22.5268':'22.6226';
      el('gasFixed').value=1250;
    };
    el('gasCity').addEventListener('change',loadRates);
    for (const id of ['gasRate','gasFixed']) el(id).addEventListener('input',()=>{
      el('gasCity').value='custom';
      document.querySelectorAll('#gasCity-chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==='custom'));
    });
  }
  document.querySelectorAll('[data-fill]').forEach(group=>{
    const target=el(group.dataset.fill);
    function sync() {
      group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',target.value===b.dataset.amount));
    }
    group.addEventListener('click',e=>{
      const button=e.target.closest('button');
      if(!button) return;
      target.value=button.dataset.amount;
      target.dispatchEvent(new Event('input',{bubbles:true}));
    });
    target.addEventListener('input',sync);
    sync();
  });
  document.querySelectorAll('main select').forEach(s=>s.addEventListener('change',settings));
  settings();
  const render = {anniversary,electric,appliance,gas,water,management,budget,car}[page];
  return function() {
    for(const field of document.querySelectorAll('main input:not(:disabled)')) {
      if(!field.value) return alert(field.labels[0].textContent+' 항목을 입력해 주세요.');
      if(field.classList.contains('money') && num(field.id)>999999999) return alert('금액은 10억 원 미만으로 입력해 주세요.');
    }
    show('out',render());
  };
})();
function calc() { living(); }
