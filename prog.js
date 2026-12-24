// Nyújtási programok és futóprogram. Lépés: [gyakorlat, mp]; a kétoldalas gyakorlat mindkét oldalra külön lépést kap.
const ZONES={talp:'Talp és vádli',lab:'Comb és csípő',hat:'Hát és törzs',felso:'Mell, váll, kar'};
const STRETCH={
talp:{n:'Reggeli talprutin',d:'Ébredés után, az első lépések előtt vagy rögtön utánuk.',s:[['fstr',100],['cstr',30],['solstr',30],['froll',45]]},
utan:{n:'Edzés utáni nyújtás',d:'Az átmozgatott izmokra, még melegen.',s:[['quadstr',25],['benchham',25],['hipflex',25],['cheststr',30],['crossarm',20],['latstr',30],['child',40]]},
hat:{n:'Hát és csípő',d:'Sok ülés után vagy merev derékra.',s:[['catcow',45],['child',40],['kchest',25],['cobra',30],['hipflex',25],['spintw',25]]},
teljes:{n:'Teljes test',d:'Pihenőnapra.',s:[['catcow',40],['child',30],['hipflex',25],['quadstr',25],['hamstr',30],['butterfly',30],['cstr',25],['solstr',25],['cheststr',30],['crossarm',20],['tristr',20],['spintw',20]]}};
// Futóprogram: [név, leírás, ismétlés, [gyors szakasz mp, könnyű szakasz mp], futás-e]. Minden alkalom 5 perc könnyű sétával indul és zárul.
const RUNP=[
['Séta 20 perc','Vízszintesen, beszélgetős tempóban.',1,[600,0],0],
['Séta 30 perc','Ugyanaz a tempó, hosszabban.',1,[1200,0],0],
['Tempós séta','4 perc tempós, 1 perc könnyű séta váltva.',5,[240,60],0],
['Első futólépések','1 perc könnyű futás, 2 perc séta váltva.',8,[60,120],1],
['Másfél perc futás','1,5 perc futás, 2 perc séta váltva.',7,[90,120],1],
['Két perc futás','2 perc futás, 1,5 perc séta váltva.',7,[120,90],1],
['Három perc futás','3 perc futás, 1,5 perc séta váltva.',5,[180,90],1],
['Öt perc futás','5 perc futás, 1,5 perc séta váltva.',4,[300,90],1],
['Tíz perc futás','10 perc futás, 2 perc séta, még egyszer 10 perc futás.',2,[600,120],1],
['Folyamatos futás','25 perc könnyű futás egyben.',1,[1500,0],1]];
