const assert=require('node:assert/strict'),{test}=require('node:test');
const {calc,minor}=require('./budget');
test('Setup charged once',()=>assert.deepEqual(calc([1200,420,150,130,100,2000],3),{monthly:200000,setup:200000,total:800000}));
test('Fractional sums',()=>assert.equal(calc(['0.01','0.02',0,0,0,'0.50'],2).total,56));
test('Invalid amounts',()=>{for(const x of [-1,'','1e2','0.001'])assert.throws(()=>minor(x));});
test('Horizon limits',()=>{for(const m of [0,1.5,121])assert.throws(()=>calc([0,0,0,0,0,0],m));});
