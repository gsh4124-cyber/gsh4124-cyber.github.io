// 요금표 출처와 적용 기간은 각 계산기 본문 참조. 원 미만과 10원 미만을 구분한다.
const livingMath = (() => {
  const tens = amount => Math.floor(amount / 10) * 10;
  const rates = {
    low:  { basic:[910,1600,7300], price:[1200,2146,3073,7362] },
    high: { basic:[730,1260,6060], price:[1050,1740,2423,6013] }
  };

  function power(kwh, month, contract, benefit = 'none', custom = 0) {
    const summer = month === 7 || month === 8;
    const peak = summer || month === 12 || month <= 2;
    const a = summer ? 300 : 200, b = summer ? 450 : 400;
    const step = kwh <= a ? 1 : kwh <= b ? 2 : 3;
    const {basic, price} = rates[contract];
    const base = kwh===0 ? (contract==='low' ? 1000 : basic[0]/2) : basic[step-1];
    const extra = peak ? Math.max(0, kwh-1000) : 0;
    const units = [Math.min(a,kwh), Math.max(0,Math.min(kwh,b)-a), Math.max(0,kwh-extra-b), extra];
    const energy = Math.floor(units.reduce((sum,v,i)=>sum+v*price[i],0)/10);
    const adjustment = 14*kwh;
    const raw = base + energy + adjustment;
    const discount = Math.min(raw, {
      none:0, family:Math.min(16000,Math.floor(raw*3/10)),
      disability:month>=6 && month<=8 ? 20000 : 16000, custom
    }[benefit]);
    const net = raw-discount, vat = Math.round(net/10), fund = Math.floor(net*27/10000)*10;
    const next = step===1 ? a : step===2 ? b : peak && !extra ? 1000 : null;
    const prev = extra ? 1000 : step===3 ? b : step===2 ? a : null;
    return {total:tens(net+vat+fund), units, price, step, base, energy, adjustment, discount, vat, fund, next, prev};
  }

  function appliance(watts,hours,days,baseline,month,contract) {
    const use = +(watts*hours*days/1000).toFixed(6);
    const before = power(baseline,month,contract);
    const after = power(baseline+Math.round(use),month,contract);
    return {use,before,after,increase:after.total-before.total};
  }

  function gas(volume, correction, heat, price, fixed, replacement) {
    const mj = volume*correction*heat;
    const energy = Math.floor(mj*price+1e-7);
    const net = energy + fixed + replacement;
    const vat = Math.round(net/10);
    return {mj,energy,vat,total:tens(net+vat)};
  }

  function water(city, volume, size, levyPrice, custom) {
    const busan = city === 'busan', manual = city === 'custom';
    const fixed = manual ? custom.fixed : (busan ? [1200,2200,3400] : [1080,3000,5200])[size];
    const supply = tens(volume*(manual ? custom.supply : busan ? 920 : 580));
    const sewer = tens(busan ?
      Math.min(10,volume)*580 + Math.max(0,Math.min(20,volume)-10)*750 +
      Math.max(0,Math.min(30,volume)-20)*790 + Math.max(0,volume-30)*1110
      : volume*(manual ? custom.sewer : city==='seoul27' ? 560 : 480));
    const levy = tens(volume*(manual ? custom.levy : busan ? levyPrice : 170)+1e-8);
    return {fixed,supply,sewer,levy,total:fixed+supply+sewer+levy};
  }

  function vehicle(km, efficiency, price, insurance, tax, repairs, parking, toll) {
    const fuel = Math.round(km/efficiency*price);
    const annual = (fuel+parking+toll)*12+insurance+tax+repairs;
    return {fuel,annual,monthly:Math.round(annual/12)};
  }

  // 달력은 UTC 자정끼리 계산해 일광절약시간 전환의 영향을 피한다.
  function calendar(start, today, nth) {
    const day = 86400000, base = new Date(start+'T00:00:00Z');
    const year = base.getUTCFullYear(), month = base.getUTCMonth(), date = base.getUTCDate();
    const elapsed = (today-base)/day;
    const nextYear = Math.max(1,today.getUTCFullYear()-year);
    const dates = [];
    const add = (label,time) => dates.push({label,time,left:(time-today)/day});
    const next100 = Math.max(100,Math.ceil((elapsed+1)/100)*100);
    for(const n of new Set([50,100,200,300,500,1000,next100,next100+100,nth])) {
      add(n.toLocaleString('ko-KR')+'일',base.getTime()+(n-1)*day);
    }
    for(const n of new Set([1,2,3,5,10,nextYear,nextYear+1])) {
      const last = new Date(Date.UTC(year+n,month+1,0)).getUTCDate();
      add(n+'주년',Date.UTC(year+n,month,Math.min(date,last)));
    }
    if (elapsed<0) add('시작일',base.getTime());
    dates.sort((a,b)=>a.time-b.time);
    return {elapsed,dates,next:dates.find(item=>item.left>=0)};
  }

  return {power, appliance, gas, water, vehicle, calendar};
})();
if (typeof module !== 'undefined') module.exports = livingMath;
