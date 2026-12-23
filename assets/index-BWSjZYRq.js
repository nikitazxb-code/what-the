(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={scales:[1,.8,.65,.5],maxPixelRatio:2,minFps:27,window:1.5,minGain:1.1};function t(e){"@babel/helpers - typeof";return t=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},t(e)}function n(e,n){if(t(e)!=`object`||!e)return e;var r;if(typeof Symbol<`u`&&(r=e[Symbol.toPrimitive])!==void 0){var i=r.call(e,n||`default`);if(t(i)!=`object`)return i;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(n===`string`?String:Number)(e)}function r(e,r,i){return(r=function(e){var r=n(e,`string`);return t(r)==`symbol`?r:r+``}(r))in e?Object.defineProperty(e,r,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[r]=i,e}var i=class{constructor(){r(this,`level`,0),r(this,`time`,0),r(this,`frames`,0),r(this,`startFps`,0),r(this,`locked`,!1),r(this,`skip`,!0)}get scale(){return e.scales[this.level]}restart(){this.time=this.frames=0,this.skip=!0}frame(t){if(this.locked||t>.5||(this.time+=t,this.frames++,this.time<e.window))return!1;let n=this.frames/this.time,r=this.skip;return this.time=this.frames=0,this.skip=!1,r?!1:this.level===e.scales.length-1?(this.locked=!0,n>=this.startFps*e.minGain?!1:(this.level=0,!0)):n>=e.minFps?!1:(this.level===0&&(this.startFps=n),this.level++,this.skip=!0,!0)}},a={banana:{speed:3.5,mass:1,radius:.4,power:1,softness:1,attackRange:.6,windup:.32,cooldown:1.02,dmg:8,baseKb:5,gender:`m`,peels:!0,weight:4},match:{speed:4.8,mass:.7,radius:.3,power:.9,softness:1,attackRange:.55,windup:.24,cooldown:.85,dmg:6,baseKb:4.5,gender:`f`,panics:!0,weight:3},dumpling:{speed:2.5,mass:2.2,radius:.5,power:1.3,softness:1.2,attackRange:.65,windup:.4,cooldown:1.27,dmg:12,baseKb:6.5,gender:`m`,weight:2},crumb:{speed:5.8,mass:.5,radius:.26,power:.8,softness:1,attackRange:.45,windup:.16,cooldown:.59,dmg:4,baseKb:3.5,gender:`f`,weight:3},sock:{speed:4.1,mass:.8,radius:.32,power:1.1,softness:1,attackRange:.5,windup:.28,cooldown:1.36,dmg:7,baseKb:5.5,gender:`m`,lunges:!0,weight:3},pickle:{speed:0,mass:.9,radius:.3,power:.5,softness:.9,attackRange:0,windup:1,cooldown:99,dmg:0,baseKb:0,gender:`m`,idle:!0,bonus:3,weight:1},rubber:{speed:4,mass:.6,radius:.34,power:1,softness:.85,attackRange:.55,windup:.28,cooldown:1.1,dmg:6,baseKb:5,gender:`f`,bouncy:!0,weight:2},roach:{speed:6,mass:.7,radius:.3,power:.9,softness:1,attackRange:.5,windup:.2,cooldown:.77,dmg:5,baseKb:4,gender:`m`,flees:!0,weight:2},qtip:{speed:4.2,mass:.7,radius:.3,power:1,softness:1,attackRange:.75,windup:.26,cooldown:.9,dmg:6,baseKb:5,gender:`f`,pokesBoth:!0,weight:3},plug:{speed:2.6,mass:1.6,radius:.38,power:1.1,softness:1.1,attackRange:.55,windup:.36,cooldown:1.1,dmg:8,baseKb:5.5,gender:`f`,plugs:!0,weight:1},toaster:{speed:3,mass:1.2,radius:.42,power:1,softness:1,attackRange:.5,windup:.35,cooldown:1.2,dmg:7,baseKb:5,gender:`m`,shoots:!0,from:11,weight:3},soap:{speed:5,mass:.7,radius:.36,power:1,softness:.9,attackRange:.5,windup:.24,cooldown:.9,dmg:6,baseKb:5,gender:`m`,slippery:!0,from:13,weight:3},vacuum:{speed:3.2,mass:1.9,radius:.5,power:1.2,softness:1.05,attackRange:.5,windup:.3,cooldown:1.1,dmg:9,baseKb:6.5,gender:`m`,sucks:!0,from:16,weight:2},jelly:{speed:3.4,mass:1.1,radius:.44,power:1,softness:.95,attackRange:.55,windup:.32,cooldown:1.05,dmg:7,baseKb:5.5,gender:`m`,wobbly:!0,from:18,weight:3},ninja:{speed:5,mass:.7,radius:.3,power:1.1,softness:1,attackRange:.6,windup:.36,cooldown:.9,dmg:8,baseKb:5.5,gender:`f`,teleports:!0,from:21,weight:3},cactus:{speed:3.4,mass:1,radius:.36,power:1,softness:1,attackRange:0,windup:1,cooldown:1,dmg:6,baseKb:3.6,gender:`m`,prickly:!0,from:23,weight:3},microwave:{speed:3.1,mass:2,radius:.46,power:1.1,softness:1.05,attackRange:.5,windup:.36,cooldown:1.3,dmg:11,baseKb:7.5,gender:`f`,blasts:!0,from:26,weight:2},melon:{speed:2.6,mass:2.4,radius:.52,power:1.15,softness:1.2,attackRange:.6,windup:.4,cooldown:1.25,dmg:11,baseKb:6.8,gender:`m`,splits:`melonHalf`,from:28,weight:2},melonHalf:{speed:4.3,mass:.8,radius:.36,power:.9,softness:1,attackRange:.5,windup:.24,cooldown:.85,dmg:6,baseKb:4.8,gender:`f`,weight:0},potty:{speed:5,mass:.6,radius:.3,power:.9,softness:.9,attackRange:.45,windup:.24,cooldown:.9,dmg:5,baseKb:4,gender:`m`,weight:0}},o={scale:1.6,mass:2.5,power:1.5,speed:.8,softness:1.3,radius:1.6},s={tiny:{from:17,scale:.6,radius:.75,mass:.5,power:.7,speed:1.2},skates:{from:19,speed:1.5},ghost:{from:22},foil:{from:24},love:{from:27,speed:1.15},bomb:{from:29},double:{from:31}},c={chance:{base:.08,perLevel:.006,max:.25},bonus:2,skates:{slideTime:.6},foil:{hits:2,kbMul:.25},ghost:{solid:2.6,faded:1.3},double:{apart:.9,jump:.5},bomb:{fuse:1.5,radius:2.2,dmg:9,kb:6.5,launch:13},love:{minSpeed:3.2,slow:.6,rest:.8,reach:.3}},l=Object.keys(s);function u(e,t){let n=a[t];return e===`skates`?!n.idle:e===`double`?!n.splits:e===`bomb`?!n.blasts:e!==`love`||!n.prickly}function d(e){return l.find(t=>s[t].from===e)}function f(e,t,n){let r=function(e){let t=Math.min(...l.map(e=>s[e].from));return e<t?0:Math.min(c.chance.max,c.chance.base+c.chance.perLevel*(e-t))}(t);if(r===0||e()>=r)return;let i=l.filter(e=>s[e].from<=t&&u(e,n));return i[Math.floor(e()*i.length)]}var p={bpm:112,body:{speed:2.4,mass:6,radius:.95,power:1.3,softness:1,scale:1.35},stability:{max:90,perVersion:.25,regen:4,regenDelay:2.5,refill:.45},stableKbMul:.12,wobble:{duration:4.5,mass:1.1,kbMul:1.5,wetness:120},chaseBeats:6,ram:{windupBeats:2,beats:5,speed:9.5,dmg:12,kb:8.5},spit:{count:3,flightTime:.75,startY:1.8,gravity:22,radius:.9,dmg:9,kb:6.5},laser:{windupBeats:3,fireBeats:2,length:16,width:.7,dmg:14,kb:9},speakers:{count:2,hp:2,spread:.4,offset:.4,everyBeats:4,warnBeats:2,radius:2.7,dmg:6,kb:4,body:{speed:0,mass:60,radius:.55,power:1,softness:1}},babies:{count:3,max:5},slam:{hops:2,crouchBeats:1,airBeats:2,height:4.5,reach:12,radius:2.3,dmg:12,kb:8,restBeats:3},aria:{beats:8,firstWave:3,everyBeats:2,slow:.6,radius:2.8,dmg:7,kb:6,restBeats:5},air:{riseBeats:2,rockets:5,fallBeats:2,height:3.4,radius:1.8,dmg:10,kb:7,restBeats:5},rocket:{flightTime:1.05,startY:1.6,gravity:20,radius:1.1,dmg:9,kb:7},haunt:{warnBeats:2,behind:1.5,radius:2.1,dmg:10,kb:7.5},restDmgMul:1.5,angry:{chaseBeats:3,speedMul:1.3},stage:{radius:3,dmg:2,kb:3.5},minions:{every:7,max:3},flushCoins:40,rewardMul:3},m=[{look:`plain`,stages:[[`spit`,`ram`]]},{look:`glasses`,stages:[[`laser`,`spit`,`laser`,`ram`]]},{look:`dj`,stages:[[`speakers`,`laser`,`spit`,`ram`]],stability:.75},{look:`mama`,stages:[[`babies`,`spit`,`babies`,`ram`]]},{look:`giant`,stages:[[`slam`,`ram`,`slam`,`spit`]],size:1.4},{look:`opera`,stages:[[`aria`,`spit`,`aria`,`ram`]]},{look:`twins`,stages:[[`ram`,`spit`,`slam`,`spit`]],size:.8,stability:.55,twins:!0},{look:`cyber`,stages:[[`air`,`laser`,`air`,`ram`]]},{look:`ghost`,stages:[[`haunt`,`laser`,`haunt`,`spit`]],hides:!0,stability:.9},{look:`emperor`,stages:[[`speakers`,`laser`,`ram`],[`babies`,`slam`,`haunt`],[`aria`,`air`,`slam`]],size:1.15,stability:.45}],h=[`laser`,`speakers`,`aria`,`babies`],g=[`ram`,`spit`,`laser`,`speakers`,`babies`,`slam`,`aria`,`air`,`haunt`];function _(e){return e<=m.length?e:4+(e-m.length-1)%(m.length-3)}function v(e){let t=m[_(e)-1];if(e<=m.length)return t;let n=e*7919,r=e=>{let r=g.filter(e=>!(t.twins&&h.includes(e))),i=[];for(;i.length<e;)n=n*48271%0x7fffffff,i.push(...r.splice(n%r.length,1));return i};return{...t,stages:t.stages.map(e=>r(t.twins?4:e.length))}}var y={enabled:!0,interstitial:{cooldown:90,everyLevels:2},rewardMul:{level:2,boss:3},revivesPerLevel:1,upsPerStat:1,heroUpCooldown:600,chestCooldown:180,dailyMul:2},b={none:{...y,enabled:!1},dev:y,playgama:{...y,interstitial:{cooldown:0,everyLevels:1}},youtube:{...y,enabled:!1}},x=class{constructor(e,t,n,i=()=>performance.now()/1e3){r(this,`adapter`,void 0),r(this,`config`,void 0),r(this,`hooks`,void 0),r(this,`now`,void 0),r(this,`busy`,!1),r(this,`lastAdAt`,void 0),r(this,`levelsSinceAd`,0),this.adapter=e,this.config=t,this.hooks=n,this.now=i,this.lastAdAt=this.now()}get available(){return this.config.enabled&&!!this.adapter?.rewardedSupported}levelFinished(){this.levelsSinceAd++}async rewarded(e){let t=this.adapter;if(!t||!this.available||this.busy)return`failed`;let n=await this.run(()=>t.showRewarded(e),`failed`);return n===`rewarded`&&this.adShown(),n}async interstitial(e){let t=this.adapter,n=this.config.interstitial;t&&this.config.enabled&&!this.busy&&(this.levelsSinceAd<n.everyLevels||this.now()-this.lastAdAt<n.cooldown||await this.run(()=>t.showInterstitial(e),!1)&&this.adShown())}adShown(){this.lastAdAt=this.now(),this.levelsSinceAd=0}async run(e,t){this.busy=!0,this.hooks.onStart();try{return await e()}catch{return t}finally{this.busy=!1,this.hooks.onEnd()}}};function S(e,t,n){return new x(t.createAds(e),b.none,n)}var C={A:10.5,B:8,halfWidth:1.8,tube:2.15,flatten:.36,lipHeight:.16,waterY:-2.8,floorY:-9,waterScale:.55},w=(C.A+C.B)/2;function T(){return{cx:0,cz:0,nx:1,nz:0,d:0,t:0}}var E=T();function D(e,t,n=E){let r=C.A,i=C.B,a=Math.abs(e),o=Math.abs(t),s=Math.SQRT1_2,c=Math.SQRT1_2;for(let e=0;e<3;e++){let e=(r*r-i*i)*s*s*s/r,t=(i*i-r*r)*c*c*c/i,n=r*s-e,l=i*c-t,u=a-e,d=o-t,f=Math.hypot(n,l),p=Math.hypot(u,d)||1e-9;s=Math.min(1,Math.max(0,(u*f/p+e)/r)),c=Math.min(1,Math.max(0,(d*f/p+t)/i));let m=Math.hypot(s,c)||1;s/=m,c/=m}let l=r*s*(e<0?-1:1),u=i*c*(t<0?-1:1),d=l/(r*r),f=u/(i*i),p=Math.hypot(d,f);return d/=p,f/=p,n.cx=l,n.cz=u,n.nx=d,n.nz=f,n.d=(e-l)*d+(t-u)*f,n.t=Math.atan2(u/i,l/r),n}function O(e){return{x:Math.cos(e)*C.A,z:Math.sin(e)*C.B}}function k(e,t){let n=Math.cos(e)*C.A,r=Math.sin(e)*C.B,i=n/(C.A*C.A),a=r/(C.B*C.B),o=Math.hypot(i,a);return i/=o,a/=o,{x:n+i*t,z:r+a*t}}function A(e){let t=C.tube,n=t*t-e*e;return n<=0?-C.flatten*t:C.flatten*(Math.sqrt(n)-t)}function j(e){let t=C.tube,n=t*t-e*e;return n<=1e-4?0:-C.flatten*e/Math.sqrt(n)}function ee(e){return e<-C.halfWidth?`in`:e>C.halfWidth?`out`:null}var M=-.5,te=C.A-C.tube*.85,ne=C.B-C.tube*.85;function re(e){if(e>=M)return 1;let t=(M-e)/(M-C.waterY);return t<=1?1+(C.waterScale-1)*t**.75:Math.max(.08,C.waterScale-(t-1)*.6)}function ie(e,t,n){let r=re(t),i=te*r,a=ne*r,o=Math.hypot(e.x/i,e.z/a),s=Math.max(.05,1-n/a);if(o<=s||o<1e-6)return null;e.x*=s/o,e.z*=s/o;let c=e.x/(i*i),l=e.z/(a*a),u=Math.hypot(c,l)||1;return c/=u,l/=u,{nx:c,nz:l}}var ae={deep:`#1fa3c4`,mid:`#45d4e6`,edge:`#8af0f5`,swirl:`rgba(255,255,255,0.55)`},oe=[{id:`classic`,gravity:1,sky:0xbfe9ff,body:0xffffff,rim:0xffffff,lip:0xb9d6f0,bowl:0xdce9f5,metal:0xb9c6d6,mat:0xff9ec4,water:ae,splash:7331054,floor:{kind:`checker`,a:`#9fd8e8`,b:`#e9f8fc`,line:`#6fb5c9`},walls:{a:`#c7f0dc`,line:`#94d3b6`,skirt:7321033},props:`none`,drift:null},{id:`gold`,gravity:1,sky:4857702,body:0xffc62e,rim:0xffe08a,lip:0xe0493f,bowl:0xffd968,metal:0xfff3c4,mat:0xd6263f,water:ae,splash:7331054,floor:{kind:`checker`,a:`#7a2f8f`,b:`#f7e6ff`,line:`#4f1c66`},walls:{a:`#a83a5c`,line:`#ffc62e`,skirt:0xffc62e},props:`palace`,drift:{rate:5,colors:[0xffe98a,0xffffff],grav:1.2,size:.07}},{id:`space`,gravity:.5,sky:1313331,body:0xd9d4ff,rim:0xefecff,lip:9198847,bowl:0xb9b0f0,metal:9411286,mat:null,water:{deep:`#3a0f8a`,mid:`#8c3bff`,edge:`#ff7be5`,swirl:`rgba(255,255,255,0.7)`},splash:0xc77bff,floor:{kind:`stars`,a:`#140a33`,b:`#ffffff`,line:`#3b1f7a`},walls:null,props:`space`,drift:{rate:6,colors:[0xffffff,0xffe14d,0x9fe3ff],grav:0,size:.06}},{id:`village`,gravity:1,sky:0x9fdcff,body:0xc98a4b,rim:0xf0c88a,lip:9067051,bowl:0xe0b070,metal:0x9aa3ad,mat:null,water:ae,splash:7331054,floor:{kind:`grass`,a:`#7ccf4f`,b:`#92de62`,line:`#5fae3a`},walls:null,props:`village`,drift:{rate:5,colors:[0xffffff,0xfff3a8],grav:.4,size:.06}},{id:`ocean`,gravity:.8,sky:2068415,body:6279360,rim:0xc9fff2,lip:0xff7f6b,bowl:9430746,metal:0xffd36b,mat:null,water:{deep:`#0b3f8a`,mid:`#1f78d6`,edge:`#6fc3ff`,swirl:`rgba(255,255,255,0.6)`},splash:7324671,floor:{kind:`sand`,a:`#7fc7c4`,b:`#a5dcd0`,line:`#5fb0b5`},walls:null,props:`ocean`,drift:{rate:14,colors:[0xd9f7ff,0xffffff],grav:-2.5,size:.13}},{id:`neon`,gravity:1,sky:854052,body:4865935,rim:9537753,lip:1700095,lipGlow:!0,bowl:4009850,metal:0xff2fb0,mat:0xff2fb0,water:{deep:`#0a5a3a`,mid:`#19d68a`,edge:`#b6ff5f`,swirl:`rgba(255,255,255,0.8)`},splash:6291355,floor:{kind:`grid`,a:`#160d3a`,b:`#1f1450`,line:`#ff2fb0`},walls:{a:`#1b1147`,line:`#19c8e8`,skirt:1700095},props:`neon`,drift:{rate:5,colors:[1700095,0xff2fb0,0xb6ff5f],grav:-.8,size:.07}},{id:`cake`,gravity:1,sky:0xffd6e8,body:0xffc9dd,rim:0xfffaf0,lip:0xff6fa8,bowl:0xffe3c2,metal:0xffd23f,mat:0x9fe3ff,water:{deep:`#ff5f9b`,mid:`#ff9ac2`,edge:`#ffd0e2`,swirl:`rgba(255,255,255,0.8)`},splash:0xff9ac2,floor:{kind:`waffle`,a:`#f0b868`,b:`#ffd590`,line:`#d1924a`},walls:null,props:`cake`,drift:{rate:8,colors:[0xff5fa2,6283519,0xffe14d,8257435],grav:1.5,size:.07}},{id:`volcano`,gravity:1,sky:3806240,body:7169141,rim:0xb8aebc,lip:0xff7a1a,lipGlow:!0,bowl:5917272,metal:0xffb23f,mat:null,water:{deep:`#c41f0a`,mid:`#ff6a1a`,edge:`#ffd23f`,swirl:`rgba(255,255,170,0.8)`},splash:0xff8a1f,floor:{kind:`lava`,a:`#4a3440`,b:`#5a404c`,line:`#ff7a1a`},walls:null,props:`volcano`,drift:{rate:14,colors:[0xff7a1a,0xffd23f,0xff4d2a],grav:-2,size:.08}}];function se(e){return oe[Math.floor((Math.max(1,e)-1)/10)%oe.length]}function ce(e){return e>1&&(e-1)%10==0}var N={player:{speed:7.4,power:1,softness:1,mass:.8,radius:.36,lives:3},slap:{range:.85,arcDeg:160,dmg:10,baseKb:7,cooldown:.2,duration:.14},punch:{range:1,step:1.8,assistReach:2.2,comboWindow:.6,comboLen:3,buffer:.2,ramWindow:.3,shove:{dmgMul:1.4,kbMul:1.6,range:.3,step:2.1,duration:.24,cooldown:.38}},plane:{cooldown:1.8,speed:13,life:1,dmg:9,baseKb:7.5,radius:.35,height:.75,turnRate:3.5,assistDeg:70,assistRange:9,throwDuration:.28},whip:{extraRange:1.1,arcDeg:360,kbMul:1.3},shield:{cooldown:7,kbMul:.15},dash:{speed:14,duration:.18,cooldown:.45,dmg:6,baseKb:6},physics:{friction:5,slipFriction:1.2,airFriction:2.2,gravity:30,kbStun:.2,accel:22,airAccel:4,slipAccel:1.5,slope:.08,restitution:.45,lipBreak:2.2},peel:{life:10,radius:.3,slipKb:8,slipStun:.6,grace:1.2,every:[4,7],max:4},panic:{chancePerSec:.25,duration:2.2,cooldown:3,speedMul:1.6,turnEvery:.4,dmg:6,baseKb:5},lunge:{range:3.2,speed:12,duration:.3},spring:{kb:7,selfKb:5,cooldown:.5},plug:{duration:10},poke:{backArcDeg:110},toast:{range:9,keepAway:4.5,every:2.4,flightTime:.8,startY:1.4,gravity:22,radius:.65,dmg:7,kb:5.5},soapSlide:{time:.7},suck:{range:5,arcDeg:80,duration:1.8,every:4.5,pull:26},jelly:{share:.45,maxKb:6,range:2.6},teleport:{from:1.8,range:9,behind:1.25,every:4},prick:{cooldown:1},blast:{trigger:2.6,radius:2.5,countdown:1.3,every:4.5},split:{wetness:60,kb:5},flee:{wetness:35},reward:{knockout:4,flush:8,comboWindow:3,perLevel:.05},ult:{perFlush:.13,perKnockout:.05,perBossHit:.04,duration:2,pull:32,swirl:9,bossDmg:30},levelTypes:{king:{duration:45,spawnEvery:1.1,max:5,perLevel:.2,maxCap:10,giantChance:.07,finaleKb:15},soapDay:{friction:3.4,accel:8},flushOnly:{sizeMul:.5,climbWetness:35},night:{clear:3.6,dark:6.8},guardDuck:{body:{speed:1.6,mass:1.6,radius:.5,power:1,softness:4},angle:.35,distract:2.4,dry:7},chaos:{first:3,every:10,lowGravity:{mul:.35,hop:4.5},giantHero:{scale:1.7,radius:1.5,mass:2.5,power:1.5},tinyFoes:{scale:.55,radius:.65,mass:.5,power:.6}}},wet:{wetness:25,slowDuration:4,slowFactor:.6},respawn:{invuln:1.5,jumpDuration:.55,downTime:.3},spawn:{jumpDuration:.6,peak:4,dropHeight:18,dropDuration:.7,stompRadius:1.6,stompKb:5,styles:{water:4,sky:4,floor:2}},waveOverlap:1,waveDelay:.2,events:{first:5,every:[7,11],duckRain:{duration:5,every:.3,warn:.8,height:16,radius:1.7,kb:6.5,dmg:6},soap:{duration:6},autoFlush:{duration:3.5,pull:9},brush:{duration:5.5,speed:1.35,width:1.1,kb:7,dmg:8},dance:{duration:5.5}},levelScale:{power:1.06,softness:1.05,speedPerLevel:.015,speedMax:1.25},levelReward:{base:15,perLevel:5},chests:{plain:{every:10800,coins:[1,2.5],plungerChance:.35,skinChance:.12},golden:{cost:10,coinsInstead:[8,12]},perBoss:5,perThreeStars:1},feats:{rewards:[{coins:2,plungers:0},{coins:2,plungers:1},{coins:4,plungers:3}]},daily:{gifts:[{coins:1.5},{plungers:1},{coins:2.5},{plungers:2},{coins:4},{plungers:3},{skin:!0}],coinsInstead:10},xp:{knockout:5,flush:3,winBase:20,winPerLevel:3,nextBase:65,nextPerLevel:40,maxLevel:60},stage:{scaleBase:.55,scalePerSize:.5,massBase:.6,massPerSize:.8},stats:{maxLevel:100,costBase:30,costGrowth:1.18,strengthPerLevel:.08,agilitySpeedPerLevel:.03,agilitySpeedMax:1.8,agilityCdPerLevel:.015,agilityCdMin:.55,absorbencyPerLevel:.05,softnessPerLevel:.05,critBase:.02,critPerLevel:.015,critMax:.4,critMul:1.8,reachPerLevel:.04,reachMax:1}},le=class{constructor(){r(this,`ctx`,null),r(this,`muted`,!1),r(this,`onReady`,[])}init(){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.ctx=new e;for(let e of this.onReady)e(this.ctx)}this.apply()}ready(e){this.ctx?e(this.ctx):this.onReady.push(e)}setMuted(e){this.muted=e,this.apply()}apply(){let e=this.ctx;e&&(this.muted?e.suspend():e.resume()).catch(()=>void 0)}};async function ue(e,t){try{let n=fetch(t).then(e=>{if(!e.ok)throw Error(`${t}: ${e.status}`);return e.arrayBuffer()});return await(await new Promise(t=>e.ready(t))).decodeAudioData(await n)}catch(e){return console.warn(`sound`,e),null}}var de=class{constructor(e){r(this,`apply`,void 0),r(this,`reasons`,new Set),this.apply=e}set(e,t){let n=this.muted;t?this.reasons.add(e):this.reasons.delete(e),this.muted!==n&&this.apply(this.muted)}get muted(){return this.reasons.size>0}},fe=new URL(`theme-m4XQNGBt.mp3`,import.meta.url).href,pe={start:21.86,end:100.40546};function me(e){return e<pe.end?e:pe.start+(e-pe.start)%(pe.end-pe.start)}var he=.45,ge=.4,_e=class{constructor(e){r(this,`engine`,void 0),r(this,`buffer`,null),r(this,`gain`,null),r(this,`src`,null),r(this,`wanted`,!1),r(this,`played`,0),r(this,`since`,0),this.engine=e,ue(e,fe).then(e=>{this.buffer=e,this.start()})}play(){this.wanted=!0,this.start()}stop(){this.wanted=!1;let e=this.engine.ctx;e&&this.src&&this.gain&&(this.played+=e.currentTime-this.since,this.gain.gain.setTargetAtTime(0,e.currentTime,ge/4),this.src.stop(e.currentTime+ge),this.src=null)}start(){let e=this.engine.ctx;if(!e||!this.buffer||!this.wanted||this.src)return;this.gain=e.createGain(),this.gain.gain.setValueAtTime(0,e.currentTime),this.gain.gain.linearRampToValueAtTime(he,e.currentTime+(this.played?ge:.02)),this.gain.connect(e.destination);let t=e.createBufferSource();t.buffer=this.buffer,t.loop=!0,t.loopStart=pe.start,t.loopEnd=pe.end,t.connect(this.gain),t.start(0,me(this.played)),this.src=t,this.since=e.currentTime}},ve=new URL(`sfx-BPKJZxI4.mp3`,import.meta.url).href,ye={mark:.05,clips:{slap1:[.2009,.1982],slap2:[.4791,.2072],slap3:[.7663,.1911],shove:[1.0374,.3968],crit:[1.5142,.567],swing:[2.1612,.1592],dash:[2.4004,.2985],thud:[2.7789,.3429],clank:[3.2018,.4493],crash:[3.7312,.5224],paperThrow:[4.3335,.3787],crumple:[4.7922,.2093],boing:[5.0815,.4477],pop:[5.6093,.0883],plop:[5.7775,.3147],squeak:[6.1722,.199],quack:[6.4513,.4229],whistle:[6.9541,.8448],fire:[7.8789,.6984],click:[8.6573,.0585],splash:[8.7958,.7818],spit:[9.6576,.2017],flush1:[9.9393,1.633],flush2:[11.6524,1.5842],flush3:[13.3166,1.6829],flush4:[15.0795,1.6391],flush5:[16.7986,1.6275],ult:[18.5061,2.6293],ultReady:[21.2154,.7099],upgrade:[22.0053,.58],star:[22.6652,.6999],event:[23.4451,.862],win:[24.3871,1.5454],fanfare:[26.0126,1.9178],lose:[28.0103,1.899],bossHonk:[29.9894,.8986],laserCharge:[30.968,1.3985],laserFire:[32.4465,.944],soundWave:[33.4705,.5832],beat0:[34.1337,.4779],beat1:[34.6916,.4779],beat2:[35.2495,.4779],beat3:[35.8073,.4779],beat4:[36.3652,.4786],beat5:[36.9238,.4786],beat6:[37.4824,.5005],beat7:[38.0629,.4786],beat8:[38.6215,.4778],beat9:[39.1793,.4778],beat10:[39.7372,.4787],beat11:[40.2958,.4786],beat12:[40.8544,.478],beat13:[41.4124,.478],beat14:[41.9705,.5005],beat15:[42.5509,.4781],beat16:[43.109,.4778],beat17:[43.6668,.4778],beat18:[44.2247,.4779],beat19:[44.7826,.4779],beat20:[45.3404,.4785],beat21:[45.899,.4786],beat22:[46.4576,.5],beat23:[47.0376,.4786],beat24:[47.5962,.4786],beat25:[48.1548,.4778],beat26:[48.7126,.4786],beat27:[49.2712,.4778],beat28:[49.8291,.4781],beat29:[50.3872,.478],beat30:[50.9452,.5],beat31:[51.5252,.4781],toast:[52.0833,.3668],crunch:[52.5301,.1676],suck:[52.7777,1.6912],jelly:[54.5489,.42],poof:[55.0489,.3496],prick:[55.4785,.2041],countdown:[55.7627,1.3095],boom:[57.1521,.8714],splat:[58.1035,.5152],rocket:[58.6987,.549],slam:[59.3277,.5446],aria:[59.9523,4.3492],boo:[64.3815,.9593],baby:[65.4208,.4448],stage:[65.9456,1.5138],foil:[67.5394,.1129],foilTear:[67.7323,.37],ghost:[68.1822,.7683],fuse:[69.0306,1.3496],kiss:[70.4602,.6165],chestShake:[71.1567,.6214],chestOpen:[71.858,1.6931]}},be=.6,xe=.04,Se=class{constructor(e){r(this,`engine`,void 0),r(this,`buffer`,null),r(this,`out`,null),r(this,`shift`,0),r(this,`lastAt`,new Map),r(this,`bossHonk`,()=>this.play(`bossHonk`)),r(this,`laserCharge`,()=>this.play(`laserCharge`)),r(this,`laserFire`,()=>this.play(`laserFire`)),r(this,`spit`,()=>this.play(`spit`,{vary:.1})),r(this,`paperThrow`,()=>this.play(`paperThrow`,{vary:.06})),r(this,`crumple`,()=>this.play(`crumple`,{vary:.1})),r(this,`shove`,()=>this.play(`shove`,{vary:.05})),r(this,`swing`,()=>this.play(`swing`,{vary:.15})),r(this,`dash`,()=>this.play(`dash`,{vary:.08})),r(this,`pop`,()=>this.play(`pop`,{vary:.15})),r(this,`splash`,()=>this.play(`splash`,{vary:.1})),r(this,`ult`,()=>this.play(`ult`)),r(this,`ultReady`,()=>this.play(`ultReady`)),r(this,`soundWave`,()=>this.play(`soundWave`)),r(this,`clank`,()=>this.play(`clank`,{vary:.05})),r(this,`crash`,()=>this.play(`crash`)),r(this,`boing`,()=>this.play(`boing`,{vary:.12})),r(this,`whistle`,()=>this.play(`whistle`,{vary:.08})),r(this,`thud`,()=>this.play(`thud`,{vary:.1})),r(this,`squeak`,()=>this.play(`squeak`,{vary:.1})),r(this,`plop`,()=>this.play(`plop`,{vary:.12})),r(this,`fanfare`,()=>this.play(`fanfare`)),r(this,`win`,()=>this.play(`win`)),r(this,`lose`,()=>this.play(`lose`)),r(this,`crit`,()=>this.play(`crit`,{vary:.03})),r(this,`fire`,()=>this.play(`fire`,{vary:.08})),r(this,`upgrade`,()=>this.play(`upgrade`)),r(this,`event`,()=>this.play(`event`)),r(this,`quack`,()=>this.play(`quack`,{vary:.12})),r(this,`click`,()=>this.play(`click`)),r(this,`toast`,()=>this.play(`toast`,{vary:.06})),r(this,`crunch`,()=>this.play(`crunch`,{vary:.1})),r(this,`suck`,()=>this.play(`suck`,{vary:.04})),r(this,`jelly`,()=>this.play(`jelly`,{vary:.12})),r(this,`poof`,()=>this.play(`poof`,{vary:.08})),r(this,`prick`,()=>this.play(`prick`,{vary:.08})),r(this,`countdown`,()=>this.play(`countdown`)),r(this,`boom`,()=>this.play(`boom`,{vary:.05})),r(this,`rocket`,()=>this.play(`rocket`,{vary:.08})),r(this,`slam`,()=>this.play(`slam`,{vary:.05})),r(this,`aria`,()=>this.play(`aria`)),r(this,`boo`,()=>this.play(`boo`,{vary:.05})),r(this,`baby`,()=>this.play(`baby`,{vary:.15})),r(this,`stage`,()=>this.play(`stage`)),r(this,`foil`,()=>this.play(`foil`,{vary:.1})),r(this,`foilTear`,()=>this.play(`foilTear`,{vary:.05})),r(this,`ghost`,()=>this.play(`ghost`,{vary:.08})),r(this,`fuse`,()=>this.play(`fuse`,{vary:.04})),r(this,`kiss`,()=>this.play(`kiss`,{vary:.1})),r(this,`chestShake`,()=>this.play(`chestShake`,{vary:.05})),r(this,`chestOpen`,()=>this.play(`chestOpen`)),r(this,`splat`,()=>this.play(`splat`,{vary:.08})),this.engine=e,e.ready(e=>{let t=e.createGain();t.gain.value=be;let n=e.createDynamicsCompressor();n.threshold.value=-10,n.ratio.value=8,t.connect(n).connect(e.destination),this.out=t}),ue(e,ve).then(e=>{this.buffer=e,e&&(this.shift=Ce(e)-ye.mark)})}play(e,{vary:t=0,rate:n=1,volume:r=1,delay:i=0}={}){let a=this.engine.ctx;if(!a||a.state!==`running`||!this.buffer||!this.out)return;let o=a.currentTime+i;if(Math.abs(o-(this.lastAt.get(e)??-1))<xe)return;this.lastAt.set(e,o);let[s,c]=ye.clips[e],l=a.createBufferSource();l.buffer=this.buffer,l.playbackRate.value=n*(1+(Math.random()*2-1)*t);let u=this.out;if(r!==1){let e=a.createGain();e.gain.value=r,e.connect(this.out),u=e}l.connect(u),l.start(o,s+this.shift,c)}bossBeat(e){this.play(`beat${e%32}`)}slap(){this.play(`slap${1+Math.floor(Math.random()*3)}`,{vary:.08})}flush(e){this.play(`flush${Math.max(1,Math.min(5,e))}`)}stars(e){for(let t=0;t<e;t++)this.play(`star`,{rate:2**(t*4/12),delay:.25+t*.25})}};function Ce(e){let t=e.getChannelData(0),n=Math.min(t.length,e.sampleRate*.2);for(let r=0;r<n;r++)if(Math.abs(t[r])>.3)return r/e.sampleRate;return ye.mark}var we={ru:{title:`ЧЁ ЗА?`,"controls.pc":`WASD [run]  J [fist]  K [dash]  L [plane]  ПРОБЕЛ [flush]`,play:`ИГРАТЬ`,again:`ЕЩЁ РАЗ`,resume:`ПРОДОЛЖИТЬ`,sound:`Звук`,pause:`ПАУЗА`,"hud.wave":`[wave] {n}/{total}`,"hud.enemies":`[foe] {n}`,"hud.combo":`x{n}!`,"btn.attack":`ШЛЁП`,"btn.dash":`РЫВОК`,"btn.ability":`[plane]`,"fx.plane":`ФЬЮТЬ!`,"fx.slap":[`ШЛЁП!`,`ХРЯСЬ!`,`БАЦ!`,`ПЛЮХ!`,`ТЫДЫЩ!`,`ШМЯК!`],"fx.flush1":`СМЫВ!`,"fx.flush2":`ДВОЙНОЙ СМЫВ!`,"fx.flush3":`ТРОЙНОЙ СМЫВ!`,"fx.flushN":`СЛИВ-ЛЕГЕНДА x{n}!`,"fx.knockout":`ЗА БОРТ!`,"fx.slip":[`ВЖУХ!`,`ОЙ-ОЙ!`,`СКОЛЬЗКО!`],"fx.wet":`ПРОМОК!`,"fx.fallOut":`АААААА!`,"fx.wave":`ВОЛНА {n}!`,"win.title":`ПОБЕДА!`,"lose.title":`СМЫЛО!`,"lid.sign":`ПРОСЬБА
БАНАНЫ
НЕ СМЫВАТЬ`,"enemy.banana":`Банан`,names:[`Валерий`,`Геннадий`,`Стас`,`Эдуард`,`Борис`,`Аркадий`,`Святослав`,`Жорж`,`Олег`,`Анатолий`,`Виталик`,`Тимофей`,`Серёжа`],"hud.level":`Уровень {n}`,"enemy.match":`Спичка`,"enemy.dumpling":`Пельмень`,"enemy.crumb":`Крошка`,"giant.m":`ОГРОМНЫЙ`,"giant.f":`ОГРОМНАЯ`,"adjectives.m":[`Грустный`,`Бешеный`,`Опасный`,`Сонный`,`Королевский`,`Мятый`,`Подозрительный`,`Великий`,`Липкий`,`Нервный`],"adjectives.f":[`Грустная`,`Бешеная`,`Опасная`,`Сонная`,`Королевская`,`Мятая`,`Подозрительная`,`Великая`,`Липкая`,`Нервная`],"fx.crit":`КРИТ!`,"fx.ram":`ТАРАН!`,"fx.panic":[`ГОРЮ!`,`ПОЖАР!`,`ГОРЯЧО!`],"menu.level":`Уровень {n}`,shop:`ПРОКАЧКА`,next:`ДАЛЬШЕ`,back:`НАЗАД`,menu:`МЕНЮ`,"shop.title":`ПРОКАЧКА`,"shop.max":`МАКС`,"shop.lvl":`ур. {n}`,"stat.strength":`Сила`,"stat.agility":`Скорость`,"stat.absorbency":`Сухость`,"stat.softness":`Вес`,"stat.plies":`Крит`,"stat.length":`Длина`,"enemy.sock":`Носок`,"enemy.pickle":`Огурец`,"enemy.rubber":`Резинка`,"enemy.roach":`Таракан`,"fx.lunge":[`ЙААА!`,`В АТАКУ!`,`ВЖЖЖ!`],"fx.boing":[`БОИНГ!`,`ДЫНЬ!`,`ПРУЖИНА!`],"event.duckRain":`УТОЧКИ!`,"event.soap":`МЫЛО!`,"event.autoFlush":`ВОДОВОРОТ!`,"event.brush":`ЁРШИК!`,"event.dance":`ДИСКОТЕКА!`,"hero.level":`[star] {n}`,"hero.levelUp":`[star] {n}!`,"evo.title":`ЭВОЛЮЦИЯ!`,"evo.ok":`КРУТО!`,"skill.dash":`[dash] РЫВОК`,"skill.shove":`[boom] ТОЛЧОК`,"skill.plane":`[plane] САМОЛЁТИК`,"stage.1":`Клочочек`,"stage.2":`Обрывок`,"stage.3":`Листик`,"stage.4":`Два листика`,"stage.5":`Три листика с перфорацией`,"stage.6":`Ленточка`,"stage.7":`Трёхслойная Премиум-лента`,"stage.8":`Полрулона`,"stage.9":`Рулон`,"stage.10":`Мега-рулон «Семейный»`,"stage.11":`Рулон-Император`,intro:`УРОВЕНЬ {n}!`,"enemy.qtip":`Палочка`,"enemy.plug":`Пробка`,"fx.poke":[`ТЫК!`,`ТЫК-ТЫК!`],"fx.plugged":`ЗАТКНУЛО!`,"fx.unplugged":`ОТКРЫТО!`,"boss.name":`ШКИБИДОН!`,"fx.bossWobble":`В ЧАШУ ЕГО!`,"fx.greatFlush":`ВЕЛИКИЙ СМЫВ!`,"fx.bossBack":`Я ВЕРНУЛСЯ!`,"fx.bossHonk":`БИ-БИП!`,"skill.whip":`[whip] ХЛЫСТ`,"skill.shield":`[shield] ЩИТ`,"fx.shield":`ПУФ!`,"typeIcon.soapDay":`[soap]`,"typeIcon.king":`[crown]`,"typeIcon.night":`[moon]`,"typeIcon.flushOnly":`[flush]`,"btn.ult":`[flush]`,"hud.timer":`[timer] {n}`,"hud.toFlush":`[flush] {n}`,"key.space":`ПРОБЕЛ`,"type.soapDay":`[soap] СКОЛЬЗКИЙ ДЕНЬ!`,"type.king":`[crown] ЦАРЬ ОБОДКА!`,"type.night":`[moon] НОЧЬ!`,"type.flushOnly":`[flush] ТОЛЬКО СМЫВЫ!`,"fx.ult":`СЛИИИВ!`,"fx.climbBack":`Я СНОВА ТУТ!`,"fx.blocked":`ДЗЫНЬ!`,"fx.bossOpen":`БЕЙ ЕГО!`,"boss.name2":`ШКИБИДОН В ОЧКАХ!`,"boss.name3":`ШКИБИДОН-ДИДЖЕЙ!`,"typeIcon.guardDuck":`[duck]`,"typeIcon.chaos":`[dice]`,"chaosIcon.lowGravity":`[balloon]`,"chaosIcon.bananas":`[banana]`,"chaosIcon.giantHero":`[big]`,"chaosIcon.tinyFoes":`[tiny]`,"type.guardDuck":`[duck] ЗАЩИТИ УТОЧКУ!`,"type.chaos":`[dice] ХАОС!`,"fx.duckLost":`УТОЧКА!!!`,"chaos.lowGravity":`[balloon] ГРАВИТАЦИЯ ВВЕРХ!`,"chaos.bananas":`[banana] ВСЕ — БАНАНЫ!`,"chaos.giantHero":`[big] ТЫ ОГРОМНЫЙ!`,"chaos.tinyFoes":`[tiny] ВСЕ — МЕЛЮЗГА!`,"ad.dev":`[tv] ТЕСТОВАЯ РЕКЛАМА`,"ad.coins":`x{n}`,"ad.revive":`ВЕРНУТЬСЯ`,"ad.statUp":`+1`,"ad.heroUp":`+1 [star]`,"ad.tag":`РЕКЛАМА`,"ad.no":`НЕ НАДО`,"ad.skipped":`НЕ ДОСМОТРЕЛ — БЕЗ НАГРАДЫ`,"ad.failed":`РЕКЛАМА НЕ ЗАГРУЗИЛАСЬ, ПОПРОБУЙ ПОЗЖЕ`,"revive.title":`ЕЩЁ ШАНС?`,"arena.classic":`ТУАЛЕТ!`,"arena.gold":`ЗОЛОТОЙ ДВОРЕЦ!`,"arena.space":`КОСМОС!`,"arena.village":`ДЕРЕВНЯ!`,"arena.ocean":`ДНО ОКЕАНА!`,"arena.neon":`КИБЕРУНИТАЗ!`,"arena.cake":`ТОРТ!`,"arena.volcano":`ВУЛКАН!`,"debut.toaster":`ТОСТЕР!`,"debut.soap":`МЫЛО!`,"debut.vacuum":`ПЫЛЕСОС!`,"debut.jelly":`ЖЕЛЕ!`,"debut.ninja":`СОСИСКА-НИНДЗЯ!`,"debut.cactus":`КАКТУС-ОБНИМАШКА!`,"debut.microwave":`СУДНЫЙ ДЗЫНЬ!`,"debut.melon":`АРБУЗ-СУМОИСТ!`,"enemy.toaster":`Тостер`,"enemy.soap":`Мыло`,"enemy.vacuum":`Пылесос`,"enemy.jelly":`Желе`,"enemy.ninja":`Сосиска`,"enemy.cactus":`Кактус`,"enemy.microwave":`Микроволновка`,"enemy.melon":`Арбуз`,"enemy.melonHalf":`Половинка`,"fx.suck":[`ВЖУУУХ!`,`ИДИ СЮДА!`],"fx.jelly":[`БУЛЬТЫХ!`,`ТРЯСЬ!`],"fx.ninja":[`КИ-ЙЯ!`,`СЗАДИ!`],"fx.hug":[`ОБНИМАШКИ!`,`ОЙ!`],"fx.ding":`ДЗЫНЬ!`,"menu.chests":`СУНДУКИ`,"feats.title":`ДОСТИЖЕНИЯ`,"feats.new":`ДОСТИЖЕНИЕ!`,"feat.flush":`ГЛАВНЫЙ ПО СМЫВУ`,"feat.flush.what":`Смой врагов`,"feat.floor":`МИМО УНИТАЗА`,"feat.floor.what":`Скинь врагов на пол`,"feat.combo":`ПАРОВОЗИК`,"feat.combo.what":`Смой подряд`,"feat.boss":`ШКИБИДОН, ПОКА!`,"feat.boss.what":`Смой боссов`,"feat.elite":`ГРОЗА ЧУДИКОВ`,"feat.elite.what":`Скинь особых врагов`,"feat.plane":`АВИАЦИЯ`,"feat.plane.what":`Попади самолётиком`,"feat.slip":`БАНАНОВЫЙ КОРОЛЬ`,"feat.slip.what":`Враги поскользнулись`,"feat.ult":`ВЕЛИКИЙ ПОТОП`,"feat.ult.what":`Включи супер-смыв`,"feat.self":`ОЙ, ЭТО Я`,"feat.self.what":`Упади в унитаз сам`,"feat.level":`ДАЛЕКО УКАТИЛСЯ`,"feat.level.what":`Дойди до уровня`,"feat.stars":`ЗВЕЗДА ТУАЛЕТА`,"feat.stars.what":`Собери звёзды`,"feat.skins":`МОДНЫЙ РУЛОН`,"feat.skins.what":`Собери скины`,"daily.title":`ПОДАРКИ`,"daily.day":`ДЕНЬ {n}`,"daily.skin":`СКИН!`,"daily.take":`ЗАБРАТЬ`,"daily.tomorrow":`ПРИХОДИ ЗАВТРА!`,"chest.title":`СУНДУКИ`,"chest.plain":`ОБЫЧНЫЙ`,"chest.golden":`ЗОЛОТОЙ`,"chest.open":`ОТКРЫТЬ`,"chest.now":`СЕЙЧАС`,"chest.tap":`ЖМИ!`,"chest.new":`ОБНОВКА!`,"chest.wear":`НАДЕТЬ`,"chest.ok":`КРУТО!`,"chest.lock":`ИЩИ В СУНДУКАХ!`,"skin.bucket":`ВЕДРО`,"skin.pot":`КАСТРЮЛЯ`,"skin.skullcap":`ТЮБЕТЕЙКА`,"skin.viking":`РОГА ВИКИНГА`,"skin.crown":`КОРОНА`,"skin.mustache":`УСИЩИ`,"skin.shades":`КРУТЫЕ ОЧКИ`,"skin.nerd":`УМНЫЕ ОЧКИ`,"skin.hearts":`ОЧКИ-СЕРДЕЧКИ`,"skin.daisies":`РОМАШКИ`,"skin.newspaper":`ГАЗЕТА`,"skin.pizza":`ПИЦЦА`,"skin.camo":`КАМУФЛЯЖ`,"skin.bubbles":`ПУЗЫРИ`,"skin.stars":`ЗВЁЗДЫ`,"skin.notes":`НОТКИ`,"elite.tiny":`КРОШКИ!`,"elite.skates":`НА РОЛИКАХ!`,"elite.foil":`В ФОЛЬГЕ!`,"elite.ghost":`ПРИЗРАКИ!`,"elite.double":`ДВОЙНЫЕ!`,"elite.bomb":`НЕ ТРОГАЙ!`,"elite.love":`ВЛЮБЛЁННЫЕ!`,"fx.foil":[`ШУРХ!`,`ДЗЫНЬ!`],"fx.foilTear":`РАЗВЕРНУЛИ!`,"fx.fuse":[`ОЙ-ОЙ!`,`ПШШШ!`],"fx.double":`НАС МНОГО!`,"fx.love":[`ЛЮБЛЮ!`,`ЧМОК!`],"fx.split":`ХРЯСЬ!`,"boss.name4":`МАМА-ШКИБИДОН!`,"boss.name5":`ШКИБИДОН-ВЕЛИКАН!`,"boss.name6":`ШКИБИДОН ОПЕРНЫЙ!`,"boss.name7":`БЛИЗНЕЦЫ ШКИБИДОНЫ!`,"boss.name8":`КИБЕР-ШКИБИДОН!`,"boss.name9":`ШКИБИДОН-ПРИЗРАК!`,"boss.name10":`ШКИБИДОН-ИМПЕРАТОР!`,"enemy.potty":`Шкибидончик`,"fx.babies":`ДЕТИ, КУШАТЬ!`,"fx.aria":`ЛЯ-Я-Я-Я!`,"fx.air":`ВЗЛЁТ!`,"fx.slam":`БАБАХ!`,"fx.boo":`БУ!`,"fx.bossStage":`ЭТО ЕЩЁ НЕ ВСЁ!`,"fx.twinFlush":`ОДИН ГОТОВ!`,"fx.twinAngry":`БРАТИК!!!`},en:{title:`WHAT THE?`,"controls.pc":`WASD [run]  J [fist]  K [dash]  L [plane]  SPACE [flush]`,play:`PLAY`,again:`AGAIN`,resume:`RESUME`,sound:`Sound`,pause:`PAUSED`,"hud.wave":`[wave] {n}/{total}`,"hud.enemies":`[foe] {n}`,"hud.combo":`x{n}!`,"btn.attack":`SLAP`,"btn.dash":`DASH`,"btn.ability":`[plane]`,"fx.plane":`WHOOSH!`,"fx.slap":[`SLAP!`,`WHAM!`,`BONK!`,`SPLAT!`,`THWACK!`],"fx.flush1":`FLUSH!`,"fx.flush2":`DOUBLE FLUSH!`,"fx.flush3":`TRIPLE FLUSH!`,"fx.flushN":`LEGENDARY FLUSH x{n}!`,"fx.knockout":`OVERBOARD!`,"fx.slip":[`WHOOSH!`,`OOPS!`,`SLIPPERY!`],"fx.wet":`SOAKED!`,"fx.fallOut":`AAAAAA!`,"fx.wave":`WAVE {n}!`,"win.title":`VICTORY!`,"lose.title":`FLUSHED!`,"lid.sign":`PLEASE
DO NOT FLUSH
BANANAS`,"enemy.banana":`Banana`,names:[`Valery`,`Gennady`,`Stan`,`Edward`,`Boris`,`Arkady`,`George`,`Oleg`,`Tim`,`Vitaly`,`Sergey`],"hud.level":`Level {n}`,"enemy.match":`Match`,"enemy.dumpling":`Dumpling`,"enemy.crumb":`Crumb`,"giant.m":`GIANT`,"giant.f":`GIANT`,"adjectives.m":[`Sad`,`Furious`,`Dangerous`,`Sleepy`,`Royal`,`Crumpled`,`Suspicious`,`Great`,`Sticky`,`Nervous`],"adjectives.f":[`Sad`,`Furious`,`Dangerous`,`Sleepy`,`Royal`,`Crumpled`,`Suspicious`,`Great`,`Sticky`,`Nervous`],"fx.crit":`CRIT!`,"fx.ram":`RAM!`,"fx.panic":[`FIRE!`,`HOT!`,`OUCH!`],"menu.level":`Level {n}`,shop:`UPGRADES`,next:`NEXT`,back:`BACK`,menu:`MENU`,"shop.title":`UPGRADES`,"shop.max":`MAX`,"shop.lvl":`lv. {n}`,"stat.strength":`Power`,"stat.agility":`Speed`,"stat.absorbency":`Dryness`,"stat.softness":`Weight`,"stat.plies":`Crit`,"stat.length":`Reach`,"enemy.sock":`Sock`,"enemy.pickle":`Pickle`,"enemy.rubber":`Rubber Band`,"enemy.roach":`Roach`,"fx.lunge":[`YAAA!`,`CHARGE!`,`ZOOM!`],"fx.boing":[`BOING!`,`DOING!`,`SPRING!`],"event.duckRain":`DUCKS!`,"event.soap":`SOAP!`,"event.autoFlush":`WHIRLPOOL!`,"event.brush":`BRUSH!`,"event.dance":`DISCO!`,"hero.level":`[star] {n}`,"hero.levelUp":`[star] {n}!`,"evo.title":`EVOLUTION!`,"evo.ok":`COOL!`,"skill.dash":`[dash] DASH`,"skill.shove":`[boom] SHOVE`,"skill.plane":`[plane] PAPER PLANE`,"stage.1":`Tiny Scrap`,"stage.2":`Shred`,"stage.3":`Sheet`,"stage.4":`Two Sheets`,"stage.5":`Three Perforated Sheets`,"stage.6":`Ribbon`,"stage.7":`Triple-Ply Premium Ribbon`,"stage.8":`Half Roll`,"stage.9":`Roll`,"stage.10":`Family Mega Roll`,"stage.11":`Roll Emperor`,intro:`LEVEL {n}!`,"enemy.qtip":`Q-Tip`,"enemy.plug":`Plug`,"fx.poke":[`POKE!`,`POKE-POKE!`],"fx.plugged":`PLUGGED!`,"fx.unplugged":`UNPLUGGED!`,"boss.name":`SHKIBIDON!`,"fx.bossWobble":`FLUSH HIM!`,"fx.greatFlush":`GREAT FLUSH!`,"fx.bossBack":`I'M BACK!`,"fx.bossHonk":`BEEP-BEEP!`,"skill.whip":`[whip] WHIP`,"skill.shield":`[shield] SHIELD`,"fx.shield":`POOF!`,"typeIcon.soapDay":`[soap]`,"typeIcon.king":`[crown]`,"typeIcon.night":`[moon]`,"typeIcon.flushOnly":`[flush]`,"btn.ult":`[flush]`,"hud.timer":`[timer] {n}`,"hud.toFlush":`[flush] {n}`,"key.space":`SPACE`,"type.soapDay":`[soap] SLIPPERY DAY!`,"type.king":`[crown] KING OF THE RIM!`,"type.night":`[moon] NIGHT!`,"type.flushOnly":`[flush] FLUSHES ONLY!`,"fx.ult":`FLUUUSH!`,"fx.climbBack":`I'M BACK!`,"fx.blocked":`CLANG!`,"fx.bossOpen":`GET HIM!`,"boss.name2":`SHKIBIDON IN GLASSES!`,"boss.name3":`DJ SHKIBIDON!`,"typeIcon.guardDuck":`[duck]`,"typeIcon.chaos":`[dice]`,"chaosIcon.lowGravity":`[balloon]`,"chaosIcon.bananas":`[banana]`,"chaosIcon.giantHero":`[big]`,"chaosIcon.tinyFoes":`[tiny]`,"type.guardDuck":`[duck] SAVE THE DUCK!`,"type.chaos":`[dice] CHAOS!`,"fx.duckLost":`THE DUCK!!!`,"chaos.lowGravity":`[balloon] GRAVITY UP!`,"chaos.bananas":`[banana] ALL BANANAS!`,"chaos.giantHero":`[big] YOU ARE HUGE!`,"chaos.tinyFoes":`[tiny] TINY FOES!`,"ad.dev":`[tv] TEST AD`,"ad.coins":`x{n}`,"ad.revive":`COME BACK`,"ad.statUp":`+1`,"ad.heroUp":`+1 [star]`,"ad.tag":`WATCH AD`,"ad.no":`NO THANKS`,"ad.skipped":`NOT WATCHED — NO REWARD`,"ad.failed":`THE AD DIDN'T LOAD, TRY LATER`,"revive.title":`ONE MORE TRY?`,"arena.classic":`BATHROOM!`,"arena.gold":`GOLDEN PALACE!`,"arena.space":`SPACE!`,"arena.village":`VILLAGE!`,"arena.ocean":`OCEAN FLOOR!`,"arena.neon":`CYBER TOILET!`,"arena.cake":`CAKE!`,"arena.volcano":`VOLCANO!`,"debut.toaster":`TOASTER!`,"debut.soap":`SOAP!`,"debut.vacuum":`VACUUM!`,"debut.jelly":`JELLY!`,"debut.ninja":`SAUSAGE NINJA!`,"debut.cactus":`HUGGY CACTUS!`,"debut.microwave":`DOOMSDAY MICROWAVE!`,"debut.melon":`SUMO MELON!`,"enemy.toaster":`Toaster`,"enemy.soap":`Soap`,"enemy.vacuum":`Vacuum`,"enemy.jelly":`Jelly`,"enemy.ninja":`Sausage`,"enemy.cactus":`Cactus`,"enemy.microwave":`Microwave`,"enemy.melon":`Watermelon`,"enemy.melonHalf":`Melon Half`,"fx.suck":[`VROOOM!`,`COME HERE!`],"fx.jelly":[`WOBBLE!`,`BOING!`],"fx.ninja":[`HI-YA!`,`BEHIND YOU!`],"fx.hug":[`HUG!`,`OUCH!`],"fx.ding":`DING!`,"menu.chests":`CHESTS`,"feats.title":`ACHIEVEMENTS`,"feats.new":`ACHIEVEMENT!`,"feat.flush":`CHIEF FLUSHER`,"feat.flush.what":`Flush enemies`,"feat.floor":`MISSED THE BOWL`,"feat.floor.what":`Knock enemies to the floor`,"feat.combo":`CHOO-CHOO`,"feat.combo.what":`Flush in a row`,"feat.boss":`BYE, SHKIBIDON!`,"feat.boss.what":`Flush bosses`,"feat.elite":`WEIRDO HUNTER`,"feat.elite.what":`Knock off special enemies`,"feat.plane":`AIR FORCE`,"feat.plane.what":`Hit with a paper plane`,"feat.slip":`BANANA KING`,"feat.slip.what":`Enemies slipped`,"feat.ult":`THE GREAT FLOOD`,"feat.ult.what":`Use the super flush`,"feat.self":`OOPS, THAT'S ME`,"feat.self.what":`Fall into the bowl yourself`,"feat.level":`ROLLED FAR`,"feat.level.what":`Reach the level`,"feat.stars":`TOILET STAR`,"feat.stars.what":`Collect stars`,"feat.skins":`FANCY ROLL`,"feat.skins.what":`Collect skins`,"daily.title":`GIFTS`,"daily.day":`DAY {n}`,"daily.skin":`SKIN!`,"daily.take":`TAKE IT`,"daily.tomorrow":`COME BACK TOMORROW!`,"chest.title":`CHESTS`,"chest.plain":`PLAIN`,"chest.golden":`GOLDEN`,"chest.open":`OPEN`,"chest.now":`NOW`,"chest.tap":`TAP!`,"chest.new":`NEW LOOK!`,"chest.wear":`WEAR IT`,"chest.ok":`COOL!`,"chest.lock":`LOOK IN THE CHESTS!`,"skin.bucket":`BUCKET`,"skin.pot":`SAUCEPAN`,"skin.skullcap":`SKULLCAP`,"skin.viking":`VIKING HORNS`,"skin.crown":`CROWN`,"skin.mustache":`MOUSTACHE`,"skin.shades":`COOL SHADES`,"skin.nerd":`SMART SPECS`,"skin.hearts":`HEART SHADES`,"skin.daisies":`DAISIES`,"skin.newspaper":`NEWSPAPER`,"skin.pizza":`PIZZA`,"skin.camo":`CAMO`,"skin.bubbles":`BUBBLES`,"skin.stars":`STARS`,"skin.notes":`NOTES`,"elite.tiny":`TINY ONES!`,"elite.skates":`ON SKATES!`,"elite.foil":`IN FOIL!`,"elite.ghost":`GHOSTS!`,"elite.double":`DOUBLES!`,"elite.bomb":`DON'T TOUCH!`,"elite.love":`IN LOVE!`,"fx.foil":[`CRINKLE!`,`CLINK!`],"fx.foilTear":`UNWRAPPED!`,"fx.fuse":[`UH-OH!`,`PSSSH!`],"fx.double":`WE ARE MANY!`,"fx.love":[`LOVE YOU!`,`SMOOCH!`],"fx.split":`CRACK!`,"boss.name4":`MAMA SHKIBIDON!`,"boss.name5":`GIANT SHKIBIDON!`,"boss.name6":`OPERA SHKIBIDON!`,"boss.name7":`SHKIBIDON TWINS!`,"boss.name8":`CYBER SHKIBIDON!`,"boss.name9":`GHOST SHKIBIDON!`,"boss.name10":`EMPEROR SHKIBIDON!`,"enemy.potty":`Mini Shkibidon`,"fx.babies":`KIDS, DINNER!`,"fx.aria":`LA-A-A-A!`,"fx.air":`LIFT-OFF!`,"fx.slam":`KABOOM!`,"fx.boo":`BOO!`,"fx.bossStage":`NOT OVER YET!`,"fx.twinFlush":`ONE DOWN!`,"fx.twinAngry":`BROTHER!!!`}},P=`ru`;function Te(e){return we[P][e]??we.en[e]??e}function F(e,t){let n=Te(e),r=Array.isArray(n)?n[0]:n;if(t)for(let[e,n]of Object.entries(t))r=r.replace(`{${e}}`,String(n));return r}function Ee(e){let t=function(e){let t=Te(e);return Array.isArray(t)?t:[t]}(e);return t[Math.floor(Math.random()*t.length)]}function I(e,t){let n=a[e].gender,r=`${F(`enemy.${e}`)} ${Ee(`names`)}`;return t?`${F(`giant.${n}`)} ${r}`:Math.random()<.5?`${Ee(`adjectives.${n}`)} ${r}`:r}var et=`#1d1424`,L=(e,t=et,n=2)=>`<path d="${e}" fill="none" stroke="${t}" stroke-width="${n}"/>`,R=(e,t)=>`<path d="${e}" fill="${t}"/>`,tt=(e,t,n,r=et)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}" stroke="none"/>`,nt=(e,t,n=5)=>tt(e,t,1.3)+tt(e+n,t,1.3),rt=(e,t)=>L(`M12 12c0-1.6 2.6-1.6 2.6.6 0 2.6-3 3.6-5 2.2-2.8-2-2-6.4 1.2-7.6 4.2-1.5 8.4 1.6 8.2 6`,e,t),it={run:R(`M3 8l5-1 3 4 7 2c3 .8 3.6 2.4 3.4 5H3z`,`#ff5b6e`)+R(`M3 16h18.4v3H3z`,`#fff`)+L(`M10 9.5l-2 1.6M12.4 11.6l-1.6 1.8`,`#fff`,1.4),fist:R(`M5 10c0-3 2-4.5 4-4.2C10 4.4 12.6 4.4 13.5 5.6c1.6-.6 3.2 0 3.6 1.4 1.800.2 2.9 1.4 2.9 3.4v4c0 4-3 6.6-7.4 6.6S5 18 5 14z`,`#ffc58f`)+L(`M9.2 6.2v4M13.3 6v4M17 7.4v3M5.5 12.5h7.5c2 0 2 3 0 3h-2.5`,et,1.6),dash:R(`M9 13a4 4 0 0 1 4-5 4.6 4.6 0 0 1 8 2.5c1.5 4-1 6.5-4 6.5h-5c-2 0-3.3-1.8-3-4z`,`#fff`)+L(`M2 9h5M1.5 13h5M3 17h5`),boom:R(`M12 1.8l2.5 5 5-2.3-1.6 5.2 4.6 2.5-4.9 2.2 1.5 5.3-5-2.2L12 22.2l-2.3-4.7-5 2.2 1.5-5.3-4.7-2.2 4.6-2.5-1.6-5.2 5 2.3z`,`#ffd23f`)+R(`M12 8l1.2 2.7 2.8 1.3-2.8 1.3L12 16l-1.2-2.7L8 12l2.8-1.3z`,`#ff5b6e`),plane:R(`M2 11.5L22 3l-5 17-5.5-5z`,`#fff`)+R(`M22 3L9.5 14l.5 6 2-4.5z`,`#c9ecff`),whip:L(`M3 19c5 2 7-2 5-5s1-7 5-5 0 7 3 7 6-5 4-11`,et,5.5)+L(`M3 19c5 2 7-2 5-5s1-7 5-5 0 7 3 7 6-5 4-11`,`#ff9ad5`,2.6),shield:`<circle cx="12" cy="12" r="9" fill="#ff9ad5" fill-opacity=".55"/>`+L(`M7 10.5A5.5 5.5 0 0 1 11 7`,`#fff`,2.2)+tt(16.5,15.5,1.2,`#fff`),flush:`<circle cx="12" cy="12" r="9.5" fill="#19c8e8"/>`+rt(`#fff`,2.2),soap:`<rect x="3" y="10" width="18" height="10" rx="4" fill="#ff9ad5"/><rect x="7" y="13" width="10" height="4" rx="2" fill="#ffd0ec" stroke-width="1.2"/><circle cx="8" cy="6" r="2.6" fill="#c9ecff"/><circle cx="14" cy="4.5" r="1.9" fill="#c9ecff"/>`,crown:R(`M3 18L2 7l5.5 4L12 4l4.5 7L22 7l-1 11z`,`#ffd23f`)+R(`M3 18h18v3H3z`,`#ff9f1c`)+tt(12,14.5,1.6,`#ff5b6e`),moon:R(`M15 2.5A9.8 9.8 0 1 0 21.5 15 8 8 0 0 1 15 2.5z`,`#ffe58a`)+tt(9,13,1.3,`#e0b93a`)+tt(12.5,17,1,`#e0b93a`),duck:R(`M9 12c-2-6 7-10 9.5-4.5L22 9.5l-3 2c-.5 1.5-.5 2 .5 3C20 19 16 21 11.5 21 6 21 2.5 18 3 12.5c1.5 1.5 4 1.5 6-.5z`,`#ffe14d`)+R(`M18.5 7.5L22.5 9.5l-3.8 2z`,`#ff8a1f`)+tt(15,7.5,1.3),dice:`<rect x="3" y="3" width="18" height="18" rx="4.5" fill="#fff"/>`+tt(8,8,1.7,`#ff3d6e`)+tt(16,8,1.7)+tt(12,12,1.7)+tt(8,16,1.7)+tt(16,16,1.7,`#ff3d6e`),balloon:L(`M12 17c-2 2 2 3 0 6`,et,1.6)+R(`M12 1.5c4.5 0 7 3.2 7 7.2 0 4.6-3.5 8.3-7 8.3s-7-3.7-7-8.3c0-4 2.5-7.2 7-7.2z`,`#ff5b6e`)+L(`M8.3 7.5c.2-1.5 1-2.5 2.2-2.9`,`#fff`),banana:R(`M17 2l2.500.8c-.3 1.3 0 2.200.5 3.7C22 14 16 21.5 5 21c-2 0-2.5-2.5-.7-3C11 16.5 15.5 12 16.5 6.5 16.8 5 17.2 3.5 17 2z`,`#ffe14d`)+L(`M18 7c.3 5-4 10-10 12`,`#c99a00`,1.4),big:R(`M4 21V9l2.5-1.8L9 9l3-1.8L15 9l2.5-1.8L20 9v12z`,`#fff`)+nt(9.5,14)+L(`M12 5.5V1.5M9.5 3.5L12 1.2l2.5 2.3`,`#3ecf6a`,2.2)+L(`M9.5 17.5c1.5 1.2 3.5 1.2 5 0`,et,1.5),tiny:`<circle cx="12" cy="17" r="4.5" fill="#9b6bff"/>`+tt(10.5,16.5,1)+tt(13.5,16.5,1)+L(`M12 2v7M8.5 6L12 9.5 15.5 6`,`#ff5b6e`,2.4),wave:R(`M2 20V13C4 6 10 3 15 5c3.5 1.5 4 5.5 1 6-2 .3-2.5-1.5-1.5-2.5-3.5-.5-4.5 4-1.5 6 2.5 1.7 6 1.5 9 .5v5z`,`#4fb3ff`)+L(`M5 16c1 1.5 3 1.5 4 .5`,`#fff`,1.5),foe:R(`M4 13c0-6 3.5-9 8-9s8 3 8 9v7l-2.7-2-2.6 2L12 18l-2.7 2-2.6-2L4 20z`,`#9b6bff`)+L(`M7 8.5l3 1.7M17 8.5l-3 1.7`,et,1.8)+nt(9,12.3,6),gift:`<rect x="3.5" y="10" width="17" height="11.5" rx="1.5" fill="#ff5b6e"/><rect x="2" y="6.5" width="20" height="5" rx="1.5" fill="#ff8a98"/><rect x="10" y="6.5" width="4" height="15" fill="#ffe14d"/>`+R(`M12 6.5C9 6.5 6 5.5 6.5 3.5 7.2 1 11 2.5 12 6.5zM12 6.5c3 0 6-1 5.5-3C16.8 1 13 2.5 12 6.5z`,`#ffe14d`),cup:L(`M6 5H2.5c0 4 1.5 6 4.5 6.5M18 5h3.5c0 4-1.5 6-4.5 6.5`,et,2.4)+R(`M6 2.5h12v7c0 4-2.5 6-6 6s-6-2-6-6z`,`#ffd23f`)+`<rect x="10.3" y="15" width="3.4" height="4" fill="#ff9f1c"/><rect x="6.5" y="18.5" width="11" height="3.5" rx="1" fill="#c96a1c"/>`+L(`M9 5.5v4`,`#fff`,1.8),check:L(`M4 13l5.5 5.5L20 6.5`,et,7)+L(`M4 13l5.5 5.5L20 6.5`,`#3ecf6a`,3.6),timer:L(`M12 1.5v3M9.5 1.5h5M19 5.5l1.5 1.5`)+`<circle cx="12" cy="13.5" r="8.5" fill="#fff"/>`+L(`M12 9v4.5l3 2`,`#ff3d6e`,2.2),drop:R(`M12 2c4 5.5 7 8.5 7 12.5a7 7 0 0 1-14 0C5 10.5 8 7.5 12 2z`,`#4fc9ff`)+L(`M8.5 14.5c0 2 1.2 3.3 3 3.6`,`#fff`),toilet:`<rect x="4" y="2" width="6" height="9" rx="1.5" fill="#fff"/>`+R(`M4 11h16c0 4-2 6.5-5 7.5V22H7v-4c-2-1.5-3-4-3-7z`,`#fff`)+`<rect x="3" y="9.5" width="18" height="3" rx="1.5" fill="#c9ecff"/>`,speaker:`<rect x="5" y="2" width="14" height="20" rx="3" fill="#6a3fd6"/><circle cx="12" cy="15" r="4.3" fill="#ffe14d"/><circle cx="12" cy="7" r="2.2" fill="#ffe14d"/>`+tt(12,15,1.5),plugged:`<circle cx="12" cy="12" r="9.5" fill="#9aa6c8"/>`+rt(`#fff`,1.8)+L(`M4 4l16 16`,et,5)+L(`M4 4l16 16`,`#ff3d6e`,2.6),fire:R(`M12 1.5c1 4 6.5 6 6.5 12.5a6.5 6.5 0 0 1-13 .5c0-3 1.5-4.5 2.5-6 .7 1.3 1.3 2 2.2 2.3C9.8 7 10.5 4 12 1.5z`,`#ff7a1f`)+R(`M12 12c1.5 1.5 3 2.5 3 4.8a3 3 0 0 1-6 0c0-1.8 1.8-2.8 3-4.8z`,`#ffe14d`),arm:R(`M4 5.5C4 3.5 6 2.5 8 3l2 1.5L9 8l-1.500.2L8 12c2.5-2.5 6-3.5 9-2 4 2 5 7 3 11H8c-4 0-5.5-3-5-7z`,`#ffc58f`)+L(`M13 14c1.5-1.3 3.3-1.3 4.5-.3`,et,1.6),sponge:`<rect x="2.5" y="6" width="19" height="13" rx="3.5" fill="#ffd23f"/><path d="M2.5 14h19v1.5a3.5 3.5 0 0 1-3.5 3.5H6a3.5 3.5 0 0 1-3.5-3.5z" fill="#3ecf6a"/>`+tt(7,9.5,1.2,`#c98a00`)+tt(12,11,1.5,`#c98a00`)+tt(16.8,9,1.1,`#c98a00`),weight:R(`M6 9h12l3 12H3z`,`#8fa3b5`)+`<circle cx="12" cy="6" r="3.2" fill="none"/>`+L(`M9 17.5l1.5-4 1.5 2.5 1.5-2.5 1.5 4`,`#fff`,1.6),target:`<circle cx="12" cy="12" r="9.5" fill="#fff"/><circle cx="12" cy="12" r="5.8" fill="#ff5b6e"/>`+tt(12,12,2,`#fff`),roll:R(`M8 4h9c2.5 0 4 3 4 6.5v10l-2.2-1.5-2.2 1.5-2.2-1.5V17H8z`,`#fff`)+`<ellipse cx="8" cy="10.5" rx="5" ry="6.5" fill="#fff"/><ellipse cx="8" cy="10.5" rx="1.7" ry="2.3" fill="#c99a6b"/>`,star:R(`M12 1.8l3.1 6.5 7.100.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.1 1.8 9.2l7.1-.9z`,`var(--star, #ffd23f)`),tv:L(`M8 2l4 4 4-4`)+`<rect x="2" y="6" width="20" height="14.5" rx="3.5" fill="#4fb3ff"/>`+R(`M9.8 9.5l6 3.7-6 3.7z`,`#fff`),play:R(`M6 3.5l14 8.5L6 20.5z`,`#fff`),chest:R(`M3 11C3 6 5 4 8 4h8c3 0 5 2 5 7z`,`#ff9f1c`)+`<rect x="2.5" y="11" width="19" height="9.5" rx="1.5" fill="#c96a1c"/><rect x="9.5" y="9" width="5" height="6" rx="1.5" fill="#ffe14d"/>`+tt(12,11.8,1.1),plunger:L(`M12 2v11`,et,6)+L(`M12 2.6v11`,`#ffd23f`,2.8)+R(`M8 13h8c1 0 1.5.6 1.8 1.6L19.5 20a1.5 1.5 0 0 1-1.5 2H6a1.5 1.5 0 0 1-1.5-2l1.7-5.4C6.5 13.6 7 13 8 13z`,`#ffc21a`)+L(`M8.5 16.5l-1 3`,`#fff`,1.6),retry:L(`M19.5 12a7.5 7.5 0 1 1-2.5-5.6`,et,5.5)+L(`M19.5 12a7.5 7.5 0 1 1-2.5-5.6`,`#fff`,2.6)+R(`M20.5 2v7h-7z`,`#fff`)};function at(e){return`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#ico-${e}"/></svg>`}function ot(e){return e.replace(/\[(\w+)\]/g,(e,t)=>t in it?at(t):e)}var st=class{constructor(e){r(this,`root`,void 0),this.root=e}pop(e,t,n,r=``){let i=document.createElement(`div`);i.className=`pop ${r}`,i.innerHTML=ot(e),i.style.left=`${t}px`,i.style.top=`${n}px`,i.style.setProperty(`--tilt`,`${(Math.random()-.5)*24}deg`),this.root.appendChild(i),setTimeout(()=>i.remove(),900)}banner(e,t=``){this.root.querySelectorAll(`.banner`).forEach(e=>e.remove());let n=document.createElement(`div`);n.className=`banner ${t}`,n.innerHTML=ot(e),this.root.appendChild(n),setTimeout(()=>n.remove(),1400)}clear(){this.root.innerHTML=``}},ct=[`soapDay`,`king`,`night`,`flushOnly`,`guardDuck`,`chaos`];function lt(e){let t=e%5;return t!==2&&t!==4?void 0:ct[(Math.floor(e/5)*2+ +(t===4))%ct.length]}var ut=Object.keys(a);function dt(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function ft(e){return ut.find(t=>a[t].from===e)}function pt(e,t){return ht(e,t)}function mt(e,t,n=!1){let r=ht(e,t,n),i=f(e,t,r);return i?{kind:r,elite:i}:{kind:r}}function ht(e,t,n=!1){let r=ut.filter(e=>(a[e].from??1)<=t&&!(n&&a[e].plugs)),i=0;for(let e of r)i+=a[e].weight;let o=e()*i;for(let e of r)if((o-=a[e].weight)<0)return e;return ut[0]}function gt(e,t){let n=t??dt(e*7919+17);if(e%5==0){let t=[];for(let r=0;r<Math.min(5,2+Math.floor(e/10));r++)t.push(mt(n,e));return{id:e,waves:[{enemies:t,interval:1.2}],flushGoal:1,boss:e/5}}let r=lt(e);if(r===`king`){let t=d(e);return{id:e,type:r,waves:[],flushGoal:Math.min(20,4+e),first:t&&{kind:`banana`,elite:t}}}let i=r===`flushOnly`,a=Math.min(6,3+Math.floor((e-1)/3)),o=[];for(let t=0;t<a;t++){let r=Math.min(12,4+Math.floor(e/2)+t),s=i?Math.ceil(r*N.levelTypes.flushOnly.sizeMul):r,c=[];for(let t=0;t<s;t++)c.push(mt(n,e,i));let l=ft(e);l&&(c[0]={kind:l});let f=d(e);f&&(c[0]={kind:u(f,c[0].kind)?c[0].kind:`banana`,elite:f}),t===a-1&&e%3==0&&c.push({kind:ht(n,e,i),giant:!0}),o.push({enemies:c,interval:Math.max(.15,.3-e*.006-t*.015)})}return{id:e,type:r,waves:o,flushGoal:Math.min(20,4+e)}}function _t(e){let t=N.levelReward.base+N.levelReward.perLevel*e;return e%5==0?t*p.rewardMul:t}function vt(e){let t=N.levelScale;return{power:t.power**(e-1),softness:t.softness**(e-1),speed:Math.min(t.speedMax,1+t.speedPerLevel*(e-1)),coins:1+N.reward.perLevel*(e-1)}}var yt=[{n:1,minLevel:1,size:.5,model:`scrap`},{n:2,minLevel:3,size:.6,model:`piece`},{n:3,minLevel:6,size:.7,model:`sheet`},{n:4,minLevel:10,size:.8,model:`twoSheets`},{n:5,minLevel:15,size:.9,model:`threeSheets`},{n:6,minLevel:20,size:1,model:`ribbon`},{n:7,minLevel:25,size:1.1,model:`premiumRibbon`},{n:8,minLevel:30,size:1.3,model:`halfRoll`},{n:9,minLevel:35,size:1.5,model:`roll`},{n:10,minLevel:42,size:1.8,model:`megaRoll`},{n:11,minLevel:50,size:2.2,model:`emperor`}],bt={dash:2,shove:3,plane:5,whip:6,shield:7};function xt(e){let t=yt[0];for(let n of yt)e>=n.minLevel&&(t=n);return t}function St(e,t){return e>=bt[t]}function Ct(e){return Object.keys(bt).filter(t=>bt[t]===e)}function wt(e){let t=yt[Math.max(0,Math.min(yt.length,e)-1)].size,n=N.stage;return{scale:n.scaleBase+n.scalePerSize*t,mass:n.massBase+n.massPerSize*t}}function Tt(e){return N.xp.nextBase+N.xp.nextPerLevel*e}function Et(e,t,n,r){let i=N.xp;return e*i.knockout+t*i.flush+(n?i.winBase+i.winPerLevel*r:0)}function en(e,t,n){let r=e,i=t+n;for(;r<N.xp.maxLevel&&i>=Tt(r);)i-=Tt(r),r++;return r>=N.xp.maxLevel&&(i=0),{level:r,xp:i}}var tn={hat:[`bucket`,`pot`,`skullcap`,`viking`,`crown`],face:[`mustache`,`shades`,`nerd`,`hearts`],print:[`daisies`,`newspaper`,`pizza`,`camo`],trail:[`bubbles`,`stars`,`notes`]},nn=Object.keys(tn),rn=nn.flatMap(e=>tn[e]);function an(e){return nn.find(t=>tn[t].includes(e))}function on(e){return rn.includes(e)}var sn=N.chests;function cn(e,t){let n=(t-e.chestAt)/1e3;return n<0?0:Math.max(0,Math.ceil(sn.plain.every-n))}function ln(e){return e.plungers>=sn.golden.cost}function un(e){return rn.filter(t=>!e.skins.includes(t))}function dn(e){return N.levelReward.base+N.levelReward.perLevel*e.level}function fn(e,t){e.coins+=t.coins,e.plungers+=t.plungers,t.skin&&e.skins.push(t.skin)}function pn(e,t,n,r=Math.random){let i=dn(e),a=e=>Math.round(i*(e[0]+r()*(e[1]-e[0]))),o=un(e),s=()=>o[Math.min(o.length-1,Math.floor(r()*o.length))],c;if(t===`plain`)e.chestAt=n,c={coins:a(sn.plain.coins),plungers:+(r()<sn.plain.plungerChance)},o.length&&r()<sn.plain.skinChance&&(c.skin=s());else{if(!ln(e))return null;e.plungers-=sn.golden.cost,c=o.length?{coins:0,plungers:0,skin:s()}:{coins:a(sn.golden.coinsInstead),plungers:0}}return fn(e,c),c}function mn(e,t,n){return(e%5==0?sn.perBoss:0)+(t>=3&&n<3?sn.perThreeStars:0)}function hn(e,t){if(!e.skins.includes(t))return!1;let n=an(t),r=e.outfit;return r[n]===t?delete r[n]:r[n]=t,!0}var gn=N.daily;function _n(e,t=new Date(e).getTimezoneOffset()){return Math.floor((e/6e4-t)/1440)}function vn(e,t){return t>e.dailyDay||t<e.dailyDay-1}function yn(e){let t=un(e).length===0;return gn.gifts.map(n=>{let r=!!n.skin&&!t;return{coins:Math.round(dn(e)*(n.skin&&t?gn.coinsInstead:n.coins??0)),plungers:n.plungers??0,skin:r}})}function bn(e,t,n=1,r=Math.random){if(!vn(e,t))return null;let i=yn(e)[e.dailyStep],a={coins:i.coins*n,plungers:i.plungers*n};if(i.skin){let t=un(e);a.skin=t[Math.min(t.length-1,Math.floor(r()*t.length))]}return e.dailyDay=t,e.dailyStep=(e.dailyStep+1)%gn.gifts.length,fn(e,a),a}var xn=[`flush`,`floor`,`combo`,`boss`,`elite`,`plane`,`slip`,`ult`,`self`],Sn=[{id:`flush`,icon:`flush`,goals:[10,100,1e3]},{id:`floor`,icon:`boom`,goals:[10,100,500]},{id:`combo`,icon:`fire`,goals:[2,4,6]},{id:`boss`,icon:`toilet`,goals:[1,5,20]},{id:`elite`,icon:`crown`,goals:[3,30,150]},{id:`plane`,icon:`plane`,goals:[10,100,500]},{id:`slip`,icon:`banana`,goals:[3,30,150]},{id:`ult`,icon:`wave`,goals:[3,30,150]},{id:`self`,icon:`drop`,goals:[1,10,50]},{id:`level`,icon:`run`,goals:[10,25,50]},{id:`stars`,icon:`star`,goals:[15,60,140]},{id:`skins`,icon:`chest`,goals:[2,8,16]}];function Cn(e,t,n=1){e.feats[t]=(e.feats[t]??0)+n}function wn(e,t,n){e.feats[t]=Math.max(e.feats[t]??0,n)}function Tn(e,t){return t===`level`?e.maxLevel:t===`skins`?e.skins.length:t===`stars`?Object.values(e.stars).reduce((e,t)=>e+t,0):e.feats[t]??0}function En(e,t){let n=Tn(e,t.id);return t.goals.filter(e=>n>=e).length}function er(e){let t=Sn.map(t=>{let n=e.featsTaken[t.id]??0,r=t.goals.length-1,i=N.feats.rewards[Math.min(n,r)];return{def:t,value:Tn(e,t.id),goal:t.goals[Math.min(n,r)],taken:n,ready:n<En(e,t),reward:{coins:Math.round(dn(e)*i.coins),plungers:i.plungers}}}),n=e=>e.ready?0:e.taken>2?2:1;return t.sort((e,t)=>n(e)-n(t))}function tr(e){return Sn.some(t=>(e.featsTaken[t.id]??0)<En(e,t))}function nr(e,t){let n=er(e).find(e=>e.def.id===t);return n?.ready?(e.featsTaken[t]=n.taken+1,fn(e,n.reward),n.reward):null}var rr=[`strength`,`agility`,`absorbency`,`softness`,`plies`,`length`];function ir(){return{strength:1,agility:1,absorbency:1,softness:1,plies:1,length:1}}var ar=N.stats;function or(e){return{power:N.player.power*(1+ar.strengthPerLevel*(e.strength-1)),speed:N.player.speed*Math.min(ar.agilitySpeedMax,1+ar.agilitySpeedPerLevel*(e.agility-1)),cdMul:Math.max(ar.agilityCdMin,1-ar.agilityCdPerLevel*(e.agility-1)),dmgTaken:1/(1+ar.absorbencyPerLevel*(e.absorbency-1)),softness:N.player.softness*(1+ar.softnessPerLevel*(e.softness-1)),crit:Math.min(ar.critMax,ar.critBase+ar.critPerLevel*(e.plies-1)),reach:Math.min(ar.reachMax,ar.reachPerLevel*(e.length-1))}}function sr(e){return Math.round(ar.costBase*ar.costGrowth**(e-1))}function cr(e){return e>=ar.maxLevel}function lr(e,t){let n=or({...ir(),[e]:t}),r=e=>`${Math.round(e*100)}%`;switch(e){case`strength`:return r(n.power/N.player.power);case`agility`:return r(n.speed/N.player.speed);case`absorbency`:return r(n.dmgTaken);case`softness`:return r(1/n.softness);case`plies`:return r(n.crit);case`length`:return r((N.slap.range+n.reach)/N.slap.range)}}var ur,dr,fr,pr,mr,hr,gr,_r,vr,yr=`attached`,br=1e3,xr=1001,Sr=1002,Cr=1003,wr=1004,Tr=1005,Er=1006,ei=1007,ti=1008,ni=1009,ri=1010,ii=1011,ai=1012,oi=1013,si=1014,ci=1015,li=1016,ui=1017,di=1018,fi=1020,pi=35902,mi=35899,hi=1021,gi=1022,_i=1023,vi=1026,yi=1027,bi=1028,xi=1029,Si=1030,Ci=1031,wi=1033,Ti=33776,Ei=33777,ea=33778,ta=33779,na=35840,ra=35841,ia=35842,aa=35843,oa=36196,sa=37492,ca=37496,la=37488,ua=37489,da=37490,fa=37491,pa=37808,ma=37809,ha=37810,ga=37811,_a=37812,va=37813,ya=37814,ba=37815,xa=37816,Sa=37817,Ca=37818,wa=37819,Ta=37820,Ea=37821,eo=36492,to=36494,no=36495,ro=36283,io=36284,ao=36285,oo=36286,so=2300,co=2301,lo=2302,uo=2303,fo=2400,po=2401,mo=2402,ho=3200,go=`srgb`,_o=`srgb-linear`,vo=`linear`,yo=`srgb`,bo=7680,xo=35044,So=35048,Co=2e3;function wo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function To(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Eo(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function es(){let e=Eo(`canvas`);return e.style.display=`block`,e}var ts={};function ns(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rs(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=rs(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=rs(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function is(...e){let t=e.join(` `);t in ts||(ts[t]=!0,z(...e))}function as(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var os={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cs=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ls=Math.PI/180,us=180/Math.PI;function ds(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cs[e&255]+cs[e>>8&255]+cs[e>>16&255]+cs[e>>24&255]+`-`+cs[t&255]+cs[t>>8&255]+`-`+cs[t>>16&15|64]+cs[t>>24&255]+`-`+cs[n&63|128]+cs[n>>8&255]+`-`+cs[n>>16&255]+cs[n>>24&255]+cs[r&255]+cs[r>>8&255]+cs[r>>16&255]+cs[r>>24&255]).toLowerCase()}function fs(e,t,n){return Math.max(t,Math.min(n,e))}function ps(e,t){return(e%t+t)%t}function ms(e,t,n){return(1-n)*e+n*t}function hs(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function gs(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _s(e,t){if(t.constructor===Float32Array)return e;let n=gs(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vs(e,t){if(t.constructor===Float32Array)return e;let n=gs(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}gr=Symbol.iterator;var V=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fs(this.x,e.x,t.x),this.y=fs(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fs(this.x,e,t),this.y=fs(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fs(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fs(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[gr](){yield this.x,yield this.y}};ur=V,ur.prototype.isVector2=!0;var ys=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fs(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};_r=Symbol.iterator;var H=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xs.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fs(this.x,e.x,t.x),this.y=fs(this.y,e.y,t.y),this.z=fs(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fs(this.x,e,t),this.y=fs(this.y,e,t),this.z=fs(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fs(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bs.copy(this).projectOnVector(e),this.sub(bs)}reflect(e){return this.sub(bs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fs(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[_r](){yield this.x,yield this.y,yield this.z}};dr=H,dr.prototype.isVector3=!0;var bs=new H,xs=new ys,Ss=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return is(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Cs.makeScale(e,t)),this}rotate(e){return is(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Cs.makeRotation(-e)),this}translate(e,t){return is(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Cs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fr=Ss,fr.prototype.isMatrix3=!0;var Cs=new Ss,ws=new Ss().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ts=new Ss().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Es=function(){let e={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ec(e.r),e.g=ec(e.g),e.b=ec(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tc(e.r),e.g=tc(e.g),e.b=tc(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vo:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_o]:{primaries:t,whitePoint:r,transfer:vo,toXYZ:ws,fromXYZ:Ts,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:go},outputColorSpaceConfig:{drawingBufferColorSpace:go}},[go]:{primaries:t,whitePoint:r,transfer:yo,toXYZ:ws,fromXYZ:Ts,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:go}}}),e}();function ec(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tc(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nc,rc=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nc===void 0&&(nc=Eo(`canvas`)),nc.width=e.width,nc.height=e.height;let t=nc.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nc}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Eo(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ec(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ec(t[e]/255)*255):t[e]=ec(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ic=0,ac=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(oc(r[t].image)):e.push(oc(r[t]))}else e=oc(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function oc(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var sc=0,cc=new H,lc=class e extends ss{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xr,i=xr,a=Er,o=ti,s=_i,c=ni,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=ds(),this.name=``,this.source=new ac(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ss,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case br:e.x-=Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case Sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case br:e.y-=Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case Sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lc.DEFAULT_IMAGE=null,lc.DEFAULT_MAPPING=300,lc.DEFAULT_ANISOTROPY=1,vr=Symbol.iterator;var uc=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fs(this.x,e.x,t.x),this.y=fs(this.y,e.y,t.y),this.z=fs(this.z,e.z,t.z),this.w=fs(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fs(this.x,e,t),this.y=fs(this.y,e,t),this.z=fs(this.z,e,t),this.w=fs(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fs(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[vr](){yield this.x,yield this.y,yield this.z,yield this.w}};pr=uc,pr.prototype.isVector4=!0;var dc=class extends ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Er,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new uc(0,0,e,t),this.scissorTest=!1,this.viewport=new uc(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new lc({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Er,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ac(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fc=class extends dc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pc=class extends lc{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cr,this.minFilter=Cr,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mc=class extends lc{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cr,this.minFilter=Cr,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},hc=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gc.setFromMatrixColumn(e,0).length(),i=1/gc.setFromMatrixColumn(e,1).length(),a=1/gc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vc,e,yc)}lookAt(e,t,n){let r=this.elements;return Sc.subVectors(e,t),Sc.lengthSq()===0&&(Sc.z=1),Sc.normalize(),bc.crossVectors(n,Sc),bc.lengthSq()===0&&(Math.abs(n.z)===1?Sc.x+=1e-4:Sc.z+=1e-4,Sc.normalize(),bc.crossVectors(n,Sc)),bc.normalize(),xc.crossVectors(Sc,bc),r[0]=bc.x,r[4]=xc.x,r[8]=Sc.x,r[1]=bc.y,r[5]=xc.y,r[9]=Sc.y,r[2]=bc.z,r[6]=xc.z,r[10]=Sc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gc.set(r[0],r[1],r[2]).length(),o=gc.set(r[4],r[5],r[6]).length(),s=gc.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_c.copy(this);let c=1/a,l=1/o,u=1/s;return _c.elements[0]*=c,_c.elements[1]*=c,_c.elements[2]*=c,_c.elements[4]*=l,_c.elements[5]*=l,_c.elements[6]*=l,_c.elements[8]*=u,_c.elements[9]*=u,_c.elements[10]*=u,t.setFromRotationMatrix(_c),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Co,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Co,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};mr=hc,mr.prototype.isMatrix4=!0;var gc=new H,_c=new hc,vc=new H(0,0,0),yc=new H(1,1,1),bc=new H,xc=new H,Sc=new H,Cc=new hc,wc=new ys,Tc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fs(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fs(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fs(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fs(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fs(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fs(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wc.setFromEuler(this),this.setFromQuaternion(wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tc.DEFAULT_ORDER=`XYZ`;var Ec=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},el=0,tl=new H,nl=new ys,rl=new hc,il=new H,al=new H,ol=new H,sl=new ys,cl=new H(1,0,0),ll=new H(0,1,0),ul=new H(0,0,1),dl={type:`added`},fl={type:`removed`},pl={type:`childadded`,child:null},ml={type:`childremoved`,child:null},hl=class e extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:el++}),this.uuid=ds(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Tc,r=new ys,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new hc},normalMatrix:{value:new Ss}}),this.matrix=new hc,this.matrixWorld=new hc,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nl.setFromAxisAngle(e,t),this.quaternion.multiply(nl),this}rotateOnWorldAxis(e,t){return nl.setFromAxisAngle(e,t),this.quaternion.premultiply(nl),this}rotateX(e){return this.rotateOnAxis(cl,e)}rotateY(e){return this.rotateOnAxis(ll,e)}rotateZ(e){return this.rotateOnAxis(ul,e)}translateOnAxis(e,t){return tl.copy(e).applyQuaternion(this.quaternion),this.position.add(tl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cl,e)}translateY(e){return this.translateOnAxis(ll,e)}translateZ(e){return this.translateOnAxis(ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rl.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?il.copy(e):il.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rl.lookAt(al,il,this.up):rl.lookAt(il,al,this.up),this.quaternion.setFromRotationMatrix(rl),r&&(rl.extractRotation(r.matrixWorld),nl.setFromRotationMatrix(rl),this.quaternion.premultiply(nl.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dl),pl.child=e,this.dispatchEvent(pl),pl.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fl),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rl.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rl.multiply(e.parent.matrixWorld)),e.applyMatrix4(rl),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dl),pl.child=e,this.dispatchEvent(pl),pl.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(al,e,ol),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(al,sl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};hl.DEFAULT_UP=new H(0,1,0),hl.DEFAULT_MATRIX_AUTO_UPDATE=!0,hl.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U=class extends hl{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gl={type:`move`},_l=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vl={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yl={h:0,s:0,l:0},bl={h:0,s:0,l:0};function xl(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=go){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Es.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Es.workingColorSpace){return this.r=e,this.g=t,this.b=n,Es.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Es.workingColorSpace){if(e=ps(e,1),t=fs(t,0,1),n=fs(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xl(i,r,e+1/3),this.g=xl(i,r,e),this.b=xl(i,r,e-1/3)}return Es.colorSpaceToWorking(this,r),this}setStyle(e,t=go){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=go){let n=vl[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ec(e.r),this.g=ec(e.g),this.b=ec(e.b),this}copyLinearToSRGB(e){return this.r=tc(e.r),this.g=tc(e.g),this.b=tc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=go){return Es.workingToColorSpace(Sl.copy(this),e),Math.round(fs(Sl.r*255,0,255))*65536+Math.round(fs(Sl.g*255,0,255))*256+Math.round(fs(Sl.b*255,0,255))}getHexString(e=go){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Es.workingColorSpace){Es.workingToColorSpace(Sl.copy(this),t);let n=Sl.r,r=Sl.g,i=Sl.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Es.workingColorSpace){return Es.workingToColorSpace(Sl.copy(this),t),e.r=Sl.r,e.g=Sl.g,e.b=Sl.b,e}getStyle(e=go){Es.workingToColorSpace(Sl.copy(this),e);let t=Sl.r,n=Sl.g,r=Sl.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yl),this.setHSL(yl.h+e,yl.s+t,yl.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yl),e.getHSL(bl);let n=ms(yl.h,bl.h,t),r=ms(yl.s,bl.s,t),i=ms(yl.l,bl.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sl=new W;W.NAMES=vl;var Cl=class extends hl{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tc,this.environmentIntensity=1,this.environmentRotation=new Tc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wl=new H,Tl=new H,El=new H,eu=new H,tu=new H,nu=new H,ru=new H,iu=new H,au=new H,ou=new H,su=new uc,cu=new uc,lu=new uc,uu=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wl.subVectors(e,t),r.cross(wl);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wl.subVectors(r,t),Tl.subVectors(n,t),El.subVectors(e,t);let a=wl.dot(wl),o=wl.dot(Tl),s=wl.dot(El),c=Tl.dot(Tl),l=Tl.dot(El),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,eu)!==null&&eu.x>=0&&eu.y>=0&&eu.x+eu.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,eu)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,eu.x),s.addScaledVector(a,eu.y),s.addScaledVector(o,eu.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return su.setScalar(0),cu.setScalar(0),lu.setScalar(0),su.fromBufferAttribute(e,t),cu.fromBufferAttribute(e,n),lu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(su,i.x),a.addScaledVector(cu,i.y),a.addScaledVector(lu,i.z),a}static isFrontFacing(e,t,n,r){return wl.subVectors(n,t),Tl.subVectors(e,t),wl.cross(Tl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wl.subVectors(this.c,this.b),Tl.subVectors(this.a,this.b),wl.cross(Tl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;tu.subVectors(r,n),nu.subVectors(i,n),iu.subVectors(e,n);let s=tu.dot(iu),c=nu.dot(iu);if(s<=0&&c<=0)return t.copy(n);au.subVectors(e,r);let l=tu.dot(au),u=nu.dot(au);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(tu,a);ou.subVectors(e,i);let f=tu.dot(ou),p=nu.dot(ou);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(nu,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ru.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ru,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(tu,a).addScaledVector(nu,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},du=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pu.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pu.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pu):pu.fromBufferAttribute(r,t),pu.applyMatrix4(e.matrixWorld),this.expandByPoint(pu);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),mu.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),mu.copy(e.boundingBox)),mu.applyMatrix4(e.matrixWorld),this.union(mu)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pu),pu.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xu),Su.subVectors(this.max,xu),hu.subVectors(e.a,xu),gu.subVectors(e.b,xu),_u.subVectors(e.c,xu),vu.subVectors(gu,hu),yu.subVectors(_u,gu),bu.subVectors(hu,_u);let t=[0,-vu.z,vu.y,0,-yu.z,yu.y,0,-bu.z,bu.y,vu.z,0,-vu.x,yu.z,0,-yu.x,bu.z,0,-bu.x,-vu.y,vu.x,0,-yu.y,yu.x,0,-bu.y,bu.x,0];return!Tu(t,hu,gu,_u,Su)||(t=[1,0,0,0,1,0,0,0,1],!Tu(t,hu,gu,_u,Su))?!1:(Cu.crossVectors(vu,yu),t=[Cu.x,Cu.y,Cu.z],Tu(t,hu,gu,_u,Su))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pu).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pu).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fu[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fu[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fu[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fu[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fu[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fu[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fu[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fu[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fu)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fu=[new H,new H,new H,new H,new H,new H,new H,new H],pu=new H,mu=new du,hu=new H,gu=new H,_u=new H,vu=new H,yu=new H,bu=new H,xu=new H,Su=new H,Cu=new H,wu=new H;function Tu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wu.fromArray(e,a);let o=i.x*Math.abs(wu.x)+i.y*Math.abs(wu.y)+i.z*Math.abs(wu.z),s=t.dot(wu),c=n.dot(wu),l=r.dot(wu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Eu=new H,ed=new V,td=0,nd=class extends ss{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:td++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e===void 0?void 0:gs(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ed.fromBufferAttribute(this,t),ed.applyMatrix3(e),this.setXY(t,ed.x,ed.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Eu.fromBufferAttribute(this,t),Eu.applyMatrix3(e),this.setXYZ(t,Eu.x,Eu.y,Eu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Eu.fromBufferAttribute(this,t),Eu.applyMatrix4(e),this.setXYZ(t,Eu.x,Eu.y,Eu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Eu.fromBufferAttribute(this,t),Eu.applyNormalMatrix(e),this.setXYZ(t,Eu.x,Eu.y,Eu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Eu.fromBufferAttribute(this,t),Eu.transformDirection(e),this.setXYZ(t,Eu.x,Eu.y,Eu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_s(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vs(e,this.array):Math.round(e*t)}},rd=class extends nd{constructor(e,t,n){super(new Uint8Array(e),t,n)}},id=class extends nd{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ad=class extends nd{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends nd{constructor(e,t,n){super(new Float32Array(e),t,n)}},od=new du,sd=new H,cd=new H,ld=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?od.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sd.subVectors(e,this.center);let t=sd.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(sd,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sd.copy(e.center).add(cd)),this.expandByPoint(sd.copy(e.center).sub(cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ud=0,dd=new hc,fd=new hl,pd=new H,md=new du,hd=new du,gd=new H,_d=class e extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ds(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(wo(e)?ad:id)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ss().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dd.makeRotationFromQuaternion(e),this.applyMatrix4(dd),this}rotateX(e){return dd.makeRotationX(e),this.applyMatrix4(dd),this}rotateY(e){return dd.makeRotationY(e),this.applyMatrix4(dd),this}rotateZ(e){return dd.makeRotationZ(e),this.applyMatrix4(dd),this}translate(e,t,n){return dd.makeTranslation(e,t,n),this.applyMatrix4(dd),this}scale(e,t,n){return dd.makeScale(e,t,n),this.applyMatrix4(dd),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pd).negate(),this.translate(pd.x,pd.y,pd.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new du);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];md.setFromBufferAttribute(n),this.morphTargetsRelative?(gd.addVectors(this.boundingBox.min,md.min),this.boundingBox.expandByPoint(gd),gd.addVectors(this.boundingBox.max,md.max),this.boundingBox.expandByPoint(gd)):(this.boundingBox.expandByPoint(md.min),this.boundingBox.expandByPoint(md.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ld);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(md.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hd.setFromBufferAttribute(n),this.morphTargetsRelative?(gd.addVectors(md.min,hd.min),md.expandByPoint(gd),gd.addVectors(md.max,hd.max),md.expandByPoint(gd)):(md.expandByPoint(hd.min),md.expandByPoint(hd.max))}md.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)gd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(gd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)gd.fromBufferAttribute(a,t),o&&(pd.fromBufferAttribute(e,t),gd.add(pd)),r=Math.max(r,n.distanceToSquared(gd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new nd(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new nd(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gd.fromBufferAttribute(e,t),gd.normalize(),e.setXYZ(t,gd.x,gd.y,gd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new nd(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vd=new H,yd=new H,bd=new Ss,xd=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vd.subVectors(n,t).cross(yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vd),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bd.getNormalMatrix(e),r=this.coplanarPoint(vd).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sd=0,Cd=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ds(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xd().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wd=new H,Td=new H,Ed=new H,ef=new H,tf=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wd.copy(this.origin).addScaledVector(this.direction,t),wd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Td.copy(e).add(t).multiplyScalar(.5),Ed.copy(t).sub(e).normalize(),ef.copy(this.origin).sub(Td);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ed),o=ef.dot(this.direction),s=-ef.dot(Ed),c=ef.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Td).addScaledVector(Ed,d),f}intersectSphere(e,t){if(e.radius<0)return null;wd.subVectors(e.center,this.origin);let n=wd.dot(this.direction),r=wd.dot(wd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,N=ee-ne*M,le=ce*se-N*oe,ue=ie*N-ae*ce,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},K=class extends Cd{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nf=new hc,rf=new tf,af=new ld,of=new H,sf=new H,cf=new H,lf=new H,uf=new H,df=new H,ff=new H,pf=new H,q=class extends hl{constructor(e=new _d,t=new K){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){df.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(uf.fromBufferAttribute(s,e),a?df.addScaledVector(uf,r):df.addScaledVector(uf.sub(t),r))}t.add(df)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),af.copy(n.boundingSphere),af.applyMatrix4(i),rf.copy(e.ray).recast(e.near),af.containsPoint(rf.origin)===!1&&(rf.intersectSphere(af,of)===null||rf.origin.distanceToSquared(of)>(e.far-e.near)**2)||(nf.copy(i).invert(),rf.copy(e.ray).applyMatrix4(nf),(n.boundingBox===null||rf.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rf)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function mf(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;pf.copy(s),pf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(pf);return c<n.near||c>n.far?null:{distance:c,point:pf.clone(),object:e}}function hf(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,sf),e.getVertexPosition(c,cf),e.getVertexPosition(l,lf);let u=mf(e,t,n,r,sf,cf,lf,ff);if(u){let e=new H;uu.getBarycoord(ff,sf,cf,lf,e),i&&(u.uv=uu.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=uu.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=uu.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};uu.getNormal(sf,cf,lf,t.normal),u.face=t,u.barycoord=e}return u}var gf=new uc,_f=new uc,vf=new uc,yf=new uc,bf=new hc,xf=new H,Sf=new ld,Cf=new hc,wf=new tf,Tf=class extends q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=yr,this.bindMatrix=new hc,this.bindMatrixInverse=new hc,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new du),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xf),this.boundingBox.expandByPoint(xf)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ld),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xf),this.boundingSphere.expandByPoint(xf)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sf.copy(this.boundingSphere),Sf.applyMatrix4(r),e.ray.intersectsSphere(Sf)!==!1&&(Cf.copy(r).invert(),wf.copy(e.ray).applyMatrix4(Cf),this.boundingBox===null||wf.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,wf))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new uc,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;_f.fromBufferAttribute(r.attributes.skinIndex,e),vf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(gf.copy(t),t.set(0,0,0,0)):(gf.set(t.x,t.y,t.z,1),t.set(0,0,0)),gf.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=vf.getComponent(e);if(r!==0){let i=_f.getComponent(e);bf.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(yf.copy(gf).applyMatrix4(bf),r)}}return t.isVector4&&(t.w=gf.w),t.applyMatrix4(this.bindMatrixInverse)}},Ef=class extends hl{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ep=class extends lc{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Cr,l=Cr,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tp=new hc,np=new hc,rp=class e{constructor(e=[],t=[]){this.uuid=ds(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new hc)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new hc;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:np;tp.multiplyMatrices(i,t[r]),tp.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ep(t,e,e,_i,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new Ef),this.bones.push(i),this.boneInverses.push(new hc().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ip=class extends nd{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ap=new hc,op=new hc,sp=[],cp=new du,lp=new hc,up=new q,dp=new ld,fp=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ip(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,lp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new du),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ap),cp.copy(e.boundingBox).applyMatrix4(ap),this.boundingBox.union(cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ld),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ap),dp.copy(e.boundingSphere).applyMatrix4(ap),this.boundingSphere.union(dp)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(up.geometry=this.geometry,up.material=this.material,up.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dp.copy(this.boundingSphere),dp.applyMatrix4(n),e.ray.intersectsSphere(dp)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ap),op.multiplyMatrices(n,ap),up.matrixWorld=op,up.raycast(e,sp);for(let e=0,n=sp.length;e<n;e++){let n=sp[e];n.instanceId=i,n.object=this,t.push(n)}sp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ip(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ep(new Float32Array(r*this.count),r,this.count,bi,ci));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pp=new ld,mp=new V(.5,.5),hp=new H,gp=class{constructor(e=new xd,t=new xd,n=new xd,r=new xd,i=new xd,a=new xd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Co,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pp.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pp.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pp)}intersectsSprite(e){return pp.center.set(0,0,0),pp.radius=.7071067811865476+mp.distanceTo(e.center),pp.applyMatrix4(e.matrixWorld),this.intersectsSphere(pp)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hp.x=r.normal.x>0?e.max.x:e.min.x,hp.y=r.normal.y>0?e.max.y:e.min.y,hp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=new hc,vp=class e{constructor(){this.coordinateSystem=Co,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];_p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new gp),n[e].setFromProjectionMatrix(_p,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gp),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},yp=class extends Cd{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bp=new H,xp=new H,Sp=new hc,Cp=new tf,wp=new ld,Tp=new H,Ep=new H,em=class extends hl{constructor(e=new _d,t=new yp){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)bp.fromBufferAttribute(t,e-1),xp.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=bp.distanceTo(xp);e.setAttribute(`lineDistance`,new G(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wp.copy(n.boundingSphere),wp.applyMatrix4(r),wp.radius+=i,e.ray.intersectsSphere(wp)===!1)return;Sp.copy(r).invert(),Cp.copy(e.ray).applyMatrix4(Sp);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=tm(this,e,Cp,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=tm(this,e,Cp,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=tm(this,e,Cp,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=tm(this,e,Cp,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tm(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(bp.fromBufferAttribute(s,i),xp.fromBufferAttribute(s,a),n.distanceSqToSegment(bp,xp,Tp,Ep)>r)return;Tp.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Tp);if(!(c<t.near||c>t.far))return{distance:c,point:Ep.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var nm=new H,rm=new H,im=class extends em{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)nm.fromBufferAttribute(t,e),rm.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+nm.distanceTo(rm);e.setAttribute(`lineDistance`,new G(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},am=class extends lc{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},om=class extends lc{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sm=class extends lc{constructor(e,t,n=si,r,i,a,o=Cr,s=Cr,c,l=vi,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ac(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cm=class extends sm{constructor(e,t=si,n=301,r,i,a=Cr,o=Cr,s,c=vi){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lm=class extends lc{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},um=class e extends _d{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dm=class e extends _d{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},fm=class e extends _d{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},J=class e extends _d{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pm=class e extends J{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mm=class e extends _d{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},hm=new H,gm=new H,_m=new H,vm=new uu,ym=class extends _d{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(ls*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=vm;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),vm.getNormal(_m),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=vm[c[e]],o=vm[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(_m.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:_m.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;hm.fromBufferAttribute(a,t),gm.fromBufferAttribute(a,n),d.push(hm.x,hm.y,hm.z),d.push(gm.x,gm.y,gm.z)}this.setAttribute(`position`,new G(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},bm=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new hc;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(fs(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(fs(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xm=class extends bm{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sm=class extends xm{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Cm(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wm=new H,Tm=new H,Em=new Cm,eh=new Cm,th=new Cm,nh=class extends bm{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Tm.subVectors(r[0],r[1]).add(r[0]),c=Tm);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(wm.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=wm),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Em.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),eh.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),th.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Em.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),eh.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),th.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Em.calc(s),eh.calc(s),th.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rh(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ih(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ah(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var oh=class extends bm{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ah(e,r.x,i.x,a.x,o.x),ah(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sh=class extends bm{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ah(e,r.x,i.x,a.x,o.x),ah(e,r.y,i.y,a.y,o.y),ah(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ch=class extends bm{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lh=class extends bm{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uh=class extends bm{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ih(e,r.x,i.x,a.x),ih(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dh=class extends bm{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ih(e,r.x,i.x,a.x),ih(e,r.y,i.y,a.y),ih(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fh=class extends bm{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(rh(o,s.x,c.x,l.x,u.x),rh(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},ph=Object.freeze({__proto__:null,ArcCurve:Sm,CatmullRomCurve3:nh,CubicBezierCurve:oh,CubicBezierCurve3:sh,EllipseCurve:xm,LineCurve:ch,LineCurve3:lh,QuadraticBezierCurve:uh,QuadraticBezierCurve3:dh,SplineCurve:fh}),mh=class extends bm{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ph[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ph[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},hh=class extends mh{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ch(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new uh(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new oh(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new fh([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new xm(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gh=class extends hh{constructor(e){super(e),this.uuid=ds(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new hh().fromJSON(n))}return this}};function _h(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=vh(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Th(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return bh(a,o,n,s,c,l,0),o}function vh(e,t,n,r,i){let a;if(i===Sg(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=yg(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=yg(i/r|0,e[i],e[i+1],a);return a&&dg(a,a.next)&&(bg(a),a=a.next),a}function yh(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(dg(n,n.next)||ug(n.prev,n,n.next)===0)){if(bg(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function bh(e,t,n,r,i,a,o){if(!e)return;!o&&a&&rg(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Sh(e,r,i,a):xh(e))t.push(c.i,e.i,l.i),bg(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Ch(yh(e),t),bh(e,t,n,r,i,a,2)):o===2&&wh(e,t,n,r,i,a):bh(yh(e),t,n,r,i,a,1);break}}}function xh(e){let t=e.prev,n=e,r=e.next;if(ug(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&cg(i,s,a,c,o,l,m.x,m.y)&&ug(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sh(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ug(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ag(p,m,t,n,r),v=ag(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cg(s,u,c,d,l,f,y.x,y.y)&&ug(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cg(s,u,c,d,l,f,b.x,b.y)&&ug(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cg(s,u,c,d,l,f,y.x,y.y)&&ug(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cg(s,u,c,d,l,f,b.x,b.y)&&ug(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ch(e,t){let n=e;do{let r=n.prev,i=n.next.next;!dg(r,i)&&fg(r,n,n.next,i)&&gg(r,i)&&gg(i,r)&&(t.push(r.i,n.i,i.i),bg(n),bg(n.next),n=e=i),n=n.next}while(n!==e);return yh(n)}function wh(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&lg(o,e)){let s=vg(o,e);o=yh(o,o.next),s=yh(s,s.next),bh(o,t,n,r,i,a,0),bh(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Th(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=vh(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(og(o))}i.sort(Eh);for(let e=0;e<i.length;e++)n=eg(i[e],n);return n}function Eh(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function eg(e,t){let n=tg(e,t);if(!n)return t;let r=vg(n,e);return yh(r,r.next),yh(n,n.next)}function tg(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(dg(e,n))return n;do{if(dg(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&sg(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);gg(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ng(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ng(e,t){return ug(e.prev,e,t.prev)<0&&ug(t.next,e,e.next)<0}function rg(e,t,n,r){let i=e;do i.z===0&&(i.z=ag(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ig(i)}function ig(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ag(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function og(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function sg(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function cg(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&sg(e,t,n,r,i,a,o,s)}function lg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!hg(e,t)&&(gg(e,t)&&gg(t,e)&&_g(e,t)&&(ug(e.prev,e,t.prev)||ug(e,t.prev,t))||dg(e,t)&&ug(e.prev,e,e.next)>0&&ug(t.prev,t,t.next)>0)}function ug(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function dg(e,t){return e.x===t.x&&e.y===t.y}function fg(e,t,n,r){let i=mg(ug(e,t,n)),a=mg(ug(e,t,r)),o=mg(ug(n,r,e)),s=mg(ug(n,r,t));return!!(i!==a&&o!==s||i===0&&pg(e,n,t)||a===0&&pg(e,r,t)||o===0&&pg(n,e,r)||s===0&&pg(n,t,r))}function pg(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function mg(e){return e>0?1:e<0?-1:0}function hg(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fg(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function gg(e,t){return ug(e.prev,e,e.next)<0?ug(e,t,e.next)>=0&&ug(e,e.prev,t)>=0:ug(e,t,e.prev)<0||ug(e,e.next,t)<0}function _g(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function vg(e,t){let n=xg(e.i,e.x,e.y),r=xg(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function yg(e,t,n,r){let i=xg(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bg(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xg(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sg(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Cg=class{static triangulate(e,t,n=2){return _h(e,t,n)}},wg=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Tg(e),Eg(n,e);let a=e.length;t.forEach(Tg);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Eg(n,t[e]);let o=Cg.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Tg(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Eg(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var e_=class e extends _d{constructor(e=new gh([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?t_:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!wg.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];wg.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=wg.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=wg.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){N(e),N(t),N(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){N(e),N(t),N(a),N(t),N(i),N(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function N(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return n_(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ph[i.type]().fromJSON(i)),new e(r,t.options)}},t_={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function n_(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var r_=class e extends mm{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},i_=class e extends _d{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=fs(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},a_=class e extends mm{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},o_=class e extends _d{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},s_=class e extends _d{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},c_=class e extends _d{constructor(e=new gh([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;wg.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];wg.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=wg.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return l_(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function l_(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Y=class e extends _d{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},u_=class e extends _d{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},d_=class e extends _d{constructor(e=new dh(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ph[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function f_(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(m_(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(m_(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function p_(e){let t={};for(let n=0;n<e.length;n++){let r=f_(e[n]);for(let e in r)t[e]=r[e]}return t}function m_(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function h_(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function g_(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Es.workingColorSpace}var __={clone:f_,merge:p_},v_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,b_=class extends Cd{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v_,this.fragmentShader=y_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=f_(e.uniforms),this.uniformsGroups=h_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new uc().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ss().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new hc().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},x_=class extends b_{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},S_=class extends Cd{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new W(0xffffff),this.specular=new W(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tc,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},C_=class extends Cd{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new W(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},w_=class extends Cd{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ho,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},T_=class extends Cd{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function E_(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function e1(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var t1=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},n1=class extends t1{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fo,endingEnd:fo}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case po:i=e,o=2*t-n;break;case mo:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case po:a=e,s=2*n-t;break;case mo:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},r1=class extends t1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},i1=class extends t1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},a1=class extends t1{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=c1(n,t,g,y,r);i[p]=o1(x,o,_,b,m)}return i}};function o1(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function s1(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function c1(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=o1(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=s1(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var l1=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=E_(t,this.TimeBufferType),this.values=E_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:E_(e.times,Array),values:E_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),e1(e.settings)&&(n.settings={inTangents:E_(e.settings.inTangents,Array),outTangents:E_(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new i1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new r1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new n1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new a1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case lo:t=this.InterpolantFactoryMethodSmooth;break;case uo:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return lo;case this.InterpolantFactoryMethodBezier:return uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;e1(this.settings)&&(u1(this.settings.inTangents,e),u1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;e1(this.settings)&&(d1(this.settings.inTangents,e),d1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&To(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lo,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,e1(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function u1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function d1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}l1.prototype.ValueTypeName=``,l1.prototype.TimeBufferType=Float32Array,l1.prototype.ValueBufferType=Float32Array,l1.prototype.DefaultInterpolation=co;var f1=class extends l1{constructor(e,t,n){super(e,t,n)}};f1.prototype.ValueTypeName=`bool`,f1.prototype.ValueBufferType=Array,f1.prototype.DefaultInterpolation=so,f1.prototype.InterpolantFactoryMethodLinear=void 0,f1.prototype.InterpolantFactoryMethodSmooth=void 0;var p1=class extends l1{constructor(e,t,n,r){super(e,t,n,r)}};p1.prototype.ValueTypeName=`color`;var m1=class extends l1{constructor(e,t,n,r){super(e,t,n,r)}};m1.prototype.ValueTypeName=`number`;var h1=class extends t1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ys.slerpFlat(i,0,a,c-o,a,c,s);return i}},g1=class extends l1{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new h1(this.times,this.values,this.getValueSize(),e)}};g1.prototype.ValueTypeName=`quaternion`,g1.prototype.InterpolantFactoryMethodSmooth=void 0;var _1=class extends l1{constructor(e,t,n){super(e,t,n)}};_1.prototype.ValueTypeName=`string`,_1.prototype.ValueBufferType=Array,_1.prototype.DefaultInterpolation=so,_1.prototype.InterpolantFactoryMethodLinear=void 0,_1.prototype.InterpolantFactoryMethodSmooth=void 0;var v1=class extends l1{constructor(e,t,n,r){super(e,t,n,r)}};v1.prototype.ValueTypeName=`vector`;var y1=class extends hl{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},b1=class extends y1{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(hl.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},x1=new hc,S1=new H,C1=new H,w1=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new hc,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gp,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new uc(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;S1.setFromMatrixPosition(e.matrixWorld),t.position.copy(S1),C1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(C1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){x1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(x1,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(x1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},T1=new H,E1=new ys,e0=new H,t0=class extends hl{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new hc,this.projectionMatrix=new hc,this.projectionMatrixInverse=new hc,this.coordinateSystem=Co,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(T1,E1,e0),e0.x===1&&e0.y===1&&e0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(T1,E1,e0.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(T1,E1,e0),e0.x===1&&e0.y===1&&e0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(T1,E1,e0.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},n0=new H,r0=new V,i0=new V,a0=class extends t0{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){n0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(n0.x,n0.y).multiplyScalar(-e/n0.z),n0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(n0.x,n0.y).multiplyScalar(-e/n0.z)}getViewSize(e,t){return this.getViewBounds(e,r0,i0),t.subVectors(i0,r0)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},o0=class extends w1{constructor(){super(new a0(90,1,.5,500)),this.isPointLightShadow=!0}},s0=class extends y1{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new o0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},c0=class extends t0{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},l0=class extends w1{constructor(){super(new c0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},u0=class extends y1{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(hl.DEFAULT_UP),this.updateMatrix(),this.target=new hl,this.shadow=new l0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},d0=-90,f0=1,p0=class extends hl{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new a0(d0,f0,e,t);r.layers=this.layers,this.add(r);let i=new a0(d0,f0,e,t);i.layers=this.layers,this.add(i);let a=new a0(d0,f0,e,t);a.layers=this.layers,this.add(a);let o=new a0(d0,f0,e,t);o.layers=this.layers,this.add(o);let s=new a0(d0,f0,e,t);s.layers=this.layers,this.add(s);let c=new a0(d0,f0,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},m0=class extends a0{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},h0=RegExp(`[\\[\\]\\.:\\/]`,`g`),g0=`[^\\[\\]\\.:\\/]`,_0=`((?:WC+[\\/:])*)`.replace(`WC`,g0),v0=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,g0),y0=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,g0),b0=RegExp(`^`+_0+`([^\\[\\]:\\/]+)?`+v0+y0+`$`),x0=[`material`,`materials`,`bones`,`map`],S0=class{constructor(e,t,n){let r=n||C0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},C0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(h0,``)}static parseTrackName(e){let t=b0.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);x0.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};C0.Composite=S0,C0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},C0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},C0.prototype.GetterByBindingType=[C0.prototype._getValue_direct,C0.prototype._getValue_array,C0.prototype._getValue_arrayElement,C0.prototype._getValue_toArray],C0.prototype.SetterByBindingTypeAndVersioning=[[C0.prototype._setValue_direct,C0.prototype._setValue_direct_setNeedsUpdate,C0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[C0.prototype._setValue_array,C0.prototype._setValue_array_setNeedsUpdate,C0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[C0.prototype._setValue_arrayElement,C0.prototype._setValue_arrayElement_setNeedsUpdate,C0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[C0.prototype._setValue_fromArray,C0.prototype._setValue_fromArray_setNeedsUpdate,C0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w0=new hc,T0=class{constructor(e,t,n=0,r=1/0){this.ray=new tf(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ec,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return w0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(w0),this}intersectObject(e,t=!0,n=[]){return ev(e,this,n,t),n.sort(E0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ev(e[r],this,n,t);return n.sort(E0),n}};function E0(e,t){return e.distance-t.distance}function ev(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ev(r[e],t,n,!0)}}hr=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},hr.prototype.isMatrix2=!0;function tv(e,t,n,r){let i=nv(r);switch(n){case hi:return e*t;case bi:case xi:return e*t/i.components*i.byteLength;case Si:case Ci:return e*t*2/i.components*i.byteLength;case gi:return e*t*3/i.components*i.byteLength;case _i:case wi:return e*t*4/i.components*i.byteLength;case Ti:case Ei:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ea:case ta:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ra:case aa:return Math.max(e,16)*Math.max(t,8)/4;case na:case ia:return Math.max(e,8)*Math.max(t,8)/2;case oa:case sa:case la:case ua:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ca:case da:case fa:case pa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ha:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ga:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _a:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xa:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wa:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case eo:case to:case no:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ro:case io:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ao:case oo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function nv(e){switch(e){case ni:case ri:return{byteLength:1,components:1};case ai:case ii:case li:return{byteLength:2,components:1};case ui:case di:return{byteLength:2,components:4};case si:case oi:case ci:return{byteLength:4,components:1};case pi:case mi:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function rv(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function iv(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var av={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ss},alphaMap:{value:null},alphaMapTransform:{value:new Ss},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ss}},envmap:{envMap:{value:null},envMapRotation:{value:new Ss},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ss}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ss}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ss},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ss},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ss},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ss}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ss}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ss}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ss},alphaTest:{value:0},uvTransform:{value:new Ss}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ss},alphaMap:{value:null},alphaMapTransform:{value:new Ss},alphaTest:{value:0}}},ov={basic:{uniforms:p_([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:av.meshbasic_vert,fragmentShader:av.meshbasic_frag},lambert:{uniforms:p_([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:av.meshlambert_vert,fragmentShader:av.meshlambert_frag},phong:{uniforms:p_([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:av.meshphong_vert,fragmentShader:av.meshphong_frag},standard:{uniforms:p_([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:av.meshphysical_vert,fragmentShader:av.meshphysical_frag},toon:{uniforms:p_([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new W(0)}}]),vertexShader:av.meshtoon_vert,fragmentShader:av.meshtoon_frag},matcap:{uniforms:p_([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:av.meshmatcap_vert,fragmentShader:av.meshmatcap_frag},points:{uniforms:p_([X.points,X.fog]),vertexShader:av.points_vert,fragmentShader:av.points_frag},dashed:{uniforms:p_([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:av.linedashed_vert,fragmentShader:av.linedashed_frag},depth:{uniforms:p_([X.common,X.displacementmap]),vertexShader:av.depth_vert,fragmentShader:av.depth_frag},normal:{uniforms:p_([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:av.meshnormal_vert,fragmentShader:av.meshnormal_frag},sprite:{uniforms:p_([X.sprite,X.fog]),vertexShader:av.sprite_vert,fragmentShader:av.sprite_frag},background:{uniforms:{uvTransform:{value:new Ss},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:av.background_vert,fragmentShader:av.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ss}},vertexShader:av.backgroundCube_vert,fragmentShader:av.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:av.cube_vert,fragmentShader:av.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:av.equirect_vert,fragmentShader:av.equirect_frag},distance:{uniforms:p_([X.common,X.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:av.distance_vert,fragmentShader:av.distance_frag},shadow:{uniforms:p_([X.lights,X.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:av.shadow_vert,fragmentShader:av.shadow_frag}};ov.physical={uniforms:p_([ov.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ss},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ss},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ss},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ss},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ss},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ss},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ss},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ss},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ss},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ss},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ss},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ss},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ss}}]),vertexShader:av.meshphysical_vert,fragmentShader:av.meshphysical_frag};var sv={r:0,b:0,g:0},cv=new hc,lv=new Ss;lv.set(-1,0,0,0,1,0,0,0,1);function uv(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(sv,g_(e)),n.buffers.color.setClear(sv.r,sv.g,sv.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new um(1,1,1),new b_({name:`BackgroundCubeMaterial`,uniforms:f_(ov.backgroundCube.uniforms),vertexShader:ov.backgroundCube.vertexShader,fragmentShader:ov.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lv),l.material.toneMapped=Es.getTransfer(i.colorSpace)!==yo,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new o_(2,2),new b_({name:`BackgroundMaterial`,uniforms:f_(ov.background.uniforms),vertexShader:ov.background.vertexShader,fragmentShader:ov.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Es.getTransfer(i.colorSpace)!==yo,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function dv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function fv(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pv(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mv(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xd,s=new Ss,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hv=class extends fc{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new am(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new um(5,5,5),i=new b_({name:`CubemapFromEquirect`,uniforms:f_(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Er),new p0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gv=256,_v=3,vv=20,yv=256,bv=16,xv=3,Sv=new H,Cv=new W,wv=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new p0(1,10,null),this._boxMesh=new q(new um(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sv}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cv));let h=new p0(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ry(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gv,hs(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tv(e,!1,!1),n=Math.log2(e)-_v;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=iy()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ry()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ey(),this._integrationMaterial=ty());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bv);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xv)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(yv*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ny());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Tv(e,t,n){return new hv(e,{minFilter:ti,generateMipmaps:t,type:li,colorSpace:_o,depthBuffer:n})}function Ev(e,t,n){return new b_({name:e,uniforms:t,vertexShader:av.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ey(){return Ev(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ty(){return Ev(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ny(){return Ev(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ry(){return Ev(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function iy(){return Ev(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ay(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hv(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new wv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new wv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function oy(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&is(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sy(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ad:id)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function cy(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ly(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function uy(e,t,n){let r=new WeakMap,i=new uc;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pc(h,p,m,u);g.type=ci,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function dy(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fy={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function py(e,t,n,r,i,a){let o=new fc(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _d;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new x_({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new c0(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new fc(t,n,{type:li,depthBuffer:!1,stencilBuffer:!1}),c=new fc(t,n,{type:li,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sm(t,n),a===!0&&(l.format=yi,l.type=fi)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Es.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fy[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var my=new lc,hy=new sm(1,1),gy=new cm(1),_y=new pc,vy=new mc,yy=new am,by=[],xy=[],Sy=new Float32Array(16),Cy=new Float32Array(9),wy=new Float32Array(4);function Ty(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=by[i];if(a===void 0&&(a=new Float32Array(i),by[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ey(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function e2(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function t2(e,t){let n=xy[t];n===void 0&&(n=new Int32Array(t),xy[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function n2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function r2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ey(n,t))return;e.uniform2fv(this.addr,t),e2(n,t)}}function i2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ey(n,t))return;e.uniform3fv(this.addr,t),e2(n,t)}}function a2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ey(n,t))return;e.uniform4fv(this.addr,t),e2(n,t)}}function o2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ey(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),e2(n,t)}else{if(Ey(n,r))return;wy.set(r),e.uniformMatrix2fv(this.addr,!1,wy),e2(n,r)}}function s2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ey(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),e2(n,t)}else{if(Ey(n,r))return;Cy.set(r),e.uniformMatrix3fv(this.addr,!1,Cy),e2(n,r)}}function c2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ey(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),e2(n,t)}else{if(Ey(n,r))return;Sy.set(r),e.uniformMatrix4fv(this.addr,!1,Sy),e2(n,r)}}function l2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function u2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ey(n,t))return;e.uniform2iv(this.addr,t),e2(n,t)}}function d2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ey(n,t))return;e.uniform3iv(this.addr,t),e2(n,t)}}function f2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ey(n,t))return;e.uniform4iv(this.addr,t),e2(n,t)}}function p2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function m2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ey(n,t))return;e.uniform2uiv(this.addr,t),e2(n,t)}}function h2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ey(n,t))return;e.uniform3uiv(this.addr,t),e2(n,t)}}function g2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ey(n,t))return;e.uniform4uiv(this.addr,t),e2(n,t)}}function _2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function v2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_2(hy):my,n.setTexture2D(t||a,i)}function y2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vy,i)}function b2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_2(gy):yy,n.setTextureCube(t||a,i)}function x2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_y,i)}function S2(e){switch(e){case 5126:return n2;case 35664:return r2;case 35665:return i2;case 35666:return a2;case 35674:return o2;case 35675:return s2;case 35676:return c2;case 5124:case 35670:return l2;case 35667:case 35671:return u2;case 35668:case 35672:return d2;case 35669:case 35673:return f2;case 5125:return p2;case 36294:return m2;case 36295:return h2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return v2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return x2}}function C2(e,t){e.uniform1fv(this.addr,t)}function w2(e,t){let n=Ty(t,this.size,2);e.uniform2fv(this.addr,n)}function T2(e,t){let n=Ty(t,this.size,3);e.uniform3fv(this.addr,n)}function E2(e,t){let n=Ty(t,this.size,4);e.uniform4fv(this.addr,n)}function e4(e,t){let n=Ty(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function t4(e,t){let n=Ty(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n4(e,t){let n=Ty(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function r4(e,t){e.uniform1iv(this.addr,t)}function i4(e,t){e.uniform2iv(this.addr,t)}function a4(e,t){e.uniform3iv(this.addr,t)}function o4(e,t){e.uniform4iv(this.addr,t)}function s4(e,t){e.uniform1uiv(this.addr,t)}function c4(e,t){e.uniform2uiv(this.addr,t)}function l4(e,t){e.uniform3uiv(this.addr,t)}function u4(e,t){e.uniform4uiv(this.addr,t)}function d4(e,t,n){let r=this.cache,i=t.length,a=t2(n,i),o;Ey(r,a)||(e.uniform1iv(this.addr,a),e2(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_2(hy):my;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function f4(e,t,n){let r=this.cache,i=t.length,a=t2(n,i);Ey(r,a)||(e.uniform1iv(this.addr,a),e2(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vy,a[e])}function p4(e,t,n){let r=this.cache,i=t.length,a=t2(n,i),o;Ey(r,a)||(e.uniform1iv(this.addr,a),e2(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_2(gy):yy;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function m4(e,t,n){let r=this.cache,i=t.length,a=t2(n,i);Ey(r,a)||(e.uniform1iv(this.addr,a),e2(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_y,a[e])}function h4(e){switch(e){case 5126:return C2;case 35664:return w2;case 35665:return T2;case 35666:return E2;case 35674:return e4;case 35675:return t4;case 35676:return n4;case 5124:case 35670:return r4;case 35667:case 35671:return i4;case 35668:case 35672:return a4;case 35669:case 35673:return o4;case 5125:return s4;case 36294:return c4;case 36295:return l4;case 36296:return u4;case 35678:case 36198:case 36298:case 36306:case 35682:return d4;case 35679:case 36299:case 36307:return f4;case 35680:case 36300:case 36308:case 36293:return p4;case 36289:case 36303:case 36311:case 36292:return m4}}var g4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S2(t.type)}},_4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h4(t.type)}},v4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},y4=/(\w+)(\])?(\[|\.)?/g;function b4(e,t){e.seq.push(t),e.map[t.id]=t}function x4(e,t,n){let r=e.name,i=r.length;for(y4.lastIndex=0;;){let a=y4.exec(r),o=y4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){b4(n,l===void 0?new g4(s,e,t):new _4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new v4(s),b4(n,e)),n=e}}}var S4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);x4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function C4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var w4=37297,T4=0;function E4(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var e3=new Ss;function t3(e){Es._getMatrix(e3,Es.workingColorSpace,e);let t=`mat3( ${e3.elements.map(e=>e.toFixed(4))} )`;switch(Es.getTransfer(e)){case vo:return[t,`LinearTransferOETF`];case yo:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function n3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+E4(e.getShaderSource(t),r)}return i}var r3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i3=new H;function a3(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function o3(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function s3(e){return e!==``}function c3(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function l3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u3=/^[ \t]*#include +<([\w\d./]+)>/gm;function d3(e){return e.replace(u3,f3)}function f3(e,t){let n=av[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return d3(n)}var p3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m3(e){return e.replace(p3,h3)}function h3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g3(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var _3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},v3={302:`ENVMAP_MODE_REFRACTION`},y3={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function b3(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:v3[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:y3[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(s3).join(`
`),p=a3(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s3).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s3).join(`
`)).length>0&&(g+=`
`)):(h=[g3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(s3).join(`
`),g=[g3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:av.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r3[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,av.colorspace_pars_fragment,function(e,t){let n=t3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Es.getLuminanceCoefficients(i3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i3.x.toFixed(4)}, ${i3.y.toFixed(4)}, ${i3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(s3).join(`
`)),o=d3(o),o=c3(o,n),o=l3(o,n),s=d3(s),s=c3(s,n),s=l3(s,n),o=m3(o),s=m3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=C4(i,i.VERTEX_SHADER,v),x=C4(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n3(i,b,`vertex`),n=n3(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new S4(i,m),w=o3(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,w4)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=T4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var x3=0,S3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new C3(e),t.set(e,n)),n}},C3=class{constructor(e){this.id=x3++,this.code=e,this.usedTimes=0}};function w3(e,t,n,r,i,a){let o=new Ec,s=new S3,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ov[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,P=he&&!!i.diffuseRoughnessMap,Te=ve&&!!i.iridescenceMap,F=ve&&!!i.iridescenceThicknessMap,Ee=ye&&!!i.sheenColorMap,I=ye&&!!i.sheenRoughnessMap,et=!!i.specularMap,L=!!i.specularColorMap,R=!!i.specularIntensityMap,tt=be&&!!i.transmissionMap,nt=be&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Es.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?lt.length-1:null,envMapSize:ae?lt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:N,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:P,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:F,sheen:ye,sheenColorMap:Ee,sheenRoughnessMap:I,specularMap:et,specularColorMap:L,specularIntensityMap:R,transmission:be,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:F&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:L&&p(i.specularColorMap.channel),specularIntensityMapUv:R&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(N||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Es.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Es.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ov[t];n=__.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new b3(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function T3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function E3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t6(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||E3),r.length>1&&r.sort(t||e6),i.length>1&&i.sort(t||e6)}}}function n6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t6,e.set(t,[i])):n>=r.length?(i=new t6,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function i6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var a6=0;function o6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s6(e){let t=new r6,n=i6(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new hc,o=new hc;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(o6);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=a6++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c6(e){let t=new s6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l6(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c6(e),t.set(n,[a])):r>=i.length?(a=new c6(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f6=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],p6=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],m6=new hc,h6=new H,g6=new H;function _6(e,t,n){let r=new gp,i=new V,a=new V,o=new uc,s=new w_,c=new T_,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new b_({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:u6,fragmentShader:d6}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new _d;m.setAttribute(`position`,new nd(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fc(i.x,i.y,{format:Si,type:li,minFilter:Er,magFilter:Er,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new sm(i.x,i.y,ci),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=vi,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Cr,d.map.depthTexture.magFilter=Cr}else l.isPointLight?(d.map=new hv(i.x),d.map.depthTexture=new cm(i.x,si)):(d.map=new fc(i.x,i.y),d.map.depthTexture=new sm(i.x,i.y,si)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=vi,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Er,d.map.depthTexture.magFilter=Er):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Cr,d.map.depthTexture.magFilter=Cr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h6.setFromMatrixPosition(l.matrixWorld),e.position.copy(h6),g6.copy(e.position),g6.add(f6[t]),e.up.copy(p6[t]),e.lookAt(g6),e.updateMatrixWorld(),n.makeTranslation(-h6.x,-h6.y,-h6.z),m6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(m6,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new fc(i.x,i.y,{format:Si,type:li}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v6(e,t){let n=new function(){let t=!1,n=new uc,r=null,i=new uc(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=os[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new uc().fromArray(ne),ae=new uc().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(N(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?N(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:N,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Eo(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?vo:Es.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[br]:e.REPEAT,[xr]:e.CLAMP_TO_EDGE,[Sr]:e.MIRRORED_REPEAT},oe={[Cr]:e.NEAREST,[wr]:e.NEAREST_MIPMAP_NEAREST,[Tr]:e.NEAREST_MIPMAP_LINEAR,[Er]:e.LINEAR,[ei]:e.LINEAR_MIPMAP_NEAREST,[ti]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function N(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=N(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Es.getPrimaries(Es.workingColorSpace),r=o.colorSpace===``?null:Es.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=be(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===yi,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=tv(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=tv(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=xe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=N(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Es.getPrimaries(Es.workingColorSpace),r=o.colorSpace===``?null:Es.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===yi,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Es.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function b6(e,t){return{convert:function(n,r=``){let i,a=Es.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S6=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,C6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new b_({vertexShader:x6,fragmentShader:S6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new o_(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w6=class extends ss{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new C6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new a0;T.viewport=new uc;let E=new a0;E.viewport=new uc;let D=[T,E],O=new m0,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new _l,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new _l,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new _l,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?yi:vi,a=_.stencil?fi:si);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fc(d.textureWidth,d.textureHeight,{format:_i,type:ni,depthTexture:new sm(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fc(f.framebufferWidth,f.framebufferHeight,{format:_i,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=us*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new rv;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new a0,o.layers.enable(n),o.viewport=new uc,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new lm,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},T6=new hc,E6=new Ss;E6.set(-1,0,0,0,1,0,0,0,1);function eb(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,g_(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function tb(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var nb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rb=null;function ib(){return rb===null&&(rb=new ep(nb,16,16,Si,li),rb.name=`DFG_LUT`,rb.minFilter=Er,rb.magFilter=Er,rb.wrapS=xr,rb.wrapT=xr,rb.generateMipmaps=!1,rb.needsUpdate=!0),rb}var ab=class{constructor(e={}){let{canvas:t=es(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ni}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([wi,Ci,xi]),g=new Set([ni,si,ai,fi,ui,di]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=go;let j=0,ee=0,M=null,te=-1,ne=null,re=new uc,ie=new uc,ae=null,oe=new W(0),se=0,ce=t.width,N=t.height,le=1,ue=null,de=null,fe=new uc(0,0,ce,N),pe=new uc(0,0,ce,N),me=!1,he=new gp,ge=new vp,_e=!1,ve=!1,ye=new hc,be=new H,xe=new uc,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let F,Ee,I,et,L,R,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,bt,!1),t.addEventListener(`webglcontextrestored`,xt,!1),t.addEventListener(`webglcontextcreationerror`,St,!1),P===null){let t=`webgl2`;if((P=Te(t,e))===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}vt()}catch(e){throw t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),B(`WebGLRenderer: `+e.message),e}function vt(){F=new oy(P),F.init(),ht=new b6(P,F),Ee=new pv(P,F,e,ht),I=new v6(P,F),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),et=new ly(P),L=new T3,R=new y6(P,F,I,L,Ee,ht,et),tt=new ay(T),nt=new iv(P),gt=new dv(P,nt),rt=new sy(P,nt,et,gt),it=new dy(P,rt,nt,gt,et),ft=new uy(P,Ee,R),lt=new mv(L),at=new w3(T,tt,F,Ee,gt,lt),ot=new eb(T,L),st=new n6,ct=new l6(F),dt=new uv(T,tt,I,it,p,s),ut=new _6(T,it,Ee),_t=new tb(P,et,Ee,I),pt=new fv(P,F,et),mt=new cy(P,F,et),et.programs=at.programs,T.capabilities=Ee,T.extensions=F,T.properties=L,T.renderLists=st,T.shadowMap=ut,T.state=I,T.info=et}m!==1009&&(w=new py(m,t.width,t.height,o,r,i));let yt=new w6(T,P);this.xr=yt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=F.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=F.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(ce,N,!1))},this.getSize=function(e){return e.set(ce,N)},this.setSize=function(e,n,r=!0){yt.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,N=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,N*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,N=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.viewport(re.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),I.scissor(ie.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){I.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=dt.getClearColor(),r=dt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),dt.dispose(),st.dispose(),ct.dispose(),R.dispose(),L.dispose(),tt.dispose(),it.dispose(),rt.dispose(),gt.dispose(),_t.dispose(),at.dispose(),yt.dispose(),yt.removeEventListener(`sessionstart`,Et),yt.removeEventListener(`sessionend`,en),tn.stop()};function bt(e){e.preventDefault(),ns(`WebGLRenderer: Context Lost.`),E=!0}function xt(){ns(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=ut.enabled,n=ut.autoUpdate,r=ut.needsUpdate,i=ut.type;vt(),et.autoReset=e,ut.enabled=t,ut.autoUpdate=n,ut.needsUpdate=r,ut.type=i}function St(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ct(e){let t=e.target;t.removeEventListener(`dispose`,Ct),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){at.releaseProgram(e)}),e.isShaderMaterial&&at.releaseShaderCache(e))})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pn(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;gt.setup(i,r,s,n,c);let h,g=pt;if(c!==null&&(h=nt.get(c),(g=mt).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(F.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function wt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&lt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ln(e,t,r),e.side=0,e.needsUpdate=!0,ln(e,t,r),e.side=2):ln(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=lt.init(this.clippingPlanes,ve))===!0&&lt.setGlobalState(this.clippingPlanes,t),D!==null&&ut.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];wt(o,n,t,e),r.add(o)}else wt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}F.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Tt=null;function Et(){tn.stop()}function en(){tn.start()}let tn=new rv;tn.setAnimationLoop(function(e){Tt&&Tt(e)}),typeof self<`u`&&tn.setContext(self),this.setAnimationLoop=function(e){Tt=e,yt.setAnimationLoop(e),e===null?tn.stop():tn.start()},yt.addEventListener(`sessionstart`,Et),yt.addEventListener(`sessionend`,en),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=yt.enabled===!0&&yt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(t),t=yt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=ct.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,Co,t.reversedDepth),ve=this.localClippingEnabled,_e=lt.init(this.clippingPlanes,ve),b=st.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&nn(e,t,-1/0,T.sortObjects)}nn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Ce=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1)&&dt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&lt.beginShadows();let i=x.state.shadowsArray;if(ut.render(i,e,t),_e===!0&&lt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)an(n,r,e,i[t]);Ce&&dt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];rn(b,e,n,n.viewport)}}else r.length>0&&an(n,r,e,t),Ce&&dt.render(e),rn(b,e,t)}M!==null&&ee===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),gt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),_e===!0&&lt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function nn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=it.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=it.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)nn(i[e],t,n,r)}function rn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&lt.setGlobalState(T.clippingPlanes,n),r&&I.viewport(re.copy(r)),i.length>0&&on(i,t,n),a.length>0&&on(a,t,n),o.length>0&&on(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function an(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=F.has(`EXT_color_buffer_half_float`)||F.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new fc(1,1,{generateMipmaps:!0,type:e?li:ni,minFilter:ti,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Es.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&dt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&lt.setGlobalState(T.clippingPlanes,r),on(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),F.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function on(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&sn(o,t,n,s,l,c)}}function sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ln(e,t,n){t.isScene!==!0&&(t=Se);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=at.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=at.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fn(e,s),d}else s.uniforms=at.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=at.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=lt.uniform),fn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function un(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ln(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=S4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pn(e,t,n,r,i){t.isScene!==!0&&(t=Se),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Es.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;lt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==lt.numPlanes||v.numIntersection!==lt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?un(r,t,i,s,h):ln(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,R),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ft.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=ib()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&mn(j,k),a&&r.fog===!0&&ot.refreshFogUniforms(j,a),ot.refreshMaterialUniforms(j,r,le,N,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}S4.upload(P,dn(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(S4.upload(P,dn(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_t.update(n,w),_t.bind(n,w)}}return w}function mn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,I.viewport(re),I.scissor(ie),I.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(le).floor(),ie.copy(pe).multiplyScalar(le).floor(),ae=me;if(n!==0&&(r=O),I.bindFramebuffer(P.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(re),I.scissor(ie),I.setScissorTest(ae),i){let r=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1};function hn(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=hn(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,ht.convert(c),ht.convert(l),a)}finally{let e=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=hn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,ht.convert(l),ht.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await as(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ht.convert(t.format),_=ht.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=P.TEXTURE_2D),I.activeTexture(P.TEXTURE0),I.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(P.UNPACK_ROW_LENGTH),b=I.getParameter(P.UNPACK_IMAGE_HEIGHT),x=I.getParameter(P.UNPACK_SKIP_PIXELS),S=I.getParameter(P.UNPACK_SKIP_ROWS),C=I.getParameter(P.UNPACK_SKIP_IMAGES);I.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(P.UNPACK_SKIP_PIXELS,l),I.pixelStorei(P.UNPACK_SKIP_ROWS,u),I.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(P.READ_FRAMEBUFFER,k),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(P.UNPACK_ROW_LENGTH,y),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(P.UNPACK_SKIP_PIXELS,x),I.pixelStorei(P.UNPACK_SKIP_ROWS,S),I.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Co}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Es._getDrawingBufferColorSpace(e),t.unpackColorSpace=Es._getUnpackColorSpace()}},ob={elevationDeg:38,follow:2.2,lookShift:.06,viewHeightLandscape:19,viewWidthPortrait:22.5,boss:{top:.9,minZoom:.74,rate:3},charScale:1.75};function sb(e){for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function cb(e,t,n,r,i){return e*(1+t/100)*n/(r*i)}function lb(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);return i<1e-4?{x:Math.cos(e.facing),z:Math.sin(e.facing)}:{x:n/i,z:r/i}}function ub(e,t){return Math.hypot(t.x-e.x,t.z-e.z)}function db(e,t,n,r){let i=ub(e,t);if(i>e.radius+t.radius+n)return!1;if(i<.001)return!0;let a=Math.atan2(t.z-e.z,t.x-e.x);return Math.abs(sb(a-e.facing))<=r*Math.PI/360}var fb=1;function pb(e,t,n=!1){let r=e===`player`?{...N.player,radius:N.player.radius}:e===`boss`?p.body:e===`speaker`?p.speakers.body:e===`duckling`?N.levelTypes.guardDuck.body:a[e],i=n?o:null;return{id:fb++,kind:e,name:t,giant:n,elite:null,elitePaid:!1,stage:0,scale:i?i.scale:1,x:0,y:0,z:0,px:0,py:0,pz:0,vx:0,vz:0,mx:0,mz:0,wx:0,wz:0,vy:0,hop:0,facing:0,rd:0,rt:0,rnx:1,rnz:0,radius:r.radius*(i?i.radius:1),mass:r.mass*(i?i.mass:1),speed:r.speed*(i?i.speed:1),power:r.power*(i?i.power:1),softness:r.softness*(i?i.softness:1),dmgTaken:1,crit:0,reach:0,cdMul:1,wetness:0,state:`active`,stateT:0,fallSide:null,stun:0,attackCd:0,attackT:0,attackDur:N.slap.duration,combo:0,comboT:0,attackBuf:0,abilityCd:0,throwT:0,abilityBuf:0,hurtT:0,hurtDur:1,hurtX:0,hurtZ:0,windupT:0,dashT:0,dashCd:0,invuln:0,slipT:0,wetSlow:0,heldT:0,hitFlash:0,dashHits:new Set,lastHitBy:null,drained:!1,hp:e===`speaker`?p.speakers.hp:0,spawn:null,ai:{peelTimer:3+Math.random()*3,wanderDir:Math.random()<.5?-1:1,panicT:0,panicCd:2+Math.random()*3,panicDir:0,turnT:0,springCd:0,lunging:!1,actT:0,ghostT:0,fuseT:0,hugging:!1}}}function mb(e,t){e.state=t,e.stateT=0}var hb=p.speakers;function gb(e){return e.fighters.some(e=>e.kind===`speaker`&&e.state!==`gone`)}function _b(e,t){for(let n=0;n<hb.count;n++){let r=n%2?1:-1,i=k(t.f.rt+r*hb.spread*(1+Math.floor(n/2)),r*hb.offset),a=pb(`speaker`,`speaker`);a.x=a.px=i.x,a.z=a.pz=i.z,a.y=a.py=18,a.facing=Math.atan2(i.z,i.x),a.spawn={style:`drop`,fx:i.x,fy:18,fz:i.z,tx:i.x,tz:i.z,dur:.7+n*.15,peak:0},mb(a,`spawning`),e.fighters.push(a),e.bus.emit(`spawn`,{fighter:a})}}function vb(e){return(hb.everyBeats-e%hb.everyBeats)%hb.everyBeats}function yb(e,t){if(vb(t.beat)===0&&e.event?.kind!==`dance`){for(let t of[...e.fighters])if(bb(t)){e.bus.emit(`soundWave`,{x:t.x,y:t.y,z:t.z});for(let n of e.fighters)n.state===`active`&&n.kind!==`boss`&&n.kind!==`speaker`&&(ub(t,n)>hb.radius||e.hit(null,n,hb.dmg,hb.kb,lb(t,n)))}}}function bb(e){return e.kind===`speaker`&&e.state===`active`&&e.stateT>=hb.warnBeats*60/p.bpm}function xb(e,t,n,r){t?.kind!==`boss`&&(n.hp--,n.hitFlash=.15,n.hurtT=n.hurtDur=.25,n.hurtX=r.x,n.hurtZ=r.z,e.bus.emit(`hit`,{attacker:t,target:n,strength:5,crit:!1}),n.hp<=0&&Cb(e,n))}function Sb(e){for(let t of e.fighters)t.kind===`speaker`&&t.state!==`gone`&&Cb(e,t)}function Cb(e,t){mb(t,`gone`);let n=e.fighters.filter(e=>e.kind===`speaker`&&e.state!==`gone`).length;e.bus.emit(`speakerBroken`,{fighter:t,left:n})}var wb=60/p.bpm;function Tb(e,t,n=0){let r=v(t),i=p.stability.max*(r.stability??1)*(1+p.stability.perVersion*(t-1));return{f:e,version:t,def:r,twin:n,angry:!1,stage:0,phase:`chase`,phaseBeats:-3*n,t:0,stability:i,maxStability:i,sinceHit:99,ramDir:1,spitsLeft:0,attackIdx:n,laserX:1,laserZ:0,laserOn:!1,aimT:0,aimD:0,hopT:-1,hops:0,restBeats:0,warn:null,wave:null,rammed:new Set,minionT:p.minions.every,beat:0,beatT:0,flushed:!1}}function Eb(e,t){return gb(e)||t.phase===`aria`||t.phase===`air`&&t.f.hop>1}function e8(e){return!e.def.hides||e.phase!==`chase`||e.phaseBeats<1||e.f.state!==`active`||e.f.hitFlash>0?!1:e.beat%2==1||e.beatT>wb*.4}function t8(e,t){e.phase=t,e.phaseBeats=0,e.t=0,e.hopT=-1,e.warn=null}function n8(e,t){t.stage>=t.def.stages.length-1?a8(e,t):(t.stage++,t.attackIdx=0,t.stability=t.maxStability,t.laserOn=!1,t8(t,`chase`),e.bus.emit(`bossStage`,{fighter:t.f}),r8(e,t,p.stage))}function r8(e,t,n){let r=t.f;t.warn=null,t.wave={x:r.x,z:r.z,r:n.radius,t:0};for(let t of[...e.fighters])t.state===`active`&&t.kind!==`boss`&&t.kind!==`speaker`&&ub(r,t)<=n.radius&&e.hit(r,t,n.dmg,n.kb,lb(r,t))}function i8(e,t){t8(e,`rest`),e.restBeats=t}function a8(e,t){t.stability=0,t.laserOn=!1,t8(t,`wobble`),t.f.mass=p.wobble.mass,t.f.wetness=p.wobble.wetness,t.f.wx=t.f.wz=0,e.bus.emit(`bossWobble`,{fighter:t.f})}function o8(e){e.stability=Math.max(e.stability,e.maxStability*p.stability.refill),e.f.mass=p.body.mass,e.f.wetness=0,e.laserOn=!1,t8(e,`chase`)}function s8(e,t,n,r){let i=t.f,a=p.stability;if(t.t+=n,t.sinceHit+=n,r&&t.phaseBeats++,i.wx=i.wz=0,t.warn&&(t.warn.t+=n),t.wave&&(t.wave.t+=n)>.4&&(t.wave=null),t.phase===`wobble`){t.t>=p.wobble.duration&&o8(t);return}if(t.sinceHit>a.regenDelay&&(t.stability=Math.min(t.maxStability,t.stability+a.regen*n)),e.event?.kind===`dance`){c8.includes(t.phase)&&t8(t,`chase`);return}if(i.stun>0&&t.phase!==`ram`&&!c8.includes(t.phase))return;let o=e.player,s=Math.sign(sb(o.rt-i.rt))||1;switch(t.phase){case`chase`:if(o.state===`active`){let e,n;Math.abs(sb(o.rt-i.rt))*w>2?(e=-i.rnz*s,n=i.rnx*s):(e=o.x-i.x,n=o.z-i.z),ub(i,o)>i.radius+o.radius+.3&&f8(i,e,n,i.speed*(t.angry?p.angry.speedMul:1)),i.facing=Math.atan2(o.z-i.z,o.x-i.x)}if(t.phaseBeats>=(t.angry?p.angry.chaseBeats:p.chaseBeats)){let n=t.def.stages[t.stage],r=n[t.attackIdx%n.length];if(t.attackIdx++,r===`ram`)t.ramDir=s,t8(t,`windup`),e.bus.emit(`bossWindup`,{fighter:i});else if(r===`laser`){let n=o.x-i.x,r=o.z-i.z,a=Math.hypot(n,r)||1;t.laserX=n/a,t.laserZ=r/a,t.laserOn=!1,t.rammed.clear(),t8(t,`laser`),e.bus.emit(`bossLaser`,{fighter:i,firing:!1})}else r===`speakers`&&!gb(e)?(_b(e,t),t8(t,`chase`)):r===`spit`||r===`speakers`?(t.spitsLeft=p.spit.count,t8(t,`spit`)):(t.spitsLeft=r===`babies`?p.babies.count:p.air.rockets,t.hops=p.slam.hops,t8(t,r),e.bus.emit(`bossTrick`,{fighter:i,trick:r}))}return;case`windup`:i.facing=Math.atan2(i.rnx*t.ramDir,-i.rnz*t.ramDir),t.phaseBeats>=p.ram.windupBeats&&(t.rammed.clear(),t8(t,`ram`));return;case`ram`:{let n=-i.rnz*t.ramDir,r=i.rnx*t.ramDir;f8(i,n,r,p.ram.speed),i.mx=i.wx,i.mz=i.wz;for(let a of e.fighters){if(a===i||a.kind===`boss`||a.state!==`active`||t.rammed.has(a.id)||ub(i,a)>i.radius+a.radius+.1)continue;t.rammed.add(a.id);let o=n*.6+a.rnx*.8,s=r*.6+a.rnz*.8,c=Math.hypot(o,s);e.hit(i,a,p.ram.dmg,p.ram.kb,{x:o/c,z:s/c})}t.phaseBeats>=p.ram.beats&&t8(t,`chase`);return}case`laser`:{let n=p.laser;if(i.facing=Math.atan2(t.laserZ,t.laserX),!t.laserOn&&t.phaseBeats>=n.windupBeats&&(t.laserOn=!0,e.bus.emit(`bossLaser`,{fighter:i,firing:!0})),t.laserOn)for(let r of e.fighters){if(r===i||r.state!==`active`||t.rammed.has(r.id)||!d8(i,t,r))continue;t.rammed.add(r.id);let a=(r.x-i.x)*t.laserX+(r.z-i.z)*t.laserZ,o=r.x-(i.x+t.laserX*a),s=r.z-(i.z+t.laserZ*a),c=Math.hypot(o,s);c<.001?(o=-t.laserZ,s=t.laserX):(o/=c,s/=c),e.hit(i,r,n.dmg,n.kb,{x:o*.7+t.laserX*.3,z:s*.7+t.laserZ*.3})}t.phaseBeats>=n.windupBeats+n.fireBeats&&(t.laserOn=!1,t8(t,`chase`));return}case`spit`:o.state===`active`&&(i.facing=Math.atan2(o.z-i.z,o.x-i.x)),r&&t.spitsLeft>0&&(t.spitsLeft--,e.spitAt(i,o)),t.spitsLeft===0&&t.phaseBeats>=p.spit.count+1&&t8(t,`chase`);return;case`babies`:if(r&&t.spitsLeft>0){t.spitsLeft--;let n=0;for(let t of e.fighters)t.kind===`potty`&&t.state!==`gone`&&n++;n<p.babies.max&&e.hatch(i,t.spitsLeft%2?1:-1)}t.spitsLeft===0&&t.phaseBeats>=p.babies.count+1&&t8(t,`chase`);return;case`slam`:l8(e,t,n);return;case`aria`:{let n=p.aria;o.state===`active`&&(i.facing=Math.atan2(o.z-i.z,o.x-i.x));let a=t.phaseBeats-n.firstWave,s=t.phaseBeats>=n.beats;r&&a>=0&&a%n.everyBeats===0&&!s?(r8(e,t,n),e.bus.emit(`soundWave`,{x:i.x,y:i.y,z:i.z})):!t.warn&&!s&&(a+n.everyBeats)%n.everyBeats===n.everyBeats-1&&(t.warn={x:i.x,z:i.z,r:n.radius,t:0}),s&&i8(t,n.restBeats);return}case`air`:u8(e,t,r);return;case`haunt`:{let n=p.haunt;if(!t.warn){let r={x:i.x,y:i.y,z:i.z},a=Math.sign(Math.cos(o.facing)*o.rnz-Math.sin(o.facing)*o.rnx)||1,s=k(o.rt+a*(n.behind+o.radius)/w,0);i.x=i.px=s.x,i.z=i.pz=s.z,i.vx=i.vz=i.mx=i.mz=0,t.warn={x:i.x,z:i.z,r:n.radius,t:0},e.bus.emit(`bossHaunt`,{fighter:i,...r})}t.warn.x=i.x,t.warn.z=i.z,i.facing=Math.atan2(o.z-i.z,o.x-i.x),t.phaseBeats>=n.warnBeats&&(r8(e,t,n),e.bus.emit(`bossBoo`,{fighter:i}),t8(t,`chase`));return}case`rest`:t.phaseBeats>=t.restBeats&&t8(t,`chase`)}}var c8=[`slam`,`air`];function l8(e,t,n){let r=p.slam,i=t.f,a=e.player,o=r.airBeats*wb,s=r.radius*(t.def.size??1);if(t.hopT<0){if(i.facing=Math.atan2(a.z-i.z,a.x-i.x),t.phaseBeats<r.crouchBeats||a.state!==`active`){t.phaseBeats>6&&t8(t,`chase`);return}let n=r.reach/w;t.aimT=i.rt+Math.max(-n,Math.min(n,sb(a.rt-i.rt))),t.aimD=Math.max(-.8,Math.min(.8,a.rd)),t.hopT=0;let o=k(t.aimT,t.aimD);t.warn={x:o.x,z:o.z,r:s,t:0},e.bus.emit(`dash`,{fighter:i})}t.hopT+=n;let c=o-t.hopT;if(i.vx=i.vz=i.vy=0,c>0){let e=k(t.aimT,t.aimD),a=Math.min(1,n/c);i.x+=(e.x-i.x)*a,i.z+=(e.z-i.z)*a,i.mx=i.mz=0;let s=t.hopT/o;i.hop=4*r.height*s*(1-s)}else i.hop=0,r8(e,t,{...r,radius:s}),e.bus.emit(`bossSlam`,{fighter:i}),t.hopT=-1,t.phaseBeats=0,--t.hops<=0&&i8(t,r.restBeats)}function u8(e,t,n){let r=p.air,i=t.f,a=e.player,o=t.phaseBeats+t.beatT/wb,s=r.riseBeats+r.rockets;if(i.vx=i.vz=i.vy=0,i.facing=Math.atan2(a.z-i.z,a.x-i.x),n&&t.spitsLeft>0&&t.phaseBeats>=r.riseBeats&&(t.spitsLeft--,a.state===`active`&&e.spitAt(i,a,`rocket`)),o<s){let e=Math.min(1,o/r.riseBeats);i.hop=r.height*e*(2-e)+Math.sin(t.t*5)*.15*e;return}t.warn||(t.warn={x:i.x,z:i.z,r:r.radius,t:0});let c=(o-s)/r.fallBeats;i.hop=r.height*(1-c*c*c),c<1||(i.hop=0,r8(e,t,r),e.bus.emit(`bossSlam`,{fighter:i}),i8(t,r.restBeats))}function d8(e,t,n){let r=n.x-e.x,i=n.z-e.z,a=r*t.laserX+i*t.laserZ;return a<0||a>p.laser.length?!1:Math.abs(r*t.laserZ-i*t.laserX)<p.laser.width/2+n.radius}function f8(e,t,n,r){let i=Math.abs(e.rd)>C.halfWidth*.3?2:.6;t+=-e.rnx*e.rd*i,n+=-e.rnz*e.rd*i;let a=Math.hypot(t,n);a<1e-4||(e.wx=t/a*r,e.wz=n/a*r,e.facing=Math.atan2(e.wz,e.wx))}function p8(e,t){if(!t)return;let n=s[t];e.elite=t,e.scale*=n.scale??1,e.radius*=n.radius??1,e.mass*=n.mass??1,e.power*=n.power??1,e.speed*=n.speed??1,t===`love`&&(e.speed=Math.max(e.speed,c.love.minSpeed)),t===`foil`&&(e.hp=c.foil.hits),t===`ghost`&&(e.ai.ghostT=c.ghost.solid)}function m8(e){return e.elite===`ghost`&&e.ai.ghostT<0}function h8(e,t,n){t.elite===`ghost`?g8(e,t,n):t.elite===`bomb`&&t.ai.fuseT>0&&(t.ai.fuseT-=n,t.ai.fuseT<=0&&v8(e,t))}function g8(e,t,n){let r=t.ai;if(r.ghostT>0){let i=t.stun>0||t.windupT>0||t.ai.actT>0||t.ai.lunging;if(r.ghostT=Math.max(i?.01:0,r.ghostT-n),r.ghostT>0)return;r.ghostT=-c.ghost.faded,e.bus.emit(`ghost`,{fighter:t,faded:!0})}else r.ghostT+=n,r.ghostT<0||(r.ghostT=c.ghost.solid,e.bus.emit(`ghost`,{fighter:t,faded:!1}))}function _8(e,t){t.elite!==`bomb`||t.ai.fuseT>0||(t.ai.fuseT=c.bomb.fuse,e.bus.emit(`fuse`,{fighter:t}))}function v8(e,t){let n=c.bomb;t.ai.fuseT=0,e.bus.emit(`eliteBlast`,{fighter:t});for(let r of[...e.fighters])r===t||r.state!==`active`||ub(t,r)>n.radius*t.scale+r.radius||e.hit(t,r,n.dmg,n.kb,lb(t,r));let r=t.rd<0?-1:1;t.vx=t.rnx*r*n.launch,t.vz=t.rnz*r*n.launch,t.vy=9,t.stun=1.5,t.windupT=0}function y8(e,t){let n=e.player;return n.state!==`active`||t.ai.springCd>0?!1:ub(t,n)>t.radius+n.radius+c.love.reach?(t.ai.hugging=!1,!0):(t.ai.hugging||(t.ai.hugging=!0,e.bus.emit(`hug`,{fighter:t})),n.heldT=.12,!0)}var b8=class{constructor(e,t=500){r(this,`count`,void 0),r(this,`mesh`,void 0),r(this,`items`,[]),r(this,`next`,0),r(this,`dummy`,new hl),r(this,`color`,new W),this.count=t,this.mesh=new fp(new r_(1,0),new K,t),this.mesh.instanceMatrix.setUsage(So),this.mesh.frustumCulled=!1;for(let e=0;e<t;e++)this.items.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0,grav:0,rot:0}),this.mesh.setColorAt(e,this.color.set(0xffffff));e.add(this.mesh)}burst(e,t,n,r,i,a={}){let o=a.speed??4,s=a.up??3;for(let c=0;c<r;c++){let r=this.next;this.next=(this.next+1)%this.count;let c=this.items[r],l=Math.random()*Math.PI*2,u=o*(.4+Math.random()*.6);c.x=e,c.y=t,c.z=n,c.vx=Math.cos(l)*u,c.vz=Math.sin(l)*u,c.vy=s*(.5+Math.random()),c.max=c.life=(a.life??.6)*(.7+Math.random()*.6),c.size=(a.size??.08)*(.6+Math.random()*.8),c.grav=a.grav??20,c.rot=Math.random()*6,this.mesh.setColorAt(r,this.color.set(i))}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}stream(e,t,n,r,i,a,o,s,c){let l=this.items[this.next];this.mesh.setColorAt(this.next,this.color.set(s)),this.next=(this.next+1)%this.count,Object.assign(l,{x:e,y:t,z:n,vx:(r-e)/o,vy:(i-t)/o,vz:(a-n)/o,life:o,max:o,size:c,grav:0,rot:0}),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e){for(let t=0;t<this.count;t++){let n=this.items[t];n.life>0&&(n.life-=e,n.vy-=n.grav*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.rot+=e*8);let r=n.life>0?n.size*Math.min(1,n.life/n.max*2):0;this.dummy.position.set(n.x,n.y,n.z),this.dummy.rotation.set(n.rot,n.rot*.7,0),this.dummy.scale.setScalar(r),this.dummy.updateMatrix(),this.mesh.setMatrixAt(t,this.dummy.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}};function x8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _d;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=S8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=S8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function S8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new nd(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var C8=48,w8={bubbles:[0xbfefff,0xffffff,0xffc9ec],stars:[0xffd23f,0xff8a1f,0xffffff],notes:[0xff3d7f,0x9b6bff,1689832,4116330]},T8={bubbles:{rate:13,life:1.1,size:.17,up:.9},stars:{rate:16,life:.8,size:.19,up:.35},notes:{rate:9,life:1.1,size:.26,up:1}},E8=class{constructor(e){r(this,`mesh`,void 0),r(this,`geo`,{bubbles:new s_(.6,1,18),stars:ex(),notes:tx()}),r(this,`items`,Array.from({length:C8},()=>({x:0,y:0,z:0,life:0,max:1,spin:0,size:0}))),r(this,`color`,new W),r(this,`dummy`,new hl),r(this,`kind`,null),r(this,`next`,0),r(this,`debt`,0),this.mesh=new fp(this.geo.stars,new K({side:2}),C8),this.mesh.frustumCulled=!1,this.mesh.visible=!1;for(let e=0;e<C8;e++)this.mesh.setColorAt(e,this.color.set(0xffffff));e.add(this.mesh)}setKind(e){if(e!==this.kind){this.kind=e;for(let e of this.items)e.life=0;e&&(this.mesh.geometry=this.geo[e]),this.mesh.visible=!1}}update(e,t,n,r,i,a){let o=this.kind;if(!o)return;let s=T8[o];for(this.debt=a>.2?this.debt+e*s.rate*a:0;this.debt>=1;){this.debt--;let e=this.next;this.next=(e+1)%C8;let t=s.life*(.8+Math.random()*.4);Object.assign(this.items[e],{x:n+(Math.random()-.5)*.5,y:r+.2+Math.random()*.5,z:i+(Math.random()-.5)*.5,life:t,max:t,spin:(Math.random()-.5)*.7,size:s.size*(.7+Math.random()*.6)}),this.mesh.setColorAt(e,this.color.set(w8[o][Math.floor(Math.random()*w8[o].length)])),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}let c=!1,l=this.dummy;for(let n=0;n<C8;n++){let r=this.items[n];r.life=Math.max(0,r.life-e),r.y+=s.up*e,r.life>0&&(c=!0);let i=r.life/r.max;l.position.set(r.x,r.y,r.z),l.quaternion.copy(t.quaternion),l.rotateZ(r.spin+(o===`stars`?i*4:Math.sin(i*9)*.2)),l.scale.setScalar(r.size*Math.min(1,i*2.5)*Math.min(1,(1-i)*8)),l.updateMatrix(),this.mesh.setMatrixAt(n,l.matrix)}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.visible=c}};function ex(){let e=new gh;for(let t=0;t<10;t++){let n=t/10*Math.PI*2+Math.PI/2,r=t%2?.45:1;t?e.lineTo(Math.cos(n)*r,Math.sin(n)*r):e.moveTo(Math.cos(n)*r,Math.sin(n)*r)}return new c_(e)}function tx(){let e=new gh;e.moveTo(.06,-.6),e.lineTo(.06,1),e.lineTo(.32,1),e.lineTo(.9,.55),e.lineTo(.85,.1),e.lineTo(.32,.5),e.lineTo(.32,-.6);let t=new fm(.5,16).scale(1,.78,1).translate(-.17,-.6,0);return x8([new c_(e),t])}var nx=new H;function rx(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;nx.copy(t),nx[r]=0,nx.normalize();let l=.5*o/(o+s),u=1-nx.angleTo(e)/c;return Math.sign(nx[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ix=class e extends um{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=rx(m,c,`z`,`y`,i,n),f[a+1]=1-rx(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-rx(m,c,`z`,`y`,i,n),f[a+1]=1-rx(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-rx(m,c,`x`,`z`,i,e),f[a+1]=rx(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-rx(m,c,`x`,`z`,i,e),f[a+1]=1-rx(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-rx(m,c,`x`,`y`,i,e),f[a+1]=1-rx(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=rx(m,c,`x`,`y`,i,e),f[a+1]=1-rx(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},ax=null;function ox(){return ax||(ax=new ep(new Uint8Array([90,90,90,255,170,170,170,255,255,255,255,255]),3,1,_i),ax.minFilter=Cr,ax.magFilter=Cr,ax.needsUpdate=!0,ax)}function Z(e,t={}){return new C_({color:e,gradientMap:ox(),...t})}var sx=new Map;function cx(e=.03,t=1905700){let n=`${e}:${t}`,r=sx.get(n);if(r)return r;let i=new K({color:t,side:1});return i.userData.outline=e,i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed += normalize(normal) * ${e.toFixed(4)};`)},i.customProgramCacheKey=()=>`outline-${e}`,sx.set(n,i),i}function Q(e,t,n=.03){let r=new q(e,t);return r.add(new q(e,cx(n))),r}function lx(e,t,n){let r=new q(e,t),i=new q(e,new K({color:1905700,side:1}));return i.scale.set(...n),r.add(i),r}function ux(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`),e);let r=new om(n);return r.colorSpace=go,r}var dx=1905700,fx=e=>new K({color:e});function px(e,t){let n=hx[e]();return n.scale.setScalar(t.hat/.2),n.position.y=t.top,n.rotation.z=e===`crown`||e===`viking`?0:-.12,n}function mx(e,t,n=1){let r=Q(new Y(e,20,10,0,Math.PI*2,0,Math.PI/2),Z(t,{side:2}),.014);return r.scale.y=n,r}var hx={bucket(){let e=new U,t=Q(new J(.16,.23,.3,20),Z(5223423),.014);t.position.y=.12,e.add(t);let n=Q(new u_(.23,.025,8,24),Z(3114710),.012);n.rotation.x=Math.PI/2,n.position.y=-.02,e.add(n);let r=Q(new u_(.22,.014,6,20,Math.PI),Z(0xd7dfe8),.01);return r.rotation.x=1.1,r.position.y=0,e.add(r),e},pot(){let e=new U,t=Q(new J(.22,.22,.22,22),Z(0xff5b4a),.014);t.position.y=.09,e.add(t);let n=Q(new u_(.22,.022,8,24),Z(0xd7dfe8),.012);n.rotation.x=Math.PI/2,n.position.y=-.02,e.add(n);let r=Q(new dm(.032,.24,4,10),Z(3814468),.012);r.rotation.z=Math.PI/2,r.position.set(.37,.05,0),e.add(r);for(let[t,n]of[[-.09,.2],[.09,.2]]){let r=Q(new Y(.035,10,8),Z(0xffffff),.008);r.scale.z=.35,r.position.set(t,.1,n),e.add(r)}return e},skullcap(){let e=new U,t=Q(new J(.17,.2,.15,24),Z(2062938),.014);t.position.y=.05,e.add(t);let n=mx(.17,2062938,.35);n.position.y=.125,e.add(n);for(let t=0;t<8;t++){let n=t/8*Math.PI*2,r=Q(new Y(.035,8,6),Z(t%2?0xffd23f:0xffffff),.008);r.scale.set(.7,1.3,.7),r.position.set(Math.sin(n)*.185,.05,Math.cos(n)*.185),e.add(r)}let r=Q(new Y(.03,8,6),Z(0xffd23f),.008);return r.position.y=.19,e.add(r),e},viking(){let e=new U;e.add(mx(.21,0xb9c4d2,.95));let t=Q(new u_(.21,.032,8,24),Z(0xffc21a),.012);t.rotation.x=Math.PI/2,e.add(t);for(let t of[-1,1]){let n=new dh(new H(t*.18,.08,0),new H(t*.4,.08,0),new H(t*.4,.34,0));for(let t=0;t<9;t++){let r=Q(new Y(.075*(1-t*.085),10,8),Z(t>=6?0xe8d3a8:0xfff3d6),.01);r.position.copy(n.getPoint(t/8)),e.add(r)}}return e},crown(){let e=new U,t=Z(0xffc21a,{side:2}),n=Q(new J(.2,.18,.12,24,1,!0),t,.014);n.position.y=.05,e.add(n);for(let n=0;n<6;n++){let r=n/6*Math.PI*2,i=Q(new pm(.07,.17,4),t,.012);i.position.set(Math.sin(r)*.19,.17,Math.cos(r)*.19),e.add(i);let a=Q(new Y(.03,8,6),Z(n%2?1689832:0xff3d6e),.008);a.position.set(Math.sin(r)*.2,.05,Math.cos(r)*.2),e.add(a)}return e}};function gx(e,t){let n=bx[e]();n.scale.setScalar(t.size);let r=t.front(.11*t.size)+.085*t.size;return n.position.set(0,t.y,e===`mustache`?t.front(0)+.035*t.size:r),n}function _x(e){let t=Q(new dm(.016,.05,4,8),Z(e),.008);return t.rotation.z=Math.PI/2,t.position.set(0,.07,0),t}function vx(e){let t=new gh;return t.moveTo(0,-e),t.bezierCurveTo(-e*.5,-e*.5,-e*1.1,-e*.1,-e*1.1,e*.4),t.bezierCurveTo(-e*1.1,e,-e*.25,e*1.1,0,e*.5),t.bezierCurveTo(e*.25,e*1.1,e*1.1,e,e*1.1,e*.4),t.bezierCurveTo(e*1.1,-e*.1,e*.5,-e*.5,0,-e),t}function yx(e,t,n=.03){let r=new e_(e,{depth:n,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:8});return r.translate(0,0,-n/2),Q(r,Z(t),.012)}var bx={mustache(){let e=new U;for(let t of[-1,1]){let n=new nh([new H(0,0,0),new H(t*.07,.005,.01),new H(t*.14,-.035,0),new H(t*.21,.035,-.01)]);for(let t=0;t<7;t++){let r=Q(new Y(.048*(1-t/7*.7),10,8),Z(7027230),.007);r.scale.z=.7,r.position.copy(n.getPoint(t/6)),e.add(r)}}e.position.y=-.02;let t=new U;return t.add(e),t},shades(){let e=new U;for(let t of[-1,1]){let n=new gh;n.moveTo(t*.02,.13),n.lineTo(t*.23,.13),n.quadraticCurveTo(t*.23,-.02,t*.13,-.025),n.quadraticCurveTo(t*.03,-.02,t*.02,.13),e.add(yx(n,2761270));for(let[n,r]of[[.075,.022],[.115,.01]]){let i=new q(new o_(r,.1),fx(0xffffff));i.position.set(t*.02+n,.06,.026),i.rotation.z=-.5,e.add(i)}}return e.add(_x(dx)),e},nerd(){let e=new U;for(let t of[-1,1]){let n=Q(new u_(.115,.022,8,24),Z(0xff5b6e),.01);n.position.set(t*.125,.06,0),e.add(n)}let t=Q(new um(.05,.055,.05),Z(0xffffff),.008);return t.position.y=.07,e.add(t),e},hearts(){let e=new U;for(let t of[-1,1]){let n=yx(vx(.105),0xff3d7f);n.position.set(t*.12,.06,0),e.add(n);let r=new q(new fm(.018,10),fx(0xffffff));r.position.set(t*.12-.05,.1,.026),e.add(r)}return e.add(_x(0xff3d7f)),e}},xx={daisies:0xa9defa,newspaper:0xece7da,pizza:0xffd561,camo:0x9dbb6a},Sx={daisies:.19,newspaper:.085,pizza:.17,camo:.15};function Cx(e,t,n,r){t.updateMatrixWorld(!0);let i=[];t.traverse(e=>{e instanceof q&&e.material===n&&i.push(e)});let a=new du;for(let e of i)a.expandByObject(e);let o=r.map(e=>({at:e.parent.localToWorld(new H(0,e.y,e.front(0))),r:.25*e.size})),s=new T0,c=new H,l=new H,u=new H(0,0,1),d=Sx[e],f=Math.max(1,Math.round((a.max.y-a.min.y)/d)),p=Math.max(1,Math.round((a.max.x-a.min.x)/d)),m=0;for(let n of[1,-1])for(let r=0;r<f;r++)for(let d=0;d<p;d++,m++){let h=e===`newspaper`?0:r%2*.5-.25,g=a.min.x+(d+.5+h)/p*(a.max.x-a.min.x),_=a.max.y-(r+.5)/f*(a.max.y-a.min.y);s.set(l.set(g,_,n*3),c.set(0,0,-n));let v=s.intersectObjects(i,!1)[0];if(!v?.face)continue;let y=v.face.normal.clone().transformDirection(v.object.matrixWorld);if(y.z*n<.5||o.some(e=>v.point.distanceTo(e.at)<e.r))continue;let b=Tx(e,m,r);b&&(b.position.copy(v.point).addScaledVector(y,.012),b.quaternion.setFromUnitVectors(u,y),n<0&&b.quaternion.setFromEuler(new Tc(0,Math.atan2(y.x,y.z),0)),t.add(b))}}function wx(e,t,n=0,r=0,i=0,a=12){let o=new q(new fm(e,a),fx(t));return o.position.set(r,i,n),o}function Tx(e,t,n){let r=new U;switch(e){case`daisies`:for(let e=0;e<5;e++){let n=e/5*Math.PI*2+t;r.add(wx(.026,0xffffff,0,Math.cos(n)*.034,Math.sin(n)*.034,8))}return r.add(wx(.021,0xffc21a,.003,0,0,8)),r;case`pizza`:if(t%3==2){let e=wx(.034,4106319,0,0,0,8);e.scale.y=.5,e.rotation.z=t,r.add(e)}else r.add(wx(.052,0xb52a1f),wx(.043,0xe2492f,.002),wx(.009,0xb52a1f,.004,.016,.012,6),wx(.009,0xb52a1f,.004,-.014,-.012,6));return r;case`camo`:{let e=[6258490,4612140,0xc9b67a][t%3];for(let n=0;n<3;n++)r.add(wx(.045+(t+n)%3*.008,e,n*5e-4,Math.cos(t*1.7+n*2.2)*.035,Math.sin(t*2.3+n*2.2)*.028,9));return r}case`newspaper`:{if(t%11==5)return r.add(Ex(.075,.06,7170674)),r;if(n===0)return r.add(Ex(.08,.034,2761270)),r;let e=e=>{let t=Ex(.068,.012,9275539);t.position.y=e,r.add(t)};return e(.017),e(-.017),r}}}function Ex(e,t,n){return new q(new o_(e,t),fx(n))}var e5=`bakeFlags`;function t5(){let e=new C_({color:0xffffff,vertexColors:!0,gradientMap:ox()});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 ${e5};
varying vec2 vBakeFlags;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBakeFlags = ${e5};`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vBakeFlags;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= vBakeFlags.y;`).replace(`#include <opaque_fragment>`,`outgoingLight = mix(outgoingLight, diffuseColor.rgb, vBakeFlags.x);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`baked`,e}function n5(e,t=[e],n=[]){e.updateMatrixWorld(!0);let r=new Map(t.map((e,t)=>[e,t])),i=t.map(e=>e.matrixWorld.clone().invert()),a=[],o=[],s=[],c=[],l=[],u=[],d=[],f=[],p=new H,m=new H,h=new Ss;e.traverse(e=>{if(!(e instanceof q))return;let t=e;for(;!r.has(t);)t=t.parent;let g=r.get(t),_=i[g].clone().multiply(e.matrixWorld);if(!function(e){let t=e.material;return e.userData.keep||t.transparent||t.map?!1:t instanceof C_||t instanceof K}(e)){f.push({mesh:e,joint:g,matrix:_});return}let v=e.material,y=e.geometry,b=y.attributes.position,x=y.attributes.normal,S=y.index,C=S?S.count:b.count,w=v.userData.outline??0,T=+(v instanceof K),E=+!!n.includes(v),D=_.determinant()<0;h.getNormalMatrix(_);let O=e=>{let t=a.length/3;for(let t=0;t<b.count;t++)m.fromBufferAttribute(x,t),p.fromBufferAttribute(b,t),w&&p.addScaledVector(m.normalize(),w),p.applyMatrix4(_),m.applyMatrix3(h).normalize(),e&&m.negate(),a.push(p.x,p.y,p.z),o.push(m.x,m.y,m.z),s.push(v.color.r,v.color.g,v.color.b),c.push(T,E),l.push(g,0,0,0);let n=v.side===1?d:u,r=e!==D;for(let e=0;e<C;e+=3){let i=t+(S?S.getX(e):e),a=t+(S?S.getX(e+1):e+1),o=t+(S?S.getX(e+2):e+2);r?n.push(i,o,a):n.push(i,a,o)}};v.side!==1&&O(!1),v.side!==0&&O(!0)});let g=new _d;if(g.setAttribute(`position`,new G(a,3)),g.setAttribute(`normal`,new G(o,3)),g.setAttribute(`color`,new G(s,3)),g.setAttribute(e5,new rd(c,2)),t.length>1){let e=new Uint8Array(l.length);for(let t=0;t<e.length;t+=4)e[t]=255;g.setAttribute(`skinIndex`,new rd(l,4)),g.setAttribute(`skinWeight`,new rd(e,4,!0))}return g.setIndex(u.concat(d)),{geometry:g,solidCount:u.length,totalCount:u.length+d.length,kept:f}}function r5(e,t=[]){let n=new Set(t.map(e=>e.mesh));e.traverse(e=>{e instanceof q&&!n.has(e)&&e.geometry.dispose()})}function i5(e,t=o5()){let n=n5(e);r5(e,n.kept);let r=new q(n.geometry,t);return r.userData.solidCount=n.solidCount,r.userData.totalCount=n.totalCount,r}var a5=null;function o5(){return a5??(a5=t5())}function s5(e){let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff}var c5={checker:{size:2.5,draw:(e,t,n)=>{e.fillStyle=n.a,e.fillRect(0,0,t,t),e.fillStyle=n.b,e.fillRect(0,0,t/2,t/2),e.fillRect(t/2,t/2,t/2,t/2),e.strokeStyle=n.line,e.lineWidth=t/43,e.strokeRect(0,0,t,t),e.beginPath(),e.moveTo(t/2,0),e.lineTo(t/2,t),e.moveTo(0,t/2),e.lineTo(t,t/2),e.stroke()}},grass:{size:9,draw:(e,t,n)=>{e.fillStyle=n.a,e.fillRect(0,0,t,t),e.fillStyle=n.b,e.fillRect(0,0,t/2,t);let r=s5(7);e.strokeStyle=n.line,e.lineWidth=t/100;for(let n=0;n<26;n++){let n=t*(.05+r()*.9),i=t*(.08+r()*.88);e.beginPath(),e.moveTo(n-t*.02,i-t*.035),e.lineTo(n,i),e.lineTo(n+t*.02,i-t*.035),e.stroke()}}},sand:{size:10,draw:(e,t,n)=>{e.fillStyle=n.a,e.fillRect(0,0,t,t),e.lineWidth=t/28;for(let r=0;r<6;r++){e.strokeStyle=r%2?n.b:n.line,e.beginPath();for(let n=0;n<=t;n+=t/32)e.lineTo(n,t*(r+.5)/6+Math.sin(n/t*Math.PI*4+r)*t*.025);e.stroke()}}},stars:{size:34,draw:(e,t,n)=>{e.fillStyle=n.a,e.fillRect(0,0,t,t);let r=s5(11);for(let i=0;i<5;i++){let i=t*(.25+r()*.5),a=t*(.25+r()*.5),o=e.createRadialGradient(i,a,0,i,a,t*.24);o.addColorStop(0,n.line),o.addColorStop(1,`rgba(59,31,122,0)`),e.fillStyle=o,e.fillRect(0,0,t,t)}for(let i=0;i<90;i++)e.fillStyle=i%7==0?`#ffe98a`:n.b,e.beginPath(),e.arc(t*(.01+r()*.98),t*(.01+r()*.98),t*(.0012+r()*.0032),0,7),e.fill()}},grid:{size:2.5,draw:(e,t,n)=>{e.fillStyle=n.a,e.fillRect(0,0,t,t),e.fillStyle=n.b,e.fillRect(t*.15,t*.15,t*.7,t*.7),e.strokeStyle=n.line,e.lineWidth=t/14,e.strokeRect(0,0,t,t)}},waffle:{size:3,draw:(e,t,n)=>{e.fillStyle=n.b,e.fillRect(0,0,t,t),e.fillStyle=n.line,e.fillRect(t*.14,t*.14,t*.72,t*.72),e.fillStyle=n.a,e.fillRect(t*.22,t*.22,t*.64,t*.64)}},lava:{size:11,draw:(e,t,n)=>{e.fillStyle=n.a,e.fillRect(0,0,t,t);let r=s5(5);e.fillStyle=n.b;for(let n=0;n<14;n++)e.beginPath(),e.arc(t*(.1+r()*.8),t*(.1+r()*.8),t*(.03+r()*.05),0,7),e.fill();let i=[[0,.3,.22,.42],[.22,.42,.45,.3],[.45,.3,.7,.45],[.7,.45,1,.3],[.45,.3,.6,0],[.6,1,.52,.78],[.52,.78,.7,.45],[.52,.78,.25,.7],[.25,.7,.22,.42]];for(let[r,a]of[[.035,n.line],[.012,`#ffd23f`]]){e.strokeStyle=a,e.lineWidth=t*r,e.lineCap=`round`;for(let[n,r,a,o]of i)e.beginPath(),e.moveTo(n*t,r*t),e.lineTo(a*t,o*t),e.stroke()}}}};function l5(e,t,n,r){let{size:i,draw:a}=c5[e.floor.kind],o=ux(e.floor.kind===`checker`||e.floor.kind===`grid`?128:512,(t,n)=>a(t,n,e.floor));o.wrapS=o.wrapT=br,o.repeat.set(t/i,n/i);let s=e.floor.kind===`stars`?new K({map:o}):Z(0xffffff,{map:o}),c=new q(new o_(t,n),s);return c.rotation.x=-Math.PI/2,c.position.set(r,C.floorY,0),c}var u5=e=>new K({color:e});function $(e,t,n,r,i){return t.position.set(...n),r&&t.scale.set(...r),i&&t.rotation.set(...i),e.add(t),t}var d5=(e,t,n=.04)=>Q(e>.9?new Y(e,18,12):new Y(e,10,7),t,n),f5=(e,t,n,r,i=.04,a=12)=>Q(new J(e,t,n,a),r,i);function p5(e,t,n){let r=new U;if($(r,d5(t,Z(e)),[0,t,0]),n!==null)$(r,Q(new u_(t*1.6,t*.16,6,32),Z(n),.04),[0,t,0],[1,1,.4],[Math.PI/2-.4,.3,0]);else for(let[e,n,i]of[[.5,.5,.3],[-.4,.6,.2],[.1,.2,.25]])$(r,new q(new Y(t*i,10,8),Z(0xc9c2e6)),[e*t,t+Math.sqrt(Math.max(0,1-e*e-n*n))*t*.86,n*t],[1,.5,1]);return r}function m5(){let e=new U;return $(e,Q(new a_(.6),u5(0xffe14d),.05),[0,1,0],[.7,1.4,.7]),$(e,Q(new a_(.6),u5(0xffe14d),.05),[0,1,0],[1.4,.7,.7]),e}function h5(){let e=new U,t=Z(4168245);$(e,f5(.1,.14,3.6,t,.03,8),[0,1.8,0]);for(let n of[-1,1])$(e,d5(.5,t),[n*.5,1.2+n*.3,0],[1.1,.25,.6],[0,0,n*.5]);let n=new U,r=Z(0xffd23f);for(let e=0;e<10;e++){let t=e/10*Math.PI*2;$(n,d5(.34,r,.03),[Math.cos(t)*.78,Math.sin(t)*.78,0],[1.2,.65,.35],[0,0,t])}return $(n,d5(.6,Z(7029286),.03),[0,0,.05],[1,1,.45]),n.position.set(0,3.8,.1),n.rotation.x=-.6,e.add(n),e}function g5(){let e=new U,t=Z(0xffffff),n=Z(0xff4d5e);$(e,d5(.7,t),[0,.95,0],[.9,.85,1.15]),$(e,d5(.4,t),[0,1.75,.6]),$(e,d5(.45,t),[0,1.35,-.75],[.5,1,.6],[-.5,0,0]);for(let t of[.45,.65,.85])$(e,d5(.14,n,.03),[0,2.16,t]);$(e,Q(new pm(.13,.4,8),Z(0xffa51f),.03),[0,1.72,1.1],void 0,[Math.PI/2,0,0]);for(let n of[-1,1])$(e,new q(new Y(.07,8,6),u5(1905700)),[n*.2,1.85,.93]),$(e,new q(new J(.05,.05,.5,6),Z(0xffa51f)),[n*.25,.25,0]),$(e,d5(.35,t),[n*.62,1,-.05],[.35,.7,1]);return e}function _5(e){let t=new U,n=Z(e);for(let[e,r,i]of[[0,3.2,0],[-.5,2.3,.5],[.5,2.5,-.45],[.15,1.6,-.9],[-.2,1.5,.95]])$(t,f5(.16,.28,r,n,.04,8),[e-Math.sin(i)*r/2,Math.cos(i)*r/2,e*.4],void 0,[0,0,i]),$(t,d5(.3,n),[e-Math.sin(i)*r,Math.cos(i)*r,e*.4]);return t}function v5(){let e=new U,t=Z(3124834);for(let[n,r,i]of[[0,0,6],[.8,.3,4],[-.7,.4,5]])for(let a=0;a<i;a++)$(e,d5(.38,t),[n+Math.sin(a*1.4+n)*.3,.45+a*.72,r],[.7,1.2,.35],[0,0,Math.cos(a*1.4+n)*-.4]);return e}function y5(e){let t=new U,n=Z(e);$(t,d5(.8,n),[0,3,0],[.5,.8,1.2]),$(t,Q(new pm(.6,.9,4),n,.04),[0,3,-1.25],[.4,1,1],[Math.PI/2,0,0]),$(t,new q(new u_(.6,.12,6,20),Z(0xffffff)),[0,3,.05],[.55,.95,1]);for(let e of[-1,1])$(t,d5(.2,Z(0xffffff),.03),[e*.3,3.2,.6]),$(t,new q(new Y(.1,8,6),u5(1905700)),[e*.43,3.22,.68]);return t}function b5(e,t){let n=new U;return $(n,f5(.9,1.1,.5,Z(2760800),.04,6),[0,.25,0]),$(n,Q(new dm(.28,t,4,10),u5(e),.06),[0,t/2+.7,0]),n}function x5(e){let t=new U;$(t,Q(new um(1.9,1.9,1.9),Z(2760800),.05),[0,1,0]);let n=u5(e);for(let e=0;e<4;e++){let r=e*Math.PI/2,[i,a]=[Math.round(Math.cos(r)),Math.round(Math.sin(r))],[o,s]=[i-a,a+i];$(t,new q(new um(.16,2.05,.16),n),[o*.95,1,s*.95]);for(let e of[.05,1.95])$(t,new q(new um(a?2.05:.16,.16,a?.16:2.05),n),[i*.95,e,a*.95])}return t}function S5(e){let t=new U;$(t,f5(.4,.4,3.4,Z(0xffffff)),[0,1.7,0]);for(let n=0;n<4;n++)$(t,new q(new u_(.4,.09,6,18),Z(e)),[0,.5+n*.8,0],void 0,[Math.PI/2+.35,0,0]);return $(t,Q(new Y(.3,12,8),u5(0xffb23f),.04),[0,4,0],[.8,1.6,.8]),$(t,new q(new Y(.16,8,6),u5(0xffff9a)),[0,3.95,.16],[.8,1.5,.8]),t}function C5(e){let t=new U;$(t,Q(new u_(1.1,.55,12,26),Z(0xe0a050),.05),[0,.55,0],void 0,[Math.PI/2,0,0]),$(t,new q(new u_(1.1,.54,12,26),Z(e)),[0,.68,0],[1,1,.9],[Math.PI/2,0,0]);let n=[0xffffff,0xffe14d,6283519];for(let e=0;e<14;e++){let r=e*.449,i=1.1+Math.sin(e*5)*.28;$(t,new q(new dm(.05,.16,3,6),Z(n[e%3])),[Math.cos(r)*i,1.15,Math.sin(r)*i],void 0,[Math.PI/2,0,e*1.3])}return t}function w5(e,t){let n=new U;$(n,f5(.1,.1,3,Z(0xffffff),.03,8),[0,1.5,0]),$(n,f5(1.05,1.05,.4,Z(e),.05,26),[0,3.7,0],void 0,[Math.PI/2-.5,0,0]);let r=new U;r.position.set(0,3.7,0),r.rotation.x=Math.PI/2-.5;for(let e of[.3,.7])$(r,new q(new u_(e,.1,6,24),Z(t)),[0,.2,0],void 0,[Math.PI/2,0,0]);return n.add(r),n}function T5(e){let t=new U;$(t,f5(e*.22,e*.75,e,Z(7031381),.06,12),[0,e/2,0]),$(t,new q(new J(e*.19,e*.19,.1,14),u5(0xffd23f)),[0,e,0]);let n=u5(0xff6a1a);for(let r=0;r<5;r++){let i=r*1.26+.4,a=e*(.3+r%3*.12),o=Math.atan2(e*.53,e),s=new q(new dm(e*.05,a,4,8),n),c=a/2,l=e*.22+Math.sin(o)*c,u=new U;u.rotation.y=i,$(u,s,[l,e-Math.cos(o)*c,0],void 0,[0,0,o]),t.add(u)}return t}function E5(){let e=new U,t=Z(8019819);for(let[n,r,i]of[[0,0,1.1],[1.3,.5,.65],[-.9,.9,.5]])$(e,Q(new r_(i,1),t,.05),[n,i*.6,r],[1,.8,1],[i,n,0]);return e}function e7(){let e=new U;$(e,f5(1.9,2.1,.25,Z(3810864),.04,18),[0,.1,0]),$(e,new q(new fm(1.7,20),u5(0xff7a1a)),[0,.24,0],void 0,[-Math.PI/2,0,0]),$(e,new q(new fm(1.1,18),u5(0xffd23f)),[.2,.26,.1],void 0,[-Math.PI/2,0,0]);for(let[t,n,r]of[[-.8,.5,.3],[.7,-.4,.42],[.3,.8,.22]])$(e,d5(r,Z(0xffb23f),.03),[t,.3,n]);return e}var t7={none:[],palace:[function(){let e=new U,t=Z(0xffc62e);return $(e,f5(.9,.9,5.4,Z(0xfff6e8)),[0,3.2,0]),$(e,f5(1.3,1.5,.7,t),[0,.35,0]),$(e,f5(1.5,1.1,.8,t),[0,6.1,0]),$(e,d5(.8,Z(0xff3d6e)),[0,7.2,0]),e},function(){let e=new U,t=Z(0xffd23f);$(e,d5(1.6,t),[0,0,0],[1.3,.55,1.1]);for(let n=0;n<7;n++)$(e,f5(.32,.32,.1,t,.03),[Math.cos(n*2.4)*(.6+n*.22),.75-n*.09,Math.sin(n*2.4)*(.6+n*.22)],void 0,[n,0,n*.7]);return $(e,Q(new a_(.45),Z(1689832),.04),[.3,1.2,.2]),$(e,Q(new a_(.35),Z(0xff3d6e),.04),[-.8,.85,.6]),e}],space:[()=>p5(0xff8a5f,2.4,0xffe14d),m5,()=>p5(0xe6e2f5,1.7,null),function(){let e=new U,t=Z(0xff4d5e);$(e,f5(.7,.8,2.6,Z(0xffffff)),[0,2.2,0]),$(e,Q(new pm(.72,1.4,14),t,.04),[0,4.2,0]),$(e,d5(.36,Z(6283519)),[0,2.7,.62],[1,1,.5]);for(let n=0;n<3;n++){let r=n/3*Math.PI*2+.5;$(e,Q(new pm(.42,1.5,4),t,.04),[Math.sin(r)*.9,1.1,Math.cos(r)*.9])}return $(e,new q(new pm(.5,1.3,10),u5(0xffb23f)),[0,.35,0],void 0,[Math.PI,0,0]),e.rotation.z=-.35,e},()=>p5(6283456,1.5,null),m5,()=>p5(6265855,1.9,0xff9ad5)],village:[h5,g5,h5,function(){let e=new U;$(e,f5(1.3,1.3,2.2,Z(0xf0c04a),.05,20),[0,1.3,0],void 0,[0,0,Math.PI/2]);for(let t of[-1,1])for(let n of[.45,.9])$(e,new q(new u_(n,.05,5,20),Z(0xc98f2a)),[t*1.12,1.3,0],void 0,[0,Math.PI/2,0]);return e},h5,g5],ocean:[()=>_5(0xff5f8a),v5,()=>y5(0xff9a1f),function(){let e=new U,t=Z(0xff8a5f);for(let n=0;n<5;n++){let r=n/5*Math.PI*2;$(e,d5(.5,t),[Math.sin(r)*.65,.2,Math.cos(r)*.65],[.55,.4,1.35],[0,r,0])}for(let t of[-1,1])$(e,new q(new Y(.09,8,6),u5(1905700)),[t*.17,.42,.25]);return e},()=>_5(0xffb23f),v5,()=>y5(0x9b5fff)],neon:[()=>b5(1700095,4),()=>x5(0xff2fb0),()=>b5(0xb6ff5f,2.5),()=>x5(1700095),()=>b5(0xff2fb0,5)],cake:[()=>S5(0xff5fa2),()=>C5(0xff7fb5),()=>w5(6283519,0xffffff),function(){let e=new U;return $(e,d5(.9,Z(0xffffff)),[0,.2,0],[1.5,.5,1.5]),$(e,d5(.8,Z(0xe8213f)),[0,1.2,0]),$(e,f5(.05,.05,1.3,Z(4880938),.03,6),[.2,2.5,0],void 0,[0,0,-.3]),e},()=>S5(6265855),()=>C5(9067068),()=>w5(0xff5f7a,0xffe14d)],volcano:[()=>T5(6),E5,e7,()=>T5(4),e7,E5]};function n7(e){let t=new U,n=t7[e];if(!n.length)return t;let r=s5(101),i=0;for(let[e,a,o]of[[12,16.5,14],[16,23.5,21.5]])for(let s=0;s<e;s++){let c=(s+.5+(r()-.5)*.4)/e*Math.PI*2,l=1+(r()-.5)*.14,u=Math.cos(c)*a*l,d=Math.sin(c)*o*l,f=r(),p=.85+r()*.35;if(u<-9&&Math.abs(d)<9)continue;let m=n[i++%n.length](),h=new U;h.add(m),h.position.set(u,C.floorY,d),h.rotation.y=Math.PI/2-c+(f-.5)*1.2,h.scale.setScalar(p),t.add(h)}return t}var r7=Math.PI,i7=-(C.A+C.tube+7),a7=28;function o7(e,t,n,r,i,a,o){let s=t-e,c=r-n,l=new gh,u=Math.min(o,s/2-.01,c/2-.01);l.moveTo(u,0),l.lineTo(s-u,0),l.quadraticCurveTo(s,0,s,u),l.lineTo(s,c-u),l.quadraticCurveTo(s,c,s-u,c),l.lineTo(u,c),l.quadraticCurveTo(0,c,0,c-u),l.lineTo(0,u),l.quadraticCurveTo(0,0,u,0);let d=Math.min(.35,(a-i)/3),f=new e_(l,{depth:a-i-d*2,bevelEnabled:!0,bevelThickness:d,bevelSize:d*.8,bevelSegments:3,curveSegments:6});return f.rotateX(Math.PI/2),f.translate(e,a-d,n),f.computeVertexNormals(),f}function s7(){let{A:e,B:t,tube:n,flatten:r,halfWidth:i,lipHeight:a}=C,o=[];for(let e=0;e<84;e++){let t=e/84*Math.PI,s=n*Math.cos(t),c=Math.sin(t),l=r*n*c-r*n,u=Math.exp(-(((Math.abs(s)-(i+.14))/.12)**2));l+=a*u*Math.min(1,c*3),o.push([s,l])}for(let e=0;e<24;e++){let t=Math.PI+e/24*Math.PI;o.push([n*Math.cos(t),r*n*Math.sin(t)*1.6-r*n])}let s=o.length,c=new Float32Array(120*s*3),l=0;for(let n=0;n<120;n++){let r=n/120*Math.PI*2,i=Math.cos(r)*e,a=Math.sin(r)*t,s=Math.cos(r)/e,u=Math.sin(r)/t,d=Math.hypot(s,u);s/=d,u/=d;for(let[e,t]of o)c[l++]=i+s*e,c[l++]=t,c[l++]=a+u*e}let u=[];for(let e=0;e<120;e++){let t=(e+1)%120;for(let n=0;n<s;n++){let r=(n+1)%s,i=e*s+n,a=t*s+n,o=t*s+r,c=e*s+r;u.push(i,c,a,a,c,o)}}let d=new _d;return d.setAttribute(`position`,new nd(c,3)),d.setIndex(u),d.computeVertexNormals(),d}function c7(e,t,n){let r=new U;e.add(r);let i=Z(n.body),a=Z(n.rim),o=Z(n.bowl,{side:2}),s=Z(n.metal),c=new U,l=s7(),u=new q(l,a);r.add(u),c.add(new q(l.clone(),cx(.05)));let d=n.lipGlow?new K({color:n.lip}):Z(n.lip);for(let e of[-1,1]){let t=[],n=e*(C.halfWidth+.14);for(let e=0;e<160;e++){let r=e/160*Math.PI*2,i=Math.cos(r)/C.A,a=Math.sin(r)/C.B,o=Math.hypot(i,a);i/=o,a/=o;let s=C.flatten*(Math.sqrt(C.tube*C.tube-n*n)-C.tube);t.push(new H(Math.cos(r)*C.A+i*n,s+.06,Math.sin(r)*C.B+a*n))}let r=new d_(new nh(t,!0),200,.15,8,!0);c.add(Q(r,d,.025))}let f=[];for(let e=0;e<=28;e++){let t=-.45+(C.waterY-1.2+.45)*(e/28);f.push(new V(re(t),t))}let p=new q(new i_(f,96),o);p.scale.set(te,1,ne),c.add(p);let m=C.A+C.tube*.85,h=C.B+C.tube*.85,g=new q(new i_(new fh([[1,-.5],[.96,-1.5],[.86,-2.8],[.66,-4],[.5,-5.4],[.44,-7],[.47,-8.4],[.53,C.floorY]].map(([e,t])=>new V(e,t))).getPoints(40),96),Z(n.body,{side:2}));g.scale.set(m,1,h),c.add(g);let _=-(C.A+C.tube*.55),v=i7+3.2,y=new q(o7(v-.2,_,-4.2,4.2,-2.4,-.35,1.2),i);y.add(new q(y.geometry,cx(.04))),c.add(y);let b=new q(o7(v-.2,_-1.6,-2.8,2.8,C.floorY,-2.3,1),i);b.add(new q(b.geometry,cx(.04))),c.add(b);for(let e of[-2.6,2.6]){let t=Q(new J(.32,.32,.9,16),s,.03);t.rotation.x=Math.PI/2,t.position.set(_-.7,-.15,e),c.add(t)}let x=new U,S=new U;r.add(S);let w=new q(o7(i7,v,-5.6,5.6,-.4,6.6,.8),i);w.add(new q(w.geometry,cx(.04))),x.add(w);let T=new q(o7(i7+.05,v+.35,-5.95,5.95,6.5,7.15,.5),Z(new W(n.body).lerp(new W(0xffffff),.25)));T.add(new q(T.geometry,cx(.04))),x.add(T);let E=Q(new J(.7,.7,.3,24),s,.03);E.position.set((i7+v)/2,7.25,2.4),x.add(E);let D=new J(1,1,.35,48);D.rotateZ(Math.PI/2);let O=Q(D,i,.04);O.scale.set(1,5.4,4.6),O.position.set(v+.45,4.6,0),O.rotation.z=.12,x.add(O);let k=ux(512,(e,n)=>{e.clearRect(0,0,n,n),e.save(),e.translate(n/2,n/2),e.rotate(-.06),e.fillStyle=`#ffe14d`,e.strokeStyle=`#1d1424`,e.lineWidth=14,e.beginPath(),e.roundRect(-230,-110,460,220,30),e.fill(),e.stroke(),e.fillStyle=`#1d1424`,e.textAlign=`center`,e.textBaseline=`middle`;let r=t.split(`
`),i=r.length>2?48:58;e.font=`900 ${i}px Trebuchet MS, Arial, sans-serif`,r.forEach((t,n)=>e.fillText(t,0,(n-(r.length-1)/2)*i*1.1,420)),e.restore()}),A=new q(new o_(6,6),new K({map:k,transparent:!0}));A.rotation.set(0,Math.PI/2,0),A.rotateX(-.12),A.position.set(v+.68,4.9,0),S.add(A);let j=new U;n.walls&&x.add(j);let ee=i7+1.4,M=-4.3,ie=Q(new J(.22,.22,5.6,12),s,.02);ie.position.set(ee,-3.2,M),j.add(ie);let ae=Q(new Y(.34,12,10),s,.02);ae.position.set(ee,-6,M),j.add(ae);let oe=Q(new J(.22,.22,ee-i7,12),s,.02);oe.rotation.z=Math.PI/2,oe.position.set((ee+i7)/2,-6,M),j.add(oe);let se=Q(new J(.5,.5,.25,16),Z(0xe85d5d),.02);se.rotation.x=Math.PI/2,se.position.set(i7+.75,-6,M),j.add(se);let ce=new U;ce.position.set(i7+.1,1.5,9);let N=Q(new J(.12,.12,2.2,10),s,.02);N.rotation.x=Math.PI/2,N.position.x=.9,ce.add(N);for(let e of[-1.1,1.1]){let t=Q(new um(1,.25,.25),s,.02);t.position.set(.45,0,e),ce.add(t)}let le=Q(new J(.85,.85,1.9,24),Z(0xffffff),.03);le.rotation.x=Math.PI/2,le.position.x=.9,ce.add(le);let ue=new q(new o_(1.8,2.2),Z(0xffffff,{side:2}));ue.rotation.y=Math.PI/2,ue.position.set(1.74,-1.1,0),ce.add(ue),j.add(ce);let de=ux(256,(e,t)=>{e.fillStyle=`#8ad8ff`,e.fillRect(0,0,t,t),e.fillStyle=`#45d4e6`,e.fillRect(0,t*.68,t,t*.32),e.fillStyle=`#ffe14d`,e.beginPath(),e.ellipse(t*.48,t*.62,t*.24,t*.15,0,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(t*.66,t*.42,t*.12,0,Math.PI*2),e.fill(),e.fillStyle=`#ff8a1f`,e.beginPath(),e.moveTo(t*.76,t*.42),e.lineTo(t*.9,t*.45),e.lineTo(t*.76,t*.48),e.fill(),e.fillStyle=`#1d1424`,e.beginPath(),e.arc(t*.69,t*.39,t*.02,0,Math.PI*2),e.fill()}),fe=Q(new um(.3,5.4,6.6),Z(0xc98a4b),.03);fe.position.set(i7+.15,10,-9),j.add(fe);let pe=new q(new o_(5.6,4.6),new K({map:de}));pe.rotation.y=Math.PI/2,pe.position.set(i7+.32,10,-9),n.walls&&S.add(pe);let me=ux(256,(e,t)=>{let r=e.createRadialGradient(t/2,t/2,4,t/2,t/2,t/2);r.addColorStop(0,n.water.deep),r.addColorStop(.6,n.water.mid),r.addColorStop(1,n.water.edge),e.fillStyle=r,e.fillRect(0,0,t,t),e.strokeStyle=n.water.swirl,e.lineWidth=5;for(let n=0;n<4;n++){e.beginPath();for(let r=0;r<1;r+=.01){let i=Math.PI/2*n+r*Math.PI*2.2,a=8+r*(t/2-12),o=t/2+Math.cos(i)*a,s=t/2+Math.sin(i)*a;r===0?e.moveTo(o,s):e.lineTo(o,s)}e.stroke()}});me.center.set(.5,.5);let he=re(C.waterY)+.01,ge=new C_({map:me,transparent:!0,opacity:.93}),_e=new q(new fm(1,64),ge);_e.rotation.x=-Math.PI/2,_e.scale.set(te*he,ne*he,1),_e.position.y=C.waterY,r.add(_e);let ve=i5(l7());ve.scale.setScalar(1.4),r.add(ve);let ye=i7,be=a7,xe=be-ye;n.walls?(r.add(l5(n,xe,56,(ye+be)/2)),function(e){let t=ux(128,(t,n)=>{t.fillStyle=e.a,t.fillRect(0,0,n,n),t.strokeStyle=e.line,t.lineWidth=4,t.strokeRect(0,0,n,n)});t.wrapS=t.wrapT=br;let n=[],i=(e,t,r,i)=>{let a=new o_(e,40),o=a.attributes.uv;for(let t=0;t<o.count;t++)o.setXY(t,o.getX(t)*e/2.5,o.getY(t)*40/2.5);n.push(a.rotateY(i).translate(t,C.floorY+20,r))};i(56,ye,0,Math.PI/2),i(56,be,0,-Math.PI/2),i(xe,(ye+be)/2,-28,0),i(xe,(ye+be)/2,a7,Math.PI),r.add(new q(x8(n),Z(0xffffff,{map:t})));let a=new q(new um(.4,1.2,56),Z(e.skirt));a.position.set(ye+.2,C.floorY+.6,0),c.add(a)}(n.walls)):r.add(l5(n,140,140,0)),c.add(n7(n.props));let Se=new u_(1,.17,10,48);Se.rotateX(Math.PI/2),Se.scale(1,.25,1);let Ce=new q(Se,Z(n.mat??0xffffff));Ce.scale.set(m*.62,1,h*.7),Ce.position.set(2,C.floorY+.1,0),n.mat!==null&&c.add(Ce),r.add(i5(c));let we=t5(),P=i5(x,we);r.add(P);let Te=[A.material,pe.material],F=1,Ee=new W(n.rim),I=new W(0xc9f2ff),et=.4,L=0;return{update(e,t,n){let r=Math.cos(n-r7),i=r>.5?.12:r>.1?1-(r-.1)/.4*.88:1;F+=(i-F)*(1-Math.exp(-8*e));let a=F>.98;for(let e of[we,pe.material])e.transparent===a&&(e.transparent=!a,e.depthWrite=a,e.needsUpdate=!0);we.opacity=a?1:F;for(let e of Te)e.opacity=we.opacity;P.geometry.setDrawRange(0,a?P.userData.totalCount:P.userData.solidCount),L=Math.max(0,L-e*1.2),et=.4+L*9,me.rotation+=et*e,_e.position.y=C.waterY+Math.sin(t*2)*.03-L*.15;let o=t*.25;ve.position.set(Math.cos(o)*te*he*.55,C.waterY+.15+Math.sin(t*2.4)*.05,Math.sin(o)*ne*he*.55),ve.rotation.y=-o-Math.PI/2+L*t*6,ve.rotation.z=Math.sin(t*1.7)*.08},flush(e=1){L=Math.min(2,L+e)},setSoap(e){a.color.copy(Ee).lerp(I,e)},setDisco(e,t){a.emissive.copy(t).multiplyScalar(.3*e),ge.emissive.copy(t).multiplyScalar(.7*e)},dispose(){r.removeFromParent(),r.traverse(e=>{if(!(e instanceof q))return;e.geometry.dispose();let t=e.material;t!==o5()&&(t.map?.dispose(),t.dispose())})}}}function l7(){let e=new U,t=Q(new Y(.45,16,12),Z(0xffe14d),.03);t.scale.set(1.2,.8,1),e.add(t);let n=Q(new Y(.28,14,10),Z(0xffe14d),.03);n.position.set(.35,.45,0),e.add(n);let r=new q(new pm(.1,.25,8),Z(0xff8a1f));r.rotation.z=-Math.PI/2,r.position.set(.66,.42,0),e.add(r);for(let t of[-.13,.13]){let n=new q(new Y(.045,8,6),new K({color:1905700}));n.position.set(.52,.55,t),e.add(n)}return e}var u7=1905700;function d7(e,t,n,r,i=!1){let a=new U;a.position.set(e,t,n);let o=Q(new Y(r,16,12),Z(0xffffff),.012);o.scale.z=.7,a.add(o);let s=new q(new Y(r*.5,12,10),new K({color:u7}));s.position.set(i?-Math.sign(e)*r*.15:0,-r*.1,r*.55),a.add(s);let c=new q(new Y(r*.16,8,6),new K({color:0xffffff}));return c.position.set(r*.18,r*.15,r*.85),a.add(c),a}function f7(e,t,n,r=.07){let i=new q(new u_(r,.018,6,14,Math.PI),new K({color:u7}));return i.position.set(0,e,t),n&&(i.rotation.z=Math.PI),i}function p7(e,t){let n=new U,r=new q(new J(.022,.022,e,6),new K({color:u7}));return r.position.y=-e/2,n.add(r),t.position.y=-e,n.add(t),n}function m7(e,t){return{handL:e.children[1],handR:t.children[1]}}function h7(){return Q(new Y(.055,10,8),Z(0xffffff),.012)}function g7(e){let t=Q(new Y(.06,10,8),Z(e),.012);return t.scale.set(1,.6,1.6),t.position.z=.03,t}var _7=.16,v7=.1;function y7(e,t,n,r,i,a){for(let o=1;o<8;o++){let s=t+(n-t)*o/8,c=(o+a)%3;e.lineTo(s,r+i*((o%2?-.07:.02)+(c===0?-.03:0)))}e.lineTo(n,r)}function b7(e,t,n,r,i,a=0){let o=new gh;o.moveTo(-t/2,-n/2),i?y7(o,-t/2,t/2,-n/2,-1,a+1):o.lineTo(t/2,-n/2),o.lineTo(t/2,n/2),r?y7(o,t/2,-t/2,n/2,1,a):o.lineTo(-t/2,n/2),o.lineTo(-t/2,-n/2);let s=new e_(o,{depth:_7,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:1});s.translate(0,0,-.08);let c=new U;c.add(lx(s,e,[1+.04/t,1+.04/n,1.3]));let l=new K({color:0xc8c0ac}),u=Math.max(3,Math.round(t/.09));for(let[e,a]of[[!i,-n/2+.06],[!r,n/2-.06]])if(e)for(let e=0;e<u;e++)for(let n of[v7,-.1]){let r=new q(new um(.045,.014,.01),l);r.position.set(-t/2+t*(e+.5)/u,a,n),c.add(r)}let d=new K({color:0xeae4d4});for(let[e,r]of[[-.32,-.2],[.32,-.2],[0,-.3],[-.35,.28],[.35,.28]]){let i=new q(new fm(.025,8),d);i.position.set(e*t,r*n,.097),c.add(i)}return c}function x7(e,t,n=1,r=0){let i=e=>r?Math.sqrt(r*r-e*e)+.005:v7,a=i(0);e.add(d7(-.11*n,t+.06*n,i(.11*n)+.01,.095*n)),e.add(d7(.11*n,t+.06*n,i(.11*n)+.01,.095*n)),e.add(f7(t-.08*n,a,!0,.06*n));let o=new K({color:0xff9db0});for(let s of[-.19,.19]){let c=new q(new fm(.035*n,10),o);c.position.set(s*n,t-.06*n,r?i(s*n)+.004:a-.003),r&&(c.rotation.y=Math.asin(s*n/r)),e.add(c)}}function S7(e,t,n,r,i=0){let a=e=>{let t=Math.max(0,n*.14-e);return i+.11*Math.min(1,t*4)*Math.sin(t*11)},o=new gh;for(let e=0;e<=28;e++){let t=n/2-n*e/28;e?o.lineTo(-a(t)-r/2,t):o.moveTo(-a(t)-r/2,t)}for(let e=28;e>=0;e--){let t=n/2-n*e/28;o.lineTo(-a(t)+r/2,t)}let s=new e_(o,{depth:t,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1});return s.translate(0,0,-t/2),s.rotateY(Math.PI/2),Q(s,e,.02)}function C7(e,t,n,r=!0){let i=new U,a=t*.34,o=.05,s=[[.001,-n/2],[t-o,-n/2],[t-o*.3,-n/2+o*.3],[t,-n/2+o],[t,n/2-o],[t-o*.3,n/2-o*.3],[t-o,n/2],[a,n/2]].map(([e,t])=>new V(e,t));i.add(Q(new i_(s,28),e,.024));let c=new q(new fm(a,20),new K({color:5913896}));c.rotation.x=-Math.PI/2,c.position.y=n/2+.004,i.add(c);let l=Q(new u_(a,.028,8,24),Z(0xc99a6b),.012);l.rotation.x=Math.PI/2,l.position.y=n/2+.01,i.add(l);let u=new K({color:0xd8d0bd});for(let e of[.55,.75]){let r=new q(new u_(t*e,.007,4,28),u);r.rotation.x=Math.PI/2,r.position.y=n/2+.002,i.add(r)}if(!r)return i;let d=b7(e,t*1.25,n*.75,!1,!0,1);return d.scale.z=.35,d.position.set(0,-n*.12,-t-.05),d.rotation.x=.28,i.add(d),i}function w7(e,t,n,r){let i=Q(new J(e+.012,e+.012,t,28,1,!0),Z(r,{side:2}),.01);return i.position.y=n,i}function T7(e,t){let n=new U;for(let r of[-1,1]){let i=Q(new Y(.1*t,12,10),Z(e),.014);i.scale.set(1.25,.8,.55),i.position.x=r*.12*t,i.rotation.z=r*.35,n.add(i)}return n.add(Q(new Y(.055*t,10,8),Z(e),.014)),n}function E7(e){let t=new U,n=Z(0xffc21a,{side:2});t.add(Q(new J(e,e*.92,.14,24,1,!0),n,.014));for(let r=0;r<6;r++){let i=r/6*Math.PI*2,a=Q(new pm(e*.36,.2,4),n,.014);a.position.set(Math.sin(i)*e,.15,Math.cos(i)*e),t.add(a);let o=Q(new Y(.035,8,6),Z(r%2?1689832:0xff3d6e),.01);o.position.set(Math.sin(i)*(e+.01),0,Math.cos(i)*(e+.01)),t.add(o)}return t}function e9(e=`piece`,t={}){let n=new U,r=new U,i=.2,a=Z(t.print?xx[t.print]:0xfbf8ef),o,s,c=[],l=(e,t,n,r,i,a=0,o=v7)=>{c.push({parent:e,y:t,size:n,top:r,hat:i,front:e=>a?Math.sqrt(a*a-e*e):o})};switch(e){case`scrap`:{o=.46,s=.48;let e=b7(a,o,s,!0,!1,2);e.rotation.z=.06,r.add(e),x7(r,0,.9),l(r,0,.9,s/2-.04,.17);break}case`piece`:o=.56,s=.66,r.add(b7(a,o,s,!0,!1)),x7(r,0),l(r,0,1,s/2-.03,.2);break;case`sheet`:o=.62,s=.8,r.add(b7(a,o,s,!1,!1)),x7(r,.04,1.05),l(r,.04,1.05,s/2,.22);break;case`twoSheets`:{let e=.46;o=e*2,s=.74;for(let t of[-1,1]){let n=new U;n.add(b7(a,e,s,t<0,t>0,+(t>0))),x7(n,.02,.85),l(n,.02,.85,s/2-.02,.17),n.position.x=t*e*.5,n.rotation.y=-t*.18,n.position.z=.02,r.add(n)}break}case`threeSheets`:{o=.58;let e=.42;s=e*3;for(let t=0;t<3;t++){let n=b7(a,o,e,t===2,!1,t);n.position.y=(t-1)*e,n.rotation.z=(t-1)*.03,r.add(n)}x7(r,e,1),l(r,e,1,s/2-.02,.21);break}case`ribbon`:o=.46,s=1.34,r.add(S7(a,o,s,_7)),x7(r,s/2-.27,1),l(r,s/2-.27,1,s/2,.19);break;case`premiumRibbon`:{o=.5,s=1.36;let e=.075;r.add(S7(Z(0x9fe3ff),o,s,e,-.075-.01)),r.add(S7(Z(0xffb3d1),o,s,e,-.005)),r.add(S7(a,o,s,e,e));let n=new U;if(n.position.z=e*1.5-_7/2,x7(n,s/2-.29,1.05),r.add(n),l(n,s/2-.29,1.05,s/2,.2),t.hat)break;let i=T7(0xff5fa2,1.15);i.position.set(.13,s/2+.05,.05),i.rotation.z=-.25,r.add(i);break}case`halfRoll`:o=.72,s=.56,r.add(C7(a,o/2,s)),x7(r,0,1.15,o/2),l(r,0,1.15,s/2,.27,o/2);break;case`roll`:o=.78,s=.86,r.add(C7(a,o/2,s)),r.add(w7(o/2,.1,-s*.3,8378623)),x7(r,.12,1.25,o/2),l(r,.12,1.25,s/2,.3,o/2);break;case`megaRoll`:o=1.02,s=.92,r.add(C7(a,o/2,s)),r.add(w7(o/2,.2,-s*.28,0xff5b6e)),r.add(w7(o/2+.004,.05,-s*.28,0xffe14d)),x7(r,.16,1.45,o/2),l(r,.16,1.45,s/2,.36,o/2);break;case`emperor`:{if(o=.96,s=.98,r.add(C7(a,o/2,s,!1)),r.add(w7(o/2,.09,-s*.36,0xffc21a)),x7(r,.1,1.4,o/2),l(r,.1,1.4,s/2,.36,o/2),!t.hat){let e=E7(.26);e.position.y=s/2+.09,r.add(e)}let e=Q(new J(o/2+.03,o/2+.2,s*.92,20,1,!0,Math.PI*.62,Math.PI*.76),Z(0xd6263f,{side:2}),.016);e.position.y=-.02,r.add(e);let n=Q(new u_(o/2+.03,.055,8,20,Math.PI*.8),Z(0xffffff),.014);n.rotation.x=Math.PI/2,n.rotation.z=Math.PI*1.1,n.position.y=s*.42,r.add(n)}}t.print&&Cx(t.print,r,a,c);for(let e of c)t.hat&&e.parent.add(px(t.hat,e)),t.face&&e.parent.add(gx(t.face,e));let u=i+s/2;r.position.y=u,n.add(r);let d=e===`threeSheets`||e===`ribbon`||e===`premiumRibbon`?u+s*.2:u-.02,f=p7(.24,h7());f.position.set(-o/2-.01,d,0),f.rotation.z=-.35;let p=p7(.24,h7());p.position.set(o/2+.01,d,0),p.rotation.z=.35,n.add(f,p);let m=p7(i,g7(0xff4d5e));m.position.set(-.11,i,0);let h=p7(i,g7(0xff4d5e));return h.position.set(.11,i,0),n.add(m,h),{group:n,body:r,armL:f,armR:p,legL:m,legR:h,...m7(f,p),flashMats:[a],bodyY:u,labelY:u+s/2+(e===`emperor`?.55:.25)}}function t9(e,t,n,r){let i=e.attributes.position,a=new H;for(let e=0;e<=n;e++){let o=e/n,s=t.getPointAt(o),c=Math.sin(Math.PI*(.06+.88*o))**.55;for(let t=0;t<=r;t++){let n=e*(r+1)+t;a.fromBufferAttribute(i,n).sub(s).multiplyScalar(c).add(s),i.setXYZ(n,a.x,a.y,a.z)}}e.computeVertexNormals()}var n9=null,r9=null,i9=Z(0xfbf8ef);i9.side=2;var a9=new yp({color:1905700});function o9(){if(!n9){let e=[0,0,.36],t=[0,0,-.24],n=[-.3,.05,-.26],r=[.3,.05,-.26],i=[0,-.09,-.2];(n9=new _d).setAttribute(`position`,new G([...e,...t,...n,...e,...r,...t,...e,...t,...i],3)),n9.computeVertexNormals(),r9=new ym(n9)}let e=new U;return e.add(new q(n9,i9)),e.add(new im(r9,a9)),e}function s9(){let e=new U,t=Z(0xffd93b);for(let n=0;n<4;n++){let r=n/4*Math.PI*2+.3,i=Q(new Y(1,10,8),t,.02);i.scale.set(.08,.025,.24),i.position.set(Math.sin(r)*.16,.02,Math.cos(r)*.16),i.rotation.y=r,e.add(i)}let n=new q(new Y(.07,8,6),Z(0xe8c23a));return n.scale.y=.6,e.add(n),e}function c9(e,t){let n=new U;e.position.y=t.bodyY,n.add(e);let r=t.armLen??.24,i=p7(r,h7());i.position.set(-t.armX,t.armY,0),i.rotation.z=-.35;let a=p7(r,h7());a.position.set(t.armX,t.armY,0),a.rotation.z=.35;let o=p7(t.legH,g7(t.shoe));o.position.set(-t.legX,t.legH,0);let s=p7(t.legH,g7(t.shoe));return s.position.set(t.legX,t.legH,0),n.add(i,a,o,s),{group:n,body:e,armL:i,armR:a,legL:o,legR:s,...m7(i,a),flashMats:t.flashMats,bodyY:t.bodyY,labelY:t.labelY}}function l9(e,t,n,r,i=.11){let a=new K({color:u7});for(let o of[-1,1]){let s=new q(new um(i,.026,.03),a);s.position.set(o*r,t,n),s.rotation.z=o*.45,e.add(s)}}function u9(){let e=new U,t=Z(3817301),n=Q(new J(.4,.3,.55,18),t,.025);n.position.y=.3,e.add(n);let r=Z(0xd8dee8),i=Q(new J(.42,.42,.07,18),r,.015);i.position.y=.6,e.add(i);let a=Q(new u_(.12,.035,8,16),r,.012);a.position.y=.82,e.add(a);for(let t=0;t<3;t++){let n=new q(new u_(.045,.015,6,10),r);n.position.set(0,.66+t*.06,0),n.rotation.y=t%2?Math.PI/2:0,e.add(n)}return e.add(d7(-.12,.4,.33,.08,!0)),e.add(d7(.12,.4,.33,.08,!0)),l9(e,.5,.37,.12,.12),e.add(f7(.22,.33,!1,.07)),c9(e,{bodyY:.14,armY:.4,armX:.42,legX:.15,legH:.14,shoe:0xffd23f,flashMats:[t],labelY:1.25})}function d9(e=1){let t=new U;t.add(Q(new ix(.42*e,.42*e,.1*e,2,.05*e),Z(0xb8702f),.018));for(let n of[-1,1]){let r=new q(new ix(.33*e,.33*e,.02,1,.01),Z(0xf6cf86));r.position.z=n*.05*e,t.add(r)}return t}function f9(){return d9(1.7)}var p9={plain:[0xffffff,5223423,9166926],glasses:[0xffffff,5223423,9166926],dj:[0xffffff,5223423,9166926],mama:[0xffe3ef,0xff5fa2,0xa6e86a],giant:[0xe8d9c0,9067051,0xff8a4a],opera:[0xffffff,0xd6263f,0xffc9a0],twins:[0xffffff,0xffc62e,6277375],cyber:[0xaebbd0,1700095,9412863],ghost:[0xe6ecff,0xb9a6ff,0xdfe6ff],emperor:[0xffc62e,0xd6263f,9166926]};function m9(e=`plain`,t=0){let n=new U,[r,i,a]=t?[0xffffff,0xff5fd2,0xffa64a]:p9[e],o=e===`glasses`||e===`dj`||e===`emperor`,s=Z(r),c=Q(new J(.3,.38,.35,18),s,.025);c.position.y=.18,n.add(c);let l=Q(new J(.72,.42,.5,22),s,.03);l.position.y=.6,n.add(l);let u=Z(i),d=Q(new u_(.66,.08,10,26),u,.02);d.rotation.x=Math.PI/2,d.position.y=.87,n.add(d);let f=Q(new um(1,.85,.34),s,.03);f.position.set(0,1.2,-.62),n.add(f);let p=Q(new um(1.08,.1,.42),s,.02);p.position.set(0,1.67,-.62),n.add(p);let m=new q(new um(.2,.06,.06),Z(0xc9d3df));m.position.set(.38,1.45,-.43),n.add(m);let h=new U;h.position.y=1.05;let g=Z(a),_=Q(new Y(.48,22,16),g,.03);_.scale.set(1,1.08,.95),_.position.y=.38,h.add(_);let v=Q(new u_(.1,.03,8,14,Math.PI*1.6),Z(3091018),.01);v.position.set(.05,.92,0),(e===`plain`||e===`glasses`||e===`dj`)&&h.add(v);let y=e===`giant`||e===`emperor`;h.add(d7(-.18,.55,.36,.14,y)),h.add(d7(.18,.55,.36,.14,y));let b=new q(new um(.5,.06,.05),new K({color:u7}));b.position.set(0,.74,.4),e!==`twins`&&e!==`mama`&&e!==`ghost`&&e!==`cyber`&&h.add(b);let x=new U;x.position.set(0,.2,.42);let S=new q(new fm(.16,20),new K({color:3804970}));x.add(S);let C=new q(new fm(.08,14),new K({color:0xff6f91}));C.position.set(0,-.07,.01),x.add(C),x.scale.set(1.3,.5,1),h.add(x);let w;if(o){w=new C_({color:1905700,emissive:0});for(let e of[-.18,.18]){let t=Q(new J(.17,.17,.05,18),w,.02);t.rotation.x=Math.PI/2,t.position.set(e,.55,.47),t.userData.keep=!0,h.add(t)}let e=new q(new um(.1,.04,.04),new K({color:u7}));e.position.set(0,.58,.5),h.add(e)}if(e===`dj`){let e=Z(0xff5fd2),t=Q(new u_(.56,.055,8,24,Math.PI),Z(3091018),.015);t.position.y=.45,h.add(t);for(let t of[-.54,.54]){let n=Q(new J(.2,.2,.15,18),e,.02);n.rotation.z=Math.PI/2,n.position.set(t,.42,0),h.add(n)}}h9(e,t,h,n,e=>w=e),n.add(h);let T=new U,E=new q(new J(.03,.03,.5,8),Z(0xc98a3a));T.add(E);let D=Q(new Y(.13,14,10,0,Math.PI*2,0,Math.PI/2),Z(0xe8333f),.015);D.rotation.x=Math.PI,D.position.y=.27,T.add(D);let O=c9(n,{bodyY:.18,armY:.85,armX:.78,armLen:.3,legX:.2,legH:.18,shoe:i,flashMats:[s,g],labelY:2.4});return T.position.set(0,-.3,.12),T.rotation.x=-.6,O.armR.add(T),O.head=h,O.mouth=x,O.lens=w,O}function h9(e,t,n,r,i){let a=(e,t,n,r,i,a,o=.018)=>{let s=Q(t,Z(n),o);return s.position.set(r,i,a),e.add(s),s};if(e===`mama`){for(let[e,t,r]of[[-.3,.82,.02],[0,.95,.08],[.3,.82,.02],[-.16,.92,-.25],[.16,.92,-.25]])a(n,new J(.12,.12,.28,12),0xff7fc0,e,t,r).rotation.z=Math.PI/2;for(let e of[-1,1])for(let t=0;t<3;t++){let r=new q(new um(.02,.11,.02),new K({color:u7}));r.position.set(e*(.13+t*.07),.7-t*.015,.43-t*.02),r.rotation.z=-e*(.1+t*.3),n.add(r)}let e=Q(new u_(.17,.045,8,20),Z(0xff2f6d),.01);e.position.copy(n.children.find(e=>e instanceof U&&e.position.y===.2).position),e.scale.set(1.25,.75,1),n.add(e);for(let e=0;e<9;e++){let t=e/8*Math.PI;a(r,new Y(.07,10,8),0xffffff,Math.cos(t)*.62,.83-Math.sin(t)*.12,.35+Math.sin(t)*.35,.012)}}else if(e===`giant`){for(let e=0;e<6;e++){let t=-.5+e*.33,r=a(n,new pm(.11,.38,6),0xffe14d,0,.38+Math.cos(t)*.62,-Math.sin(t)*.6+.02);r.rotation.x=-t}for(let e of[-.14,.14])a(n,new pm(.05,.15,6),0xffffff,e,.12,.47,.012);for(let e=0;e<9;e++){let t=e/9*Math.PI*2+.17;a(r,new pm(.08,.24,6),0xd8dee8,Math.cos(t)*.78,.87,Math.sin(t)*.78,.014).quaternion.setFromUnitVectors(new H(0,1,0),new H(Math.cos(t),0,Math.sin(t)))}}else if(e===`opera`){a(n,new Y(.52,20,10,0,Math.PI*2,0,Math.PI/2.3),0xc9d6e6,0,.47,0),a(n,new Y(.07,10,8),0xffc62e,0,1.02,0,.012);for(let e of[-1,1]){a(n,new pm(.11,.42,10),0xfff3d0,e*.55,.95,0).rotation.z=-e*.5;for(let t=0;t<4;t++)a(n,new Y(.12-t*.014,10,8),0xffd23f,e*.52,.42-t*.17,.1,.014);a(n,new Y(.06,8,6),0xd6263f,e*.52,-.22,.1,.012);let t=new q(new u_(.1,.03,6,14,Math.PI*1.2),new K({color:u7}));t.position.set(e*.1,.37,.46),t.rotation.z=e>0?Math.PI:Math.PI*.8,n.add(t);let i=a(r,new pm(.15,.26,4),2761779,e*.13,.72,.72,.014);i.rotation.z=e*Math.PI/2}}else if(e===`twins`){let[e,r]=t?[0xff5fd2,0xffe14d]:[0xffc62e,3832831];a(n,new Y(.5,20,10,0,Math.PI*2,0,Math.PI/2.6),e,0,.45,0),a(n,new J(.26,.28,.05,18),r,0,.83,.38,.014).rotation.x=.1,a(n,new J(.03,.03,.16,8),2761779,0,1.02,0,.01);let i=a(n,new ix(.7,.03,.12,1,.01),r,0,1.1,0,.014);i.rotation.y=.5}else if(e===`cyber`){let e=new C_({color:1905700,emissive:0}),t=Q(new ix(.78,.26,.16,2,.06),e,.02);t.position.set(0,.55,.42),t.userData.keep=!0,n.add(t),i(e);let o=new q(new um(.56,.05,.02),new K({color:0xff2a4a}));o.position.set(0,.55,.52),n.add(o),a(n,new Y(.5,20,10,0,Math.PI*2,0,Math.PI/2.7),8226472,0,.46,-.01),a(n,new J(.02,.02,.35,6),2761779,.2,1.05,0,.01),a(n,new Y(.07,10,8),0xff2a4a,.2,1.24,0,.012);for(let e of[-1,1])a(r,new J(.17,.2,.75,14),0xff4d5e,e*.68,1.15,-.62),a(r,new pm(.17,.28,14),0xffffff,e*.68,1.66,-.62),a(r,new J(.12,.19,.14,14),2761779,e*.68,.72,-.62,.014)}else if(e===`ghost`){let e=a(n,new pm(.44,.75,18),9202687,.06,1.05,-.04);e.rotation.z=-.25,a(n,new u_(.42,.08,8,22),0xffffff,0,.74,0).rotation.x=Math.PI/2,a(n,new Y(.11,10,8),0xffffff,.19,1.45,-.04);for(let e=0;e<12;e++){let t=e/12*Math.PI*2,n=a(r,new dm(.15,.3+e%2*.16,4,10),0xf4f6ff,Math.cos(t)*.66,.6-e%2*.07,Math.sin(t)*.66,.018);n.scale.z=.8}}else if(e===`emperor`){a(n,new J(.42,.38,.22,20),0xffd23f,0,.92,0);for(let e=0;e<7;e++){let t=e/7*Math.PI*2+Math.PI/2;a(n,new pm(.1,.3,6),0xffd23f,Math.cos(t)*.36,1.15,Math.sin(t)*.36,.016),a(n,new Y(.055,8,6),e%2?1689832:0xff2f4d,Math.cos(t)*.42,.92,Math.sin(t)*.42,.01),a(n,new Y(.05,8,6),0xffffff,Math.cos(t)*.36,1.31,Math.sin(t)*.36,.01)}for(let e=0;e<14;e++){let t=e/14*Math.PI*2;a(r,new Y(.17,10,8),0xffffff,Math.cos(t)*.72,.8,Math.sin(t)*.72,.016)}let e=a(r,new ix(1.5,1.45,.08,2,.04),0xb3163a,0,.92,-.88);e.rotation.x=.12}}function g9(){let e=new U;e.add(Q(new J(.17,.17,.5,12),Z(0xffffff),.02));let t=Q(new pm(.17,.3,12),Z(0xff4d5e),.02);t.position.y=.4,e.add(t);for(let t=0;t<3;t++){let n=t/3*Math.PI*2,r=Q(new um(.2,.2,.04),Z(3832831),.014);r.position.set(Math.cos(n)*.2,-.2,Math.sin(n)*.2),r.rotation.y=-n,e.add(r)}return e}var _9=class{constructor(e){r(this,`gl`,void 0),r(this,`scene`,new Cl),r(this,`camera`,new c0(-1,1,1,-1,.1,20)),r(this,`cache`,new Map),r(this,`paper`,new W),this.gl=e,this.scene.add(new b1(0xffffff,0x9ab8d0,1.4));let t=new u0(0xffffff,2.2);t.position.set(2,5,6),this.scene.add(t)}take(e,t,n,r=!1){let i=[e,t.hat,t.face,t.print,n,r].join(),a=this.cache.get(i);if(a)return a;let o=this.draw(e,t,n,r);return this.cache.set(i,o),o}draw(e,t,n,r){let i=this.gl,a=e9(e,t);a.group.rotation.y=-.35,a.armR.rotation.z=2.3,this.scene.add(a.group),this.scene.background=this.paper.set(n);let o=new du().setFromObject(a.group),s=o.getCenter(new H),c=o.getSize(new H),l=Math.max(c.x,c.y)/2+.06;r&&(l=Math.min(l,.62),s.y=o.max.y-l+.03),this.camera.left=this.camera.bottom=-l,this.camera.right=this.camera.top=l,this.camera.position.set(s.x,s.y+.9,s.z+6),this.camera.lookAt(s),this.camera.updateProjectionMatrix();let u=i.getSize(new V),d=Math.floor(Math.min(200,u.x,u.y)),f=Math.floor(d*i.getPixelRatio());i.setViewport(0,0,d,d),i.setScissor(0,0,d,d),i.setScissorTest(!0),i.render(this.scene,this.camera),i.setScissorTest(!1),i.setViewport(0,0,u.x,u.y);let p=document.createElement(`canvas`);return p.width=p.height=200,p.getContext(`2d`).drawImage(i.domElement,0,i.domElement.height-f,f,f,0,0,200,200),a.group.removeFromParent(),a.group.traverse(e=>{e instanceof q&&e.geometry.dispose()}),p.toDataURL()}};function v9(e,t,n){let r=new du().setFromObject(e.body),i=r.max.y-e.body.position.y,a=(r.min.z+r.max.z)/2-e.body.position.z;switch(t){case`tiny`:e.body.add(b9(i,a));break;case`skates`:for(let t of[e.legL,e.legR])t.add(x9(t));break;case`foil`:y9(e.group,0xd3dde8,.82),e.body.add(S9(i,a));break;case`ghost`:y9(e.group,0xb9e6ff,.6);break;case`bomb`:y9(e.body,0xff4a2e,.3),e.body.add(C9(i,a));break;case`love`:e.body.add(T9(i,a));break;case`double`:{let t=n();t.group.scale.setScalar(.5),t.group.position.set(0,i-.04,a),t.legL.rotation.x=t.legR.rotation.x=-1.3,e.flashMats.push(...t.flashMats),e.body.add(t.group),e.labelY+=.5}}return t!==`double`&&t!==`skates`&&t!==`ghost`&&(e.labelY+=.3),e}function y9(e,t,n){let r=new W(t),i=new Set;e.traverse(e=>{if(!(e instanceof q))return;let t=e.material;!i.has(t)&&t instanceof C_&&(i.add(t),t.color.r>.95&&t.color.g>.95&&t.color.b>.95||t.color.lerp(r,n))})}function b9(e,t){let n=new U;n.position.set(0,e-.03,t);let r=Q(new Y(.17,14,8,0,Math.PI*2,0,Math.PI/2),Z(0xff5b6e,{side:2}),.014);n.add(r);let i=Q(new J(.018,.018,.12,6),Z(0xffd23f),.01);i.position.y=.21,n.add(i);for(let e of[-1,1]){let t=Q(new Y(.1,10,6),Z(e<0?5223423:0xffd23f),.012);t.scale.set(1.3,.22,.5),t.position.set(e*.13,.28,0),n.add(t)}return n}function x9(e){let t=new U,n=e.children[e.children.length-1];t.position.set(0,n.position.y-.02,.03);let r=Q(new Y(.095,12,8),Z(0xff5fd2),.014);r.scale.set(.95,.75,1.5),t.add(r);for(let[e,n]of[[-.05,-.09],[.05,-.09],[-.05,.1],[.05,.1]]){let r=Q(new J(.045,.045,.04,10),Z(0xffe14d),.012);r.rotation.z=Math.PI/2,r.position.set(e,-.06,n),t.add(r)}return t}function S9(e,t){let n=new U;n.position.set(0,e-.05,t);let r=Z(0xeaf2fa,{side:2}),i=Q(new pm(.2,.36,7,3),r,.016),a=i.geometry.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getY(e),r=1+.22*Math.sin(t*37+n*51+a.getZ(e)*43);a.setX(e,t*r),a.setZ(e,a.getZ(e)*r)}i.geometry.computeVertexNormals(),i.position.y=.17,i.rotation.z=.16,n.add(i);let o=Q(new u_(.2,.035,6,9),Z(0xb4c3d3),.014);return o.rotation.x=Math.PI/2,n.add(o),n}function C9(e,t){let n=new U;n.position.set(0,e-.02,t);let r=Q(new J(.085,.1,.09,12),Z(4866904),.014);r.position.y=.03,n.add(r);let i=new nh([new H(0,.05,0),new H(.02,.18,0),new H(.1,.26,0),new H(.19,.25,0)]);n.add(Q(new d_(i,10,.026,6),Z(0xe8d3a8),.012));let a=Q(new Y(.05,10,8),Z(0xffb21a),.012);return a.position.set(.2,.25,0),n.add(a),n}function w9(e){let t=new gh;t.moveTo(0,-1),t.bezierCurveTo(-.5,-.5,-1.05,-.1,-1.05,.4),t.bezierCurveTo(-1.05,1,-.25,1.1,0,.5),t.bezierCurveTo(.25,1.1,1.05,1,1.05,.4),t.bezierCurveTo(1.05,-.1,.5,-.5,0,-1);let n=new e_(t,{depth:.45,bevelEnabled:!0,bevelThickness:.15,bevelSize:.12,bevelSegments:2,curveSegments:8});return n.translate(0,0,-.22),n.scale(e,e,e),Q(n,Z(0xff3d7f),.016)}function T9(e,t){let n=new U;n.position.set(0,e-.03,t);for(let e of[-1,1]){let t=new q(new J(.018,.018,.26,6),new K({color:1905700}));t.position.set(e*.1,.11,0),t.rotation.z=-e*.4,n.add(t);let r=w9(.115);r.position.set(e*.17,.3,0),r.rotation.z=-e*.25,n.add(r)}return n}function E9(e){var t=[e.group,e.body,e.armL,e.armR,e.legL,e.legR,e.handL,e.handR];let n=(e.head&&t.push(e.head),e.mouth&&t.push(e.mouth),e.cones&&t.push(...e.cones),t),r=n5(e.group,n,e.flashMats);return r5(e.group,r.kept),{parts:e,baked:r,joints:n,parent:n.map(e=>{let t=e.parent;for(;t&&!n.includes(t);)t=t.parent;return t?n.indexOf(t):-1})}}function eS(e){let t=e.joints.map(e=>{let t=new Ef;return t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t});t.forEach((n,r)=>{r&&t[e.parent[r]].add(n)});let n=t5(),r=new Tf(e.baked.geometry,n);r.frustumCulled=!1,r.bind(new rp(t,t.map(()=>new hc)),new hc),t[0].add(r);for(let n of e.baked.kept){let e=n.mesh.clone(!1);n.matrix.decompose(e.position,e.quaternion,e.scale),t[n.joint].add(e)}let i=n=>n?t[e.joints.indexOf(n)]:void 0,a=e.parts;return{group:i(a.group),body:i(a.body),armL:i(a.armL),armR:i(a.armR),legL:i(a.legL),legR:i(a.legR),handL:i(a.handL),handR:i(a.handR),head:i(a.head),mouth:i(a.mouth),cones:a.cones?.map(e=>i(e)),lens:a.lens,bodyY:a.bodyY,labelY:a.labelY,material:n}}var tS=class{constructor(){r(this,`templates`,new Map),r(this,`spare`,new Map)}take(e,t){let n=this.spare.get(e)?.pop();if(n)return n;let r=this.templates.get(e);return r||this.templates.set(e,r=E9(t())),eS(r)}give(e,t){t.group.removeFromParent();let n=this.spare.get(e);n?n.push(t):this.spare.set(e,[t])}},nS={player:()=>e9(),banana:function(){let e=new U,t=new U,n=.2,r=new nh([new H(.1,0,0),new H(-.05,.32,0),new H(-.04,.68,0),new H(.1,.98,0),new H(.24,1.12,0)]),i=new d_(r,24,.21,12,!1);t9(i,r,24,12);let a=Z(0xffd93b);t.add(Q(i,a,.025));let o=Z(5913114),s=new q(new Y(.05,8,6),o);s.position.copy(r.getPointAt(0)),t.add(s);let c=Q(new J(.04,.05,.14,8),o,.015),l=r.getPointAt(1);c.position.set(l.x+.04,l.y+.03,0),c.rotation.z=-.8,t.add(c);let u=new K({color:9069600});for(let[e,n]of[[.08,.35],[-.12,.82],[.12,.6]]){let r=new q(new fm(.025,8),u);r.position.set(e,n,.17),t.add(r)}t.add(d7(-.08,.66,.13,.08,!0)),t.add(d7(.08,.66,.13,.08,!0));let d=new K({color:u7});for(let e of[-1,1]){let n=new q(new um(.12,.028,.03),d);n.position.set(e*.08,.77,.19),n.rotation.z=e*.45,t.add(n)}t.add(f7(.47,.18,!1,.05));let f=n;t.position.y=f,e.add(t);let p=p7(.26,h7());p.position.set(-.2,.7,0),p.rotation.z=-.4;let m=p7(.26,h7());m.position.set(.18,.7,0),m.rotation.z=.4,e.add(p,m);let h=p7(n,g7(3832831));h.position.set(-.1,.22,0);let g=p7(n,g7(3832831));return g.position.set(.12,.22,0),e.add(h,g),{group:e,body:t,armL:p,armR:m,legL:h,legR:g,...m7(p,m),flashMats:[a],bodyY:f,labelY:1.6}},match:function(){let e=new U,t=Z(0xf0cf8a);e.add(Q(new J(.075,.075,.95,10),t,.02)),e.children[0].position.y=.475;let n=Z(0xe8333f),r=Q(new Y(.14,14,10),n,.02);return r.scale.set(1,1.35,1),r.position.y=1,e.add(r),e.add(d7(-.07,.68,.07,.065,!0)),e.add(d7(.07,.68,.07,.065,!0)),l9(e,.77,.11,.07,.08),e.add(f7(.52,.08,!1,.035)),c9(e,{bodyY:.18,armY:.6,armX:.09,armLen:.22,legX:.05,legH:.18,shoe:3092271,flashMats:[t,n],labelY:1.55})},dumpling:function(){let e=new U,t=Z(0xf6ecd4),n=Q(new Y(.45,20,14),t,.025);n.scale.set(1.05,.7,.85),n.position.y=.32,e.add(n);for(let n=-3;n<=3;n++){let r=Q(new Y(.09,10,8),t,.015);r.scale.set(.8,1.2,.5),r.position.set(n*.1,.62-Math.abs(n)*.03,0),r.rotation.z=-n*.15,e.add(r)}return e.add(d7(-.13,.38,.33,.085,!0)),e.add(d7(.13,.38,.33,.085,!0)),l9(e,.5,.37,.13,.13),e.add(f7(.2,.36,!1,.07)),c9(e,{bodyY:.15,armY:.45,armX:.46,legX:.16,legH:.15,shoe:7031338,flashMats:[t],labelY:1.15})},crumb:function(){let e=new U,t=Z(0xd69a4a),n=Q(new r_(.24,0),t,.02);n.scale.set(1.1,.9,1),n.position.y=.22,e.add(n);let r=new K({color:4860434});for(let[t,n,i]of[[-.14,.34,.14],[.17,.12,.13],[.05,.4,-.12],[-.18,.1,-.08]]){let a=new q(new Y(.045,6,5),r);a.position.set(t,n,i),e.add(a)}return e.add(d7(-.08,.27,.19,.075,!0)),e.add(d7(.08,.27,.19,.075,!0)),l9(e,.37,.23,.08,.09),e.add(f7(.12,.22,!1,.04)),c9(e,{bodyY:.14,armY:.36,armX:.24,armLen:.18,legX:.08,legH:.14,shoe:9059030,flashMats:[t],labelY:.85})},sock:function(){let e=new U,t=Z(0xf4f1ea),n=new d_(new nh([new H(0,.95,0),new H(0,.45,0),new H(0,.16,.02),new H(0,.1,.22),new H(0,.1,.36)]),24,.17,12,!1);e.add(Q(n,t,.02));let r=Q(new J(.19,.19,.14,14,1,!0),Z(0xe8333f),.02);r.position.y=.9,e.add(r);let i=Z(3832831);for(let t of[.62,.74]){let n=new q(new u_(.172,.025,6,20),i);n.rotation.x=Math.PI/2,n.position.y=t,e.add(n)}let a=new q(new Y(.12,10,8),Z(0xe8333f));return a.position.set(0,.12,-.07),e.add(a),e.add(d7(-.07,.5,.15,.07,!0)),e.add(d7(.07,.5,.15,.07,!0)),l9(e,.6,.18,.07,.08),e.add(f7(.36,.17,!1,.04)),c9(e,{bodyY:.1,armY:.6,armX:.19,armLen:.2,legX:.08,legH:.1,shoe:0xe8333f,flashMats:[t],labelY:1.35})},pickle:function(){let e=new U,t=Z(6270522),n=Q(new dm(.2,.5,6,14),t,.02);n.position.y=.45,e.add(n);let r=Z(8376143);for(let t=0;t<9;t++){let n=t*2.1,i=new q(new Y(.035,6,5),r);i.position.set(Math.cos(n)*.2,.25+t%5*.11,Math.sin(n)*.2),e.add(i)}let i=Z(2761779),a=Q(new J(.28,.28,.03,18),i,.015);a.position.y=.88,e.add(a);let o=Q(new J(.15,.17,.3,16),i,.015);o.position.y=1.03,e.add(o);let s=new q(new J(.172,.172,.06,16),Z(0xe8333f));s.position.y=.93,e.add(s);for(let n of[-.08,.08]){e.add(d7(n,.62,.15,.065,!1));let r=new q(new um(.15,.06,.08),t);r.position.set(n,.665,.2),e.add(r)}let c=new q(new um(.09,.018,.02),new K({color:u7}));return c.position.set(.02,.47,.2),c.rotation.z=.15,e.add(c),c9(e,{bodyY:.12,armY:.5,armX:.21,armLen:.18,legX:.08,legH:.12,shoe:2761779,flashMats:[t],labelY:1.45})},rubber:function(){let e=new U,t=Z(0xff6fa8),n=Q(new u_(.3,.075,10,28),t,.02);n.scale.set(1,1.15,1),n.position.y=.4,e.add(n);let r=new U;r.position.set(0,.42,.02),r.add(d7(-.08,.04,.04,.075,!0)),r.add(d7(.08,.04,.04,.075,!0));let i=f7(-.1,.05,!0,.05);return r.add(i),e.add(r),l9(e,.55,.1,.08,.09),c9(e,{bodyY:.14,armY:.5,armX:.36,armLen:.2,legX:.1,legH:.14,shoe:0xffffff,flashMats:[t],labelY:1.25})},roach:function(){let e=new U,t=Z(8014374),n=Q(new Y(.26,16,12),t,.02);n.scale.set(.95,1.35,.8),n.position.y=.42,e.add(n);let r=Z(3096427),i=Q(new J(.24,.27,.4,14,1,!0,Math.PI*.62,Math.PI*1.76),r,.015);i.position.y=.33,e.add(i);let a=new q(new pm(.05,.22,4),Z(0xe8333f));a.rotation.x=Math.PI,a.position.set(0,.38,.22),e.add(a);let o=Q(new Y(.17,14,10),t,.02);o.position.y=.82,e.add(o);for(let t of[-1,1]){let n=new q(new J(.012,.012,.45,5),new K({color:u7}));n.position.set(t*.1,1.1,-.02),n.rotation.z=-t*.5,e.add(n);let r=new q(new Y(.03,6,5),new K({color:u7}));r.position.set(t*.21,1.3,-.02),e.add(r)}return e.add(d7(-.07,.86,.12,.065,!1)),e.add(d7(.07,.86,.12,.065,!1)),e.add(f7(.74,.15,!0,.04)),c9(e,{bodyY:.14,armY:.6,armX:.27,armLen:.22,legX:.09,legH:.14,shoe:1905700,flashMats:[t],labelY:1.6})},qtip:function(){let e=new U,t=Z(0xf2f6ff),n=Z(0xffffff),r=Q(new J(.05,.05,.75,8),t,.015);r.position.y=.38,e.add(r);let i=Q(new Y(.2,14,10),n,.02);i.scale.set(1,1.3,1),i.position.y=.88,e.add(i),e.add(d7(-.07,.92,.16,.06,!0)),e.add(d7(.07,.92,.16,.06,!0)),l9(e,1,.18,.07,.08),e.add(f7(.8,.18,!1,.035));let a=new U,o=Q(new J(.035,.035,1.3,8),Z(8378623),.015);o.rotation.x=Math.PI/2,a.add(o);for(let e of[-.68,.68]){let t=Q(new Y(.1,12,8),n,.015);t.scale.set(1,1,1.4),t.position.z=e,a.add(t)}return a.position.y=.5,e.add(a),c9(e,{bodyY:.16,armY:.52,armX:.1,armLen:.2,legX:.06,legH:.16,shoe:4172031,flashMats:[t,n],labelY:1.5})},plug:u9,toaster:function(){let e=new U,t=Z(0xc9d6e6),n=Q(new ix(.9,.62,.52,3,.14),t,.022);n.position.y=.36,e.add(n);let r=Q(new ix(.94,.12,.56,2,.05),Z(0xff5b6e),.018);r.position.y=.08,e.add(r);for(let t of[-.11,.11]){let n=new q(new um(.62,.02,.13),new K({color:u7}));n.position.set(0,.672,t),e.add(n);let r=d9();r.position.set(t*.5,.76+(t>0?0:.08),t),r.rotation.z=t,e.add(r)}let i=Q(new ix(.1,.07,.16,2,.03),Z(3817301),.014);return i.position.set(.48,.52,0),e.add(i),e.add(d7(-.15,.42,.25,.095,!0),d7(.15,.42,.25,.095,!0)),l9(e,.55,.29,.15,.14),e.add(f7(.22,.27,!1,.07)),c9(e,{bodyY:.18,armY:.45,armX:.47,legX:.2,legH:.18,shoe:0xff5b6e,flashMats:[t],labelY:1.45})},soap:function(){let e=new U,t=Z(0xff9ad5),n=Q(new ix(.72,.5,.36,4,.17),t,.022);n.position.y=.32,e.add(n);let r=Z(0xf2fbff);for(let[t,n,i,a]of[[-.2,.6,.02,.13],[.02,.66,-.02,.17],[.22,.59,.03,.12],[.32,.5,-.05,.08],[-.34,.48,-.03,.09],[.1,.84,0,.07]]){let o=Q(new Y(a,10,8),r,.014);o.position.set(t,n,i),e.add(o)}return e.add(d7(-.12,.36,.17,.08,!1),d7(.12,.36,.17,.08,!1)),e.add(f7(.22,.19,!0,.06)),c9(e,{bodyY:.12,armY:.4,armX:.37,armLen:.2,legX:.14,legH:.14,shoe:6283519,flashMats:[t],labelY:1.3})},vacuum:function(){let e=new U,t=Z(4870248),n=Q(new J(.52,.56,.3,24),t,.025);n.position.y=.2,e.add(n);let r=Q(new J(.4,.46,.08,24),Z(8226472),.018);r.position.y=.38,e.add(r);let i=Q(new u_(.55,.06,8,20,Math.PI),Z(0xff5b6e),.016);i.rotation.x=Math.PI/2,i.position.y=.12,e.add(i);let a=Q(new Y(.24,16,10,0,Math.PI*2,0,Math.PI/2),Z(0x9fe3ff),.018);a.position.y=.41,e.add(a),e.add(d7(-.1,.56,.17,.085,!0),d7(.1,.56,.17,.085,!0)),l9(e,.67,.2,.1,.11);let o=new q(new fm(.13,16),new K({color:u7}));o.position.set(0,.24,.55),e.add(o);let s=Q(new u_(.14,.035,8,18),Z(0xffe14d),.012);s.position.copy(o.position),e.add(s);let c=new q(new Y(.05,8,6),new K({color:2883434}));return c.position.set(0,.68,-.04),e.add(c),c9(e,{bodyY:.12,armY:.32,armX:.55,armLen:.18,legX:.22,legH:.12,shoe:2761779,flashMats:[t],labelY:1.2})},jelly:function(){let e=new U,t=Z(6283402,{emissive:0}),n=new i_([[.001,.72],[.2,.7],[.32,.6],[.37,.45],[.41,.25],[.47,.1],[.46,.03],[.001,.02]].map(([e,t])=>new V(e,t)).reverse(),32),r=n.attributes.position;for(let e=0;e<r.count;e++){let[t,n,i]=[r.getX(e),r.getY(e),r.getZ(e)],a=1+.07*Math.cos(Math.atan2(i,t)*8)*Math.min(1,(.72-n)*3);r.setXYZ(e,t*a,n,i*a)}n.computeVertexNormals(),e.add(Q(n,t,.022));let i=new q(new Y(.07,8,6),new K({color:0xffffff}));i.scale.set(1.5,.8,.5),i.position.set(-.17,.63,.17),i.rotation.z=.5,e.add(i);let a=Q(new Y(.1,12,8),Z(0xff3d5a),.016);a.position.y=.79,e.add(a),e.add(d7(-.13,.42,.33,.09,!1),d7(.13,.42,.33,.09,!1)),e.add(f7(.27,.46,!0,.08));let o=Q(new J(.54,.4,.07,24),Z(0xffffff),.016);return e.add(o),c9(e,{bodyY:.17,armY:.42,armX:.44,legX:.15,legH:.16,shoe:0xff5fa2,flashMats:[t],labelY:1.35})},ninja:function(){let e=new U,t=Z(0xd9603f),n=Q(new dm(.19,.6,6,16),t,.02);n.position.y=.5,e.add(n);for(let t of[.98,.02]){let n=Q(new Y(.055,8,6),Z(0xb04a30),.012);n.position.y=t,e.add(n)}for(let t of[.24,.33]){let n=new q(new u_(.188,.014,5,18,Math.PI*.8),Z(8007452));n.position.y=t,n.rotation.set(Math.PI/2,0,-.95*Math.PI+Math.PI*1.05),e.add(n)}let r=Z(2761779),i=Q(new J(.215,.215,.2,18),r,.014);i.position.y=.68,e.add(i);for(let t of[-1,1]){let n=Q(new um(.08,.3,.025),r,.012);n.position.set(t*.07,.58,-.27),n.rotation.set(.6,0,t*.35),e.add(n)}e.add(d7(-.08,.69,.17,.068,!0),d7(.08,.69,.17,.068,!0));let a=Q(new J(.02,.02,1.05,6),Z(0xd8dee8),.012);a.position.set(0,.6,-.23),a.rotation.z=.7,e.add(a);let o=Q(new Y(.055,8,6),Z(0xffe14d),.012);return o.position.set(-.35,1,-.23),e.add(o),c9(e,{bodyY:.16,armY:.6,armX:.2,armLen:.22,legX:.08,legH:.18,shoe:2761779,flashMats:[t],labelY:1.5})},cactus:function(){let e=new U,t=Z(4173402),n=Q(new dm(.24,.5,6,16),t,.022);n.position.y=.5,e.add(n);for(let n of[-1,1]){let r=Q(new dm(.09,.16,4,10),t,.018);r.position.set(n*.32,.66+n*.06,-.02),e.add(r);let i=Q(new Y(.09,10,8),t,.018);i.position.set(n*.26,.56+n*.06,-.02),e.add(i)}let r=new pm(.018,.12,4),i=new K({color:0xfff6d8}),a=new H(0,1,0);for(let t=0;t<26;t++){let n=t*2.4,o=.2+t/26*.62;if(Math.sin(n)>.72&&o>.36)continue;let s=new q(r,i),c=new H(Math.cos(n),.25,Math.sin(n)).normalize();s.position.set(Math.cos(n)*.27,o,Math.sin(n)*.27),s.quaternion.setFromUnitVectors(a,c),e.add(s)}for(let t=0;t<5;t++){let n=t/5*Math.PI*2,r=Q(new Y(.075,8,6),Z(0xff7fc0),.012);r.position.set(.05+Math.cos(n)*.08,1,Math.sin(n)*.08),e.add(r)}let o=Q(new Y(.055,8,6),Z(0xffe14d),.01);return o.position.set(.05,1.05,0),e.add(o),e.add(d7(-.09,.62,.2,.08,!1),d7(.09,.62,.2,.08,!1)),e.add(f7(.48,.23,!0,.07)),c9(e,{bodyY:.14,armY:.5,armX:.24,armLen:.3,legX:.1,legH:.16,shoe:0xc9653a,flashMats:[t],labelY:1.6})},microwave:function(){let e=new U,t=Z(0xf4f1e6),n=Q(new ix(1,.66,.56,2,.08),t,.024);n.position.y=.36,e.add(n);let r=new q(new ix(.64,.46,.04,2,.015),Z(3093840));r.position.set(-.13,.36,.275),e.add(r);let i=new q(new um(.2,.46,.03),Z(0xb9c0cf));i.position.set(.35,.36,.275),e.add(i);let a=new q(new um(.15,.09,.02),new K({color:2883434}));a.position.set(.35,.51,.295),e.add(a);for(let t=0;t<6;t++){let n=new q(new um(.05,.05,.02),new K({color:t===5?0xff4d5e:u7}));n.position.set(.315+t%2*.075,.38-Math.floor(t/2)*.09,.295),e.add(n)}e.add(d7(-.25,.42,.29,.085,!0),d7(-.02,.42,.29,.085,!0));let o=new q(new ix(.3,.09,.03,1,.01),new K({color:0xffffff}));o.position.set(-.135,.24,.3),e.add(o);for(let t=-1;t<=1;t++){let n=new q(new um(.014,.09,.034),new K({color:u7}));n.position.set(-.135+t*.075,.24,.3),e.add(n)}return c9(e,{bodyY:.18,armY:.42,armX:.52,legX:.24,legH:.18,shoe:3817301,flashMats:[t],labelY:1.35})},melon:function(){let e=new U,t=Z(5226327),n=Q(new Y(.52,24,16),t,.025);n.position.y=.5,e.add(n);let r=Z(2062906);for(let t=0;t<8;t++){let n=(t+.5)/8*Math.PI,i=new q(new u_(.515,.03,5,30),r);i.position.y=.5,i.rotation.y=n,e.add(i)}let i=Q(new J(.53,.47,.16,24),Z(0xffffff),.018);i.position.y=.26,e.add(i);let a=Q(new ix(.2,.26,.05,2,.02),Z(0xff4d5e),.016);a.position.set(0,.17,.52),e.add(a);let o=Z(2761779),s=Q(new Y(.2,14,8,0,Math.PI*2,0,Math.PI/2),o,.016);s.position.y=.95,e.add(s);let c=Q(new Y(.09,10,8),o,.016);return c.position.set(0,1.18,-.03),e.add(c),e.add(d7(-.16,.66,.43,.1,!0),d7(.16,.66,.43,.1,!0)),l9(e,.79,.45,.16,.15),e.add(f7(.45,.53,!1,.08)),c9(e,{bodyY:.14,armY:.6,armX:.52,armLen:.26,legX:.2,legH:.16,shoe:0xf6cf9a,flashMats:[t],labelY:1.7})},melonHalf:function(){let e=new U,t=Z(3119685),n=Q(new Y(.38,20,12,0,Math.PI*2,0,Math.PI/2),t,.022);n.rotation.x=-Math.PI/2,n.position.set(0,.4,.05),e.add(n);let r=Q(new J(.38,.38,.03,26),Z(0xe9ffd9),.018);r.rotation.x=Math.PI/2,r.position.set(0,.4,.05),e.add(r);let i=Z(0xff4d5e),a=new q(new J(.33,.33,.04,26),i);a.rotation.x=Math.PI/2,a.position.set(0,.4,.06),e.add(a);for(let t=0;t<7;t++){let n=-.3+t/7*Math.PI*2,r=new q(new Y(.026,6,5),new K({color:u7}));r.scale.set(.8,1.3,.5),r.position.set(Math.cos(n)*.26,.4+Math.sin(n)*.26,.085),e.add(r)}return e.add(d7(-.1,.46,.08,.08,!0),d7(.1,.46,.08,.08,!0)),l9(e,.57,.12,.1,.1),e.add(f7(.28,.09,!1,.055)),c9(e,{bodyY:.14,armY:.5,armX:.38,armLen:.2,legX:.12,legH:.18,shoe:0xf6cf9a,flashMats:[t,i],labelY:1.3})},boss:()=>m9(),potty:function(){let e=new U,t=Z(0xffc9e0),n=Q(new J(.33,.22,.34,18),t,.02);n.position.y=.2,e.add(n);let r=Q(new u_(.31,.05,8,20),Z(0xff5fa2),.014);r.rotation.x=Math.PI/2,r.position.y=.38,e.add(r);let i=Z(0xa6e86a),a=Q(new Y(.27,18,12),i,.02);a.position.y=.6,e.add(a);let o=Q(new u_(.06,.02,6,12,Math.PI*1.6),Z(3091018),.008);o.position.set(.02,.92,0),e.add(o),e.add(d7(-.1,.67,.21,.085,!1),d7(.1,.67,.21,.085,!1));let s=Q(new J(.1,.1,.03,14),Z(4174079),.012);s.rotation.x=Math.PI/2,s.position.set(0,.5,.27),e.add(s);let c=Q(new u_(.05,.016,6,14),Z(0xffe14d),.008);return c.position.set(0,.47,.31),e.add(c),c9(e,{bodyY:.12,armY:.35,armX:.34,armLen:.16,legX:.11,legH:.12,shoe:0xff5fa2,flashMats:[t,i],labelY:1.25})},speaker:function(){let e=new U,t=Z(6963158),n=lx(new um(.8,1.15,.6),t,[1.07,1.05,1.09]);n.position.y=.6,e.add(n);let r=[];for(let[t,n]of[[.38,.29],[.88,.18]]){let i=new U,a=new q(new u_(n,.045,8,22),Z(0xffe14d)),o=new q(new fm(n,22),new K({color:u7})),s=new q(new Y(n*.42,12,8),Z(0xff5fd2));i.add(a,o,s),i.position.set(0,t,.32),r.push(i),e.add(i)}let i=c9(e,{bodyY:.16,armY:.65,armX:.44,armLen:.22,legX:.2,legH:.16,shoe:0xffe14d,flashMats:[t],labelY:1.6});return i.cones=r,i},duckling:function(){let e=new U,t=l7();return t.rotation.y=-Math.PI/2,t.position.y=.36,e.add(t),c9(e,{bodyY:.1,armY:.5,armX:.46,armLen:.14,legX:.18,legH:.12,shoe:0xff8a1f,flashMats:[t.children[0].material],labelY:1.35})}},rS=[0xff0090,58879,0xffe600,2883402,0xff5a00,9181951],iS=1705523,aS=new H(0,1,0),oS=ob.elevationDeg*Math.PI/180,sS=80,cS=64,lS=class{constructor(e,t){r(this,`labels`,void 0),r(this,`scene`,new Cl),r(this,`camera`,new c0(-1,1,1,-1,.1,300)),r(this,`particles`,void 0),r(this,`portraits`,void 0),r(this,`trail`,void 0),r(this,`outfit`,{}),r(this,`toilet`,void 0),r(this,`arena`,void 0),r(this,`gl`,void 0),r(this,`views`,new Map),r(this,`rigs`,new tS),r(this,`peelViews`,new Map),r(this,`planeViews`,new Map),r(this,`planePool`,[]),r(this,`look`,new H),r(this,`camAz`,Math.PI/4),r(this,`ctrlAz`,Math.PI/4),r(this,`lastWorld`,null),r(this,`nrm`,new H),r(this,`qTmp`,new ys),r(this,`frame`,T()),r(this,`duckMesh`,i5(l7())),r(this,`peelMesh`,i5(s9())),r(this,`duckViews`,new Map),r(this,`markerGeo`,new s_(.75,1,28)),r(this,`bosses`,[]),r(this,`bubble`,new q(new Y(1,24,16),new C_({color:0xff9ad5,emissive:5903936,transparent:!0,opacity:.32,depthWrite:!1}))),r(this,`bubbleK`,0),r(this,`laserAim`,new q(new o_(1,1),new K({color:0xff2a4a,transparent:!0,opacity:.5,depthWrite:!1}))),r(this,`laserBeam`,new q(new um(1,1,1),new K({color:0xff4d6d,transparent:!0,opacity:.85}))),r(this,`spitViews`,new Map),r(this,`spitGeo`,new Y(.32,14,10)),r(this,`spitMat`,new C_({color:4182271,emissive:674406})),r(this,`toastMesh`,i5(f9())),r(this,`rocketMesh`,i5(g9())),r(this,`toastMarkerMat`,new K({color:0xff8a1f,transparent:!0,opacity:.85,depthWrite:!1})),r(this,`blastViews`,[]),r(this,`blastMat`,new K({color:0xff3a1f,transparent:!0,opacity:.8,depthWrite:!1})),r(this,`spitMarkerMat`,new K({color:4174079,transparent:!0,opacity:.85,depthWrite:!1})),r(this,`markerMat`,new K({color:0xff3d6e,transparent:!0,opacity:.8,depthWrite:!1})),r(this,`waveMat`,new K({color:0xff2fb0,transparent:!0,opacity:.8,depthWrite:!1})),r(this,`waveViews`,[]),r(this,`guardRing`,new q(this.markerGeo,new K({color:2883434,transparent:!0,opacity:.9,depthWrite:!1}))),r(this,`brush`,void 0),r(this,`brushT`,0),r(this,`brushK`,0),r(this,`disco`,void 0),r(this,`discoK`,0),r(this,`soapK`,0),r(this,`drainPlug`,void 0),r(this,`plugK`,0),r(this,`hemi`,void 0),r(this,`discoColor`,new W),r(this,`sun`,void 0),r(this,`partyLights`,[]),r(this,`sky`,new W),r(this,`tmpColor`,new W),r(this,`punch`,0),r(this,`bossZoom`,1),r(this,`dancing`,!1),r(this,`zoomNow`,1),r(this,`quality`,1),r(this,`shadows`,new fp(new fm(1,20).rotateX(-Math.PI/2),new K({color:0,transparent:!0,opacity:.22,depthWrite:!1}),cS)),r(this,`shadowM`,new hc),r(this,`tmp`,new H),r(this,`shake`,0),r(this,`time`,0),this.labels=t,this.gl=new ab({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.scene.background=this.sky,this.hemi=new b1(0xffffff,0x9ab8d0,1.4),this.scene.add(this.hemi);let n=new u0(0xffffff,2.2);n.position.set(6,14,9),this.scene.add(n),this.sun=n;for(let e=0;e<3;e++){let t=new s0(rS[e],0,14,1.2);this.partyLights.push(t),this.scene.add(t)}this.placeCamera(0),this.setArena(oe[0]),this.particles=new b8(this.scene),this.trail=new E8(this.scene),this.portraits=new _9(this.gl),this.brush=fS(),this.brush.root.visible=!1,this.scene.add(this.brush.root),this.shadows.frustumCulled=!1,this.shadows.count=0,this.scene.add(this.shadows),this.drainPlug=i5(u9().group),this.drainPlug.visible=!1,this.scene.add(this.drainPlug),this.disco=pS(),this.disco.visible=!1,this.scene.add(this.disco),this.resize(),window.addEventListener(`resize`,()=>this.resize())}setArena(e){this.arena!==e&&(this.toilet?.dispose(),this.arena=e,this.toilet=c7(this.scene,F(`lid.sign`),e),this.sky.set(e.sky))}setOutfit(e){this.outfit={...e},this.trail.setKind(e.trail??null);for(let[e,t]of this.views)t.kind===`player`&&(this.dropView(t),this.views.delete(e))}get splashColor(){return this.arena.splash}drift(e){let t=this.arena.drift;if(!t||e<=0||Math.random()>e*t.rate)return;let n=Math.random()*Math.PI*2,r=.3+Math.random()*1.3,i=t.grav<0?C.floorY+2+Math.random()*6:3+Math.random()*4,a=t.colors[Math.floor(Math.random()*t.colors.length)];this.particles.burst(Math.cos(n)*r*C.A,i,Math.sin(n)*r*C.B,1,a,{speed:.6,up:.3,size:t.size,life:3,grav:t.grav})}setQuality(e){this.quality=e,this.resize()}resize(){let t=window.innerWidth,n=window.innerHeight;this.gl.setPixelRatio(Math.min(window.devicePixelRatio,e.maxPixelRatio)*this.quality),this.gl.setSize(t,n);let r=t/n,i=Math.max(ob.viewHeightLandscape,ob.viewWidthPortrait/r);this.camera.top=i/2,this.camera.bottom=-i/2,this.camera.left=-i*r/2,this.camera.right=i*r/2,this.camera.updateProjectionMatrix()}groundBasis(){let e={x:-Math.cos(this.ctrlAz),z:-Math.sin(this.ctrlAz)};return{fwd:e,right:{x:-e.z,z:e.x},angle:this.ctrlAz}}followPlayer(e,t){let n=e.player,r=D(n.x,n.z,this.frame),i=Math.abs(r.d)<C.tube*3,a=Math.atan2(n.z,n.x);i&&(this.ctrlAz=Math.atan2(r.nz,r.nx)),e===this.lastWorld?i&&t>0&&(this.camAz=sb(this.camAz+sb(a-this.camAz)*(1-Math.exp(-ob.follow*t)))):(this.lastWorld=e,this.camAz=a),this.punch=Math.max(0,this.punch-t*.9),this.bossZoom+=(this.zoomForBosses(e)-this.bossZoom)*(1-Math.exp(-ob.boss.rate*t));let o=this.bossZoom+this.punch;Math.abs(o-this.zoomNow)>1e-4&&(this.zoomNow=o,this.camera.zoom=o,this.camera.updateProjectionMatrix())}zoomForBosses(e){let t=1;for(let n of e.bosses){let e=n.f;if(e.state!==`active`&&e.state!==`spawning`)continue;let r=e.y+.4+2.9*ob.charScale*e.scale,i=-(e.x*Math.cos(this.camAz)+e.z*Math.sin(this.camAz))*Math.sin(oS)+r*Math.cos(oS);i>0&&(t=Math.min(t,this.camera.top*ob.boss.top/i))}return Math.max(ob.boss.minZoom,t)}placeCamera(e){let t=Math.cos(this.camAz),n=Math.sin(this.camAz),r=C.B*ob.lookShift,i=(Math.random()-.5)*e,a=(Math.random()-.5)*e,o=(Math.random()-.5)*e;this.look.set(t*r+i,-.4+a,n*r+o),this.camera.position.set(this.look.x+t*Math.cos(oS)*sS,this.look.y+Math.sin(oS)*sS,this.look.z+n*Math.cos(oS)*sS),this.camera.lookAt(this.look),this.camera.updateMatrixWorld()}worldToScreen(e,t,n){return this.tmp.set(e,t,n).project(this.camera),{x:(this.tmp.x+1)/2*window.innerWidth,y:(1-this.tmp.y)/2*window.innerHeight}}pxPerUnit(){return window.innerHeight/(this.camera.top-this.camera.bottom)}addShake(e){this.shake=Math.min(.6,this.shake+e)}addPunch(e){this.punch=Math.min(.25,this.punch+e)}syncPlanes(e,t){for(let[t,n]of this.planeViews)e.planes.some(e=>e.id===t)||(n.visible=!1,this.planePool.push(n),this.planeViews.delete(t));for(let n of e.planes){let e=this.planeViews.get(n.id);e||(e=this.planePool.pop()??o9(),e.parent||this.scene.add(e),e.visible=!0,e.scale.setScalar(ob.charScale*1.1),this.planeViews.set(n.id,e));let r=n.px+(n.x-n.px)*t,i=n.pz+(n.z-n.pz)*t;e.position.set(r,n.y+Math.sin(n.age*14)*.06,i),e.rotation.set(-.08,Math.atan2(n.dx,n.dz),Math.sin(n.age*9)*.35,`YXZ`),Math.random()<.5&&this.particles.burst(r-n.dx*.3,n.y,i-n.dz*.3,1,0xffffff,{speed:.2,up:.2,size:.05,life:.25,grav:0})}}swoosh(e,t){let n=t?9:6,r=e.radius+(t?.75:.6),i=t?1.4:1,a=e.y+.55*ob.charScale*e.scale;for(let o=0;o<n;o++){let s=e.facing+(o/(n-1)-.5)*i;this.particles.burst(e.x+Math.cos(s)*r,a,e.z+Math.sin(s)*r,1,0xffffff,{speed:1.2,up:.6,size:t?.11:.08,life:.22,grav:0})}}whipLash(e,t){let n=e.y+.5*ob.charScale*e.scale;for(let r=0;r<2;r++)for(let i=0;i<44;i++){let a=e.facing+i/44*Math.PI*2,o=e.radius+t*(r?.55:.95);this.particles.burst(e.x+Math.cos(a)*o,n+r*.15,e.z+Math.sin(a)*o,1,(i+r)%2?0xffffff:0xff4fb8,{speed:1.5,up:.5,size:.2,life:.45,grav:0})}}squash(e){let t=this.views.get(e);t&&(t.squash=1)}sync(e,t,n){this.time+=n,this.followPlayer(e,n),this.dancing=e.event?.kind===`dance`,this.bosses=e.bosses,this.shake=Math.max(0,this.shake-n*2.5),this.placeCamera(this.shake*this.shake),this.shadows.count=0;let r=new Set;for(let i of e.fighters){if(i.state===`gone`)continue;r.add(i.id);let e=this.views.get(i.id);e&&(e.kind!==i.kind||e.elite!==i.elite)&&(this.dropView(e),e=void 0),e||(e=this.createView(i),this.views.set(i.id,e)),this.updateView(e,i,t,n)}for(let[e,t]of this.views)r.has(e)||(this.dropView(t),this.views.delete(e));this.shadows.instanceMatrix.needsUpdate=!0;let i=new Set;for(let t of e.peels){i.add(t.id);let e=this.peelViews.get(t.id);e||(e=this.peelMesh.clone(),e.position.set(t.x,A(D(t.x,t.z,this.frame).d)+.02,t.z),e.rotation.y=Math.random()*6,this.scene.add(e),this.peelViews.set(t.id,e));let n=Math.min(1,t.age*6);e.scale.setScalar(n),e.visible=t.age<8||Math.floor(this.time*10)%2==0}for(let[e,t]of this.peelViews)i.has(e)||(this.scene.remove(t),this.peelViews.delete(e));this.syncPlanes(e,t),this.syncDucks(e),this.syncBubble(e,n),this.syncGuardRing(e,t),this.syncLaser(e),this.syncSpits(e),this.syncBlasts(e,n),this.syncSpeakers(e),this.syncHazards(e,n),this.toilet.update(n,this.time,this.camAz),this.drift(n),this.particles.update(n);let a=e.player,o=a.state===`active`?Math.min(1,Math.hypot(a.mx+a.vx,a.mz+a.vz)/N.player.speed):0;this.trail.update(n,this.camera,a.x,a.y,a.z,o)}syncLaser(e){this.laserAim.parent||(this.laserAim.rotation.x=-Math.PI/2,this.scene.add(this.laserAim,this.laserBeam));let t=e.boss,n=!!t&&t.phase===`laser`&&t.f.state===`active`&&e.event?.kind!==`dance`;this.laserAim.visible=n&&!t.laserOn,this.laserBeam.visible=n&&t.laserOn;let r=t?this.views.get(t.f.id)?.lens:void 0;if(r&&r.emissive.setRGB(n?.6+Math.sin(this.time*30)*.4:0,0,n?.1:0),!n)return;let i=t.f,a=p.laser,o=Math.atan2(t.laserZ,t.laserX),s=i.x+t.laserX*a.length/2,c=i.z+t.laserZ*a.length/2;if(t.laserOn){let e=i.y+1.9*ob.charScale*i.scale,n=1+Math.sin(this.time*50)*.15;if(this.laserBeam.position.set(s,e*.6,c),this.laserBeam.rotation.set(0,-o,0),this.laserBeam.scale.set(a.length,a.width*.6*n,a.width*n),Math.random()<.6){let n=Math.random()*a.length;this.particles.burst(i.x+t.laserX*n,e*.6,i.z+t.laserZ*n,1,Math.random()<.5?0xff4d6d:0xffe14d,{speed:2,up:2,size:.09,life:.3})}}else{let e=Math.min(1,(t.phaseBeats+t.beatT/wb)/a.windupBeats);this.laserAim.position.set(s,.06,c),this.laserAim.rotation.z=-o,this.laserAim.scale.set(a.length,a.width*(.3+.7*e),1),this.laserAim.material.opacity=.35+.3*Math.abs(Math.sin(this.time*(8+e*20)))}}syncSpeakers(e){let t=e.boss,n=0;if(t&&!t.flushed){let r=p.speakers,i=t.beatT/wb,a=vb(t.beat);for(let t of e.fighters){if(t.kind!==`speaker`||t.state!==`active`)continue;(this.views.get(t.id)?.cones)?.forEach(e=>e.scale.setScalar(1+Math.max(0,1-i*2)*.28));let e=a===0&&bb(t),o=a>0&&a<=r.warnBeats;if(!e&&!o)continue;let s=this.waveView(n++);s.position.set(t.x,e?.5:.06,t.z),s.scale.setScalar(r.radius*(e?.25+.9*Math.min(1,i*1.8):1+Math.sin(this.time*20)*.04)),e&&i>.6&&(s.visible=!1)}}for(let t of e.bosses)if(!(t.flushed||t.f.state!==`active`)){if(t.warn){let e=this.waveView(n++);e.position.set(t.warn.x,.07,t.warn.z),e.scale.setScalar(t.warn.r*Math.min(1,.4+t.warn.t*5)*(1+Math.sin(this.time*24)*.04))}if(t.wave){let e=this.waveView(n++);e.position.set(t.wave.x,.5,t.wave.z),e.scale.setScalar(t.wave.r*(.25+.95*Math.min(1,t.wave.t*3.5))),t.wave.t>.32&&(e.visible=!1)}}for(let e=n;e<this.waveViews.length;e++)this.waveViews[e].visible=!1}waveView(e){let t=this.waveViews[e];return t||(t=new q(this.markerGeo,this.waveMat),t.rotation.x=-Math.PI/2,this.scene.add(t),this.waveViews.push(t)),t.visible=!0,t}syncGuardRing(e,t){let n=this.guardRing;n.parent||(n.rotation.x=-Math.PI/2,this.scene.add(n));let r=e.duckling;if(n.visible=!!r&&r.state===`active`,!r||!n.visible)return;let i=mS(r.wetness/100,0,1);n.position.set(r.px+(r.x-r.px)*t,A(r.rd)+.05,r.pz+(r.z-r.pz)*t),n.scale.setScalar((r.radius+.5)*(1+Math.sin(this.time*(5+i*13))*.08)),n.material.color.setHSL(.38*(1-i),1,.55)}syncBubble(e,t){this.bubble.parent||this.scene.add(this.bubble);let n=e.player,r=e.shieldUp&&n.state!==`gone`?1:0;if(this.bubbleK=r?Math.min(1,this.bubbleK+t*3):0,this.bubble.visible=this.bubbleK>.01&&n.state!==`gone`,!this.bubble.visible)return;let i=this.views.get(n.id),a=i?i.group.position:this.tmp.set(n.x,n.y,n.z),o=(n.radius+.35)*(.6+.4*this.bubbleK)*(1+Math.sin(this.time*6)*.04);this.bubble.position.set(a.x,a.y+o*.8,a.z),this.bubble.scale.set(o,o*1.05,o)}syncSpits(e){let t=new Set;for(let n of e.spits){t.add(n.id);let e=this.spitViews.get(n.id);if(!e){let t=n.kind!==`water`,r=n.kind===`toast`?this.toastMesh.clone():n.kind===`rocket`?this.rocketMesh.clone():new q(this.spitGeo,this.spitMat),i=new q(this.markerGeo,t?this.toastMarkerMat:this.spitMarkerMat);i.rotation.x=-Math.PI/2;let a=D(n.tx,n.tz,this.frame);i.position.set(n.tx,(Math.abs(a.d)<=C.halfWidth+.3?A(a.d):C.waterY)+.05,n.tz),this.scene.add(r,i),e={blob:r,marker:i},this.spitViews.set(n.id,e)}if(e.blob.position.set(n.x,n.y,n.z),n.kind===`toast`)e.blob.rotation.set(this.time*11+n.id,n.id,0);else if(n.kind===`rocket`)e.blob.quaternion.setFromUnitVectors(aS,this.nrm.set(n.vx,n.vy,n.vz).normalize()),this.particles.burst(n.x,n.y,n.z,1,Math.random()<.5?0xff7a1a:0xffd23f,{speed:.5,up:.5,size:.13,life:.3,grav:0});else{let t=1+Math.sin(this.time*30+n.id)*.12;e.blob.scale.set(t,2-t,t)}e.marker.scale.setScalar(dS[n.kind]*(1+Math.sin(this.time*16)*.1))}for(let[e,n]of this.spitViews)t.has(e)||(this.scene.remove(n.blob,n.marker),this.spitViews.delete(e))}syncBlasts(e,t){let n=0;for(let r of e.fighters){if(r.state!==`active`||r.ai.actT<=0&&r.ai.fuseT<=0)continue;let e=r.ai.fuseT>0;if(e||r.kind===`microwave`){let t=this.blastViews[n];t||(t=new q(this.markerGeo,this.blastMat),t.rotation.x=-Math.PI/2,this.scene.add(t),this.blastViews.push(t)),n++;let i=e?1-r.ai.fuseT/c.bomb.fuse:1-r.ai.actT/N.blast.countdown;t.visible=!0,t.position.set(r.x,.08,r.z),t.scale.setScalar((e?c.bomb.radius:N.blast.radius)*r.scale*(1+Math.sin(this.time*(12+i*40))*.05))}else if(r.kind===`vacuum`&&Math.random()<t*60){let e=N.suck,t=r.facing+(Math.random()-.5)*(e.arcDeg*Math.PI/180),n=r.radius+.4+Math.random()*(e.range-1),i=r.y+.5;this.particles.stream(r.x+Math.cos(t)*n,i+(Math.random()-.3)*.6,r.z+Math.sin(t)*n,r.x,i,r.z,.35,0xe6eeff,.09)}}for(let e=n;e<this.blastViews.length;e++)this.blastViews[e].visible=!1}syncDucks(e){let t=new Set;for(let n of e.ducks){t.add(n.id);let e=this.duckViews.get(n.id);if(!e){let t=this.duckMesh.clone();t.scale.setScalar(1.6),t.rotation.y=Math.random()*6;let r=new q(this.markerGeo,this.markerMat);r.rotation.x=-Math.PI/2;let i=A(D(n.x,n.z,this.frame).d);r.position.set(n.x,i+.04,n.z),this.scene.add(t,r),e={duck:t,marker:r},this.duckViews.set(n.id,e)}e.duck.position.set(n.x,n.y,n.z),e.duck.rotation.z=Math.sin(this.time*9+n.id)*.4;let r=1+Math.sin(this.time*18)*.12,i=n.warn>0?.6:1+Math.min(1,-n.vy/25)*.4;e.marker.scale.setScalar(uS*i*r)}for(let[e,n]of this.duckViews)t.has(e)||(this.scene.remove(n.duck,n.marker),this.duckViews.delete(e))}syncHazards(e,t){let n=1-Math.exp(-6*t),r=e.event?.kind,i=e.brush;this.brushK+=(+!!i-this.brushK)*n;let{root:a,head:o}=this.brush;if(a.visible=this.brushK>.02,i&&(this.brushT=i.t),a.visible){let e=k(this.brushT,0),n=D(e.x,e.z,this.frame);a.position.set(e.x,0,e.z),a.rotation.set(0,Math.atan2(-n.nz,n.nx),0),o.rotation.x+=t*14*(i?i.dir:1),a.scale.setScalar(this.brushK)}this.discoK+=(+(r===`dance`)-this.discoK)*n,this.disco.visible=this.discoK>.02;let s=this.discoK;if(this.disco.visible){this.disco.position.y=14-s*5,this.disco.rotation.y+=t*3,this.disco.scale.setScalar(s);let e=Math.floor(this.time*4.5);this.discoColor.set(rS[e%rS.length]),this.hemi.color.set(0xffffff).lerp(this.discoColor,s),this.hemi.groundColor.set(0x9ab8d0).lerp(this.tmpColor.set(rS[(e+2)%rS.length]),s),this.hemi.intensity=1.4+.4*s,this.sun.color.set(0xffffff).lerp(this.tmpColor.set(rS[(e+3)%rS.length]),s),this.sun.intensity=2.2*(1-.45*s),this.gl.domElement.style.filter=`saturate(${(1+.9*s).toFixed(2)}) contrast(${(1+.12*s).toFixed(2)})`;let n=1-(this.time*4.5-e);this.sky.set(this.arena.sky).lerp(this.tmpColor.set(iS),s).lerp(this.discoColor,.35*s*n*n);for(let t=0;t<this.partyLights.length;t++){let n=this.partyLights[t],r=k(this.time*(1.4+t*.3)+t*Math.PI*2/this.partyLights.length,0);n.position.set(r.x,2.5,r.z),n.color.set(rS[(e+t*2)%rS.length]),n.intensity=140*s}if(this.toilet.setDisco(s,this.discoColor),Math.random()<t*60){let e=k(Math.random()*Math.PI*2,(Math.random()-.5)*3);this.particles.burst(e.x,6,e.z,3,rS[Math.floor(Math.random()*rS.length)],{speed:2,up:1.5,size:.13,life:1.3,grav:4})}}else if(s!==0){this.discoK=0,this.hemi.color.set(0xffffff),this.hemi.groundColor.set(0x9ab8d0),this.hemi.intensity=1.4,this.sun.color.set(0xffffff),this.sun.intensity=2.2,this.gl.domElement.style.filter=``,this.sky.set(this.arena.sky);for(let e of this.partyLights)e.intensity=0;this.toilet.setDisco(0,this.discoColor)}if(this.plugK+=(+(e.plugT>0)-this.plugK)*n,this.drainPlug.visible=this.plugK>.02,this.drainPlug.visible&&(this.drainPlug.position.set(0,C.waterY-.3+Math.sin(this.time*3)*.08,0),this.drainPlug.rotation.y+=t*.6,this.drainPlug.rotation.z=Math.sin(this.time*2.2)*.12,this.drainPlug.scale.setScalar(2.4*this.plugK)),e.ultT>0&&t>0){for(let e=0;e<4;e++){let e=k(Math.random()*Math.PI*2,(Math.random()-.5)*3.4);this.particles.burst(e.x,.25,e.z,1,Math.random()<.6?this.arena.splash:0xffffff,{speed:1.5,up:2.5,size:.17,life:.5})}this.addShake(t*2.6)}if(this.soapK+=(+(r===`soap`||e.level.type===`soapDay`)-this.soapK)*n,this.toilet.setSoap(this.soapK),this.soapK>.3&&Math.random()<t*25){let e=k(Math.random()*Math.PI*2,(Math.random()-.5)*3.6);this.particles.burst(e.x,.2,e.z,1,0xe8f8ff,{speed:.3,up:1.6,size:.16,life:1.4,grav:-.5})}}render(){this.gl.render(this.scene,this.camera)}dropView(e){this.rigs.give(e.model,e),e.label?.remove()}createView(e){let t=this.bosses.find(t=>t.f===e),n=t?.def.look??`plain`,r=t?.twin??0,i=yt[Math.max(1,Math.min(yt.length,e.stage))-1].model,[a,o]=e.kind===`boss`?[`boss-${n}${r}`,()=>m9(n,r)]:e.kind===`player`?[`player-${i}-${this.outfit.hat}-${this.outfit.face}-${this.outfit.print}`,()=>e9(i,this.outfit)]:e.elite?this.eliteModel(e.kind,e.elite):[e.kind,nS[e.kind]],s=this.rigs.take(a,o);e.elite===`ghost`&&(s.material.transparent=!0),this.scene.add(s.group);let c=null;return e.kind!==`player`&&e.kind!==`boss`&&e.kind!==`speaker`&&(c=document.createElement(`div`),c.className=`label`,this.labels.appendChild(c)),{...s,kind:e.kind,elite:e.elite,model:a,label:c,labelText:``,squash:0,yaw:Math.PI/2-e.facing,lean:0,roll:0,phase:Math.random()*6,stride:0,prevFwd:0,accel:0,lastY:e.y,vy:0,minVy:0,wasAir:!1}}eliteModel(e,t){let n=nS[e];return[`${e}+${t}`,()=>v9(n(),t,n)]}animateElite(e,t,n,r,i,a){let o=ob.charScale*t.scale;if(t.elite===`ghost`){let n=m8(t)?.22:.92;e.material.opacity+=(n-e.material.opacity)*(1-Math.exp(-a*14))}else if(t.elite===`bomb`&&t.ai.fuseT>0){let t=e.yaw;Math.random()<a*60&&this.particles.burst(n+Math.cos(t)*.2*o,r+(e.labelY-.05)*o,i-Math.sin(t)*.2*o,1,Math.random()<.5?0xffd23f:0xff7a1a,{speed:1.6,up:2,size:.08,life:.3})}else t.elite===`love`&&Math.random()<a*(t.ai.hugging?14:3)&&this.particles.burst(n,r+e.labelY*o*.9,i,1,Math.random()<.5?0xff3d7f:0xff9ad5,{speed:.8,up:1.8,size:.13,life:.7,grav:-1})}animateBoss(e,t,n){let{head:r,mouth:i}=e,a=t.beatT/wb,o=Math.max(0,1-a*2.2);if(i&&i.scale.set(1.3-o*.3,.45+o*1.1,1),r&&t.phase!==`wobble`&&(r.rotation.y=0),r&&(r.position.y=1.05+o*.12,r.rotation.z=Math.sin((t.beat+a)*Math.PI)*.18),t.phase===`aria`){if(i&&i.scale.set(1.1+Math.sin(n*34)*.08,1.9+Math.sin(n*34)*.15,1),r&&(r.position.y=1.2,r.rotation.z=Math.sin(n*34)*.03),e.body.position.x=0,e.body.rotation.x=-.22,e.armL.rotation.z=-1.7+Math.sin(n*5)*.15,e.armR.rotation.z=1.7-Math.sin(n*5)*.15,Math.random()<.3){let t=e.group.position;this.particles.burst(t.x,t.y+2.6,t.z,1,rS[Math.floor(Math.random()*rS.length)],{speed:2,up:2.5,size:.13,life:.8,grav:-1})}}else if(t.phase===`slam`){e.body.position.x=0;let r=t.hopT>=0;e.body.rotation.x=r?-.1:.2,r||(e.group.scale.y*=.82+Math.sin(n*40)*.03),e.armL.rotation.z=r?-2.6:-.9,e.armR.rotation.z=r?2.6:.9}else if(t.phase===`air`){e.body.position.x=0,e.body.rotation.x=.12,e.legL.rotation.x=e.legR.rotation.x=.5+Math.sin(n*9)*.15;let r=e.group.position;if(!t.warn)for(let e of[0xff7a1a,0xffd23f])this.particles.burst(r.x+(Math.random()-.5),r.y+.4,r.z+(Math.random()-.5),1,e,{speed:.6,up:-5,size:.16,life:.3,grav:0})}else if(t.phase===`haunt`)e.body.position.x=Math.sin(n*50)*.05,e.body.rotation.x=-.1,e.armL.rotation.z=-2.5,e.armR.rotation.z=2.5;else if(t.phase===`rest`){if(e.body.position.x=0,e.body.rotation.x=.3+Math.sin(n*9)*.06,r&&(r.position.y=.98+Math.sin(n*9)*.05),Math.random()<.12){let t=e.group.position;this.particles.burst(t.x,t.y+2.4,t.z,1,9429247,{speed:1.5,up:2,size:.1,life:.5})}}else if(t.phase===`babies`)e.body.position.x=Math.sin(n*45)*.05,e.body.rotation.x=0,r&&(r.position.y+=.15*o);else if(t.phase===`windup`)e.body.position.x=Math.sin(n*60)*.06,e.body.rotation.x=-.15;else if(t.phase===`ram`)e.body.position.x=0,e.body.rotation.x=.25,e.legL.rotation.x=Math.sin(n*40)*1.1,e.legR.rotation.x=-Math.sin(n*40)*1.1;else if(t.phase===`wobble`){if(e.body.position.x=0,e.body.rotation.x=0,e.body.rotation.z=Math.sin(n*7)*.35,r&&(r.rotation.y=n*9),e.armL.rotation.z=-2.4+Math.sin(n*12)*.5,e.armR.rotation.z=2.4-Math.sin(n*12)*.5,Math.random()<.25){let t=n*6;this.particles.burst(e.group.position.x+Math.cos(t)*.6,e.group.position.y+2.6,e.group.position.z+Math.sin(t)*.6,1,0xffe14d,{speed:.3,up:.3,size:.12,life:.4,grav:0})}}else e.body.position.x=0,e.body.rotation.x=0,r&&(r.rotation.y=0),e.armR.rotation.z=2.2+o*.3}updateView(e,t,n,r){let i=t.px+(t.x-t.px)*n,a=t.py+(t.y-t.py)*n,o=t.pz+(t.z-t.pz)*n,s=e.group;s.position.set(i,a,o),s.visible=!(t.invuln>0&&t.state===`active`&&Math.floor(this.time*14)%2==1);let l=this.time,u=r>0,d=e=>u?1-Math.exp(-e*r):0,f=t.state===`active`,p=f?t.mx+t.vx:0,m=f?t.mz+t.vz:0,h=Math.hypot(p,m),g=D(i,o,this.frame),_=(f||t.state===`spawning`)&&ee(g.d)===null,v=_?A(g.d):a,y=_?a-v:0;if(u){let t=(a-e.lastY)/r;e.vy+=(t-e.vy)*d(25)}e.lastY=a;let b=t.state===`falling`||t.state===`spawning`||f&&y>.04;b?e.minVy=Math.min(e.minVy,e.vy):e.wasAir&&(e.squash=Math.max(e.squash,Math.min(1,.25-e.minVy*.06)),e.minVy=0),e.wasAir=b;let x=sb(Math.PI/2-t.facing-e.yaw)*(t.state===`sinking`?1:d(14));e.yaw=sb(e.yaw+x);let S=u?x/r:0,C=Math.cos(t.facing),w=Math.sin(t.facing),T=p*C+m*w;if(u){let t=(T-e.prevFwd)/r;e.accel+=(t-e.accel)*d(10)}e.prevFwd=T;let E=f?t.vx*-w+t.vz*C:0,O=f?mS(T*.05+e.accel*.012,-.45,.42):0,k=f?mS(-S*h*.035-E*.05,-.4,.4):0;e.lean+=(O-e.lean)*d(9),e.roll+=(k-e.roll)*d(9);let M=t.attackT>0?1-t.attackT/t.attackDur:-1,te=M<0?0:M<.3?-M/.3*.35:M<.6?(M-.3)/.3:1-(M-.6)/.4,ne=t.kind===`player`&&t.combo===2,re=e.lean+Math.max(0,te)*(ne?.35:.15),ie=t.dashT>0&&f?Math.min(1,t.dashT/N.dash.duration):0;re+=ie*.55;let ae=e.roll,oe=0;if(t.hurtT>0&&f){let e=t.hurtT/t.hurtDur;oe=1-e<.15?(1-e)/.15:e/.85;let n=t.hurtX*C+t.hurtZ*w,r=t.hurtX*w-t.hurtZ*C;re+=n*.7*oe,ae-=r*.6*oe}if(t.state===`down`&&(re=-Math.PI/2),s.rotation.set(re,e.yaw,ae,`YXZ`),_&&f){let e=j(g.d)*.75;this.nrm.set(-e*g.nx,1,-e*g.nz).normalize(),this.qTmp.setFromUnitVectors(aS,this.nrm),s.quaternion.premultiply(this.qTmp)}let se=f&&h>.3;e.phase+=h*r*3.4;let ce=Math.min(1,h/3);e.stride+=((se?ce:0)-e.stride)*d(10);let le=e.phase,ue=e.stride;e.legL.rotation.x=Math.sin(le)*.85*ue,e.legR.rotation.x=-Math.sin(le)*.85*ue,e.body.position.y=e.bodyY+Math.abs(Math.sin(le))*.07*ue+Math.sin(l*3+t.id)*.015*(1-ue),e.body.rotation.set(0,Math.sin(le)*.12*ue,0);let de=mS(-e.accel*.04,-.5,.5);if(e.armL.rotation.x=-Math.sin(le)*.65*ue+Math.sin(l*2+t.id)*.1*(1-ue)+de,e.armR.rotation.x=Math.sin(le)*.65*ue-Math.sin(l*2+t.id)*.1*(1-ue)+de,e.armL.rotation.z=-.35-Math.abs(e.roll)*.6,e.armR.rotation.z=.35+Math.abs(e.roll)*.6,e.armL.scale.y=e.armR.scale.y=1,M>=0){let n=Math.max(0,te),r=Math.max(0,-te)/.35;if(ne){for(let[t,i]of[[e.armL,-1],[e.armR,1]])t.rotation.x=.6*r-1.55*n,t.rotation.z=i*(.35-.3*n),t.scale.y=1+1.3*n;e.body.rotation.y=0,e.body.position.y-=.04*r}else{let i=t.kind===`player`&&t.combo%2==1,a=i?e.armL:e.armR,o=i?-1:1;a.rotation.x=.8*r-1.6*n,a.rotation.z=o*(.35-.55*n),a.scale.y=1+1.6*n,e.body.rotation.y=o*(.35*r-.45*n)}}if(e.handL.scale.y=1/e.armL.scale.y,e.handR.scale.y=1/e.armR.scale.y,t.throwT>0){let n=1-t.throwT/N.plane.throwDuration,r=n<.35?n/.35:1;e.armR.rotation.x=2.5-3.8*r*r,e.armR.rotation.z=.2,e.body.rotation.y=.4-.8*r}if(oe>0&&(e.armL.rotation.z=-.35-1.6*oe,e.armR.rotation.z=.35+1.6*oe,e.armL.rotation.x=e.armR.rotation.x=-.4*oe,e.legL.rotation.x=.5*oe,e.legR.rotation.x=-.3*oe),t.windupT>0&&(e.body.rotation.x=-.35+Math.sin(l*60)*.05,e.armR.rotation.x=2.4,e.armL.rotation.x=2),(t.kind===`cactus`||t.elite===`love`)&&f&&oe===0&&(e.armL.rotation.x=e.armR.rotation.x=-1.35+Math.sin(l*6+t.id)*.12,e.armL.rotation.z=-.75,e.armR.rotation.z=.75),ie>0&&M<0&&(e.armL.rotation.x=e.armR.rotation.x=1.3*ie+.3,e.armL.rotation.z=-.35-.7*ie,e.armR.rotation.z=.35+.7*ie,e.legL.rotation.x=.9*ie,e.legR.rotation.x=.4*ie,e.body.rotation.y=0),ie>0&&u&&Math.random()<r*70&&this.particles.burst(i-C*.3,a+.15,o-w*.3,1,0xffffff,{speed:.6,up:.8,size:.1,life:.3,grav:0}),this.dancing&&f&&t.kind!==`player`){let n=l*9+t.id;e.body.position.y=e.bodyY+Math.abs(Math.sin(n))*.18,e.body.rotation.set(0,Math.sin(n*.5)*.6,Math.sin(n)*.25),e.armL.rotation.set(Math.sin(n)*.3,0,-2.6+Math.sin(n)*.4),e.armR.rotation.set(-Math.sin(n)*.3,0,2.6-Math.cos(n)*.4),e.legL.rotation.x=Math.max(0,Math.sin(n))*.7,e.legR.rotation.x=Math.max(0,-Math.sin(n))*.7}else t.stun>0&&f&&(e.body.rotation.z=Math.sin(l*30)*.25);if(b&&!f?(e.armL.rotation.z=-2.5+Math.sin(l*25)*.4,e.armR.rotation.z=2.5-Math.sin(l*25)*.4,e.legL.rotation.x=Math.sin(l*30)*.9,e.legR.rotation.x=-Math.sin(l*30)*.9,t.state===`falling`&&(e.body.rotation.x=l*9)):b&&(e.armL.rotation.z=-1.6+Math.sin(l*25)*.3,e.armR.rotation.z=1.6-Math.sin(l*25)*.3),e.squash=Math.max(0,e.squash-r*5),t.kind===`jelly`&&f){let n=.05+.16*Math.min(1,e.squash+oe),r=Math.sin(l*(9+16*n)+t.id);e.body.scale.set(1+r*n,1-r*n,1+r*n)}else t.kind===`microwave`&&t.ai.actT>0&&f&&(e.body.rotation.z=Math.sin(l*55)*.07);let fe=b?mS(Math.abs(e.vy)*.022,0,.28):0,pe=(1+.28*e.squash)*(1-fe*.45),me=(1-.38*e.squash)*(1+fe);if(t.state===`sinking`){let e=Math.max(.05,1-t.stateT*.65);pe*=e,me*=e}let he=ob.charScale*t.scale;if(s.scale.set(pe*he,me*(1-.1*ie)*he,pe*(1+.3*ie)*he),t.state===`down`&&(s.position.y=a+.08),t.kind===`boss`&&f){let n=this.bosses.find(e=>e.f===t);n&&(this.animateBoss(e,n,l),e8(n)&&(s.visible=!1))}let ge=t.hitFlash>0?.6:0,_e=t.ai.panicT>0,ve=this.discoK>.02&&t.kind!==`player`,ye=e.material.emissive;if(_e?ye.setRGB(.5+Math.sin(l*40)*.2,.15,0):t.ai.fuseT>0&&f?ye.setRGB(.5+Math.sin(l*(14+26*(1-t.ai.fuseT/c.bomb.fuse)))*.5,.06,0):t.kind===`microwave`&&t.ai.actT>0&&f?ye.setRGB(.55+Math.sin(l*(14+26*(1-t.ai.actT/N.blast.countdown)))*.45,.05,0):ve&&ge===0?ye.set(rS[(Math.floor(l*4.5)+t.id)%rS.length]).multiplyScalar(.45*this.discoK):ye.setRGB(ge,ge*.2,ge*.2),_e&&f){let t=a+1.25*he;this.particles.burst(i,t,o,1,Math.random()<.5?0xff7a1a:0xffd23f,{speed:.6,up:2.5,size:.09,life:.35,grav:-2}),e.armL.rotation.z=-2.6+Math.sin(l*30)*.5,e.armR.rotation.z=2.6-Math.sin(l*30)*.5}if(t.elite&&f&&u&&this.animateElite(e,t,i,a,o,r),_&&this.shadows.count<cS){let e=(t.radius+.12)*Math.max(.4,1-Math.max(0,y)*.15);this.shadowM.makeScale(e,1,e).setPosition(i,v+.02,o),this.shadows.setMatrixAt(this.shadows.count++,this.shadowM)}if(e.label){let n=f||t.state===`spawning`;if(e.label.style.display=n?`block`:`none`,n){let n=this.worldToScreen(i,a+e.labelY*he,o);e.label.style.transform=`translate(${n.x}px, ${n.y}px) translate(-50%, -100%)`;let r=Math.round(t.wetness),s=String(r);if(s!==e.labelText){e.labelText=s;let t=Math.max(0,50-r*.5);e.label.innerHTML=`<span class="pct" style="color:hsl(${t},95%,55%)">${r}%</span>`}}}}},uS=1.7,dS={water:p.spit.radius,toast:N.toast.radius,rocket:p.rocket.radius};function fS(){let e=new U,t=new U,n=Q(new J(.35,.35,3.6,12),Z(3112918),.03);n.rotation.z=Math.PI/2,t.add(n);let r=new pm(.16,.95,5),i=Z(6283519);for(let e=0;e<9;e++)for(let n=0;n<8;n++){let a=n/8*Math.PI*2+e*.4,o=new q(r,i);o.position.set(-1.6+e*.4,Math.cos(a)*.65,Math.sin(a)*.65),o.rotation.x=a-Math.PI/2,t.add(o)}let a=Q(new J(.2,.2,9,10),Z(0xff6fa8),.03);a.position.set(2.4,5,0),a.rotation.z=-.55,e.add(a);let o=Q(new Y(.45,12,10),Z(0xff6fa8),.03);o.position.set(4.9,8.8,0),e.add(o);let s=new U,c=i5(t);return c.position.y=.9,s.add(c,i5(e)),{root:s,head:c}}function pS(){let e=new U,t=new q(new r_(1.6,1),new S_({color:0xdfe8f5,flatShading:!0,shininess:120,specular:0xffffff}));e.add(t);let n=new q(new J(.04,.04,20,4),new K({color:1905700}));return n.position.y=11,e.add(n),e}function mS(e,t,n){return e<t?t:e>n?n:e}var hS=class{constructor(e,t){r(this,`root`,void 0),r(this,`wave`,void 0),r(this,`enemies`,void 0),r(this,`coins`,void 0),r(this,`lives`,void 0),r(this,`wet`,void 0),r(this,`combo`,void 0),r(this,`ability`,void 0),r(this,`plug`,void 0),r(this,`boss`,void 0),r(this,`bossBars`,void 0),r(this,`bossKey`,``),r(this,`abilityCd`,-1),r(this,`bossIcon`,void 0),r(this,`ultCharge`,-1),r(this,`last`,``),r(this,`bank`,0),this.root=e,e.innerHTML=`
      <div class="hud-top">
        <div class="hud-left"><div class="hud-wave"></div><div class="hud-enemies"></div></div>
        <button class="pause-btn" aria-label="pause">II</button>
        <div class="hud-coins"><span class="coin-icon"></span><span class="coin-val">0</span></div>
      </div>
      <div class="hud-bottom">
        <div class="hud-wet"><div class="wet-val">0%</div><div class="wet-label">${at(`drop`)}</div><div class="hud-lives"></div></div>
      </div>
      <div class="hud-combo"></div>
      <div class="hud-plug"></div>
      <div class="hud-boss"><span class="boss-icon">${at(`toilet`)}</span><div class="boss-bars"></div></div>
      <div class="hud-ult">${ot(F(`btn.ult`))}<span class="key">${F(`key.space`)}</span></div>
      <div class="hud-ability">${ot(F(`btn.ability`))}<span class="key">L</span></div>`,this.wave=e.querySelector(`.hud-wave`),this.enemies=e.querySelector(`.hud-enemies`),this.coins=e.querySelector(`.coin-val`),this.lives=e.querySelector(`.hud-lives`),this.wet=e.querySelector(`.wet-val`),this.combo=e.querySelector(`.hud-combo`),this.ability=e.querySelector(`.hud-ability`),this.plug=e.querySelector(`.hud-plug`),this.boss=e.querySelector(`.hud-boss`),this.bossBars=e.querySelector(`.boss-bars`),this.bossIcon=e.querySelector(`.boss-icon`);let n=e.querySelector(`.pause-btn`);n.addEventListener(`click`,()=>{n.blur(),t()})}setVisible(e){this.root.style.display=e?`block`:`none`,this.last=``}bumpCoins(){let e=this.coins.parentElement;e.classList.remove(`bump`),e.offsetWidth,e.classList.add(`bump`)}update(e){let t=St(e.player.stage,`plane`);this.ability.style.display=t?``:`none`;let n=Math.round(e.player.abilityCd/(N.plane.cooldown*e.player.cdMul)*60)/60;n!==this.abilityCd&&(n===0&&this.abilityCd>0&&(this.ability.classList.remove(`ready`),this.ability.offsetWidth,this.ability.classList.add(`ready`)),this.abilityCd=n,this.root.parentElement?.style.setProperty(`--ability-cd`,String(n)));let r=e.ultT>0?0:Math.round(e.ultCharge*100)/100;if(r!==this.ultCharge){this.ultCharge=r;let e=this.root.parentElement;e?.style.setProperty(`--ult`,String(r)),e?.classList.toggle(`ult-ready`,r>=1)}let i=e.boss;if(this.boss.style.display=i&&!i.flushed?``:`none`,i){let t=gb(e)?`speaker`:Eb(e,i)?`shield`:`toilet`,n=e.bosses.filter(e=>!e.flushed),r=i.def.stages.length-i.stage,a=`${t}|${n.length}|${r}`;if(a!==this.bossKey){this.bossKey=a,this.bossIcon.innerHTML=at(t);let e=i.def.stages.length>1?`<div class="boss-dots">${`<i></i>`.repeat(r)}</div>`:``;this.bossBars.innerHTML=n.map(()=>`<div class="boss-track"><div class="boss-fill"></div></div>`).join(``)+e}this.boss.classList.toggle(`locked`,t!==`toilet`),n.forEach((e,t)=>{let n=this.bossBars.children[t];n.firstElementChild.style.width=`${Math.max(0,e.stability/e.maxStability*100).toFixed(1)}%`,n.classList.toggle(`wobble`,e.phase===`wobble`)}),this.boss.classList.toggle(`wobble`,n.some(e=>e.phase===`wobble`))}let a=Math.round(e.player.wetness),o=e.combo>1&&e.time-e.lastFlushTime<N.reward.comboWindow,s=Math.ceil(e.plugT),c=`${e.level.id}|${e.waveIndex}|${e.enemiesLeft}|${e.coins}|${e.lives}|${a}|${o?e.combo:0}|${s}|${Math.ceil(e.surviveT)}|${e.chaosRule}`;if(c===this.last)return;this.last=c;let l=e.level.type===`king`;this.wave.innerHTML=ot(l?F(`hud.timer`,{n:Math.ceil(e.surviveT)}):F(`hud.wave`,{n:Math.max(1,e.waveIndex+1),total:e.totalWaves})),this.enemies.innerHTML=l?``:ot(F(e.level.type===`flushOnly`?`hud.toFlush`:`hud.enemies`,{n:e.enemiesLeft})+(e.chaosRule?` ${F(`chaosIcon.${e.chaosRule}`)}`:``)),this.coins.textContent=String(this.bank+e.coins),this.wet.textContent=`${a}%`,this.wet.style.color=`hsl(${Math.max(0,50-a*.5)}, 95%, 55%)`,this.lives.innerHTML=Array.from({length:N.player.lives},(t,n)=>`<span class="life ${n<e.lives?``:`lost`}"></span>`).join(``),this.plug.innerHTML=s>0?`${at(`plugged`)} ${s}`:``,this.combo.textContent=o?F(`hud.combo`,{n:e.combo}):``}},gS=(e,t,n,r)=>`<path transform="translate(${e} ${t}) scale(${n})" d="M0-10l3 6.5 7 .8-5.2 4.8 1.4 7L0 5.6l-6.2 3.5 1.4-7L-10-2.7l7-.8z" fill="${r}"/>`,_S=(e,t,n,r)=>`<g transform="translate(${e} ${t}) scale(${n})"><path d="M3-12v19M3-12c2 4 7 4 8 9" fill="none" stroke-width="6"/><path d="M3-12v19M3-12c2 4 7 4 8 9" fill="none" stroke="${r}" stroke-width="2.5"/><ellipse cx="-1.5" cy="8" rx="5.5" ry="4.2" fill="${r}"/></g>`,vS=(e,t,n,r)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}"/><path d="M${e-n*.5} ${t}a${n*.5} ${n*.5} 0 0 1 ${n*.5}-${n*.5}" fill="none" stroke="#fff"/>`,yS={bubbles:vS(24,46,13,`#bfefff`)+vS(50,26,10,`#ffc9ec`)+vS(52,54,6,`#e6fbff`)+vS(26,18,6,`#e6fbff`),stars:gS(26,44,1.6,`#ffd23f`)+gS(54,24,1.1,`#ff8a1f`)+gS(56,58,.7,`#fff`),notes:_S(24,48,1.5,`#ff3d7f`)+_S(52,28,1.2,`#9b6bff`)};function bS(e){return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 76 76" stroke="#1d1424" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${yS[e]}</svg>`)}`}var xS={strength:`arm`,agility:`run`,absorbency:`sponge`,softness:`weight`,plies:`target`,length:`roll`};function SS(e,t,n,r=0){let i=Math.min(100,Math.round(t/n*100));return`<div class="hero-bar">
    <div class="hero-head"><b>${ot(F(`hero.level`,{n:e}))}</b>${r?`<span class="hero-gain">+${r}</span>`:``}</div>
    <div class="xp-track"><div class="xp-fill" style="width:${i}%"></div></div>
  </div>`}var CS=class{constructor(e){r(this,`root`,void 0),r(this,`thumbs`,new Map),this.root=e}setInert(e){this.root.inert=e}toast(e){let t=document.createElement(`div`);t.className=`toast`,t.textContent=e,t.addEventListener(`animationend`,()=>t.remove()),this.root.parentElement?.append(t)}featToast(e,t){let n=this.root.parentElement,r=document.createElement(`div`);r.className=`feat-toast`,r.style.setProperty(`--n`,String(n?.querySelectorAll(`.feat-toast`).length??0)),r.innerHTML=`${at(t)}<span><small>${F(`feats.new`)}</small>${F(`feat.${e}`)}</span>`,r.addEventListener(`animationend`,()=>r.remove()),n?.append(r)}hide(){this.root.innerHTML=``,this.root.classList.remove(`open`)}menu(e,t,n,r,i,a,o,s,c){let l=window.matchMedia(`(pointer: coarse)`).matches;this.show(`<div class="panel menu">
        <div class="logo">${F(`title`)}</div>
        <img class="hero-pic" src="${t}" alt="">
        <div class="menu-row"><span class="chip">${wS(e.level)}${F(`menu.level`,{n:e.level})}</span>${nC(e.coins)}</div>
        ${SS(e.heroLevel,e.xp,Tt(e.heroLevel))}
        ${s?`<button class="ad-btn" data-act="heroUp">${TS(F(`ad.heroUp`))}</button>`:``}
        <button class="big-btn" data-act="play">${F(`play`)}</button>
        <div class="btn-row menu-btns">
          <button class="mid-btn" data-act="shop">${at(`arm`)} ${F(`shop`)}</button>
          <button class="mid-btn chests${i.ready?` ready`:``}" data-act="chests">${at(`chest`)} ${F(`menu.chests`)}</button>
        </div>
        <button class="gift-btn${a.ready?` ready`:``}" data-act="daily" aria-label="${F(`daily.title`)}">${at(`gift`)}</button>
        <button class="gift-btn cup-btn${o.ready?` ready`:``}" data-act="feats" aria-label="${F(`feats.title`)}">${at(`cup`)}</button>
        ${l?``:`<div class="hint">${ot(F(`controls.pc`))}</div>`}
      </div>`,{play:n,shop:r,chests:i.onOpen,daily:a.onOpen,feats:o.onOpen,heroUp:()=>s?.onAd()}),this.addSoundButton(c)}revive(e,t){this.show(`<div class="panel lose"><div class="title">${F(`revive.title`)}</div>
       <div class="logo-scrap"></div>
       <button class="ad-btn" data-act="ad">${TS(F(`ad.revive`))}</button>
       <button class="mid-btn" data-act="no">${F(`ad.no`)}</button></div>`,{ad:e,no:t})}pause(e,t,n){this.show(`<div class="panel"><div class="title">${F(`pause`)}</div>
       <button class="big-btn" data-act="resume">${F(`resume`)}</button>
       <button class="mid-btn" data-act="menu">${F(`menu`)}</button></div>`,{resume:e,menu:t}),this.addSoundButton(n)}results(e,t,n){let r=e.world,i=(e,t)=>`<div class="tile"><span class="tile-icon">${e}</span><b>${t}</b></div>`,a=[1,2,3].map(t=>`<span class="star ${t<=e.stars?`on`:``}" style="animation-delay:${.25+t*.25}s">${at(`star`)}</span>`).join(``);this.show(`<div class="panel results ${e.won?`win`:`lose`}${e.still?` no-anim`:``}">
        <div><div class="title">${F(e.won?`win.title`:`lose.title`)}</div>
        ${e.won?`<div class="stars">${a}</div>`:``}
        <div class="tiles">${i(at(`fist`),r.knockouts)}${i(at(`flush`),r.flushes)}${i(at(`fire`),`x${r.bestCombo}`)}</div>
        <div class="gain-coins">+${r.coins+e.levelReward+e.bonus} <span class="coin-icon"></span>${e.plungers?`<span class="gain-plungers">+${e.plungers} ${at(`plunger`)}</span>`:``}</div></div>
        <div>${e.ad?`<button class="ad-btn" data-act="ad">${TS(`${F(`ad.coins`,{n:e.ad.mul??2})} <span class="coin-icon small"></span>`)}</button>`:``}
        ${e.hero.level>e.hero.levelBefore?`<div class="hero-up">${ot(F(`hero.levelUp`,{n:e.hero.level}))}</div>`:``}
        ${SS(e.hero.level,e.hero.xp,e.hero.xpNext,e.hero.xpGained)}
        <div class="btn-row">
          <button class="mid-btn" data-act="shop">${at(`arm`)} ${nC(e.totalCoins)}</button>
          <button class="big-btn" data-act="main">${at(e.won?`play`:`retry`)} ${F(e.won?`next`:`again`)}</button>
        </div></div>
      </div>`,{main:t,shop:n,ad:()=>e.ad?.onAd()})}evolution(e,t,n,r){let i=n.length?`<div class="evo-unlocks">${n.map(e=>`<div class="evo-skill">${ot(F(`skill.${e}`))}</div>`).join(``)}</div>`:``;this.show(`<div class="panel evo">
        <div class="evo-title">${F(`evo.title`)}</div>
        <div class="evo-name">${F(`stage.${e}`)}!</div>
        <img class="hero-pic evo-pic" src="${t}" alt="">
        ${i}
        <button class="big-btn" data-act="ok">${F(`evo.ok`)}</button>
      </div>`,{ok:r})}shop(e,t,n,r,i){let a=rr.map(t=>{let n=e.stats[t],r=cr(n),a=sr(n),o=!r&&e.coins>=a;return`<div class="card">
        <div class="card-icon">${at(xS[t])}</div>
        <div class="card-body">
          <div class="card-name">${F(`stat.${t}`)} <span class="card-lvl">${F(`shop.lvl`,{n})}</span></div>
          <div class="card-val">${lr(t,n)}${r?``:` → <b>${lr(t,n+1)}</b>`}</div>
        </div>
        ${i.canUse(t)?`<button class="ad-btn small" data-ad="${t}" >${TS(F(`ad.statUp`))}</button>`:``}
        <button class="buy-btn" data-buy="${t}" ${o?``:`disabled`}>${r?F(`shop.max`):`<span class="coin-icon small"></span>${a}`}</button>
      </div>`}).join(``);this.show(`<div class="panel shop">
        <div class="shop-head"><div class="title">${F(`shop.title`)}</div>${nC(e.coins)}</div>
        <div class="cards">${a}</div>
        <div class="btn-row">
          <button class="mid-btn" data-act="back">${F(`back`)}</button>
          <button class="big-btn" data-act="play">${F(`play`)} ${at(`play`)} ${wS(e.level)}${e.level}</button>
        </div>
      </div>`,{play:n,back:r});let o=a=>{let o=this.root.querySelector(`.cards`)?.scrollTop??0;this.shop(e,t,n,r,i);let s=this.root.querySelector(`.cards`);s&&(s.scrollTop=o),this.root.querySelector(`.panel`)?.classList.add(`no-anim`),this.root.querySelector(`[data-buy="${a}"]`)?.closest(`.card`)?.classList.add(`bought`)};this.root.querySelectorAll(`[data-buy]`).forEach(e=>{let n=e.dataset.buy;e.addEventListener(`click`,()=>{t(n)&&o(n)})}),this.root.querySelectorAll(`[data-ad]`).forEach(e=>{let t=e.dataset.ad;e.addEventListener(`click`,async()=>{await i.onAd(t)&&o(t)})})}wardrobe(e){let t=e.save,n=N.chests.golden,r=e=>{let n=t.skins.includes(e),r=Object.values(t.outfit).includes(e);return`<button class="skin${n?``:` locked`}${r?` on`:``}" data-skin="${e}" aria-label="${F(`skin.${e}`)}"><img ${this.thumbs.has(e)?`src="${this.thumbs.get(e)}"`:`data-thumb="${e}"`} alt="">${n?``:`<b>?</b>`}</button>`},i=this.root.querySelector(`.skins`)?.scrollTop;this.show(`<div class="panel shop wardrobe${i===void 0?``:` no-anim`}">
        <div class="shop-head"><div class="title">${F(`chest.title`)}</div><span class="chips">${nC(t.coins)}${ES(t.plungers)}</span></div>
        <div class="chest-row">
          <img class="hero-pic" src="${e.hero()}" alt="">
          <div class="chest-card" data-chest="plain"></div>
          <div class="chest-card golden">${tC(`golden`)}
            <button class="buy-btn" data-act="golden" ${ln(t)?``:`disabled`}>${at(`plunger`)} ${Math.min(t.plungers,n.cost)}/${n.cost}</button>
          </div>
        </div>
        <div class="skins">${nn.flatMap(e=>tn[e].map(r)).join(``)}</div>
        <div class="btn-row"><button class="mid-btn" data-act="back">${F(`back`)}</button></div>
      </div>`,{golden:()=>e.onOpen(`golden`),back:e.onBack}),i&&(this.root.querySelector(`.skins`).scrollTop=i),this.root.querySelectorAll(`[data-skin]`).forEach(n=>{let r=n.dataset.skin;n.addEventListener(`click`,()=>{t.skins.includes(r)?e.onWear(r):this.toast(F(`chest.lock`))})}),this.drawThumbs(e),this.runPlainChest(this.root.querySelector(`[data-chest]`),e)}drawThumbs(e){let t=this.root.querySelector(`[data-thumb]`);t&&requestAnimationFrame(()=>{if(!t.isConnected)return;let n=t.dataset.thumb;this.thumbs.set(n,e.thumb(n)),t.src=this.thumbs.get(n),delete t.dataset.thumb,this.drawThumbs(e)})}runPlainChest(e,t){let n=``,r=()=>{let r=t.wait(),i=r<=0?`ready`:t.canAd()?`ad`:`wait`;if(i!==n){n=i;let r=`<div class="chest-clock">${at(`timer`)} <span></span></div>`;e.innerHTML=tC(`plain`)+(i===`ready`?`<button class="buy-btn free" data-free>${F(`chest.open`)}</button>`:r+(i===`ad`?`<button class="ad-btn small" data-ad>${TS(F(`chest.now`))}</button>`:``)),e.classList.toggle(`ready`,i===`ready`),e.querySelector(`[data-free]`)?.addEventListener(`click`,()=>t.onOpen(`plain`)),e.querySelector(`[data-ad]`)?.addEventListener(`click`,()=>t.onAd())}let a=e.querySelector(`.chest-clock span`);a&&(a.textContent=eC(r))};r();let i=window.setInterval(()=>e.isConnected?r():window.clearInterval(i),1e3)}feats(e,t,n,r,i){this.root.parentElement?.querySelectorAll(`.feat-toast`).forEach(e=>e.remove());let a=e=>{let t=e.taken>=e.def.goals.length,n=e.def.goals.map((t,n)=>`<i class="${n<e.taken?`on`:``}"></i>`).join(``),r=`<span><span class="coin-icon small"></span>${e.reward.coins}</span>${e.reward.plungers?`<span>${at(`plunger`)}${e.reward.plungers}</span>`:``}`;return`<div class="card feat${e.ready?` ready`:``}${t?` done`:``}${e.def.id===i?` bought`:``}">
        <div class="card-icon">${at(e.def.icon)}</div>
        <div class="card-body">
          <div class="card-name">${F(`feat.${e.def.id}`)}</div>
          <div class="feat-what"><span>${F(`feat.${e.def.id}.what`)}</span><span class="feat-steps">${n}</span></div>
          <div class="xp-track"><div class="xp-fill" style="width:${Math.min(100,e.value/e.goal*100)}%"></div><b>${t?e.value:`${Math.min(e.value,e.goal)}/${e.goal}`}</b></div>
        </div>
        ${t?`<div class="feat-done">${at(`check`)}</div>`:`<button class="buy-btn feat-pay" data-feat="${e.def.id}" ${e.ready?``:`disabled`}>${r}</button>`}
      </div>`},o=i?this.root.querySelector(`.cards`)?.scrollTop??0:0;this.show(`<div class="panel shop feats${i?` no-anim`:``}">
        <div class="shop-head"><div class="title">${F(`feats.title`)}</div><span class="chips">${nC(e.coins)}${ES(e.plungers)}</span></div>
        <div class="cards">${t.map(a).join(``)}</div>
        <div class="btn-row"><button class="mid-btn" data-act="back">${F(`back`)}</button></div>
      </div>`,{back:r}),this.root.querySelector(`.cards`).scrollTop=o,this.root.querySelectorAll(`[data-feat]`).forEach(e=>e.addEventListener(`click`,()=>n(e.dataset.feat)))}daily(e){this.show(`<div class="panel daily">
        <div class="title">${F(`daily.title`)}</div>
        <div class="days">${e.gifts.map((t,n)=>{let r=n<e.step,i=n===e.step&&e.ready,a=t.skin?`<span class="gift-pic">${at(`gift`)}</span><b>${F(`daily.skin`)}</b>`:t.coins?`<span class="gift-pic"><span class="coin-icon"></span></span><b>+${t.coins}</b>`:`<span class="gift-pic">${at(`plunger`)}</span><b>+${t.plungers}</b>`;return`<div class="day${r?` done`:``}${i?` now`:``}${n===e.gifts.length-1?` last`:``}"><small>${F(`daily.day`,{n:n+1})}</small>${a}${r?`<span class="day-check">${at(`check`)}</span>`:``}</div>`}).join(``)}</div>
        ${e.ready?``:`<div class="daily-wait">${at(`timer`)} ${F(`daily.tomorrow`)}</div>`}
        <div class="btn-row">
          ${e.ready?`<button class="big-btn" data-act="take">${F(`daily.take`)}</button>${e.ad?`<button class="ad-btn" data-act="ad">${TS(`x${e.ad.mul}`)}</button>`:``}`:`<button class="mid-btn" data-act="back">${F(`back`)}</button>`}
        </div>
      </div>`,{take:e.onTake,ad:()=>e.ad?.onAd(),back:e.onBack})}chest(e,t,n,r){this.show(`<div class="chest-stage">
        <button class="chest-tap" data-act="tap" aria-label="${F(`chest.open`)}">${tC(e)}</button>
        <div class="chest-hint">${F(`chest.tap`)}</div>
      </div>`,{tap:()=>{let e=this.root.querySelector(`.chest-tap`);e&&!e.classList.contains(`opening`)&&(e.classList.add(`opening`),r.onTap(),window.setTimeout(()=>{e.isConnected&&this.loot(t,n,r)},650))}})}loot(e,t,n){let r=Array.from({length:26},(e,t)=>`<i style="--a:${t*137%360}deg;--r:${32+t*53%30}vmin;--c:${[`#ff5fd2`,`#5fe0ff`,`#ffe14d`,`#7dff9b`,`#ff8a1f`][t%5]}"></i>`).join(``),i=[e.coins?`<div class="gain-coins">+${e.coins} <span class="coin-icon"></span></div>`:``,e.plungers?`<div class="gain-coins">+${e.plungers} ${at(`plunger`)}</div>`:``].join(``);this.show(`<div class="confetti">${r}</div>
      <div class="panel evo loot">
        ${e.skin?`<div class="evo-title">${F(`chest.new`)}</div><div class="evo-name">${F(`skin.${e.skin}`)}</div><img class="hero-pic" src="${t}" alt="">`:``}
        ${i}
        <div class="btn-row">
          ${e.skin?`<button class="mid-btn" data-act="ok">${F(`chest.ok`)}</button><button class="big-btn" data-act="wear">${F(`chest.wear`)}</button>`:`<button class="big-btn" data-act="ok">${F(`chest.ok`)}</button>`}
        </div>
      </div>`,{ok:n.onOk,wear:n.onWear})}addSoundButton(e){let t=document.createElement(`button`);t.className=`sound-btn`,t.setAttribute(`aria-label`,F(`sound`)),t.innerHTML=`<svg viewBox="0 0 24 24"><path class="body" d="M3 9h4l6-5v16l-6-5H3z"/><path class="waves" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/><path class="cross" d="M16 9l6 6M22 9l-6 6"/></svg>`;let n=()=>t.classList.toggle(`off`,!e.on());t.addEventListener(`click`,()=>{e.toggle(),n()}),n(),this.root.querySelector(`.panel`)?.append(t)}show(e,t){this.root.innerHTML=e,this.root.classList.add(`open`),this.root.querySelectorAll(`[data-act]`).forEach(e=>{e.addEventListener(`click`,()=>t[e.dataset.act]?.())})}};function wS(e){if(e%5==0)return`${at(`toilet`)} `;let t=lt(e);return t?`${ot(F(`typeIcon.${t}`))} `:``}function TS(e){return`${at(`tv`)}<span>${ot(e)}<small>${F(`ad.tag`)}</small></span>`}function ES(e){return`<span class="coin-chip plungers">${at(`plunger`)} ${e}</span>`}function eC(e){let t=e=>String(e).padStart(2,`0`);return`${Math.floor(e/3600)}:${t(Math.floor(e/60)%60)}:${t(e%60)}`}function tC(e){let[t,n,r,i]=e===`golden`?[`#ffc21a`,`#e08a00`,`#ffe58a`,`#ff5b6e`]:[`#c98a52`,`#96602f`,`#ffffff`,`#4fb3ff`];return`<svg class="chest-pic" viewBox="0 0 120 110" aria-hidden="true" stroke="#1d1424" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <g class="chest-lid"><path d="M12 52C12 22 30 8 60 8s48 14 48 44z" fill="${r}"/><path d="M30 42c2-12 10-20 24-21" fill="none" stroke="${t}" stroke-width="6"/></g>
    <rect x="10" y="50" width="100" height="52" rx="9" fill="${t}"/><path d="M12 84h96" stroke="${n}" stroke-width="6"/><path d="M30 52v48M90 52v48" stroke="${n}" stroke-width="6"/>
    <rect x="46" y="42" width="28" height="30" rx="8" fill="${i}"/><circle cx="60" cy="55" r="4" fill="#1d1424" stroke="none"/><path d="M60 57v7" stroke-width="4"/>
  </svg>`}function nC(e){return`<span class="coin-chip"><span class="coin-icon small"></span>${e}</span>`}var rC=class{constructor(){r(this,`handlers`,{})}on(e,t){var n;let r=(n=this.handlers)[e]??(n[e]=[]);return r.push(t),()=>{let e=r.indexOf(t);e>=0&&r.splice(e,1)}}emit(e,t){let n=this.handlers[e];if(n)for(let e of[...n])e(t)}clear(){this.handlers={}}},iC=class{constructor(e,t){r(this,`keys`,new Set),r(this,`attackPressed`,!1),r(this,`mouseHeld`,!1),r(this,`touchHeld`,!1),r(this,`dashPressed`,!1),r(this,`abilityPressed`,!1),r(this,`ultPressed`,!1),r(this,`joy`,{x:0,y:0}),r(this,`joyPointer`,null),r(this,`joyOrigin`,{x:0,y:0}),r(this,`touchUi`,void 0),r(this,`base`,void 0),r(this,`knob`,void 0),window.addEventListener(`keydown`,e=>{e.repeat||(this.keys.add(e.code),e.code===`KeyJ`&&(this.attackPressed=!0),(e.code===`KeyK`||e.code===`ShiftLeft`||e.code===`ShiftRight`)&&(this.dashPressed=!0),e.code===`KeyL`&&(this.abilityPressed=!0),e.code===`Space`&&(this.ultPressed=!0))}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>{this.keys.clear(),this.mouseHeld=this.touchHeld=!1}),window.addEventListener(`mouseup`,e=>{e.button===0&&(this.mouseHeld=!1)}),e.addEventListener(`mousedown`,e=>{e.button===0&&(this.attackPressed=this.mouseHeld=!0),e.button===2&&(this.abilityPressed=!0)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),this.touchUi=t,t.innerHTML=`
      <div class="joy-zone"></div>
      <div class="joy-base"><div class="joy-knob"></div></div>
      <button class="tbtn tbtn-dash">${F(`btn.dash`)}</button>
      <button class="tbtn tbtn-ability">${ot(F(`btn.ability`))}</button>
      <button class="tbtn tbtn-ult">${ot(F(`btn.ult`))}</button>
      <button class="tbtn tbtn-attack">${F(`btn.attack`)}</button>`,this.base=t.querySelector(`.joy-base`),this.knob=t.querySelector(`.joy-knob`);let n=t.querySelector(`.joy-zone`),i=(e,n,r)=>{let i=t.querySelector(e);i.addEventListener(`pointerdown`,e=>{e.preventDefault(),i.classList.add(`down`),navigator.vibrate?.(12),n()});let a=()=>{i.classList.remove(`down`),r?.()};i.addEventListener(`pointerup`,a),i.addEventListener(`pointerleave`,a),i.addEventListener(`pointercancel`,a)};i(`.tbtn-attack`,()=>this.attackPressed=this.touchHeld=!0,()=>this.touchHeld=!1),i(`.tbtn-dash`,()=>this.dashPressed=!0),i(`.tbtn-ability`,()=>this.abilityPressed=!0),i(`.tbtn-ult`,()=>this.ultPressed=!0),n.addEventListener(`pointerdown`,e=>{this.joyPointer===null&&(this.joyPointer=e.pointerId,n.setPointerCapture(e.pointerId),this.joyOrigin={x:e.clientX,y:e.clientY},this.base.style.display=`block`,this.base.style.transform=`translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`,this.moveKnob(e.clientX,e.clientY))}),n.addEventListener(`pointermove`,e=>{e.pointerId===this.joyPointer&&this.moveKnob(e.clientX,e.clientY)});let a=e=>{e.pointerId===this.joyPointer&&(this.joyPointer=null,this.joy={x:0,y:0},this.base.style.display=`none`)};n.addEventListener(`pointerup`,a),n.addEventListener(`pointercancel`,a);let o=window.matchMedia(`(pointer: coarse)`).matches;this.setTouchVisible(o),window.addEventListener(`touchstart`,()=>this.setTouchVisible(!0),{once:!0,passive:!0})}setSkills(e,t){this.touchUi.querySelector(`.tbtn-dash`).style.display=e?``:`none`,this.touchUi.querySelector(`.tbtn-ability`).style.display=t?``:`none`}setEnabled(e){this.touchUi.style.visibility=e?`visible`:`hidden`,this.attackPressed=this.dashPressed=this.abilityPressed=this.ultPressed=!1,e||(this.mouseHeld=this.touchHeld=!1,this.joy={x:0,y:0},this.joyPointer=null,this.base.style.display=`none`)}setTouchVisible(e){this.touchUi.classList.toggle(`active`,e)}moveKnob(e,t){let n=e-this.joyOrigin.x,r=t-this.joyOrigin.y,i=Math.hypot(n,r);i>50&&(n=n/i*50,r=r/i*50),this.knob.style.transform=`translate(${n}px, ${r}px)`,this.joy=i<6?{x:0,y:0}:{x:n/50,y:-r/50}}read(){let e=this.keys,t=(e.has(`KeyD`)||e.has(`ArrowRight`)?1:0)-(e.has(`KeyA`)||e.has(`ArrowLeft`)?1:0),n=(e.has(`KeyW`)||e.has(`ArrowUp`)?1:0)-(e.has(`KeyS`)||e.has(`ArrowDown`)?1:0);t===0&&n===0&&(t=this.joy.x,n=this.joy.y);let r=this.mouseHeld||this.touchHeld||e.has(`KeyJ`),i={x:t,y:n,attack:this.attackPressed||r,dash:this.dashPressed,ability:this.abilityPressed,ult:this.ultPressed};return this.attackPressed=!1,this.dashPressed=!1,this.abilityPressed=!1,this.ultPressed=!1,i}};function aC(e,t,n){let r=a[t.kind];if(t.wx=0,t.wz=0,e.event?.kind===`dance`){t.windupT=0;return}if(t.elite===`love`){t.windupT=0,t.stun<=0&&function(e,t){let n=e.player;y8(e,t)&&oC(t,n,ub(t,n),0)}(e,t);return}if(r.idle){let n=e.player;t.stun<=0&&(t.facing=Math.atan2(n.z-t.z,n.x-t.x));return}if(r.panics&&uC(e,t,n),t.ai.panicT>0){dC(e,t,n);return}if(t.ai.actT>0&&cC(e,t,r,n))return;if(t.stun>0){t.windupT=0;return}if(r.peels&&(t.ai.peelTimer-=n,t.ai.peelTimer<=0)){let[n,r]=N.peel.every;t.ai.peelTimer=n+e.rng()*(r-n),e.dropPeel(t)}let i=e.targetOf(t);if(t.windupT>0){t.windupT-=n,t.windupT<=0&&lC(e,t,r);return}if(t.ai.lunging)return;if(i.state!==`active`){let e=fC(t,1);pC(t,-t.rnz*t.ai.wanderDir+e.x,t.rnx*t.ai.wanderDir+e.z,t.speed*.4);return}if(r.flees&&t.wetness>=N.flee.wetness){let n=-Math.sign(sb(e.player.rt-t.rt))||1,r=fC(t,1);pC(t,-t.rnz*n+r.x,t.rnx*n+r.z,t.speed*1.1);return}let o=ub(t,i),s=!m8(t);if(s&&t.abilityCd<=0&&sC(e,t,r,i,o))return;let c=r.lunges?N.lunge.range:t.radius+i.radius+r.attackRange*t.scale;if(s&&o<c&&t.attackCd<=0&&!r.prickly){let n=lb(t,i);t.facing=Math.atan2(n.z,n.x),t.windupT=r.windup,e.bus.emit(`windup`,{fighter:t})}else oC(t,i,o,r.prickly?0:r.shoots?N.toast.keepAway:t.radius+i.radius+.25)}function oC(e,t,n,r){let i,a,o=sb(t.rt-e.rt);if(Math.abs(o)*w>1.6){let t=Math.sign(o);i=-e.rnz*t,a=e.rnx*t}else{i=t.x-e.x,a=t.z-e.z;let n=Math.hypot(i,a)||1;i/=n,a/=n}let s=fC(e,1);n>r?pC(e,i+s.x,a+s.z,e.speed):e.facing=Math.atan2(t.z-e.z,t.x-e.x)}function sC(e,t,n,r,i){if(n.shoots&&i<N.toast.range)return t.abilityCd=N.toast.every*(.8+e.rng()*.4),t.facing=Math.atan2(r.z-t.z,r.x-t.x),t.throwT=N.plane.throwDuration,e.spitAt(t,r,`toast`),!0;if(n.sucks&&i<N.suck.range)return t.abilityCd=N.suck.every,t.ai.actT=N.suck.duration,e.bus.emit(`suck`,{fighter:t}),!0;if(n.blasts&&i<N.blast.trigger)return t.abilityCd=N.blast.every,t.ai.actT=N.blast.countdown,e.bus.emit(`blastCharge`,{fighter:t}),!0;if(n.teleports&&i>N.teleport.from&&i<N.teleport.range){let i=N.teleport;t.abilityCd=i.every*(.8+e.rng()*.4);let a={x:t.x,y:t.y,z:t.z},o=Math.sign(Math.cos(r.facing)*r.rnz-Math.sin(r.facing)*r.rnx)||1,s=k(r.rt+o*(i.behind+r.radius)/w,Math.max(-1,Math.min(1,r.rd)));return t.x=t.px=s.x,t.z=t.pz=s.z,t.vx=t.vz=t.mx=t.mz=0,t.facing=Math.atan2(r.z-t.z,r.x-t.x),t.windupT=n.windup,e.bus.emit(`teleport`,{fighter:t,...a}),!0}return!1}function cC(e,t,n,r){if(n.blasts){if(t.ai.actT-=r,t.ai.actT>0)return!0;t.ai.actT=0,e.bus.emit(`blast`,{fighter:t});let i=N.blast.radius*t.scale;for(let r of[...e.fighters])r===t||r.state!==`active`||ub(t,r)>i+r.radius||e.hit(t,r,n.dmg,n.baseKb,lb(t,r));return!0}if(t.stun>0)return t.ai.actT=0,!1;t.ai.actT=Math.max(0,t.ai.actT-r);let i=e.targetOf(t);i.state===`active`&&(t.facing+=sb(Math.atan2(i.z-t.z,i.x-t.x)-t.facing)*Math.min(1,r*4));let a=N.suck;for(let n of e.fighters){if(n===t||n.state!==`active`||n.kind===`boss`||n.kind===`speaker`||ub(t,n)<t.radius+n.radius+.1||!db(t,n,a.range,a.arcDeg))continue;let e=a.pull*r/Math.max(.6,n.mass)*(Math.sign(sb(t.rt-n.rt))||1);n.vx-=n.rnz*e,n.vz+=n.rnx*e}return i.state===`active`&&ub(t,i)<t.radius+i.radius+.3&&(t.ai.actT=0),!0}function lC(e,t,n){let r=e.targetOf(t);if(t.attackCd=n.cooldown,n.lunges){let n=r.state===`active`?lb(t,r):{x:Math.cos(t.facing),z:Math.sin(t.facing)};t.facing=Math.atan2(n.z,n.x),t.vx+=n.x*N.lunge.speed,t.vz+=n.z*N.lunge.speed,t.dashT=N.lunge.duration,t.ai.lunging=!0,t.dashHits.clear(),e.bus.emit(`lunge`,{fighter:t});return}t.attackT=t.attackDur=N.slap.duration,e.bus.emit(`swing`,{fighter:t});let i=n.attackRange*t.scale+.15;if(r.state===`active`&&db(t,r,i,110)&&e.hit(t,r,n.dmg,n.baseKb,lb(t,r)),n.pokesBoth){e.bus.emit(`poke`,{fighter:t});let r=t.facing;t.facing=sb(r+Math.PI);for(let r of e.fighters)r!==t&&r.state===`active`&&db(t,r,i,N.poke.backArcDeg)&&e.hit(t,r,n.dmg,n.baseKb,lb(t,r));t.facing=r}}function uC(e,t,n){let r=N.panic;t.ai.panicT>0?(t.ai.panicT-=n,t.ai.panicT<=0&&(t.ai.panicCd=r.cooldown)):(t.ai.panicCd-=n,t.ai.panicCd<=0&&t.stun<=0&&t.windupT<=0&&e.rng()<r.chancePerSec*n&&(t.ai.panicT=r.duration,t.ai.turnT=0,t.ai.panicDir=e.rng()*Math.PI*2,e.bus.emit(`panic`,{fighter:t})))}function dC(e,t,n){let r=N.panic;t.windupT=0,t.ai.turnT-=n,t.ai.turnT<=0&&(t.ai.turnT=r.turnEvery,t.ai.panicDir+=(e.rng()-.5)*2.5);let i=fC(t,.35);if(pC(t,Math.cos(t.ai.panicDir)+i.x,Math.sin(t.ai.panicDir)+i.z,t.speed*r.speedMul),!(t.attackCd>0)){for(let n of e.fighters)if(n!==t&&n.state===`active`&&ub(t,n)<t.radius+n.radius+.05){e.hit(t,n,r.dmg,r.baseKb,lb(t,n)),t.attackCd=.4;break}}}function fC(e,t){let n=e.rd,r=(Math.abs(n)>C.halfWidth*.4?2.2:.8)*t;return{x:-e.rnx*n*r,z:-e.rnz*n*r}}function pC(e,t,n,r){let i=Math.hypot(t,n);i<1e-4||(e.wx=t/i*r,e.wz=n/i*r,e.facing=Math.atan2(e.wz,e.wx))}var mC=[`lowGravity`,`bananas`,`giantHero`,`tinyFoes`],hC=N.levelTypes.chaos;function gC(e,t){if(e.state===`playing`){if(e.chaosT-=t,e.chaosT<=0){e.chaosT+=hC.every;let t=mC.filter(t=>t!==e.chaosRule);_C(e,t[Math.floor(e.rng()*t.length)])}if(e.chaosRule===`lowGravity`)for(let t of e.enemies())t.state===`active`&&t.hop<=0&&(t.vy=hC.lowGravity.hop)}}function _C(e,t){let n=e.chaosRule;if(n)for(let t of e.fighters)yC(e,t,n);e.chaosRule=t;for(let n of e.fighters)vC(e,n,t);e.bus.emit(`chaosRule`,{rule:t})}function vC(e,t,n){let r=t===e.player;n===`giantHero`&&r?bC(t,hC.giantHero,1):n===`tinyFoes`&&!r?bC(t,hC.tinyFoes,1):n===`bananas`&&!r&&t.kind!==`banana`&&e.transform(t,`banana`)}function yC(e,t,n){let r=t===e.player;n===`giantHero`&&r?bC(t,hC.giantHero,-1):n===`tinyFoes`&&!r&&bC(t,hC.tinyFoes,-1)}function bC(e,t,n){e.scale*=t.scale**n,e.radius*=t.radius**n,e.mass*=t.mass**n,e.power*=t.power**n}var xC={mx:0,mz:0,attack:!1,dash:!1},SC=[`duckRain`,`soap`,`autoFlush`,`brush`,`dance`],CC=[`duckRain`,`soap`,`dance`],wC=T(),TC=T(),EC={x:0,z:0},ew={water:p.spit,rocket:p.rocket,toast:N.toast},tw=class{get boss(){return this.bosses.find(e=>!e.flushed)??this.bosses[0]??null}bossOf(e){return e.kind===`boss`?this.bosses.find(t=>t.f===e):void 0}constructor(e,t,n={}){if(r(this,`level`,void 0),r(this,`bus`,void 0),r(this,`gravity`,void 0),r(this,`fighters`,[]),r(this,`peels`,[]),r(this,`planes`,[]),r(this,`nextPlaneId`,1),r(this,`ducks`,[]),r(this,`event`,null),r(this,`brush`,null),r(this,`player`,void 0),r(this,`time`,0),r(this,`coins`,0),r(this,`knockouts`,0),r(this,`flushes`,0),r(this,`combo`,0),r(this,`bestCombo`,0),r(this,`lastFlushTime`,-99),r(this,`plugT`,0),r(this,`shieldUp`,!1),r(this,`shieldCd`,0),r(this,`ultCharge`,0),r(this,`ultT`,0),r(this,`surviveT`,0),r(this,`duckling`,null),r(this,`chaosRule`,null),r(this,`chaosT`,N.levelTypes.chaos.first),r(this,`bosses`,[]),r(this,`spits`,[]),r(this,`nextSpitId`,1),r(this,`lives`,N.player.lives),r(this,`waveIndex`,-1),r(this,`state`,`playing`),r(this,`livesLost`,0),r(this,`waveDelay`,1),r(this,`spawnQueue`,[]),r(this,`born`,[]),r(this,`spawnTimer`,0),r(this,`endTimer`,-1),r(this,`nextPeelId`,1),r(this,`nextDuckId`,1),r(this,`eventTimer`,N.events.first),r(this,`lastEvent`,null),r(this,`duckTimer`,0),r(this,`rng`,void 0),r(this,`nameFor`,void 0),r(this,`scale`,void 0),r(this,`eventsOn`,void 0),this.level=e,this.bus=t,this.rng=n.rng??Math.random,this.nameFor=n.nameFor??(e=>e),this.eventsOn=!n.noEvents,this.gravity=se(e.id).gravity,this.scale=vt(e.id),e.type===`king`&&(this.surviveT=N.levelTypes.king.duration),this.player=pb(`player`,`player`),n.player){let e=n.player;Object.assign(this.player,{power:e.power,speed:e.speed,cdMul:e.cdMul,dmgTaken:e.dmgTaken,softness:e.softness,crit:e.crit,reach:e.reach})}let i=n.stage??yt.length,a=wt(i);this.player.stage=i,this.player.scale=a.scale,this.player.radius*=a.scale,this.player.mass*=a.mass;let o=O(0);this.player.x=this.player.px=o.x,this.player.z=this.player.pz=o.z,this.player.facing=Math.PI/2,this.fighters.push(this.player),this.updateRing(this.player),e.type===`guardDuck`&&this.placeDuckling()}get totalWaves(){return this.level.waves.length}get stars(){if(this.state!==`won`)return 0;let e=1;return this.livesLost===0&&e++,this.flushes>=this.level.flushGoal&&e++,e}get enemiesLeft(){return this.spawnQueue.length+this.aliveEnemies()}step(e,t){this.time+=e;for(let t of this.fighters)t.px=t.x,t.py=t.y,t.pz=t.z,rw(t,e),this.updateRing(t);St(this.player.stage,`shield`)&&!this.shieldUp&&this.state===`playing`&&(this.shieldCd-=e,this.shieldCd<=0&&(this.shieldUp=!0,this.bus.emit(`shield`,{fighter:this.player,up:!0}))),this.plugT>0&&(this.plugT-=e,this.plugT<=0&&(this.plugT=0,this.bus.emit(`plugged`,{fighter:null,on:!1}))),this.state===`playing`?this.updatePlayer(t):this.player.wx=this.player.wz=0,this.updateUlt(e,!!t.ult),this.updateBossFight(e),this.level.type===`chaos`&&gC(this,e),this.updateDuckling(e);for(let t of this.fighters)nw(t)&&t.state===`active`&&(t.elite&&h8(this,t,e),aC(this,t,e));this.updateDashHits();for(let t of this.fighters)this.integrate(t,e);this.resolveCollisions(),this.updatePeels(e),this.updatePlanes(e),this.updateEvents(e),this.updateDucks(e),this.updateSpits(e),this.updateWaves(e),this.updateEnd(e),this.fighters=this.fighters.filter(e=>e.state!==`gone`||e===this.player),this.born.length&&this.fighters.push(...this.born.splice(0))}hit(e,t,n,r,i){if(t.state!==`active`||t.invuln>0||m8(t)||t.kind===`duckling`&&(!e||e===this.player))return;if(t.kind===`speaker`){xb(this,e,t,i);return}let o=this.bossOf(t);if(o){this.hitBoss(o,e,n,r,i);return}if(t===this.player&&this.shieldUp){this.shieldUp=!1,this.shieldCd=N.shield.cooldown;let n=cb(r,0,e?e.power:1,t.softness,t.mass)*N.shield.kbMul;t.vx+=i.x*n,t.vz+=i.z*n,t.hitFlash=.1,this.bus.emit(`shield`,{fighter:t,up:!1});return}if(t.elite===`foil`){this.hitFoil(t,e,r,i);return}let s=nw(t)?a[t.kind]:void 0;if(s?.slippery){let e=this.rng()*Math.PI*2;i={x:Math.cos(e),z:Math.sin(e)},t.slipT=N.soapSlide.time}t.elite===`skates`&&(t.slipT=Math.max(t.slipT,c.skates.slideTime)),t.wetness=Math.min(999,t.wetness+n*t.dmgTaken);let l=cb(r,t.wetness,e?e.power:1,t.softness,t.mass),u=!!e&&e.crit>0&&this.rng()<e.crit;if(u&&(l*=N.stats.critMul),t.vx+=i.x*l,t.vz+=i.z*l,t.vy=2+l*.3,t.stun=N.physics.kbStun+l*.02,t.windupT=0,t.hitFlash=.15,t.hurtT=t.hurtDur=Math.max(.25,t.stun),t.hurtX=i.x,t.hurtZ=i.z,t.lastHitBy=e?e.id:null,t.ai.hugging=!1,t.elite===`love`&&(t.ai.springCd=c.love.rest),this.bus.emit(`hit`,{attacker:e,target:t,strength:l,crit:u}),_8(this,t),s?.wobbly&&e&&e.state===`active`&&ub(e,t)<N.jelly.range){let n=Math.min(N.jelly.maxKb,l*N.jelly.share)/Math.max(1,e.mass);e.vx-=i.x*n,e.vz-=i.z*n,this.bus.emit(`jelly`,{fighter:t})}s?.splits&&t.wetness>=N.split.wetness&&this.split(t,s.splits,i)}hitFoil(e,t,n,r){let i=cb(n,0,t?t.power:1,e.softness,e.mass)*c.foil.kbMul;e.vx+=r.x*Math.min(i,4),e.vz+=r.z*Math.min(i,4),e.hitFlash=.1,e.lastHitBy=t?t.id:null,--e.hp<=0&&(e.elite=null,e.elitePaid=!0,e.windupT=0,e.stun=Math.max(e.stun,.5)),this.bus.emit(`foil`,{fighter:e,left:e.hp})}leaveCopies(e){for(let t of[-1,1]){let n=this.makeEnemy(e.kind,!1,`tiny`),r=k(e.rt+t*c.double.apart/w,0);n.x=n.px=e.x,n.y=n.py=e.y,n.z=n.pz=e.z,n.facing=e.facing,n.abilityCd=.8,n.spawn={style:`jump`,fx:n.x,fy:n.y,fz:n.z,tx:r.x,tz:r.z,dur:c.double.jump,peak:2},mb(n,`spawning`),this.updateRing(n),this.born.push(n)}this.bus.emit(`double`,{fighter:e})}split(e,t,n){for(let r of[-1,1]){let i=this.makeEnemy(t,e.giant,e.elite===`tiny`?`tiny`:null);i.x=i.px=e.x-n.z*r*.3,i.z=i.pz=e.z+n.x*r*.3,i.y=i.py=e.y,i.vx=e.vx*.5-n.z*r*N.split.kb,i.vz=e.vz*.5+n.x*r*N.split.kb,i.vy=5,i.stun=.35,i.facing=e.facing,this.updateRing(i),this.born.push(i)}mb(e,`gone`),this.bus.emit(`split`,{fighter:e})}hitBoss(e,t,n,r,i){let a=e.f,o=!!t&&t.crit>0&&this.rng()<t.crit,s=t?t.power:1,c;if(e.phase===`wobble`)c=cb(r,a.wetness,s,a.softness,a.mass)*p.wobble.kbMul*(o?N.stats.critMul:1),a.vy=2+c*.3;else if(Eb(this,e)){a.hitFlash=.08,this.bus.emit(`bossBlocked`,{fighter:a});return}else t===this.player&&this.chargeUlt(N.ult.perBossHit),e.stability-=n*s*(o?N.stats.critMul:1)*(e.phase===`rest`?p.restDmgMul:1),e.sinceHit=0,c=cb(r,0,s,a.softness,a.mass)*p.stableKbMul;a.vx+=i.x*c,a.vz+=i.z*c,a.hitFlash=.15,a.hurtT=a.hurtDur=.25,a.hurtX=i.x,a.hurtZ=i.z,a.lastHitBy=t?t.id:null,this.bus.emit(`hit`,{attacker:t,target:a,strength:Math.max(c,n*.6),crit:o}),e.phase!==`wobble`&&e.stability<=0&&n8(this,e)}updateBossFight(e){let t=this.boss;if(!t||this.state!==`playing`||t.flushed)return;let n=!1;for(let t of this.bosses)t.beatT+=e,t.beatT<wb||(t.beatT-=wb,t.beat++,n=!0);n&&this.bus.emit(`bossBeat`,{beat:t.beat});for(let t of this.bosses)!t.flushed&&t.f.state===`active`&&s8(this,t,e,n);if(n&&yb(this,t),t.minionT-=e,t.minionT<=0){t.minionT=p.minions.every;let e=this.aliveEnemies()-this.bosses.filter(e=>!e.flushed).length;this.spawnQueue.length===0&&e<p.minions.max&&this.spawnEnemy(mt(this.rng,this.level.id))}}hatch(e,t){let n=k(e.rt+t*(1.8+this.rng())/w,0),r=this.spawnEnemy(`potty`,{angle:e.rt,instant:!0});r.x=r.px=e.x,r.z=r.pz=e.z,r.y=r.py=e.y+1.6,r.spawn={style:`jump`,fx:r.x,fy:r.y,fz:r.z,tx:n.x,tz:n.z,dur:.6,peak:2.5},mb(r,`spawning`),this.bus.emit(`hatch`,{fighter:r})}spawnBoss(e,t=0){let n=v(e),r=pb(`boss`,`Shkibidon`);r.scale=p.body.scale*(n.size??1),r.radius*=n.size??1,r.power*=this.scale.power;let i=O(this.player.rt+Math.PI+(n.twins?t?.5:-.5:0));r.x=r.px=0,r.z=r.pz=0,r.y=r.py=C.waterY,r.facing=Math.atan2(i.z,i.x),r.spawn={style:`jump`,fx:0,fy:C.waterY,fz:0,tx:i.x,tz:i.z,dur:1.3,peak:6},mb(r,`spawning`),this.updateRing(r),this.fighters.push(r),this.bosses.push(Tb(r,e,t)),n.twins&&!t?this.spawnBoss(e,1):this.bus.emit(`bossAppear`,{fighter:r})}spitAt(e,t,n=`water`){let r=ew[n],i=r.flightTime,a=e.y+r.startY,o=t.x+t.mx*i*.3,s=t.z+t.mz*i*.3,c=A(D(o,s).d),l={id:this.nextSpitId++,kind:n,owner:e.kind===`boss`?null:e,x:e.x,y:a,z:e.z,vx:(o-e.x)/i,vz:(s-e.z)/i,vy:(c-a+.5*r.gravity*i*i)/i,tx:o,tz:s};this.spits.push(l),this.bus.emit(`spit`,{spit:l})}updateSpits(e){if(!this.spits.length)return;let t=[];for(let n of this.spits){let r=ew[n.kind];n.vy-=r.gravity*e,n.x+=n.vx*e,n.z+=n.vz*e,n.y+=n.vy*e;let i=D(n.x,n.z),a=Math.abs(i.d)<=C.halfWidth+.3?A(i.d):C.waterY;if(n.y>a||n.vy>0)t.push(n);else{for(let e of this.fighters){if(e.state!==`active`||e.kind===`boss`||e===n.owner)continue;let t=Math.hypot(e.x-n.x,e.z-n.z);if(t>r.radius+e.radius)continue;let i=t||1;this.hit(n.owner,e,r.dmg,r.kb,t>.001?{x:(e.x-n.x)/i,z:(e.z-n.z)/i}:{x:e.rnx,z:e.rnz})}this.bus.emit(`spitLand`,{x:n.x,y:a,z:n.z,kind:n.kind})}}this.spits=t}dropPeel(e){if(this.peels.length>=N.peel.max||ee(e.rd))return;let t={id:this.nextPeelId++,x:e.x,z:e.z,age:0,owner:e.id};this.peels.push(t),this.bus.emit(`peelDrop`,{peel:t})}spawnEnemy(e,t={}){let{kind:n,giant:r=!1,elite:i}=typeof e==`string`?{kind:e}:e,a=this.makeEnemy(n,r,i);a.abilityCd=.8;let o=t.angle??0;if(t.angle===void 0)for(let e=0;e<10&&(o=this.rng()*Math.PI*2,!(Math.abs(sb(o-this.player.rt))>.9));e++);let s=O(o);if(a.facing=Math.atan2(-s.z,-s.x),t.instant)a.x=a.px=s.x,a.z=a.pz=s.z;else{let e=t.style??this.pickStyle(),n=N.spawn;if(e===`sky`)a.x=s.x,a.z=s.z,a.y=n.dropHeight,a.spawn={style:`drop`,fx:s.x,fy:n.dropHeight,fz:s.z,tx:s.x,tz:s.z,dur:n.dropDuration,peak:0};else if(e===`floor`){let e=k(o,C.tube+2.5);a.x=e.x,a.z=e.z,a.y=C.floorY,a.spawn={style:`jump`,fx:a.x,fy:a.y,fz:a.z,tx:s.x,tz:s.z,dur:n.jumpDuration*1.2,peak:n.peak+2}}else{let e=this.rng()*Math.PI*2,t=this.rng()*.4*C.waterScale;a.x=Math.cos(e)*t*te,a.z=Math.sin(e)*t*ne,a.y=C.waterY,a.spawn={style:`jump`,fx:a.x,fy:a.y,fz:a.z,tx:s.x,tz:s.z,dur:n.jumpDuration,peak:n.peak}}a.px=a.x,a.py=a.y,a.pz=a.z,e!==`sky`&&(a.facing=Math.atan2(s.z-a.z,s.x-a.x)),mb(a,`spawning`)}return this.updateRing(a),this.fighters.push(a),this.bus.emit(`spawn`,{fighter:a}),a}makeEnemy(e,t,n=null){let r=pb(e,this.nameFor(e,t),t);return this.scaleEnemy(r),p8(r,n),this.chaosRule&&vC(this,r,this.chaosRule),r}transform(e,t){let n=pb(t,this.nameFor(t,e.giant),e.giant);this.scaleEnemy(n),p8(n,e.elite),Object.assign(e,{kind:t,name:n.name,radius:n.radius,mass:n.mass,speed:n.speed,power:n.power,softness:n.softness,windupT:0}),e.ai.panicT=0,e.ai.actT=0,e.ai.lunging=!1}scaleEnemy(e){e.power*=this.scale.power,e.softness*=this.scale.softness,e.speed*=this.scale.speed}pickStyle(){let e=N.spawn.styles,t=this.rng()*(e.water+e.sky+e.floor);return(t-=e.water)<0?`water`:(t-=e.sky)<0?`sky`:`floor`}aliveEnemies(){let e=this.born.length;for(let t of this.fighters)t.kind!==`player`&&t.kind!==`speaker`&&t.kind!==`duckling`&&t.state!==`gone`&&e++;return e}placeDuckling(){let e=N.levelTypes.guardDuck,t=pb(`duckling`,`duckling`);t.softness*=this.scale.power;let n=O(e.angle);t.x=t.px=n.x,t.z=t.pz=n.z,t.facing=Math.atan2(n.z,n.x),this.updateRing(t),this.fighters.push(t),this.duckling=t}updateDuckling(e){let t=this.duckling;if(!t||t.state!==`active`)return;t.wetness=Math.max(0,t.wetness-N.levelTypes.guardDuck.dry*e);let n=t.stun>0||Math.abs(t.rd)<.15?0:-Math.sign(t.rd)*t.speed;t.wx=t.rnx*n,t.wz=t.rnz*n}targetOf(e){let t=this.duckling;return!t||t.state!==`active`||this.player.state===`active`&&ub(e,this.player)<N.levelTypes.guardDuck.distract?this.player:t}chargeUlt(e){this.ultT>0||this.ultCharge>=1||(this.ultCharge=Math.min(1,this.ultCharge+e),this.ultCharge>.999&&(this.ultCharge=1,this.bus.emit(`ultReady`,{})))}updateUlt(e,t){let n=N.ult;if(this.ultT>0&&(this.ultT=Math.max(0,this.ultT-e)),t&&this.state===`playing`&&this.ultT<=0&&this.ultCharge>=1&&this.player.state===`active`){this.ultCharge=0,this.ultT=n.duration,this.player.invuln=Math.max(this.player.invuln,n.duration),this.player.vy=9,this.bus.emit(`ult`,{fighter:this.player}),this.plugT>0&&(this.plugT=0,this.bus.emit(`plugged`,{fighter:null,on:!1})),Sb(this);for(let e of this.bosses)e.flushed||e.f.state!==`active`||e.phase===`wobble`||(e.stability-=n.bossDmg,e.sinceHit=0,e.stability<=0&&n8(this,e))}if(!(this.ultT<=0))for(let e of this.enemies())e.state===`active`&&e.kind!==`boss`&&e.kind!==`speaker`&&(e.stun=Math.max(e.stun,.25),e.ai.panicT=0,e.ai.lunging=!1,e.wx=e.wz=0)}ultPulls(e){return this.ultT<=0||e===this.player||e===this.duckling?!1:e.kind!==`boss`||this.bossOf(e)?.phase===`wobble`}updatePlayer(e){let t=this.player;if(t.state!==`active`){t.wx=t.wz=0;return}let n=e.mx,r=e.mz;if(e.basisAngle!==void 0&&Math.abs(t.rd)<C.tube*2){let i=sb(Math.atan2(t.rnz,t.rnx)-e.basisAngle),a=Math.cos(i),o=Math.sin(i);[n,r]=[n*a-r*o,n*o+r*a]}let i=Math.hypot(n,r);i>1&&(n/=i,r/=i);let a=t.stun<=0,o=t.speed*(t.wetSlow>0?N.wet.slowFactor:1)*(t.heldT>0?c.love.slow:1);a?(t.wx=n*o,t.wz=r*o,i>.1&&(t.facing=Math.atan2(r,n))):t.wx=t.wz=0;let s=N.slap,l=N.punch;if(e.attack&&(t.attackBuf=l.buffer),a&&t.attackBuf>0&&t.attackCd<=0){t.attackBuf=0;let e=N.dash,n=St(t.stage,`shove`),r=n?l.comboLen:l.comboLen-1,i=n&&(t.dashT>0||t.dashCd>e.cooldown*t.cdMul-l.ramWindow);t.combo=i?l.comboLen-1:t.comboT>0?(t.combo+1)%r:0;let a=t.combo===l.comboLen-1,o=a&&St(t.stage,`whip`),c=N.whip,u=l.range+t.reach+(a?l.shove.range:0)+(o?c.extraRange:0),d=o?c.arcDeg:s.arcDeg;this.aimAssist(t,l.assistReach+t.reach);let f=a?l.shove.duration:s.duration;t.attackCd=(a?l.shove.cooldown:s.cooldown)*t.cdMul,t.attackT=t.attackDur=f,t.comboT=f+l.comboWindow;let p=Math.cos(t.facing),m=Math.sin(t.facing),h=a?l.shove.step:l.step;t.vx+=p*h,t.vz+=m*h,this.bus.emit(`swing`,{fighter:t,ram:i,whip:o});for(let e of this.enemies()){if(e.state!==`active`||!db(t,e,u,d))continue;let n=lb(t,e),r=n.x+p,i=n.z+m,f=Math.hypot(r,i)||1,h=a?s.dmg*l.shove.dmgMul:s.dmg,g=(a?s.baseKb*l.shove.kbMul:s.baseKb)*(o?c.kbMul:1);this.hit(t,e,h,g,{x:r/f,z:i/f})}}e.ability&&(t.abilityBuf=l.buffer),a&&t.abilityBuf>0&&t.abilityCd<=0&&St(t.stage,`plane`)&&(t.abilityBuf=0,this.throwPlane(t));let u=N.dash;if(a&&e.dash&&t.dashCd<=0&&St(t.stage,`dash`)){let e=i>.1?n/Math.max(i,1e-4):Math.cos(t.facing),a=i>.1?r/Math.max(i,1e-4):Math.sin(t.facing);t.facing=Math.atan2(a,e),t.vx+=e*u.speed,t.vz+=a*u.speed,t.dashT=u.duration,t.dashCd=u.cooldown*t.cdMul,t.dashHits.clear(),this.bus.emit(`dash`,{fighter:t})}}updateDashHits(){for(let e of this.fighters){if(e.state!==`active`||e.dashT<=0)continue;let t=e.kind===`player`;if(t||e.ai.lunging)for(let n of this.fighters){if(n===e||n.state!==`active`||e.dashHits.has(n.id)||(t?n.kind===`player`:n.kind===e.kind)||ub(e,n)>=e.radius+n.radius+.12)continue;e.dashHits.add(n.id);let r=t?N.dash.dmg:a[e.kind].dmg,i=t?N.dash.baseKb:a[e.kind].baseKb;this.hit(e,n,r,i,lb(e,n))}}}throwPlane(e){let t=N.plane;e.abilityCd=t.cooldown*e.cdMul,e.throwT=t.throwDuration;let n=this.planeTarget(e.x,e.z,e.facing);n&&(e.facing=Math.atan2(n.z-e.z,n.x-e.x));let r=Math.cos(e.facing),i=Math.sin(e.facing),a=e.x+r*(e.radius+.2),o=e.z+i*(e.radius+.2),s={id:this.nextPlaneId++,x:a,y:e.y+t.height,z:o,px:a,pz:o,dx:r,dz:i,age:0,owner:e.id,target:n?n.id:null};this.planes.push(s),this.bus.emit(`throw`,{fighter:e,plane:s})}planeTarget(e,t,n){let r=N.plane,i=r.assistDeg*Math.PI/360,a=null,o=1/0;for(let s of this.enemies()){if(s.state!==`active`||m8(s))continue;let c=Math.hypot(s.x-e,s.z-t);if(c>r.assistRange)continue;let l=Math.abs(sb(Math.atan2(s.z-t,s.x-e)-n));if(l>i)continue;let u=c*(1+l*2);u<o&&(a=s,o=u)}return a}updatePlanes(e){if(!this.planes.length)return;let t=N.plane,n=!1;for(let r of this.planes){r.px=r.x,r.pz=r.z,r.age+=e;let i=r.target===null?void 0:this.fighters.find(e=>e.id===r.target);if(i&&i.state===`active`){let n=Math.atan2(i.z-r.z,i.x-r.x),a=Math.atan2(r.dz,r.dx),o=Math.max(-t.turnRate*e,Math.min(t.turnRate*e,sb(n-a)));r.dx=Math.cos(a+o),r.dz=Math.sin(a+o)}r.x+=r.dx*t.speed*e,r.z+=r.dz*t.speed*e;let a=!1;for(let e of this.enemies()){if(e.state!==`active`||m8(e)||Math.hypot(e.x-r.x,e.z-r.z)>t.radius+e.radius)continue;let n=this.fighters.find(e=>e.id===r.owner)??null;this.hit(n,e,t.dmg,t.baseKb,{x:r.dx,z:r.dz}),a=!0;break}(a||r.age>t.life)&&(r.age=-1,n=!0,this.bus.emit(`planeGone`,{plane:r,hit:a}))}n&&(this.planes=this.planes.filter(e=>e.age>=0))}aimAssist(e,t){let n=null,r=1/0;for(let i of this.enemies()){if(i.state!==`active`||m8(i))continue;let a=ub(e,i);a>t+i.radius||Math.abs(sb(Math.atan2(i.z-e.z,i.x-e.x)-e.facing))<1.9&&a<r&&(n=i,r=a)}n&&(e.facing=Math.atan2(n.z-e.z,n.x-e.x))}*enemies(){for(let e of this.fighters)e.kind!==`player`&&e.kind!==`duckling`&&(yield e)}updateRing(e){let t=D(e.x,e.z);e.rd=t.d,e.rt=t.t,e.rnx=t.nx,e.rnz=t.nz}integrate(e,t){let n=N.physics.gravity;switch(e.state){case`spawning`:{let t=e.spawn,n=Math.min(1,e.stateT/t.dur);e.x=t.fx+(t.tx-t.fx)*n,e.z=t.fz+(t.tz-t.fz)*n;let r=A(0);if(e.y=t.style===`drop`?t.fy+(r-t.fy)*n*n:t.fy+(r-t.fy)*n+Math.sin(Math.PI*n)*t.peak,n>=1){let n=t.style===`drop`;e.spawn=null,e.hop=0,e.vx=e.vz=e.vy=0,e.mx=e.mz=e.wx=e.wz=0,mb(e,`active`),e===this.player&&(e.invuln=N.respawn.invuln),this.bus.emit(`landed`,{fighter:e}),n&&this.stomp(e)}return}case`active`:{if(e.kind===`speaker`){e.facing=Math.atan2(this.player.z-e.z,this.player.x-e.x),e.vx=e.vz=e.vy=e.mx=e.mz=e.hop=0,e.y=A(e.rd);return}let r=N.physics,i=this.event?.kind;e.kind!==`boss`&&this.boss?.phase===`aria`&&!this.boss.flushed&&(e.wx*=p.aria.slow,e.wz*=p.aria.slow);let a=this.level.type===`soapDay`?N.levelTypes.soapDay:null,o=e.hop>.02,s=e.slipT>0||i===`soap`,c=s?r.slipFriction:a?a.friction:o?r.airFriction:r.friction,l=Math.exp(-c*t);e.vx*=l,e.vz*=l;let u=s?r.slipAccel:o?r.airAccel:a?a.accel:r.accel,d=1-Math.exp(-u*t);if(e.mx+=(e.wx-e.mx)*d,e.mz+=(e.wz-e.mz)*d,!o){let i=-n*r.slope*j(e.rd)*t;e.vx+=e.rnx*i,e.vz+=e.rnz*i}if(i===`autoFlush`&&e.rd<C.halfWidth*.6&&e.kind!==`boss`&&e.kind!==`duckling`){let n=N.events.autoFlush.pull*(.6+(C.halfWidth-e.rd)/(C.halfWidth*2))*t;e.vx-=e.rnx*n,e.vz-=e.rnz*n}let f=this.ultPulls(e);if(f){let n=N.ult,r=t/Math.sqrt(Math.max(1,e.mass));e.vx+=(-e.rnx*n.pull-e.rnz*n.swirl)*r,e.vz+=(-e.rnz*n.pull+e.rnx*n.swirl)*r}let m=D(e.x,e.z,wC);if(Math.abs(m.d)<C.tube*2){let n=e.mx*m.nx+e.mz*m.nz,r=-e.mx*m.nz+e.mz*m.nx,i=m.d+n*t,a=D(e.x-m.nz*r*t,e.z+m.nx*r*t,TC);e.x=a.cx+a.nx*i,e.z=a.cz+a.nz*i;let o=sb(Math.atan2(a.nz,a.nx)-Math.atan2(m.nz,m.nx));if(o!==0){let t=Math.cos(o),n=Math.sin(o),r=e.mx*t-e.mz*n;e.mz=e.mx*n+e.mz*t,e.mx=r}}else e.x+=e.mx*t,e.z+=e.mz*t;e.x+=e.vx*t,e.z+=e.vz*t,e.vy-=(this.chaosRule===`lowGravity`?N.levelTypes.chaos.lowGravity.mul:1)*n*this.gravity*t,e.hop+=e.vy*t,e.hop<=0&&(e.hop=0,e.vy=0);let h=D(e.x,e.z,wC),g=ee(h.d);if(g){let t=g===`out`?1:-1,n=(e.vx*h.nx+e.vz*h.nz)*t,a=(i===`autoFlush`||f)&&g===`in`,o=this.bossOf(e);if(!(!(o&&o.phase!==`wobble`)&&(e.hop>.02||n>r.lipBreak||e.ai.panicT>0||a))){e.x=h.cx+h.nx*t*C.halfWidth,e.z=h.cz+h.nz*t*C.halfWidth,h.d=t*C.halfWidth,n>0&&(e.vx-=h.nx*t*n*1.3,e.vz-=h.nz*t*n*1.3);let r=(e.mx*h.nx+e.mz*h.nz)*t;r>0&&(e.mx-=h.nx*t*r,e.mz-=h.nz*t*r),g=null}}g?this.startFall(e,g):e.y=A(h.d)+e.hop;return}case`falling`:if(e.vy-=n*this.gravity*t,e.x+=e.vx*t,e.z+=e.vz*t,e.y+=e.vy*t,e.fallSide===`in`){EC.x=e.x,EC.z=e.z;let t=ie(EC,e.y,e.radius*.5);if(t){e.x=EC.x,e.z=EC.z;let n=e.vx*t.nx+e.vz*t.nz;n>0&&(e.vx-=t.nx*n,e.vz-=t.nz*n)}e.y<=C.waterY&&(e.y=C.waterY,mb(e,`sinking`),this.onSplash(e))}else{let t=D(e.x,e.z,wC),n=C.tube*.9+e.radius;e.y>-6&&t.d<n&&(e.x=t.cx+t.nx*n,e.z=t.cz+t.nz*n),e.y<=C.floorY&&(e.y=C.floorY,e.vx=e.vz=e.vy=0,mb(e,`down`),this.bus.emit(`landFloor`,{fighter:e}))}return;case`sinking`:{let n=Math.hypot(e.x,e.z),r=Math.max(0,n-t*2.4),i=Math.atan2(e.z,e.x)+t*(3+4/(r+.6));e.x=Math.cos(i)*r,e.z=Math.sin(i)*r,e.facing+=t*12,e.y=C.waterY-Math.min(1,e.stateT*.7)*.8,e.stateT>1.2&&this.finishFall(e);return}case`down`:e.stateT>N.respawn.downTime&&this.finishFall(e)}}stomp(e){let t=N.spawn,n=t.stompRadius*e.scale;for(let r of this.fighters){if(r===e||r.state!==`active`||r===this.duckling)continue;let i=ub(e,r);if(i>n+r.radius)continue;let a=lb(e,r),o=(t.stompKb*(1-i/(n+r.radius))+1.5)/r.mass;r.vx+=a.x*o,r.vz+=a.z*o,r.vy=Math.max(r.vy,4.5),r.stun=Math.max(r.stun,.25)}this.bus.emit(`stomp`,{fighter:e})}startFall(e,t){if(e.vx+=e.mx,e.vz+=e.mz,e.mx=e.mz=e.wx=e.wz=0,e.vy=Math.max(e.vy,3),e.fallSide=t,e.drained=t===`in`&&this.ultPulls(e),e.windupT=0,e.ai.lunging=!1,e.ai.fuseT=0,mb(e,`falling`),this.bus.emit(`fell`,{fighter:e,side:t}),e.elite===`double`&&nw(e)&&!e.drained&&this.state===`playing`&&(e.elite=null,e.elitePaid=!0,this.leaveCopies(e)),e===this.duckling)this.state===`playing`&&(this.state=`lost`,this.endTimer=1.2,this.bus.emit(`duckLost`,{fighter:e}));else if(e===this.player)t===`out`&&(this.lives--,this.livesLost++),this.bus.emit(`playerFell`,{side:t,lives:this.lives});else if(t===`out`&&e.kind!==`boss`&&this.level.type!==`flushOnly`){this.chargeUlt(N.ult.perKnockout);let t=Math.round(N.reward.knockout*this.scale.coins*this.coinMul(e));this.coins+=t,this.knockouts++,this.bus.emit(`knockout`,{fighter:e,coins:t})}}coinMul(e){return(e.giant?3:1)*(e.elite||e.elitePaid?c.bonus:1)*(a[e.kind]?.bonus??1)}onSplash(e){if(this.bus.emit(`splash`,{x:e.x,z:e.z,big:!0}),e===this.duckling)return;if(e===this.player){e.wetness+=N.wet.wetness*e.dmgTaken,e.wetSlow=N.wet.slowDuration+2;return}let t=this.bossOf(e);if(t){t.flushed=!0;let n=this.bosses.find(e=>!e.flushed),r=Math.round(p.flushCoins*this.scale.coins/this.bosses.length);if(this.coins+=r,this.knockouts++,this.flushes++,this.bestCombo=Math.max(this.bestCombo,1),n){n.angry=!0,n.phase===`wobble`&&o8(n),n.stability=n.maxStability,this.bus.emit(`twinFlush`,{fighter:e,left:n.f,coins:r});return}this.spits=[],Sb(this),this.bus.emit(`bossFlush`,{fighter:e,coins:r}),this.state===`playing`&&(this.state=`won`,this.endTimer=2.2);return}let n=a[e.kind]?.plugs&&!e.drained;if(n||this.plugT>0){let t=Math.round(N.reward.knockout*this.scale.coins*this.coinMul(e));this.coins+=t,this.knockouts++,this.bus.emit(`knockout`,{fighter:e,coins:t}),n&&(this.plugT=N.plug.duration,this.bus.emit(`plugged`,{fighter:e,on:!0}));return}this.combo=this.time-this.lastFlushTime<=N.reward.comboWindow?this.combo+1:1,this.lastFlushTime=this.time,this.bestCombo=Math.max(this.bestCombo,this.combo);let r=Math.round(N.reward.flush*(e.drained?1:this.combo)*this.scale.coins*this.coinMul(e));this.coins+=r,this.knockouts++,this.flushes++,e.drained||this.chargeUlt(N.ult.perFlush),this.bus.emit(`flush`,{fighter:e,combo:this.combo,coins:r})}finishFall(e){let t=this.bossOf(e);if(t&&e.fallSide===`out`){let n=D(e.x,e.z,wC);e.spawn={style:`jump`,fx:e.x,fy:e.y,fz:e.z,tx:n.cx,tz:n.cz,dur:1,peak:5},e.vx=e.vz=e.vy=0,e.mx=e.mz=e.wx=e.wz=0,e.fallSide=null,o8(t),mb(e,`spawning`),this.bus.emit(`bossBack`,{fighter:e})}else if(e===this.duckling)mb(e,`gone`);else if(e!==this.player){if(e.fallSide!==`out`||this.level.type!==`flushOnly`||this.state!==`playing`){mb(e,`gone`);return}e.wetness+=N.levelTypes.flushOnly.climbWetness;let t=D(e.x,e.z,wC);e.spawn={style:`jump`,fx:e.x,fy:e.y,fz:e.z,tx:t.cx,tz:t.cz,dur:.8,peak:5},e.vx=e.vz=e.vy=0,e.mx=e.mz=e.wx=e.wz=0,e.stun=0,e.fallSide=null,mb(e,`spawning`),this.bus.emit(`climbBack`,{fighter:e})}else this.lives<=0?(mb(e,`gone`),this.state===`playing`&&(this.state=`lost`,this.endTimer=.4)):(e.fallSide===`out`&&(e.wetness=0),this.jumpBack(e))}get canRevive(){return this.state===`lost`&&this.lives<=0}revive(){this.canRevive&&(this.state=`playing`,this.endTimer=-1,this.lives=1,this.player.wetness=0,this.jumpBack(this.player))}jumpBack(e){let t=D(e.x,e.z,wC);e.spawn={style:`jump`,fx:e.x,fy:e.y,fz:e.z,tx:t.cx,tz:t.cz,dur:N.respawn.jumpDuration,peak:4},e.vx=e.vz=e.vy=0,e.mx=e.mz=e.wx=e.wz=0,e.stun=0,e.fallSide=null,mb(e,`spawning`),this.bus.emit(`spawn`,{fighter:e})}resolveCollisions(){let e=this.fighters.filter(e=>e.state===`active`&&!m8(e)),t=N.spring;for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let i=e[n],o=e[r],s=o.x-i.x,c=o.z-i.z,l=Math.hypot(s,c),u=i.radius+o.radius;if(l>=u||l<1e-4||i.kind===`boss`&&i.hop>1||o.kind===`boss`&&o.hop>1||i.kind===`speaker`&&o.kind===`boss`||i.kind===`boss`&&o.kind===`speaker`)continue;let d=u-l,f=s/l,p=c/l,m=o.mass/(i.mass+o.mass),h=1-m;i.x-=f*d*m,i.z-=p*d*m,o.x+=f*d*h,o.z+=p*d*h;let g=(o.vx-i.vx)*f+(o.vz-i.vz)*p;if(g<0){let e=-(1+N.physics.restitution)*g/(1/i.mass+1/o.mass);i.vx-=f*e/i.mass,i.vz-=p*e/i.mass,o.vx+=f*e/o.mass,o.vz+=p*e/o.mass}for(let[e,n,r]of[[i,o,1],[o,i,-1]]){if(nw(e)&&a[e.kind].prickly&&e.ai.springCd<=0&&e.stun<=0&&n.kind!==`boss`&&n.kind!==`speaker`){let t=a[e.kind];e.ai.springCd=N.prick.cooldown,this.bus.emit(`prick`,{fighter:e}),this.hit(e,n,t.dmg,t.baseKb,{x:f*r,z:p*r})}if(n.kind===`duckling`||!nw(e)||!a[e.kind].bouncy||e.ai.springCd>0||e.stun>0)continue;e.ai.springCd=t.cooldown;let i=t.kb*(1+n.wetness/200);n.vx+=f*r*i/n.mass,n.vz+=p*r*i/n.mass,n.vy=Math.max(n.vy,3.5),n.stun=Math.max(n.stun,.2),e.vx-=f*r*t.selfKb,e.vz-=p*r*t.selfKb,this.bus.emit(`spring`,{fighter:e})}}}updatePeels(e){let t=N.peel,n=new Set;for(let r of this.peels)if(r.age+=e,r.age>t.life)n.add(r.id);else for(let e of this.fighters){if(e.state!==`active`||e.hop>.15||e===this.duckling||r.owner===e.id&&r.age<t.grace||Math.hypot(e.x-r.x,e.z-r.z)>t.radius+e.radius*.6)continue;let i=e.mx+e.vx,a=e.mz+e.vz,o=Math.hypot(i,a);o<.1&&(i=Math.cos(e.facing),a=Math.sin(e.facing),o=1),e.vx+=i/o*t.slipKb,e.vz+=a/o*t.slipKb,e.vy=5,e.stun=t.slipStun,e.slipT=.8,e.windupT=0,n.add(r.id),this.bus.emit(`slip`,{fighter:e});break}n.size&&(this.peels=this.peels.filter(e=>!n.has(e.id)))}startEvent(e){let t=N.events;if(this.event={kind:e,t:0,dur:t[e].duration},this.lastEvent=e,e===`brush`)this.brush={t:this.player.rt+Math.PI,dir:this.rng()<.5?1:-1,hit:new Set};else if(e===`duckRain`)this.duckTimer=0;else if(e===`dance`)for(let e of this.enemies())e.windupT=0,e.ai.lunging=!1;this.bus.emit(`arenaEvent`,{kind:e})}endEvent(){let e=this.event;e&&(this.event=null,this.brush=null,this.eventTimer=N.events.every[0]+this.rng()*(N.events.every[1]-N.events.every[0]),this.bus.emit(`arenaEventEnd`,{kind:e.kind}))}updateEvents(e){if(this.state!==`playing`){this.event&&this.endEvent();return}let t=this.event;if(!t){if(!this.eventsOn||(this.eventTimer-=e,this.eventTimer>0||this.aliveEnemies()===0))return;let t=(this.level.boss?CC:SC).filter(e=>e!==this.lastEvent&&(e!==`soap`||this.level.type!==`soapDay`));this.startEvent(t[Math.floor(this.rng()*t.length)]);return}t.t+=e;let n=N.events;switch(t.kind){case`duckRain`:this.duckTimer-=e,this.duckTimer<=0&&(this.duckTimer=n.duckRain.every,this.dropDuck());break;case`brush`:{let t=this.brush,r=n.brush;t.t=sb(t.t+t.dir*r.speed*e);for(let e of this.fighters){if(e.state!==`active`||t.hit.has(e.id)||Math.abs(sb(e.rt-t.t))*w>r.width||Math.abs(e.rd)>C.halfWidth+.6)continue;t.hit.add(e.id);let n=-e.rnz*t.dir,i=e.rnx*t.dir,a=n*.75+e.rnx*.65,o=i*.75+e.rnz*.65,s=Math.hypot(a,o);this.hit(null,e,r.dmg,r.kb,{x:a/s,z:o/s})}break}case`dance`:{let e=t.dur-t.t;for(let t of this.enemies())t.state===`active`&&(t.stun=Math.max(t.stun,Math.min(e,.3)),t.wx=t.wz=0)}}t.t>=t.dur&&this.endEvent()}dropDuck(){let e=N.events.duckRain,t=this.player,n,r;if(this.rng()<.35&&t.state===`active`)n=t.rt+(this.rng()-.5)*.3,r=t.rd+(this.rng()-.5)*1.2;else{let e=this.fighters.filter(e=>e.kind!==`player`&&e.kind!==`duckling`&&e.state===`active`),t=e.length&&this.rng()<.7?e[Math.floor(this.rng()*e.length)]:null;n=t?t.rt+(this.rng()-.5)*.15:this.rng()*Math.PI*2,r=t?t.rd+(this.rng()-.5)*.8:(this.rng()-.5)*2*C.halfWidth}r=Math.max(-C.halfWidth,Math.min(C.halfWidth,r));let i=k(n,r);this.ducks.push({id:this.nextDuckId++,x:i.x,z:i.z,y:e.height,vy:0,warn:e.warn})}updateDucks(e){if(!this.ducks.length)return;let t=N.events.duckRain,n=N.physics.gravity,r=[];for(let i of this.ducks){if(i.warn>0){i.warn-=e,r.push(i);continue}i.vy-=n*e,i.y+=i.vy*e;let a=A(D(i.x,i.z).d);if(i.y>a)r.push(i);else{for(let e of this.fighters){if(e.state!==`active`||Math.hypot(e.x-i.x,e.z-i.z)>t.radius+e.radius)continue;let n=e.x-i.x,r=e.z-i.z,a=Math.hypot(n,r);a<.001?(n=e.rnx,r=e.rnz):(n/=a,r/=a),this.hit(null,e,t.dmg,t.kb,{x:n,z:r})}this.bus.emit(`duckLand`,{x:i.x,y:a,z:i.z})}}this.ducks=r}updateKing(e){let t=N.levelTypes.king;if(this.surviveT=Math.max(0,this.surviveT-e),this.surviveT<=0){this.state=`won`,this.endTimer=1.6;for(let e of this.enemies())e.state===`active`&&(e.vx+=e.rnx*t.finaleKb,e.vz+=e.rnz*t.finaleKb,e.vy=7,e.stun=2)}else this.spawnTimer-=e,this.spawnTimer>0||(this.spawnTimer=t.spawnEvery,this.level.first&&this.waveIndex<0?(this.waveIndex=0,this.spawnEnemy(this.level.first)):this.aliveEnemies()<Math.min(t.maxCap,t.max+t.perLevel*this.level.id)&&this.spawnEnemy(this.rng()<t.giantChance?{kind:pt(this.rng,this.level.id),giant:!0}:mt(this.rng,this.level.id)))}updateWaves(e){if(this.state!==`playing`)return;if(this.level.type===`king`){this.updateKing(e);return}if(this.spawnQueue.length>0){this.spawnTimer-=e,this.spawnTimer<=0&&(this.spawnEnemy(this.spawnQueue.shift()),this.spawnTimer=this.level.waves[this.waveIndex].interval);return}let t=this.aliveEnemies(),n=this.waveIndex+1>=this.level.waves.length;t>(n||this.waveIndex<0?0:N.waveOverlap)||(this.waveDelay-=e,this.waveDelay>0||(n?(this.state=`won`,this.endTimer=.8):(this.waveIndex++,this.waveIndex===0&&this.level.boss&&!this.bosses.length&&this.spawnBoss(this.level.boss),this.spawnQueue=[...this.level.waves[this.waveIndex].enemies],this.spawnTimer=0,this.waveDelay=N.waveDelay,this.bus.emit(`wave`,{index:this.waveIndex,total:this.level.waves.length}))))}updateEnd(e){this.endTimer<0||(this.endTimer-=e,this.endTimer>=0||(this.state===`won`?this.bus.emit(`win`,{}):this.state===`lost`&&this.bus.emit(`lose`,{})))}};function nw(e){return e.kind!==`player`&&e.kind!==`boss`&&e.kind!==`speaker`&&e.kind!==`duckling`}function rw(e,t){e.stateT+=t,e.stun=Math.max(0,e.stun-t),e.attackCd=Math.max(0,e.attackCd-t),e.attackT=Math.max(0,e.attackT-t),e.comboT=Math.max(0,e.comboT-t),e.attackBuf=Math.max(0,e.attackBuf-t),e.abilityCd=Math.max(0,e.abilityCd-t),e.throwT=Math.max(0,e.throwT-t),e.abilityBuf=Math.max(0,e.abilityBuf-t),e.hurtT=Math.max(0,e.hurtT-t),e.dashT=Math.max(0,e.dashT-t),e.dashT<=0&&(e.ai.lunging=!1),e.dashCd=Math.max(0,e.dashCd-t),e.invuln=Math.max(0,e.invuln-t),e.slipT=Math.max(0,e.slipT-t),e.wetSlow=Math.max(0,e.wetSlow-t),e.heldT=Math.max(0,e.heldT-t),e.hitFlash=Math.max(0,e.hitFlash-t),e.ai.springCd=Math.max(0,e.ai.springCd-t)}var iw=1/60,aw=0xfff7e6,ow=class{constructor(e,t){r(this,`platform`,void 0),r(this,`save`,void 0),r(this,`bus`,new rC),r(this,`world`,void 0),r(this,`renderer`,void 0),r(this,`input`,void 0),r(this,`audio`,new le),r(this,`sfx`,new Se(this.audio)),r(this,`music`,new _e(this.audio)),r(this,`mute`,new de(e=>this.audio.setMuted(e))),r(this,`hud`,void 0),r(this,`screens`,void 0),r(this,`fx`,void 0),r(this,`ads`,void 0),r(this,`adOpen`,!1),r(this,`revives`,0),r(this,`chestAdAt`,0),r(this,`dailyShown`,!1),r(this,`featsSeen`,new Map),r(this,`phase`,`menu`),r(this,`acc`,0),r(this,`last`,performance.now()),r(this,`hitstop`,0),r(this,`night`,void 0),r(this,`nightPx`,0),r(this,`quality`,new i),this.platform=e,this.save=t;let n=e=>document.getElementById(e);this.renderer=new lS(n(`game`),n(`labels`)),this.input=new iC(n(`game`),n(`touch`)),this.hud=new hS(n(`hud`),()=>{this.phase===`playing`&&this.pause()}),this.screens=new CS(n(`screens`)),this.fx=new st(n(`fx`)),this.night=n(`night`),this.ads=S(n(`app`),e,{onStart:()=>this.setAdOpen(!0),onEnd:()=>this.setAdOpen(!1)}),this.checkFeats(!1),this.renderer.setOutfit(t.outfit),this.mute.set(`user`,t.muted),e.onAudio(e=>this.mute.set(`platform`,!e)),e.onPause(e=>{this.mute.set(`platformPause`,e),e&&this.phase===`playing`&&this.pause()});let a=()=>this.audio.init();for(let e of[`pointerup`,`keydown`,`touchend`])window.addEventListener(e,a);this.music.play(),n(`screens`).addEventListener(`click`,e=>{e.target.closest(`button`)&&this.sfx.click()}),this.newWorld(),this.showMenu(),window.addEventListener(`keydown`,t=>{!this.adOpen&&(t.code===`Escape`&&e.escPauses||t.code===`KeyP`)&&(this.phase===`playing`?this.pause():this.phase===`paused`&&this.resume())}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.phase===`playing`&&this.pause()}),window.addEventListener(`blur`,()=>{this.phase===`playing`&&this.pause()}),requestAnimationFrame(e=>this.frame(e))}showMenu(){if(this.music.play(),this.newWorld(),!this.dailyShown&&this.save.maxLevel>1&&this.dailyReady())return this.showDaily();this.setPhase(`menu`),this.screens.menu(this.save,this.heroPic(aw),()=>this.start(),()=>this.showShop(()=>this.showMenu()),{ready:cn(this.save,Date.now())===0||ln(this.save),onOpen:()=>this.showWardrobe()},{ready:this.dailyReady(),onOpen:()=>this.showDaily()},{ready:tr(this.save),onOpen:()=>this.showFeats()},this.canHeroUp()?{onAd:()=>void this.heroUp()}:null,this.soundToggle())}checkFeats(e=!0){for(let t of Sn){let n=En(this.save,t);n<=(this.featsSeen.get(t.id)??0)||(this.featsSeen.set(t.id,n),e&&(this.screens.featToast(t.id,t.icon),this.sfx.upgrade()))}}bindFeats(){let e=this.bus,t=e=>{Cn(this.save,e),this.checkFeats()},n=e=>{(e.elite||e.elitePaid)&&t(`elite`)};e.on(`flush`,({fighter:e,combo:r})=>{wn(this.save,`combo`,r),t(`flush`),n(e)}),e.on(`knockout`,({fighter:e})=>{e.fallSide===`out`&&t(`floor`),n(e)}),e.on(`twinFlush`,()=>t(`flush`)),e.on(`bossFlush`,()=>{t(`flush`),t(`boss`)}),e.on(`planeGone`,({hit:e})=>{e&&t(`plane`)}),e.on(`slip`,({fighter:e})=>{e!==this.world.player&&t(`slip`)}),e.on(`ult`,()=>t(`ult`)),e.on(`playerFell`,({side:e})=>{e===`in`&&t(`self`)})}showFeats(e){this.setPhase(`shop`),this.screens.feats(this.save,er(this.save),e=>{nr(this.save,e)&&(this.store(),this.audio.init(),this.sfx.upgrade(),this.showFeats(e))},()=>this.showMenu(),e)}dailyReady(){return vn(this.save,_n(Date.now()))}showDaily(){this.dailyShown=!0,this.setPhase(`shop`);let e=yn(this.save),t=this.ads.config.dailyMul;this.screens.daily({gifts:e,step:this.save.dailyStep,ready:this.dailyReady(),onTake:()=>this.takeDaily(1),ad:this.ads.available&&!e[this.save.dailyStep].skin?{mul:t,onAd:async()=>{await this.watchAd(`daily`)&&this.takeDaily(t)}}:null,onBack:()=>this.showMenu()})}takeDaily(e){let t=bn(this.save,_n(Date.now()),e);if(!t)return this.showMenu();this.store(),this.checkFeats(!1),this.audio.init(),this.sfx.chestOpen(),this.screens.loot(t,this.lootPic(t),{onWear:()=>{t.skin&&this.wear(t.skin),this.showMenu()},onOk:()=>this.showMenu()})}lootPic({skin:e}){return e?an(e)===`trail`?bS(e):this.heroPic(aw,{...this.save.outfit,[an(e)]:e}):``}heroPic(e,t=this.save.outfit){return this.renderer.portraits.take(xt(this.save.heroLevel).model,t,e)}showWardrobe(){this.setPhase(`shop`);let e=()=>cn(this.save,Date.now());this.screens.wardrobe({save:this.save,wait:e,canAd:()=>this.ads.available&&Date.now()-this.chestAdAt>=this.ads.config.chestCooldown*1e3,hero:()=>this.heroPic(aw),thumb:e=>an(e)===`trail`?bS(e):this.renderer.portraits.take(`piece`,{[an(e)]:e},0xffffff,!0),onOpen:t=>{(t===`golden`||e()===0)&&this.openChest(t)},onAd:async()=>{await this.watchAd(`chest`)&&(this.chestAdAt=Date.now(),this.openChest(`plain`))},onWear:e=>{this.wear(e),this.showWardrobe()},onBack:()=>this.showMenu()})}wear(e){hn(this.save,e)&&(this.renderer.setOutfit(this.save.outfit),this.store(),this.audio.init(),this.sfx.pop())}openChest(e){let t=pn(this.save,e,Date.now());if(!t)return;this.store(),this.checkFeats(!1),this.audio.init(),this.sfx.chestShake();let{skin:n}=t;this.screens.chest(e,t,this.lootPic(t),{onTap:()=>this.sfx.chestOpen(),onWear:()=>{n&&this.wear(n),this.showWardrobe()},onOk:()=>this.showWardrobe()})}store(){this.platform.save(JSON.stringify(this.save))}soundToggle(){return{on:()=>!this.save.muted,toggle:()=>{this.save.muted=!this.save.muted,this.mute.set(`user`,this.save.muted),this.store()}}}setAdOpen(e){this.adOpen=e,this.mute.set(`ad`,e),this.screens.setInert(e)}async watchAd(e){let t=await this.ads.rewarded(e);return t!==`rewarded`&&this.screens.toast(F(t===`skipped`?`ad.skipped`:`ad.failed`)),t===`rewarded`}canHeroUp(){let e=(Date.now()-this.save.heroUpAt)/1e3,t=e<0||e>=this.ads.config.heroUpCooldown;return this.ads.available&&t&&this.save.heroLevel<N.xp.maxLevel}async heroUp(){if(!await this.watchAd(`heroUp`))return;let e=xt(this.save.heroLevel).n;this.save.heroLevel++,this.save.heroUpAt=Date.now(),this.store();let t=xt(this.save.heroLevel).n;this.audio.init(),t>e?(this.sfx.fanfare(),this.screens.evolution(t,this.heroPic(aw),Ct(t),()=>this.showMenu())):(this.sfx.upgrade(),this.showMenu())}canFreeUp(e){return this.ads.available&&!cr(this.save.stats[e])&&(this.save.adUps[e]??0)<this.ads.config.upsPerStat}async freeUp(e){return await this.watchAd(`statUp`)?(this.save.stats[e]++,this.save.adUps[e]=(this.save.adUps[e]??0)+1,this.store(),this.audio.init(),this.sfx.upgrade(),!0):!1}onLose(){!this.ads.available||!this.world.canRevive||this.revives>=this.ads.config.revivesPerLevel?this.finish(!1):(this.setPhase(`offer`),this.screens.revive(async()=>{await this.watchAd(`revive`)&&(this.revives++,this.world.revive(),this.resume(),document.hidden&&this.pause())},()=>{this.screens.hide(),this.finish(!1)}))}async nextLevel(){await this.ads.interstitial(`nextLevel`),this.start()}showShop(e){this.setPhase(`shop`),this.screens.shop(this.save,e=>this.buy(e),()=>this.start(),e,{canUse:e=>this.canFreeUp(e),onAd:e=>this.freeUp(e)})}buy(e){let t=this.save.stats[e],n=sr(t);return cr(t)||this.save.coins<n?!1:(this.save.coins-=n,this.save.stats[e]=t+1,this.store(),this.audio.init(),this.sfx.upgrade(),!0)}start(){this.audio.init(),this.newWorld(),this.world.level.boss?this.music.stop():this.music.play(),this.hud.bank=this.save.coins,this.screens.hide(),this.fx.clear(),this.setPhase(`playing`);let{boss:e,type:t,id:n}=this.world.level;this.platform.levelEvent(`level_started`,n),e?this.fx.banner(this.bossName(),`boss`):ce(n)?this.fx.banner(F(`arena.${se(n).id}`),`event`):this.fx.banner(t?F(`type.${t}`):F(`intro`,{n}),`intro`)}bossName(){let e=_(this.world.level.boss??1);return F(e>1?`boss.name${e}`:`boss.name`)}updateNight(){let e=this.world,t=e.level.type===`night`&&this.phase!==`menu`&&this.phase!==`shop`,n=this.night;if(n.style.opacity=t?e.event?.kind===`dance`?`0.35`:`1`:`0`,!t)return;let r=e.player,i=this.renderer.worldToScreen(r.x,r.y+.8,r.z);n.style.transform=`translate(${i.x}px, ${i.y}px) translate(-50%, -50%)`;let a=N.levelTypes.night,o=Math.round(this.renderer.pxPerUnit());o!==this.nightPx&&(this.nightPx=o,n.style.setProperty(`--clear`,`${o*a.clear}px`),n.style.setProperty(`--dark`,`${o*a.dark}px`))}pause(){this.setPhase(`paused`),this.mute.set(`pause`,!0),this.screens.pause(()=>this.resume(),async()=>{this.save.coins+=this.world.coins,this.gainXp(Et(this.world.knockouts,this.world.flushes,!1,this.world.level.id)),this.store(),this.showMenu(),await this.ads.interstitial(`toMenu`),this.mute.set(`pause`,!1)},this.soundToggle())}resume(){this.screens.hide(),this.mute.set(`pause`,!1),this.setPhase(`playing`),this.last=performance.now()}setPhase(e){this.phase=e,this.hud.setVisible(e===`playing`||e===`paused`),this.input.setEnabled(e===`playing`)}newWorld(){this.bus.clear(),this.revives=0;let e=xt(this.save.heroLevel).n;this.world=new tw(gt(this.save.level),this.bus,{nameFor:I,player:or(this.save.stats),stage:e}),this.input.setSkills(St(e,`dash`),St(e,`plane`)),this.renderer.setArena(se(this.save.level)),this.bindEvents(),this.bindFeats(),this.quality.restart(),this.acc=0}frame(e){let t=(e-this.last)/1e3,n=Math.min(.1,t);if(this.last=e,this.phase===`playing`&&!this.adOpen&&this.quality.frame(t)&&this.renderer.setQuality(this.quality.scale),!this.adOpen&&(this.phase===`playing`||this.phase===`over`)){if(this.hitstop>0)this.hitstop-=n;else{this.acc+=n;let e=this.phase===`playing`&&this.acc>=iw?this.readInput():xC;for(;this.acc>=iw;)this.world.step(iw,e),e={...e,attack:!1,dash:!1,ability:!1,ult:!1},this.acc-=iw}}this.renderer.sync(this.world,this.acc/iw,this.phase===`paused`?0:n),this.updateNight(),this.hud.update(this.world),this.renderer.render(),requestAnimationFrame(e=>this.frame(e))}readInput(){let e=this.input.read(),{right:t,fwd:n,angle:r}=this.renderer.groundBasis();return{mx:t.x*e.x+n.x*e.y,mz:t.z*e.x+n.z*e.y,attack:e.attack,dash:e.dash,ability:e.ability,ult:e.ult,basisAngle:r}}popAt(e,t,n,r,i=``){let a=this.renderer.worldToScreen(t,n,r);this.fx.pop(e,a.x,a.y,i)}bindEvents(){let e=this.bus,t=this.renderer,n=t.particles;e.on(`swing`,({fighter:e,ram:n,whip:r})=>{this.sfx.swing(),r?(this.sfx.dash(),t.whipLash(e,N.whip.extraRange+N.punch.range),t.addShake(.12)):e.kind===`player`&&t.swoosh(e,e.combo===2),n&&this.popAt(F(`fx.ram`),e.x,e.y+2.1,e.z,`strong`)}),e.on(`hit`,({attacker:e,target:r,strength:i,crit:a})=>{this.sfx.slap(),e?.kind===`player`&&e.combo===2&&(this.sfx.shove(),t.addPunch(.06),t.addShake(.2),this.hitstop=Math.max(this.hitstop,.09),n.burst(r.x,r.y+.5,r.z,10,0xffffff,{speed:5,up:1.5,size:.1,life:.35})),i>9&&t.addPunch(.04),a&&(this.sfx.crit(),this.popAt(F(`fx.crit`),r.x,r.y+1.9,r.z,`crit`),this.hitstop=.1),r.kind===`player`&&this.sfx.squeak(),r.kind===`duckling`&&this.sfx.quack(),t.squash(r.id),n.burst(r.x,r.y+.6,r.z,8,r.kind===`player`?0xffffff:0xffe066,{speed:3+i*.3,size:.07}),this.popAt(Ee(`fx.slap`),r.x,r.y+1.2,r.z,i>8?`strong`:``),t.addShake(.12+i*.03),i>7&&(this.hitstop=Math.max(this.hitstop,.07))}),e.on(`throw`,({fighter:e})=>{this.sfx.paperThrow(),this.popAt(F(`fx.plane`),e.x,e.y+1.6,e.z,`slip`),n.burst(e.x,e.y+.7,e.z,5,0xffffff,{speed:1.5,up:1,size:.06,life:.3})}),e.on(`planeGone`,({plane:e,hit:t})=>{this.sfx.crumple(),n.burst(e.x,e.y,e.z,t?10:5,0xfbf8ef,{speed:t?3:1.5,up:1.5,size:.07,life:.4})}),e.on(`dash`,({fighter:e})=>{this.sfx.dash(),n.burst(e.x,e.y+.2,e.z,6,0xffffff,{speed:2,up:1,size:.06,life:.4})});let r=ft(this.world.level.id),i=d(this.world.level.id);e.on(`spawn`,({fighter:e})=>{this.sfx.pop(),e.kind===r&&(r=void 0,this.sfx.event(),this.fx.banner(F(`debut.${e.kind}`),`event`)),e.elite&&e.elite===i&&(i=void 0,this.sfx.event(),this.fx.banner(F(`elite.${e.elite}`),`event`)),e.y<=C.waterY+.5&&n.burst(e.x,C.waterY+.1,e.z,14,t.splashColor,{speed:2.5,up:5,size:.1})}),e.on(`stomp`,({fighter:e})=>{this.sfx.thud(),n.burst(e.x,e.y+.1,e.z,16,0xffffff,{speed:4,up:2,size:.1,life:.5}),t.addShake(.15+e.scale*.05)}),e.on(`lunge`,({fighter:e})=>{this.sfx.dash(),this.popAt(Ee(`fx.lunge`),e.x,e.y+1.3,e.z,`panic`)}),e.on(`spring`,({fighter:e})=>{this.sfx.boing(),this.popAt(Ee(`fx.boing`),e.x,e.y+1.2,e.z,`slip`)}),e.on(`bossAppear`,({fighter:e})=>{this.sfx.splash(),this.sfx.bossHonk(),t.addShake(.4),n.burst(0,C.waterY+.2,0,40,t.splashColor,{speed:5,up:10,size:.14,life:1}),this.fx.banner(this.bossName(),`boss`)}),e.on(`bossBeat`,({beat:e})=>{this.sfx.bossBeat(e),e%4==0&&t.addPunch(.015)}),e.on(`bossWindup`,({fighter:e})=>{this.sfx.bossHonk(),this.popAt(F(`fx.bossHonk`),e.x,e.y+3,e.z,`crit`)}),e.on(`bossWobble`,({fighter:e})=>{this.sfx.crit(),this.sfx.boing(),t.addShake(.3),this.hitstop=.15,n.burst(e.x,e.y+2.4,e.z,20,0xffe14d,{speed:4,up:3,size:.12,life:.7}),this.fx.banner(F(`fx.bossWobble`),`event`)}),e.on(`bossBack`,({fighter:e})=>{this.popAt(F(`fx.bossBack`),e.x,e.y+2,e.z,`panic`)}),e.on(`bossFlush`,({fighter:e,coins:r})=>{this.sfx.flush(5),this.sfx.fanfare(),t.toilet.flush(3),t.addShake(.8),t.addPunch(.2),this.hitstop=.2;for(let t of[0xff0090,58879,0xffe600,2883402,0xff5a00,9181951])n.burst(e.x,C.waterY+.3,e.z,30,t,{speed:5,up:14,size:.13,life:1.8});this.fx.banner(F(`fx.greatFlush`),`flush c4 great`),this.popAt(`+${r}`,e.x,C.waterY+2,e.z,`coins`),this.hud.bumpCoins()}),e.on(`ultReady`,()=>{this.sfx.ultReady();let e=this.world.player;this.popAt(F(`btn.ult`),e.x,e.y+2,e.z,`strong`)}),e.on(`ult`,()=>{this.sfx.ult(),this.sfx.flush(4),t.toilet.flush(3),t.addShake(.5),t.addPunch(.15),this.hitstop=.12,this.fx.banner(F(`fx.ult`),`flush great`)}),e.on(`twinFlush`,({fighter:e,left:r,coins:i})=>{this.sfx.flush(3),t.toilet.flush(2),t.addShake(.5),n.burst(e.x,C.waterY+.3,e.z,40,t.splashColor,{speed:5,up:12,size:.13,life:1.2}),this.fx.banner(F(`fx.twinFlush`),`event`),this.popAt(`+${i}`,e.x,C.waterY+2,e.z,`coins`),this.popAt(F(`fx.twinAngry`),r.x,r.y+3,r.z,`panic`),this.hud.bumpCoins()}),e.on(`bossStage`,({fighter:e})=>{this.sfx.stage(),this.sfx.boom(),t.addShake(.6),t.addPunch(.12),this.hitstop=.15;for(let t of[0xffd23f,0xff2f4d,0xffffff])n.burst(e.x,e.y+1.5,e.z,24,t,{speed:8,up:6,size:.16,life:.8});this.fx.banner(F(`fx.bossStage`),`boss`)}),e.on(`bossTrick`,({fighter:e,trick:t})=>{t===`aria`?this.sfx.aria():t===`air`&&this.sfx.rocket(),(t===`aria`||t===`air`||t===`babies`)&&this.popAt(F(`fx.${t}`),e.x,e.y+3.2,e.z,`crit`)}),e.on(`hatch`,({fighter:e})=>{this.sfx.baby(),n.burst(e.x,e.y,e.z,10,t.splashColor,{speed:2.5,up:4,size:.1,life:.5})}),e.on(`bossSlam`,({fighter:e})=>{this.sfx.slam(),t.addShake(.6),t.squash(e.id),n.burst(e.x,e.y+.15,e.z,26,0xffffff,{speed:8,up:2,size:.17,life:.45}),this.popAt(F(`fx.slam`),e.x,e.y+2.5,e.z,`strong`)}),e.on(`bossHaunt`,({fighter:e,x:t,y:r,z:i})=>{this.sfx.poof();for(let a of[{x:t,y:r,z:i},e])n.burst(a.x,a.y+1,a.z,16,0xc9b8ff,{speed:2.5,up:2,size:.16,life:.5,grav:-1})}),e.on(`bossBoo`,({fighter:e})=>{this.sfx.boo(),t.addShake(.35),this.popAt(F(`fx.boo`),e.x,e.y+3,e.z,`strong`)}),e.on(`climbBack`,({fighter:e})=>this.popAt(F(`fx.climbBack`),e.x,e.y+1,e.z,`panic`)),e.on(`bossBlocked`,({fighter:e})=>{this.sfx.clank(),this.popAt(F(`fx.blocked`),e.x,e.y+3,e.z,`slip`)}),e.on(`soundWave`,({x:e,y:r,z:i})=>{this.sfx.soundWave(),t.addShake(.15),n.burst(e,r+.6,i,12,0xff5fd2,{speed:6,up:1,size:.1,life:.35})}),e.on(`speakerBroken`,({fighter:e,left:r})=>{this.sfx.crash(),t.addShake(.3);for(let t of[6963158,0xffe14d,1905700])n.burst(e.x,e.y+.8,e.z,10,t,{speed:5,up:5,size:.14,life:.7});r===0&&this.world.ultT<=0&&!this.world.boss?.flushed&&this.fx.banner(F(`fx.bossOpen`),`event`)}),e.on(`spit`,({spit:e})=>{e.kind===`toast`?this.sfx.toast():e.kind===`rocket`?this.sfx.rocket():this.sfx.spit()}),e.on(`suck`,({fighter:e})=>{this.sfx.suck(),this.popAt(Ee(`fx.suck`),e.x,e.y+1.6,e.z,`slip`)}),e.on(`jelly`,({fighter:e})=>{this.sfx.jelly(),this.popAt(Ee(`fx.jelly`),e.x,e.y+1.6,e.z,`slip`),n.burst(e.x,e.y+.6,e.z,8,6283402,{speed:3,up:3,size:.08,life:.45})}),e.on(`teleport`,({fighter:e,x:t,y:r,z:i})=>{this.sfx.poof(),n.burst(t,r+.6,i,14,0xff4d3a,{speed:2.5,up:2,size:.12,life:.45,grav:2}),n.burst(e.x,e.y+.6,e.z,12,4866904,{speed:2.5,up:2,size:.13,life:.45,grav:0}),this.popAt(Ee(`fx.ninja`),e.x,e.y+1.7,e.z,`panic`)}),e.on(`prick`,({fighter:e})=>{this.sfx.prick(),this.popAt(Ee(`fx.hug`),e.x,e.y+1.8,e.z,`slip`)}),e.on(`blastCharge`,()=>this.sfx.countdown()),e.on(`blast`,({fighter:e})=>{this.sfx.boom(),t.addShake(.35),t.addPunch(.05);for(let t of[0xff7a1a,0xffd23f,0xffffff])n.burst(e.x,e.y+.5,e.z,16,t,{speed:8,up:3,size:.15,life:.45,grav:4});this.popAt(F(`fx.ding`),e.x,e.y+1.8,e.z,`crit`)}),e.on(`split`,({fighter:e})=>{this.sfx.splat(),t.addShake(.25),n.burst(e.x,e.y+.7,e.z,22,0xff4d5e,{speed:4,up:5,size:.12,life:.7}),n.burst(e.x,e.y+.7,e.z,8,1905700,{speed:4,up:5,size:.05,life:.7}),this.popAt(F(`fx.split`),e.x,e.y+1.8,e.z,`strong`)}),e.on(`foil`,({fighter:e,left:r})=>{if(t.squash(e.id),r>0)this.sfx.foil(),this.popAt(Ee(`fx.foil`),e.x,e.y+1.6,e.z,`slip`),n.burst(e.x,e.y+.7,e.z,7,0xdfe8f2,{speed:3,up:2.5,size:.08,life:.4});else{this.sfx.foilTear(),t.addShake(.2);for(let t of[0xffffff,0xb4c3d3])n.burst(e.x,e.y+.7,e.z,14,t,{speed:5,up:4,size:.13,life:.6});this.popAt(F(`fx.foilTear`),e.x,e.y+1.8,e.z,`strong`)}}),e.on(`ghost`,({fighter:e,faded:t})=>{t&&this.sfx.ghost(),n.burst(e.x,e.y+.7,e.z,6,0xbfe8ff,{speed:1.5,up:1.5,size:.11,life:.4,grav:-1})}),e.on(`fuse`,({fighter:e})=>{this.sfx.fuse(),this.popAt(Ee(`fx.fuse`),e.x,e.y+1.8,e.z,`panic`)}),e.on(`eliteBlast`,({fighter:e})=>{this.sfx.boom(),t.addShake(.35),t.addPunch(.05);for(let t of[0xff7a1a,0xffd23f,0xffffff])n.burst(e.x,e.y+.5,e.z,16,t,{speed:7,up:4,size:.15,life:.45,grav:4});this.popAt(F(`fx.slam`),e.x,e.y+1.8,e.z,`crit`)}),e.on(`double`,({fighter:e})=>{this.sfx.pop(),this.sfx.boing(),this.popAt(F(`fx.double`),e.x,e.y+2,e.z,`panic`)}),e.on(`hug`,({fighter:e})=>{this.sfx.kiss(),this.popAt(Ee(`fx.love`),e.x,e.y+1.9,e.z,`slip`)}),e.on(`bossLaser`,({firing:e})=>{e?(this.sfx.laserFire(),t.addShake(.3)):this.sfx.laserCharge()}),e.on(`spitLand`,({x:e,y:r,z:i,kind:a})=>{if(a===`rocket`){this.sfx.boom(),t.addShake(.25);for(let t of[0xff7a1a,0xffd23f,0xffffff])n.burst(e,r+.3,i,9,t,{speed:5,up:3,size:.15,life:.4})}else a===`toast`?(this.sfx.crunch(),n.burst(e,r+.1,i,12,0xd9964a,{speed:3.5,up:4,size:.08,life:.5})):(this.sfx.splash(),n.burst(e,r+.1,i,18,t.splashColor,{speed:4,up:5,size:.11,life:.6}))}),e.on(`shield`,({fighter:e,up:t})=>{t?this.sfx.pop():(this.sfx.boing(),this.popAt(F(`fx.shield`),e.x,e.y+1.5,e.z,`slip`),n.burst(e.x,e.y+.6,e.z,16,0xff9ad5,{speed:4,up:2,size:.1,life:.45}))}),e.on(`poke`,({fighter:e})=>{this.popAt(Ee(`fx.poke`),e.x,e.y+1.4,e.z,`slip`)}),e.on(`plugged`,({fighter:e,on:r})=>{r&&e&&(this.sfx.thud(),this.sfx.plop(),t.addShake(.25),n.burst(e.x,C.waterY+.1,e.z,16,3817301,{speed:3,up:6,size:.12,life:.7})),this.fx.banner(F(r?`fx.plugged`:`fx.unplugged`),r?`plugged`:`event`)}),e.on(`arenaEvent`,({kind:e})=>{this.sfx.event(),this.fx.banner(F(`event.${e}`),`event`),t.addPunch(.05),e===`autoFlush`&&(t.toilet.flush(2.5),this.sfx.flush(1))}),e.on(`duckLand`,({x:e,y:r,z:i})=>{this.sfx.quack(),this.sfx.thud(),n.burst(e,r+.2,i,14,0xffe14d,{speed:4,up:4,size:.11,life:.6}),n.burst(e,r+.1,i,8,0xffffff,{speed:3,up:2,size:.08,life:.4}),t.addShake(.12)}),e.on(`landed`,({fighter:e})=>{n.burst(e.x,e.y+.05,e.z,6,0xdde6f0,{speed:2,up:1.5,size:.06,life:.35})}),e.on(`fell`,({fighter:e,side:t})=>{t===`out`&&this.sfx.whistle(),e.kind!==`player`&&e.kind!==`duckling`&&t===`out`&&this.popAt(F(`fx.knockout`),e.x,e.y+1,e.z,`ko`)}),e.on(`knockout`,({fighter:e,coins:t})=>{this.popAt(`+${t}`,e.x,e.y+.3,e.z,`coins`),this.hud.bumpCoins()}),e.on(`splash`,({x:e,z:r})=>{this.sfx.splash(),n.burst(e,C.waterY+.1,r,26,t.splashColor,{speed:4,up:7,size:.12,life:.8}),n.burst(e,C.waterY+.1,r,10,0xffffff,{speed:3,up:8,size:.08,life:.7})}),e.on(`flush`,({fighter:e,combo:r,coins:i})=>{this.sfx.flush(r),t.toilet.flush(.8+r*.3),t.addShake(.35+r*.08),t.addPunch(.06+Math.min(r,5)*.025);for(let t of[0xff5fd2,6283519,0xffe14d,8257435,0xff8a1f])n.burst(e.x,C.waterY+.3,e.z,5+r*2,t,{speed:3.5,up:11,size:.09,life:1.3});this.hitstop=.08;let a=r===1?`fx.flush1`:r===2?`fx.flush2`:r===3?`fx.flush3`:`fx.flushN`;this.fx.banner(F(a,{n:r}),`flush c${Math.min(r,4)}`),this.popAt(`+${i}`,e.x,C.waterY+1.5,e.z,`coins`),this.hud.bumpCoins()}),e.on(`landFloor`,({fighter:e})=>{this.sfx.thud(),n.burst(e.x,e.y+.1,e.z,10,0xffffff,{speed:3,up:3,size:.09})}),e.on(`peelDrop`,()=>this.sfx.plop()),e.on(`panic`,({fighter:e})=>{this.sfx.fire(),this.popAt(Ee(`fx.panic`),e.x,e.y+1.6,e.z,`panic`)}),e.on(`slip`,({fighter:e})=>{this.sfx.boing(),this.popAt(Ee(`fx.slip`),e.x,e.y+1.2,e.z,`slip`)}),e.on(`playerFell`,({side:e})=>{let n=this.world.player;this.popAt(F(e===`in`?`fx.wet`:`fx.fallOut`),n.x,n.y+1.2,n.z,`bad`),t.addShake(.3)}),e.on(`wave`,({index:e})=>{e>0&&this.fx.banner(F(`fx.wave`,{n:e+1}),`wave`)}),e.on(`duckLost`,()=>{this.sfx.quack(),this.sfx.whistle(),t.addShake(.4),this.fx.banner(F(`fx.duckLost`),`plugged`)}),e.on(`chaosRule`,({rule:e})=>{this.sfx.event(),t.addPunch(.08),this.fx.banner(F(`chaos.${e}`),`event`);let r=this.world;for(let i of r.fighters)i.state!==`gone`&&i===r.player==(e===`giantHero`)&&(t.squash(i.id),n.burst(i.x,i.y+.6,i.z,10,0xffffff,{speed:3,up:2,size:.12,life:.45}))}),e.on(`win`,()=>this.finish(!0)),e.on(`lose`,()=>this.onLose())}gainXp(e){let t=en(this.save.heroLevel,this.save.xp,e);this.save.heroLevel=t.level,this.save.xp=t.xp}finish(e){this.music.play(),this.setPhase(`over`);let t=this.world,n=t.level.id,r=e?_t(n):0,i=t.stars,a=t.coins+r;this.save.coins+=a,this.save.adUps={},this.ads.levelFinished(),this.platform.levelEvent(e?`level_completed`:`level_failed`,n);let o=Et(t.knockouts,t.flushes,e,n),s={level:this.save.heroLevel,stage:xt(this.save.heroLevel).n};this.gainXp(o);let c=xt(this.save.heroLevel).n,l=e?mn(n,i,this.save.stars[n]??0):0;this.save.plungers+=l,e&&(this.save.level=n+1,this.save.maxLevel=Math.max(this.save.maxLevel,n+1),this.save.stars[n]=Math.max(this.save.stars[n]??0,i)),this.store(),this.checkFeats(),e?this.sfx.win():this.sfx.lose();let u={xpGained:o,levelBefore:s.level,level:this.save.heroLevel,xp:this.save.xp,xpNext:Tt(this.save.heroLevel)},d=this.ads.config.rewardMul,f=t.level.boss?d.boss:d.level,p=0,m=()=>{let o=this.ads.available&&p===0&&a>0;this.screens.results({won:e,world:t,levelNumber:n,stars:i,levelReward:r,totalCoins:this.save.coins,hero:u,plungers:l,bonus:p,still:p>0,ad:o?{mul:f,onAd:()=>void h()}:null},()=>void this.nextLevel(),()=>this.showShop(()=>this.showMenu()))},h=async()=>{await this.watchAd(`levelReward`)&&(p=a*(f-1),this.save.coins+=p,this.store(),this.audio.init(),this.sfx.upgrade(),m())},g=()=>{m(),e&&setTimeout(()=>this.sfx.stars(i),300)};setTimeout(()=>{c>s.stage?(this.sfx.fanfare(),this.screens.evolution(c,this.heroPic(aw),Ct(c),g)):g()},700)}},sw=`roll-of-fury-save`,cw=class{constructor(){r(this,`escPauses`,!0)}get language(){return navigator.language||`en`}async load(){try{return localStorage.getItem(sw)}catch{return null}}save(e){try{localStorage.setItem(sw,e)}catch{}}gameReady(){}levelEvent(){}onAudio(){}onPause(){}createAds(e){return null}};async function lw(){return new cw}function uw(){return{saveVersion:6,coins:0,level:1,maxLevel:1,stats:ir(),stars:{},heroLevel:1,xp:0,adUps:{},heroUpAt:0,muted:!1,plungers:0,skins:[],outfit:{},chestAt:0,dailyDay:0,dailyStep:0,feats:{},featsTaken:{}}}function dw(e){let t=uw();if(!e||typeof e!=`object`)return t;let n=e,r=(e,t,n=0)=>typeof e==`number`&&Number.isFinite(e)?Math.max(n,Math.floor(e)):t,i=ir();for(let e of rr)i[e]=r(n.stats?.[e],1,1);let a={};if(n.stars&&typeof n.stars==`object`)for(let[e,t]of Object.entries(n.stars))a[e]=Math.min(3,r(t,0));let o=r(n.level,1,1),s=Math.max(o,r(n.maxLevel,1,1)),c=n.saveVersion===1||n.heroLevel===void 0?s:r(n.heroLevel,1,1),l={};for(let e of rr){let t=r(n.adUps?.[e],0);t>0&&(l[e]=t)}let u=n.plungers===void 0?Math.floor((s-1)/5)*N.chests.perBoss:r(n.plungers,0),d=Array.isArray(n.skins)?[...new Set(n.skins.filter(on))]:[],f={};for(let e of nn){let t=n.outfit?.[e];t&&d.includes(t)&&an(t)===e&&(f[e]=t)}let p=n.feats?{}:{boss:Math.floor((s-1)/5)};for(let e of xn)n.feats?.[e]&&(p[e]=r(n.feats[e],0));let m={};for(let{id:e,goals:t}of Sn)n.featsTaken?.[e]&&(m[e]=Math.min(t.length,r(n.featsTaken[e],0)));return{saveVersion:6,coins:r(n.coins,0),level:o,maxLevel:s,stats:i,stars:a,heroLevel:c,xp:r(n.xp,0),adUps:l,heroUpAt:r(n.heroUpAt,0),muted:n.muted===!0,plungers:u,skins:d,outfit:f,chestAt:r(n.chestAt,0),dailyDay:r(n.dailyDay,0),dailyStep:r(n.dailyStep,0)%N.daily.gifts.length,feats:p,featsTaken:m}}(async function(){let e=await lw();(function(e){P=[`ru`,`be`,`uk`,`kk`].includes(e.slice(0,2).toLowerCase())?`ru`:`en`,document.documentElement.lang=P})(e.language),document.title=F(`title`),function(){let e=document.createElement(`div`);e.style.display=`none`,e.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg">${Object.entries(it).map(([e,t])=>`<symbol id="ico-${e}" viewBox="0 0 24 24"><g stroke="${et}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${t}</g></symbol>`).join(``)}</svg>`,document.body.append(e)}(),new ow(e,function(e){try{return dw(typeof e==`string`?JSON.parse(e):e)}catch{return uw()}}(await e.load())),requestAnimationFrame(()=>requestAnimationFrame(()=>e.gameReady()))})();