import test from 'node:test';
import assert from 'node:assert/strict';
import {compareOffers,positiveFilter} from '../../lib/compare-offers.ts';
const fix=[
 {id:'m1',title:'Portabilité',operator_name:'inwi',category:'mobile',price_dh:49,mobile_data_gb:10},
 {id:'m2',title:'Forfait',operator_name:'Orange',category:'mobile',price_dh:65,mobile_data_gb:15},
 {id:'i1',title:'Fibre',operator_name:'Orange',category:'internet',price_dh:349,download_speed:100,technology:'FTTH'},
 {id:'m3',title:'Forfait',operator_name:'inwi',category:'mobile',price_dh:59},
];
const q=(f={})=>compareOffers(fix,{category:'all',search:'',operator:'',budget:null,dataMin:null,sort:'price_asc',...f}).map(o=>o.id);
test('filtres combinables, valeurs inconnues exclues seulement quand filtrées',()=>{
 assert.deepEqual(q({budget:60}),['m1','m3']);
 assert.deepEqual(q({operator:'orange',category:'mobile'}),['m2']);
 assert.deepEqual(q({dataMin:10}),['m1','m2']);
 assert.deepEqual(q({search:'portabilite'}),['m1']);
 assert.deepEqual(q({category:'internet'}),['i1']);
 assert.deepEqual(q({tech:'fibre'}),['i1']);
 assert.deepEqual(q({tech:'box'}),[]);
 assert.deepEqual(q({tech:'fibre',budget:100}),[]);
 assert.deepEqual(q({sort:'data_desc'}),['m2','m1','m3','i1']);
 assert.equal(positiveFilter('1000'),1000);
 for(const wrong of [null,'','1e3','Infinity',0,-1,10001])assert.equal(positiveFilter(wrong),null);
});
