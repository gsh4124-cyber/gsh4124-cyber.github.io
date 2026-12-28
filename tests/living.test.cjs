const test = require('node:test');
const assert = require('node:assert/strict');
const {power,appliance,gas,water,vehicle,calendar} = require('../living-math.js');

test('기존 저압 예시 10개와 여름철 비교',()=>{
  const normal=[23670,31220,44880,57760,70640,83530,108050,126160,144260,162370];
  const summer=[23670,31220,38770,46320,59980,72860,85740,110280,128380,146480];
  normal.forEach((value,i)=>{
    assert.equal(power(150+i*50,3,'low').total,value);
    assert.equal(power(150+i*50,7,'low').total,summer[i]);
  });
});
test('월별 누진 경계와 복지 할인',()=>{
  assert.equal(power(0,1,'low').total,1120);
  assert.equal(power(0,1,'high').total,400);
  assert.equal(power(300,1,'high').total,49420);
  assert.equal(power(300,7,'high').total,41050);
  for(const m of [1,2,3,6,7,8,9,12]) {
    const [a,b]=[7,8].includes(m)?[300,450]:[200,400];
    for(const kind of ['high','low']) {
      for(const [k,n] of [[a,1],[a+1,2],[b,2],[b+1,3]])assert.equal(power(k,m,kind).step,n);
      assert.equal(power(1001,m,kind).units[3],[1,2,7,8,12].includes(m)?1:0);
      assert.equal(power(700,m,kind,'family').discount,16000);
      assert.equal(power(700,m,kind,'disability').discount,[6,7,8].includes(m)?20000:16000);
      assert.equal(power(100,m,kind,'custom',99999).total,0);
    }
  }
});
test('가전 추가 요금은 두 청구액 차이',()=>{
  assert.equal(appliance(1000,5,30,250,3,'low').increase,83530-44880);
  assert.equal(appliance(250,0,30,300,3,'low').increase,0);
});
test('서울 하수도 요율 변경과 부산 누진 경계',()=>{
  assert.equal(water('seoul',15,0).total,19530);
  assert.equal(water('seoul27',15,0).total,20730);
  assert.equal(water('busan',20,0,149.8).total,35890);
  for(const [v,n] of [[10,5800],[11,6550],[20,13300],[21,14090],[30,21200],[31,22310]]) {
    assert.equal(water('busan',v,0,149.8).sewer,n);
  }
  assert.equal(water('custom',20,0,0,{fixed:1080,supply:100,sewer:480,levy:170}).total,16080);
});
test('가스 열량 변환과 고정비, 자동차 연간 합계',()=>{
  assert.equal(gas(10,1,42.5,20,1250,0).total,10720);
  assert.equal(gas(0,1,42.5,20,1250,0).total,1370);
  assert.equal(vehicle(1000,10,1700,900000,300000,600000,50000,30000).annual,4800000);
});
test('첫날 포함, 윤일, 이미 여러 해 지난 기념일',()=>{
  const date=(start,label)=>new Date(calendar(start,new Date('2026-01-01'),100).dates.find(v=>v.label===label).time).toISOString().slice(0,10);
  assert.equal(date('2026-01-01','100일'),'2026-04-10');
  assert.equal(date('2024-02-29','1주년'),'2025-02-28');
  assert.equal(calendar('2026-01-01',new Date('2026-04-10'),100).next.left,0);
  assert.equal(calendar('1999-05-05',new Date('2026-05-05'),100).next.label,'27주년');
});
