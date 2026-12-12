(()=>{var Ah=["El cuervo abre el pico. El anillo tiene la marca de dos dientes de leche. \xABTu hermana me ense\xF1\xF3 a decir tu nombre antes de aprender a decir el suyo\xBB.|The raven opens its beak. Two milk teeth have scored the ring. \u201CYour sister taught me your name before she learnt her own.\u201D","\xABCuenta los golpes\xBB. Tres. Bajo el bronce, una ni\xF1a da el cuarto con una cuchara.|\u201CCount the strokes.\u201D Three. Beneath the bronze a girl strikes the fourth with a spoon.","Una mano diminuta ha a\xF1adido un diente de cera al engranaje. El cielo se detiene justo a la hora de cenar.|A tiny hand has added a wax tooth to the gear. Heaven stops exactly at supper time.","En la rodada queda un zapato de ni\xF1a. Dentro hay una nota. \xABHe seguido a mi hermano. No mand\xE9is el coche\xBB.|A child\u2019s shoe lies in the wheel rut. A note inside reads \u201CI followed my brother. Don\u2019t send the coach.\u201D","Cuatro golpes. Iria y yo us\xE1bamos esa contrase\xF1a cuando padre cerraba la despensa. A\xFAn recuerdo la respuesta. Dos ara\xF1azos.|Four knocks. Iria and I used that password when Father locked the pantry. I still remember the reply. Two scratches.","Mi madre ha bordado dos nombres en una sola mortaja. El m\xEDo se descose tirando de un hilo rojo.|Mother embroidered two names on one shroud. Mine comes loose with a tug of red thread.","En el reverso del lienzo hay nueve bocetos de mi cara. En cada uno, Iria parece un a\xF1o mayor.|Nine sketches of my face cover the back of the canvas. In each, Iria looks a year older.","La silla de Iria sigue caliente. Bajo el plato encuentro la cuenta. Nueve a\xF1os por un hermano.|Iria\u2019s chair is still warm. Under her plate I find the bill. Nine years for one brother.","\xAB\xBFCu\xE1ntos a\xF1os ten\xEDa Iria cuando te fuiste?\xBB. El cuervo espera. Por primera vez no sabe la respuesta.|\u201CHow old was Iria when you left?\u201D The raven waits. For the first time it does not know the answer."],_a=(i,e)=>i.mem.includes(e+1)&&!i.atlas.echoes.includes(e),qs=i=>[0,...i.mem.length>=2?[1]:[],...i.mem.length>=4?[2]:[],...i.atlas.echoes.length?[3]:[]];function xa(){let i=0,e=0,t=0,n=-1;return(s,r,a,o)=>{if(o||s.inside||!s.read||s.beat){i=0;return}t+=(+!!a-t)*Math.min(1,r/5),i+=r;let l=(e?47:19)+s.i%3*3+t*6+(s.hp<45?20:0)-s.ink*.08;if(e>=3||i<l)return;let c=s.haunts.includes(s.i)?s.eye||s.ink>=50?1:2:0;return n===c&&(c=c===1?2:1),c||s.haunts.push(s.i),n=c,i=0,e++,{kind:c,pan:(e+s.i)%2?.78:-.78}}}var Eh=["Luna \xB7 grave|Moon \xB7 low","Espina \xB7 media|Thorn \xB7 middle","Corona \xB7 aguda|Crown \xB7 high"],Mn=[["El nido de los exp\xF3sitos|Nest of the foundlings","132","Los huevos llevan fechas de entierro. Uno acaba de abrirse.|Burial dates mark the eggs. One has just hatched."],["La capilla del eco|Chapel of echoes","321","Enna cuenta dieciocho respiraciones. Por primera vez la \xFAltima llega a tiempo.|Enna counts eighteen breaths. For once the last is on time."],["El meridiano roto|Broken meridian","2132","La aguja se\xF1ala una ciudad en la cara interior del sol.|The needle points to a city inside the sun."],["El paso de los desertores|Deserters\u2019 pass","3121","Al fondo de la garganta los caballos vuelven solos. Ninguno lleva silla.|The horses return alone through the gorge. All are bareback."],["La c\xE1mara del pulso|Pulse chamber","1213","Entre dos latidos oyes a Iria decir que a\xFAn tiene las manos limpias.|Between heartbeats Iria says her hands are still clean."],["El arrecife de voces|Reef of voices","23123","Entierras una concha. Al otro lado del agua alguien deja de llorar.|You bury a shell. Across the water someone stops crying."],["El taller sellado|Sealed atelier","32123","La pintura fresca en tus dedos tiene el color de la cocina de tu infancia.|The wet paint on your fingers is the colour of your childhood kitchen."],["El palco vac\xEDo|Empty box","11322","El apuntador levanta la cabeza. Ha estado leyendo tus labios toda la noche.|The prompter looks up. He has been reading your lips all night."],["La \xF3rbita perdida|Lost orbit","231132","Una estrella cae hacia arriba. Su estela dibuja una llave.|A star falls upward. Its wake traces a key."],["El d\xE9cimo asiento|Tenth seat","312213","Una silla peque\xF1a espera junto al trono. En el respaldo hay marcas de dientes de leche.|A small chair waits beside the throne. Baby teeth have marked its back."]];function wh(i,e){let t=Mn[i.i][1];return i.songs.includes(i.i)?"done":t[i.beat]!==e?(i.beat=0,"miss"):++i.beat<t.length?"again":(i.beat=0,i.songs.push(i.i),i.ink=Math.max(0,i.ink-10),i.flask=Math.min(5,i.flask+1),"won")}var un=5,af="RACDHLTBXP123",Ph=["....@.... ...++H... .A.+R+... .+.+++... .+++.+..T ..L..++++ ...C.+... ...+++D.. ....+....","....@.... ..++R++.. ..+.H.+.. ..A+++D.. ..+.+++.. .L++++++. ..+.+.+.. ..++C++.. ....+....","....@.... ....R.... .T+++++H. ..+...+.. ..C...A.. ..+...+.. ..++D++.. ....+..L. ....++++.","....@.... ..++R+... ..+..+.L. .+A..+.+. .++..H++. ..+...+.. ..+++.+.. ....C+++D ....+....","....@.... ...+R+... ...+.+... .A++.++D. .+..H..+. .+++++++. ...+.+... .L++C++T. ....+....","....@.... ....R.... .C+++.... ...++++L. .....+... ..A..++H. ..+...+.. ..++++D.. ....+....","....@.... ..++R++.. ..+...+.. ..++H++.. ..+.A.+.. .L+++++T. ..+.+.+.. ..C+++D.. ....+....","....@.... ...+R+... .+++++++. .+..H..+. .D.+++.C. .+..A..+. .+++++++. ...+.+.L. ...+++...","....@.... .+++R+++. .+..+..+. .A..H..D. .+..+..+. .+++C+++. .L..+..T. ....+.... ....+....","....@.... ....R.... ...+++... ..++H++.. .A+++++C. ..+++++.. ...+.+... ..L+D++.. ....+...."];function Lh(i,e=!1){let t=(e?"....@.... ....R.... ....+.... ....H.... ..++A++.. ..+...+.. .+D..+C+. ..+++++.. ....+....":Ph[i]).split(" ");if(!e){let[a,o]=[[-15,20],[15,25],[-10,30],[15,15],[-15,20],[-10,35],[10,20],[-15,30],[15,20],[10,35]][i],l=t[o/un],c=a/un+4;t[o/un]=l.slice(0,c)+"P"+l.slice(c+1)}if(t.push("....G....","...+++...","...+B+...","...+++...","....X...."),!e){let a=[["1+++++++2",".+.+++.+.",".3.+++..."],[".1.+++..3",".+++B++++","...+++.2."],[".1+++++2.",".+.+++.+.",".+.++++3."],["1+.+++++3",".+.+++...",".2++++..."],["...+++++1","2+++B+..+","...+++++3"],["1+++++..2","...+++..+","...++++3+"],[".2++++...","...+++...","1+++++++3"],["3+.+++.+1",".+.+++.+.",".+2+++++."],["..1+++++2","...+++..+","...+++++3"],[".1+++++2.",".+.+++.+.",".++++++3."]][i];for(let o=0;o<3;o++)t[10+o]=o===1?a[o].slice(0,4)+"B"+a[o].slice(5):a[o]}let n={},s=[];return t.forEach((a,o)=>[...a].forEach((l,c)=>{if(l!=="."){let h={x:(c-4)*un,y:o*un,id:l};s.push(h),l!=="+"&&(n[l]=h)}})),{rows:t,sites:n,tiles:s,has:(a,o)=>{let l=t[Math.round(o/un)]?.[Math.round(a/un)+4];return!!l&&l!=="."}}}var of=Ph.map((i,e)=>Lh(e)),lf=Lh(6,!0),Dn=i=>i.inside?lf:of[i.i],si=(i,e,t)=>Math.min(t,Math.max(i,e)),en=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),ri=i=>si((i-42.5)*.4,0,2);function Ys(){return{v:3,atlas:{version:1,rooms:{},echoes:[]},songs:[],beat:0,i:0,x:0,y:0,a:0,pitch:0,hp:100,st:100,ink:0,flask:3,eye:!1,inside:!1,read:!1,open:!1,stage:0,dials:[0,0,0],mem:[],spell:0,haunts:[],letters:[],debts:[0,0,0,0,0],seals:[],votes:[],seen:[],slain:[],rest:!1,time:0,weapon:0}}var Ch=i=>[...new Set(i)],Dh=["read","open","stage","dials","rest","beat"];function Rh(i){return Object.fromEntries(Dh.map(e=>[e,e==="dials"?[...i.dials]:i[e]]))}function cf(i){return{open:!0,read:!0,stage:ii[i]?.length||0,rest:!1,beat:0,dials:i===2?[2,1,3]:[4,7,8].includes(i)?[1,1,1]:[0,0,0]}}var Js=i=>Math.max(i.i,...Object.keys(i.atlas.rooms).map(Number));function Pl(i,e){return i.inside||!Number.isInteger(e)||e<0||e>Js(i)||e===i.i?null:Nh(i,e,i.atlas.rooms[e]||cf(e))}function Nh(i,e,t){let n={...i.atlas.rooms,[i.i]:Rh(i)};return delete n[e],{...i,...Rh(t),atlas:{...i.atlas,rooms:n},i:e,x:0,y:0,a:0,pitch:0,inside:!1,eye:!1}}function Uh(i){return i.i>=9||i.votes.length<=i.i?null:Pl(i,i.i+1)||Nh({...i,flask:Math.max(i.flask,2),hp:Math.max(65,i.hp)},i.i+1,Ys())}function Wn(i,e,t,n=!0){let s=Dn(i);if(!Number.isFinite(e+t)||!i.open&&t>44.3||i.i===1&&i.stage===1&&Math.abs(e)<2.55&&Math.abs(t-22.5)<.46)return!1;for(let r of[-.36,.36])for(let a of[-.36,.36])if(!s.has(e+r,t+a))return!1;if(n){for(let r of Object.values(s.sites))if(af.includes(r.id)&&Math.hypot(r.x-e,r.y-t)<(r.id==="B"?1.24:.76))return!1}return!0}function va(i,e,t,n){let s=Math.ceil(Math.hypot(t,n)/.18);if(!(s>200||!Number.isFinite(s)))for(let r=0;r<s;r++)Wn(i,e.x+t/s,e.y)&&(e.x+=t/s),Wn(i,e.x,e.y+n/s)&&(e.y+=n/s)}function Ks(i,e,t){let n=Math.ceil(en(e,t)*3);for(let s=1;s<n;s++)if(!Wn(i,e.x+(t.x-e.x)*s/n,e.y+(t.y-e.y)*s/n,!1))return!1;return!0}function Ll(i,e,t){let n=Dn(i),s=l=>[Math.round(l.x/un),Math.round(l.y/un)],r=String(s(t)),a=[[...s(e),[]]],o=new Set;for(;a.length;){let[l,c,h]=a.shift(),d=l+","+c;if(!o.has(d)){if(d===r)return[...h,t];o.add(d);for(let[u,m]of[[1,0],[0,1],[-1,0],[0,-1]]){let _=(l+u)*un,b=(c+m)*un;Wn(i,_,b,!1)&&Wn(i,_-u*un/2,b-m*un/2,!1)&&a.push([l+u,c+m,[...h,{x:_,y:b}]])}}}return[t]}var ii=["ACD","DAC","","ACD","","DAC","ACDA","","","ACD"];function ns(i){return i.read?i.open?i.votes.length>i.i?"X":"B":ii[i.i]?ii[i.i][i.stage]:i.i===2?"ACD"[i.dials.findIndex((e,t)=>e!==[2,1,3][t])]:i.i===8?"ACD"[[0,2,1].find(e=>!i.dials[e])===2?1:i.dials[0]?2:0]:"ACD"[i.dials.indexOf(0)]||"C":"R"}var Dl=(i,e)=>i.i===0&&e==="A"||i.i===5&&e==="A"||i.i===9&&e==="D",hf=[[1,0,2],[2,1,0],[0,2,1]],Nl=[[["Hablar|Speak","Callar|Remain silent","Cantar|Sing"],["Reflejo|Reflection","Sangre|Blood","Vino|Wine"],["Vela","Enna","Iria"]],[["Azul|Blue","Verde|Green","Rojo|Red"],["Cuervo|Raven","Ciervo|Stag","Lobo|Wolf"],["Paso rojo|Red pass","Paso verde|Green pass","Paso azul|Blue pass"]],[["Enna","Mael","Vela"]]];function Fh(i,e,t=-1){let n="ACD".indexOf(e),s=i.i;if(!i.read||i.open||n<0)return"wait";if(Dl(i,e)&&!i.eye)return"eye";if(s===2)i.dials[n]=(i.dials[n]+1)%4,i.open=i.dials.join("")==="213";else if(s===8){for(let r of[[0,1],[1,2],[1]][n])i.dials[r]^=1;i.open=i.dials.every(Boolean)}else if(s===4){if(t!==hf[0][n])return"wrong";i.dials[n]=1,i.open=i.dials.every(Boolean)}else if(s===7){if(i.dials[n]=1,i.dials.every(Boolean)){if(t===-1)return"accuse";if(t!==1)return"wrong";i.open=!0}}else{if(s===6&&i.inside&&e==="D"&&i.stage===1)return i.dials[2]=1,"ok";if(ii[s][i.stage]!==e)return s===1&&(i.stage=e==="D"?1:0),"wrong";if(s===3&&n===2&&t!==0)return"wrong";s===6&&e==="A"&&(i.inside=!i.inside,i.x=0,i.y=18.6,i.a=i.inside?0:Math.PI),i.stage++,s===6&&i.stage===2&&i.dials[2]&&(i.stage=3),i.open=i.stage===ii[s].length}return i.open?"open":"ok"}function Oh(i){let e=i.votes.filter(t=>t===0).length;return[e<=4,e>=4,e<=3&&i.seals.length>=2,i.ink>=55||e===0,e>=6&&i.seals.length===5&&i.mem.length===10].flatMap((t,n)=>t?[n]:[])}function Zs(i){if(i?.v===3&&!("songs"in i)&&!("beat"in i)&&(i.songs=[],i.beat=0),i?.v===3&&!("atlas"in i)&&(i.atlas=Ys().atlas),!i||i.v!==3||Object.keys(i).sort().join()!==Object.keys(Ys()).sort().join())return!1;let e=i.atlas;if(e?.version!==1||!e.rooms||typeof e.rooms!="object"||Array.isArray(e.rooms)||!Array.isArray(e.echoes)||Object.keys(e).length!==3)return!1;let t=Object.keys(e.rooms);if(t.some(r=>!/^\d$/.test(r)||+r===i.i)||!Number.isInteger(i.i))return!1;let n=Js(i);if(e.echoes.length>9||Ch(e.echoes).length!==e.echoes.length||e.echoes.some(r=>!Number.isInteger(r)||r<0||r>=n||!Array.isArray(i.mem)||!i.mem.includes(r+1))||i.i<n&&!i.open)return!1;for(let r of t){let a=e.rooms[r];if(!a||Object.keys(a).sort().join()!==[...Dh].sort().join()||+r<n&&!a.open||!Ih({...a,i:+r,inside:!1},i.songs))return!1}let s=(r,a)=>Number.isInteger(r)&&r>=0&&r<=a;if(!s(i.i,9)||!Array.isArray(i.songs)||i.songs.length>10||new Set(i.songs).size!==i.songs.length||i.songs.some(r=>!s(r,n))||!s(i.beat,Mn[i.i][1].length-1)||i.beat&&(!i.open||i.songs.includes(i.i))||!s(i.i,9)||!s(i.stage,4)||!s(i.weapon,3)||i.weapon===3&&!i.songs.length||!s(i.flask,5))return!1;for(let r of["eye","inside","read","open","rest"])if(typeof i[r]!="boolean")return!1;for(let r of["hp","ink","st","time","a","pitch","x","y"])if(!Number.isFinite(i[r])||Math.abs(i[r])>1e8)return!1;if(i.hp<=0||i.hp>100||i.ink<0||i.ink>100||i.st<0||i.st>100||i.time<0||Math.abs(i.pitch)>1.4)return!1;for(let r of["mem","haunts","letters","seals","seen","slain","votes","dials","debts"]){let a=i[r];if(!Array.isArray(a)||a.length>10||!a.every(o=>s(o,r==="votes"?1:r==="dials"?3:r==="debts"?2:n))||!["votes","dials","debts"].includes(r)&&Ch(a).length!==a.length)return!1}return!qs(i).includes(i.spell)||i.debts.length!==5||i.debts.some((r,a)=>r&&(!i.letters.includes(2*a)||!i.letters.includes(2*a+1)))||i.seals.some(r=>r%2)||i.dials.length!==3||i.votes.length<n||i.votes.length>n+Number((i.i===n?i:i.atlas.rooms[n]).open&&n<9)?!1:Ih(i,i.songs)&&Wn(i,i.x,i.y)&&!!ns(i)}function Ih(i,e){return!(!Array.isArray(e)||!Array.isArray(i.dials)||i.dials.length!==3||i.dials.some(t=>!Number.isInteger(t)||t<0||t>3)||!Number.isInteger(i.stage)||i.stage<0||i.stage>(ii[i.i]?.length||0)||!Number.isInteger(i.beat)||i.beat<0||i.beat>=Mn[i.i][1].length||i.beat&&(!i.open||e.includes(i.i))||["read","open","rest"].some(t=>typeof i[t]!="boolean")||i.open&&!i.read||i.inside!==(i.i===6&&i.stage>0&&i.stage<4)||ii[i.i]&&i.open!==(i.stage===ii[i.i].length)||i.i===7&&i.open&&!i.dials.every(Boolean)||!ii[i.i]&&i.stage!==0||i.i===2&&i.open!==(i.dials.join("")==="213")||[4,7,8].includes(i.i)&&(i.dials.some(t=>t>1)||i.i!==7&&i.open!==i.dials.every(Boolean)))}function Bh(i){let e=s=>"tle404-v3-"+s;function t(s){for(let r of[e(s),e(s)+".bak"])try{let a=JSON.parse(i.getItem(r));if(Zs(a))return a}catch{}return null}function n(s,r){if(!Zs(r))return!1;try{let a=t(s);return a&&i.setItem(e(s)+".bak",JSON.stringify(a)),i.setItem(e(s),JSON.stringify(r)),!0}catch{return!1}}return{read:t,write:n}}var Nn=[["El Bosque de los Cuervos|The Raven Wood","El Rey de los Cuervos|The Raven King","Has muerto nueve veces. Esta es la \xFAltima. Me pediste que te despertase cuando la tierra escupiera tu anillo. Lo tengo debajo de la lengua.|You have died nine times. This is the last. You asked me to wake you when the soil spat out your ring. It is under my tongue.","Abre el Ojo junto a la l\xE1pida. Lee la ra\xEDz y llama al bronce. La cuerda est\xE1 enterrada en la tumba vac\xEDa.|Open the Eye at the headstone. Read the root and call the bronze. Its rope is buried in the empty grave.","La losa lleva mi nombre. Alguien ha tachado la fecha de mi muerte nueve veces. Reconozco la letra de mi hermana Iria.|My name is on the slab. Someone has crossed out the date of my death nine times. I know my sister Iria\u2019s hand.","Los p\xE1jaros aprenden de los ahorcados la voz de los hombres. \xBFA qui\xE9n entrego la tuya?|Birds learn human speech from the hanged. Who shall have your voice?","A los que a\xFAn no hablan|Those who cannot yet speak","Al que lleva mi anillo|The bearer of my ring","L\xE1pida de Aldren|Aldren\u2019s headstone","Ra\xEDz de plata|Silver root","Campana sepultada|Buried bell"],["La Catedral de los Millones|Cathedral of Millions","El Obispo de Hueso|The Bishop of Bone","Sor Enna, Custodios del Firmamento. \xABNo pises la nave central al tercer toque. Ayer se trag\xF3 a los ni\xF1os del coro. Hoy han cantado desde abajo\xBB.|Sister Enna, Keepers of the Firmament. \u201CStay out of the nave on the third toll. It swallowed the choirboys yesterday. Today they sang from below.\u201D","Oficio f\xFAnebre. Primero el bronce grave, despu\xE9s el agudo y por \xFAltimo el mediano. Las rejas obedecen al comp\xE1s.|Burial office. Toll the low bell, then the high one, finally the middle one. The grilles follow the beat.","Iria afina cada campana con un diente de leche. Las que no llevan diente repiten la \xFAltima palabra del difunto.|Iria tunes each bell with a baby tooth. Those without a tooth repeat the last word of the dead.","Tenemos sitio para otro cr\xE1neo. Con el tuyo podr\xEDamos devolver a los ni\xF1os. O podr\xEDas llevarte su canto.|Room for one more skull. Yours would buy the children back. Or you could take their song.","Prestar mi voz al coro|Lend my voice to the choir","Exigir el diezmo|Claim the tithe","Aguda|High bell","Mediana|Middle bell","Grave|Low bell"],["El Santuario del Sol Negro|Shrine of the Black Sun","El Guardi\xE1n del Sol Cautivo|Keeper of the Captive Sun","Vela, Peregrinos del Sol Negro. \xABSi el sol est\xE1 quieto, \xBFpor qu\xE9 a mediod\xEDa hay que tensar las cadenas?\xBB|Vela, Pilgrims of the Black Sun. \u201CIf the sun stands still, why must we tighten the chains at noon?\u201D","Gira los discos hasta que la luna marque dos, el sol uno y la corona tres. Cada giro suma una muesca de cuatro.|Turn the dials until the moon shows two, the sun one and the crown three. Each turn adds one notch out of four.","En la lente hay una huella por la cara que da al vac\xEDo. Mi mano encaja en ella desde este lado.|There is a print on the side of the lens facing the void. My hand fits it from this side.","\xBFVes ese hilo de luz? Ayer era un r\xEDo. Puedo darlo a los sembradores o hacerte una corona.|See that thread of light? Yesterday it was a river. I can give it to the farmers or make you a crown.","Encender las terrazas|Light the terraces","Ce\xF1irme la corona|Wear the crown","Luna|Moon","Sol|Sun","Corona|Crown"],["El Reino Carmes\xED|The Crimson Kingdom","El Caballero del \xDAltimo Reino|Knight of the Last Kingdom","Mael, desertor. \xABLa caravana no lleg\xF3 al puerto. Encontr\xE9 sus ruedas en la torre. Ol\xEDan a pan caliente\xBB.|Mael, deserter. \u201CThe caravan never reached the pass. I found its wheels in the tower. They smelled of warm bread.\u201D","Busca el manifiesto en el carro. Contrasta el sello con el del peaje. Desde la torre se\xF1ala el paso aut\xE9ntico.|Find the waybill in the cart. Compare the seal at the toll. From the tower signal the true pass.","La \xFAltima orden de marcha la firm\xE9 yo. Mand\xE9 a los carros vac\xEDos hacia la luz para que algo los siguiera.|I signed the last marching order. I sent empty carts towards the light so something would follow them.","Hay gente en el pr\xF3ximo convoy. Si enciendes el farol, tal vez lo que espera arriba se conforme con los caballos.|People ride the next convoy. Light the lantern and perhaps the thing above will settle for the horses.","Guiarlos por la sombra|Guide them through shadow","Ofrecer el convoy|Offer the convoy","Carro del diezmo|Tithe cart","Peaje|Tollhouse","Torre de se\xF1ales|Signal tower"],["Las Puertas de la Carne|Gates of Flesh","La Puerta Hambrienta|The Hungry Door","Enna me reconoce por la cicatriz que tengo dentro de la boca. No recuerdo hab\xE9rsela ense\xF1ado.|Enna recognises me by the scar inside my mouth. I cannot remember showing her.","Ofrece silencio al o\xEDdo, enga\xF1a al ojo con su propio reflejo y da a la boca el nombre de quien fundi\xF3 el bronce.|Offer silence to the ear, fool the eye with its reflection and give the mouth the name of the bell founder.","De peque\xF1os jug\xE1bamos a llamar a las paredes. Iria daba tres golpes. Desde dentro siempre contestaban cuatro.|As children we would knock on the walls. Iria tapped three times. From inside there were always four replies.","Ac\xE9rcate. Quiero morder una palabra que no hayas dicho nunca. \xABPerd\xF3n\xBB todav\xEDa est\xE1 entera.|Closer. I want to bite into a word you have never spoken. \u201CForgive\u201D is still whole.","Pedir perd\xF3n a Iria|Ask Iria for forgiveness","Arrancarle la lengua|Tear out its tongue","O\xEDdo|Ear","Pupila|Pupil","Boca|Mouth"],["El Oc\xE9ano de las Almas|Ocean of Souls","El Coro de los Muertos|Choir of the Dead","Vela camina sobre el agua. \xABMi madre muri\xF3 antes de aprender mi nombre. Ahora lo grita desde cada ola\xBB.|Vela walks on water. \u201CMother died before she learned my name. Now she screams it from every wave.\u201D","Reconstruye la noche al rev\xE9s. Recoge la ceniza, despu\xE9s la llama, al fin la cuna. La llama solo existe bajo el Ojo.|Rebuild the night backwards. Gather the ash, then the flame, finally the cradle. The flame exists only under the Eye.","Me despierto en un molde con forma de hombre. Tengo treinta a\xF1os y todav\xEDa llevo el cord\xF3n atado al ombligo.|I wake in a mould shaped like a man. I am thirty and the cord is still tied to my navel.","Podemos cantar todas tus vidas a la vez. A cambio tendr\xE1s que escucharnos tambi\xE9n cuando duermas.|We can sing all your lives at once. In return you must hear us even in sleep.","Abrir el cauce|Open the channel","Guardar una sola vida|Keep a single life","Llama|Flame","Cuna|Cradle","Ceniza|Ash"],["La Galer\xEDa de los Ausentes|Gallery of the Absent","El Pintor de los Ausentes|Painter of the Absent","La condesa ha cubierto los espejos. En el inventario de la casa figuro como un \xF3leo de dimensiones variables.|The countess has covered the mirrors. The house inventory lists me as an oil of variable dimensions.","Entra en el lienzo central. Dentro de la pintura recoge las dos manos. Vuelve por el mismo marco.|Enter the central canvas. Collect both hands inside the painting. Return through the same frame.","Debajo de mi rostro aparecen nueve capas de barniz. En el fondo, Iria me pinta con los ojos abiertos.|Under my face lie nine layers of varnish. At the bottom Iria paints me with my eyes open.","La habitaci\xF3n que has visto cabe en un dedal. Dentro viven mis hijos. \xBFLos sacar\xEDas sabiendo cu\xE1nto envejecen aqu\xED?|The room you saw fits inside a thimble. My children live there. Would you take them out knowing how fast they age here?","Abrir las ventanas|Open the windows","Conservar el cuadro|Preserve the picture","Lienzo del umbral|Threshold canvas","Mano zurda|Left hand","Mano diestra|Right hand"],["La Corte de los Mil Rostros|Court of a Thousand Faces","El Noble de las Mil Almas|Noble of a Thousand Souls","La Corte de los Rostros brinda por el rey. Hay una copa frente a cada invitado y nueve delante de m\xED.|The Court of Faces toasts the king. Each guest has a goblet. I have nine.","El impostor miente sobre su sombra. Escucha a los tres. Recuerda qu\xE9 les falta a los nacidos despu\xE9s del eclipse.|The impostor lies about a shadow. Hear all three. Remember what those born after the eclipse lack.","La reina madre compr\xF3 las sombras de los reci\xE9n nacidos. Sus cuentas llevan el sello de los Custodios.|The queen mother bought the shadows of newborns. Her accounts bear the seal of the Keepers.","Puedes leer el libro mayor en voz alta. Pero busca tu apellido en la columna de beneficiarios antes de hacerlo.|You may read the ledger aloud. But look for your family among the beneficiaries first.","Leer todos los nombres|Read all the names","Quemar las cuentas|Burn the accounts","Enna","Mael","Vela"],["El Coraz\xF3n del Firmamento|Heart of the Firmament","El Devorador de Estrellas|Star Eater","La luz se filtra entre dos labios enormes. Por fin entiendo por qu\xE9 todas las plegarias acaban con la boca cerrada.|Light leaks between two enormous lips. At last I understand why every prayer ends with the mouth closed.","Enciende las tres estrellas. La primera invierte I y II, la segunda II y III, la tercera solo II. Si te pierdes, repite un gesto para deshacerlo.|Light all three stars. The first flips I and II, the second II and III, the third only II. Repeat any gesture to undo it.","El eclipse es una prisi\xF3n. Nuestra noche sostiene una pausa en la pronunciaci\xF3n del nombre del mundo.|The eclipse is a prison. Our night sustains a pause in the speaking of the world\u2019s name.","Termina mi palabra y nunca m\xE1s tendr\xE1s que pensar a solas. Tu hermana dej\xF3 de escuchar justo a tiempo.|Finish my word and you will never think alone again. Your sister stopped listening just in time.","Sostener la pausa|Hold the pause","Aprender la s\xEDlaba|Learn the syllable","Aguja I|Needle I","Aguja II|Needle II","Aguja III|Needle III"],["El Trono del Dios sin Rostro|Throne of the Faceless God","El Dios que Nunca Naci\xF3|The God Never Born","El cuervo abre el pico y oigo mi primera voz. \xABYo fui el hombre que acept\xF3 morir. A ninguno de vosotros se os pregunt\xF3\xBB.|The raven opens its beak and I hear my first voice. \u201CI was the man who agreed to die. None of you were asked.\u201D","Devuelve al metal el cuerpo, al ave la voz y a tu hermana la pregunta. Abre el Ojo ante su silla.|Return the body to metal, the voice to the bird and the question to your sister. Open the Eye at her chair.","En el reverso de la carta de Iria hay una respuesta escrita por diez manos distintas. Todas dicen que s\xED.|On the back of Iria\u2019s letter is an answer in ten different hands. All of them say yes.","Mis nueve cerraduras son nueve cad\xE1veres m\xEDos. Me espera un molde caliente. Del otro lado del sol alguien contiene el aliento.|My nine locks are nine corpses of my own. A warm mould awaits. Beyond the sun someone holds their breath.","","","Molde de bronce|Bronze mould","Percha|Perch","Silla de Iria|Iria\u2019s chair"]],ya=[["El amanecer imposible|The Impossible Dawn","Rompes el \xFAltimo molde. Vhaldris ve el trigo amarillo por primera vez en 317 a\xF1os. A la hora de la siega, cada espiga abre la boca y pronuncia el nombre del hombre que viene a cortarla. En el campo no queda nadie para o\xEDr la \xFAltima s\xEDlaba.|You break the last mould. Vhaldris sees yellow wheat for the first time in 317 years. At harvest each ear opens its mouth and speaks the name of its reaper. No one is left in the field to hear the final syllable."],["La noche eterna|The Eternal Night","Te tumbas en el bronce. Enna abre la escuela y ense\xF1a a los ni\xF1os a reconocer las estaciones por el tacto de la lluvia. Una ma\xF1ana sin sol, un muchacho de tu misma edad llama a su puerta. Tiene barro en la boca.|You lie down in bronze. Enna opens a school and teaches the children to tell the seasons by the touch of rain. One sunless morning a boy your age knocks at her door. There is earth in his mouth."],["El nuevo dios|The New God","Subes al cielo con las voces que guardaste. Desde tan alto puedes escuchar cada plegaria. Al cabo de un siglo respondes a la primera. Abajo, un pueblo entero se arrodilla al o\xEDr el trueno decir \xABmadre\xBB.|You rise with the voices you kept. From this high you hear every prayer. After a century you answer the first. Far below, a village kneels as thunder says \u201Cmother\u201D."],["El mundo sin nombre|The Nameless World","Borras la palabra antes de que termine. Las fronteras se deshacen. El mar atraviesa a los hombres sin ahogarlos. Algo que una vez fue tu hermana se posa en tu hombro. Durante un instante recuerdas c\xF3mo llamarla.|You erase the word before it ends. Boundaries dissolve. The sea passes through men without drowning them. Something that was once your sister alights on your shoulder. For an instant you remember what to call her."],["El d\xE9cimo recuerdo|The Tenth Memory","Colocas los cinco testigos en la mesa y lees las diez firmas. Por primera vez la carga se reparte entre quienes la eligieron. Basta un segundo de silencio al d\xEDa. Iria abre la ventana. El cuervo intenta decir tu nombre. Solo sabe graznar.|You set five witnesses on the table and read the ten signatures. For the first time the burden is shared by those who chose it. One second of silence a day is enough. Iria opens the window. The raven tries to say your name. All it can do is caw."]],Ma=["Diente de Iria|Iria\u2019s tooth","Astrolabio partido|Split astrolabe","Lengua de sal|Salt tongue","Dedal de \xE1mbar|Amber thimble","\xDAltima consonante|Last consonant"],zh=["Una ni\xF1a pide su sombra. Solo conserva la forma de tus botas.|A girl asks for her shadow. It only has the shape of your boots.","Un astr\xF3nomo ciego cuenta las cadenas. Le falta una mano para acabar.|A blind astronomer counts the chains. He needs another hand to finish.","La pared quiere aprender a guardar un secreto.|The wall wants to learn how to keep a secret.","Un ni\xF1o pintado te tiende una aguja. Quiere coser la ventana.|A painted child offers you a needle. He wants to sew the window shut.","Una estrella se apaga cada vez que respiras. Pide unos segundos.|A star goes out with each breath. It asks for a few seconds."],Vi=[["El libro de las cunas|The cradle book","Iria, no vuelvas al pozo. He contado las cunas. Hay diecisiete. El recaudador ha tra\xEDdo dieciocho recibos. En el \xFAltimo figura el nombre de una ni\xF1a que a\xFAn no ha nacido. \u2014Enna|Iria, stay away from the well. I counted the cradles. Seventeen. The collector brought eighteen receipts. The last bears the name of a girl yet unborn. \u2014Enna"],["El recibo en blanco|The blank receipt","El coro paga al recaudador con los nombres de los ni\xF1os. Si borras el que sobra, cobrar\xE1 al contado. Si le das el tuyo, llamar\xE1n Aldren a la ni\xF1a.|The choir pays the collector in children\u2019s names. Erase the extra one and he will demand cash. Give yours and the girl will be called Aldren.","Prestar mi nombre|Lend my name","Borrar la deuda|Erase the debt","Enna lleva a Aldren de la mano.|Enna leads little Aldren by the hand.","Enna funde la plata del altar.|Enna melts the altar silver."],["Tratado de \xF3ptica|Treatise on optics","Vela, cubre la lente con el ojo izquierdo cerrado. Los caminos rojos se reflejan dos veces. Ayer vi mi propio carro llegar a la fortaleza antes de que yo saliera de ella. \u2014Mael|Vela, cover the lens and close your left eye. The red roads reflect twice. Yesterday I saw my own cart reach the fortress before I left it. \u2014Mael"],["Dos caravanas|Two caravans","Mael reconoce las ruedas quemadas. En el fondo del barranco encuentra a otro Mael que todav\xEDa no ha desertado. Los dos te piden la misma carta.|Mael recognises the burned wheels. At the ravine floor waits another Mael who has yet to desert. Both ask you for the same letter.","Dar la carta al desertor|Give it to the deserter","Avisar al soldado|Warn the soldier","El desertor toma el camino de vuelta.|The deserter takes the road home.","El soldado abre las cuadras antes del incendio.|The soldier opens the stables before the fire."],["La costura|The seam","He cosido una campanilla en la garganta de la pared. Si alg\xFAn d\xEDa oyes mi voz y no suena el bronce, sigue de largo. Por mucho que te pida que me ayudes. \u2014Iria|I sewed a little bell into the wall\u2019s throat. If you hear my voice without the bronze, walk on. However desperately I ask for help. \u2014Iria"],["La voz sumergida|The submerged voice","En el agua Iria te pide una mano. Escuchas con atenci\xF3n. No suena nada. Entonces te ofrece la suya.|In the water Iria begs for a hand. You listen carefully. Silence. Then she offers you hers.","Dejar pasar la ola|Let the wave pass","Tomar su mano|Take her hand","Al retirarse el agua encuentras el cascabel.|The tide leaves behind a little bell.","En la palma de tu mano se abre una boca.|A mouth opens in your palm."],["Factura del pintor|Painter\u2019s invoice","A la Corte, por nueve retratos de un hombre vivo, un solo pago. Por quitar del fondo a la mujer del delantal, nueve pagos. Por borrar su sombra, precio a convenir.|To the Court, one fee for nine portraits of a living man. Nine fees to remove the woman in the apron from the background. Price for erasing her shadow subject to negotiation."],["La subasta|The auction","Vela reconoce el delantal de su madre en un lote de ropa de cocina. El subastador acepta recuerdos en lugar de dinero.|Vela spots her mother\u2019s apron among a lot of kitchen linens. The auctioneer takes memories instead of money.","Recordar por Vela|Remember for Vela","Denunciar la venta|Denounce the sale","Vela huele la harina en la tela.|Vela smells flour in the cloth.","La sala de subastas queda vac\xEDa.|The auction room stands empty."],["La tabla de las pausas|Table of pauses","En el margen de la partitura Iria anot\xF3 una d\xE9cima pausa. No cabe en la voz de una sola persona. Hay nueve huecos para firmas y una mancha de tinta en forma de pata de p\xE1jaro.|Iria marked a tenth rest in the score\u2019s margin. A single breath cannot sustain it. There are nine spaces for signatures and an ink stain shaped like a bird\u2019s foot."],["La firma|The signature","El cuervo se posa sobre el papel. Hace tres siglos le prometiste que alg\xFAn d\xEDa podr\xEDa olvidar el idioma de los hombres. El contrato solo necesita una huella.|The raven lands on the paper. Three centuries ago you promised he could one day forget human speech. The contract needs only a footprint.","Romper el contrato|Tear up the contract","Firmar con \xE9l|Sign with him","El p\xE1jaro conserva la \xFAltima palabra.|The bird keeps the last word.","El cuervo deja una huella junto a la tuya.|The raven leaves his print beside yours."]];/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _u=0,uc=1,xu=2;var Wr=1,vu=2,Ns=3,Pi=0,Vt=1,An=2,Ki=0,Us=1,Xr=2,dc=3,fc=4,yu=5;var ji=100,Mu=101,Su=102,bu=103,Tu=104,Au=200,Eu=201,wu=202,Cu=203,pc=204,mc=205,Ru=206,Iu=207,Pu=208,Lu=209,Du=210,Nu=211,Uu=212,Fu=213,Ou=214,Ka=0,ja=1,$a=2,Ss=3,Qa=4,eo=5,to=6,no=7,qr=0,Bu=1,zu=2,jn=0,gc=1,_c=2,xc=3,vc=4,yc=5,Mc=6,Sc=7;var bc=300,$i=301,Fs=302,Eo=303,wo=304,bs=1e3,qn=1001,io=1002,Rt=1003,ku=1004;var Yr=1005;var nn=1006,Co=1007;var _i=1008;var ln=1009,Tc=1010,Ac=1011,Os=1012,Ro=1013,kn=1014,En=1015,Gn=1016,Io=1017,Po=1018,Qi=1020,Ec=35902,wc=35899,Cc=1021,Rc=1022,Vn=1023,pi=1026,xi=1027,Lo=1028,Do=1029,Li=1030,No=1031;var Uo=1033,Zr=33776,Jr=33777,Kr=33778,jr=33779,Fo=35840,Oo=35841,Bo=35842,zo=35843,ko=36196,Go=37492,Vo=37496,Ho=37488,Wo=37489,$r=37490,Xo=37491,qo=37808,Yo=37809,Zo=37810,Jo=37811,Ko=37812,jo=37813,$o=37814,Qo=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,ll=36495,cl=36283,hl=36284,Qr=36285,ul=36286;var cr=2300,so=2301,Za=2302,nc=2303,ic=2400,sc=2401,rc=2402;var Gu=3200;var ea=0,Vu=1,vi="",pn="srgb",hr="srgb-linear",ur="linear",ot="srgb";var Ja=7680;var Hu=519,Wu=512,Xu=513,qu=514,Ic=515,Yu=516,Zu=517,Pc=518,Lc=519,Dc=35044;var Nc="300 es",bn=2e3,Ts=2001;function uf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){let i=dr("canvas");return i.style.display="block",i}var kh={},As=null;function fr(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function Ku(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Ku(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=Ku(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ar(...i){let e=i.join(" ");e in kh||(kh[e]=!0,Fe(...i))}function ju(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $u={[Ka]:Ka,[$a]:to,[Qa]:Qa,[Ss]:eo,[ja]:ja,[to]:$a,[no]:no,[eo]:Ss},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gh=1234567,or=Math.PI/180,Es=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Uc(i,e){return(i%e+e)%e}function ff(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pf(i,e,t){return i!==e?(t-i)/(e-i):0}function lr(i,e,t){return(1-t)*i+t*e}function mf(i,e,t,n){return lr(i,e,1-Math.exp(-t*n))}function gf(i,e=1){return e-Math.abs(Uc(i,e*2)-e)}function _f(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yf(i,e){return i+Math.random()*(e-i)}function Mf(i){return i*(.5-Math.random())}function Sf(i){i!==void 0&&(Gh=i);let e=Gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bf(i){return i*or}function Tf(i){return i*Es}function Af(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ef(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),m=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*h,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Oc(i,e){if(e.constructor===Float32Array)return i;let t=dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bc(i,e){if(e.constructor===Float32Array)return i;let t=dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fl={DEG2RAD:or,RAD2DEG:Es,generateUUID:Di,clamp:Qe,euclideanModulo:Uc,mapLinear:ff,inverseLerp:pf,lerp:lr,damp:mf,pingpong:gf,smoothstep:_f,smootherstep:xf,randInt:vf,randFloat:yf,randFloatSpread:Mf,seededRandom:Sf,degToRad:bf,radToDeg:Tf,isPowerOfTwo:Af,ceilPowerOfTwo:Ef,floorPowerOfTwo:Fc,setQuaternionFromProperEuler:wf,normalize:Bc,denormalize:Oc},Hc=class Hc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;var Be=Hc,Zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],_=r[a+2],b=r[a+3];if(d!==b||l!==u||c!==m||h!==_){let f=l*u+c*m+h*_+d*b;f<0&&(u=-u,m=-m,_=-_,b=-b,f=-f);let p=1-o;if(f<.9995){let M=Math.acos(f),L=Math.sin(M);p=Math.sin(p*M)/L,o=Math.sin(o*M)/L,l=l*p+u*o,c=c*p+m*o,h=h*p+_*o,d=d*p+b*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+_*o,d=d*p+b*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+h*d+l*m-c*u,e[t+1]=l*_+h*u+c*d-o*m,e[t+2]=c*_+h*m+o*u-l*d,e[t+3]=h*_-o*d-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d-u*m*_;break;case"YXZ":this._x=u*h*d+c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d+u*m*_;break;case"ZXY":this._x=u*h*d-c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d-u*m*_;break;case"ZYX":this._x=u*h*d-c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d+u*m*_;break;case"YZX":this._x=u*h*d+c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d-u*m*_;break;case"XZY":this._x=u*h*d-c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d+u*m*_;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wc=class Wc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wc.prototype.isVector3=!0;var q=Wc,Ul=new q,Vh=new Zn,Xc=class Xc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],_=n[8],b=s[0],f=s[3],p=s[6],M=s[1],L=s[4],A=s[7],U=s[2],I=s[5],g=s[8];return r[0]=a*b+o*M+l*U,r[3]=a*f+o*L+l*I,r[6]=a*p+o*A+l*g,r[1]=c*b+h*M+d*U,r[4]=c*f+h*L+d*I,r[7]=c*p+h*A+d*g,r[2]=u*b+m*M+_*U,r[5]=u*f+m*L+_*I,r[8]=u*p+m*A+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,_=t*d+n*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=d*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=m*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xc.prototype.isMatrix3=!0;var He=Xc,Fl=new He,Hh=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cf(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var $e=Cf();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=dr("canvas")),is.width=e.width,is.height=e.height;let s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rf=0,ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ol(s[a].image)):r.push(Ol(s[a]))}else r=Ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var If=0,Bl=new q,sn=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qn,s=qn,r=nn,a=_i,o=Vn,l=ln,c=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Di(),this.name="",this.source=new ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bs:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bs:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=bc;sn.DEFAULT_ANISOTROPY=1;var qc=class qc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],_=l[9],b=l[2],f=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(_+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let L=(c+1)/2,A=(m+1)/2,U=(p+1)/2,I=(h+u)/4,g=(d+b)/4,T=(_+f)/4;return L>A&&L>U?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=I/n,r=g/n):A>U?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=I/s,r=T/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=g/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((f-_)*(f-_)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(f-_)/M,this.y=(d-b)/M,this.z=(u-h)/M,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qc.prototype.isVector4=!0;var xt=qc,ao=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ao=class Ao{constructor(e,t,n,s,r,a,o,l,c,h,d,u,m,_,b,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,m,_,b,f)}set(e,t,n,s,r,a,o,l,c,h,d,u,m,_,b,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=_,p[11]=b,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ao().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*d,_=o*h,b=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+_*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,m=l*d,_=c*h,b=c*d;t[0]=u+b*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-_,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,m=l*d,_=c*h,b=c*d;t[0]=u-b*o,t[4]=-a*d,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,m=a*d,_=o*h,b=o*d;t[0]=l*h,t[4]=_*c-m,t[8]=u*c+b,t[1]=l*d,t[5]=b*c+u,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,m=a*c,_=o*l,b=o*c;t[0]=l*h,t[4]=b-u*d,t[8]=_*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+_,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*l,m=a*c,_=o*l,b=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+b,t[5]=a*h,t[9]=m*d-_,t[2]=_*d-m,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pf,e,Lf)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Mi.crossVectors(n,dn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Mi.crossVectors(n,dn)),Mi.normalize(),Sa.crossVectors(dn,Mi),s[0]=Mi.x,s[4]=Sa.x,s[8]=dn.x,s[1]=Mi.y,s[5]=Sa.y,s[9]=dn.y,s[2]=Mi.z,s[6]=Sa.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],_=n[2],b=n[6],f=n[10],p=n[14],M=n[3],L=n[7],A=n[11],U=n[15],I=s[0],g=s[4],T=s[8],z=s[12],B=s[1],H=s[5],Y=s[9],ne=s[13],O=s[2],K=s[6],re=s[10],$=s[14],de=s[3],ie=s[7],le=s[11],se=s[15];return r[0]=a*I+o*B+l*O+c*de,r[4]=a*g+o*H+l*K+c*ie,r[8]=a*T+o*Y+l*re+c*le,r[12]=a*z+o*ne+l*$+c*se,r[1]=h*I+d*B+u*O+m*de,r[5]=h*g+d*H+u*K+m*ie,r[9]=h*T+d*Y+u*re+m*le,r[13]=h*z+d*ne+u*$+m*se,r[2]=_*I+b*B+f*O+p*de,r[6]=_*g+b*H+f*K+p*ie,r[10]=_*T+b*Y+f*re+p*le,r[14]=_*z+b*ne+f*$+p*se,r[3]=M*I+L*B+A*O+U*de,r[7]=M*g+L*H+A*K+U*ie,r[11]=M*T+L*Y+A*re+U*le,r[15]=M*z+L*ne+A*$+U*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],m=e[14],_=e[3],b=e[7],f=e[11],p=e[15],M=l*m-c*u,L=o*m-c*d,A=o*u-l*d,U=a*m-c*h,I=a*u-l*h,g=a*d-o*h;return t*(b*M-f*L+p*A)-n*(_*M-f*U+p*I)+s*(_*L-b*U+p*g)-r*(_*A-b*I+f*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],m=e[11],_=e[12],b=e[13],f=e[14],p=e[15],M=t*o-n*a,L=t*l-s*a,A=t*c-r*a,U=n*l-s*o,I=n*c-r*o,g=s*c-r*l,T=h*b-d*_,z=h*f-u*_,B=h*p-m*_,H=d*f-u*b,Y=d*p-m*b,ne=u*p-m*f,O=M*ne-L*Y+A*H+U*B-I*z+g*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/O;return e[0]=(o*ne-l*Y+c*H)*K,e[1]=(s*Y-n*ne-r*H)*K,e[2]=(b*g-f*I+p*U)*K,e[3]=(u*I-d*g-m*U)*K,e[4]=(l*B-a*ne-c*z)*K,e[5]=(t*ne-s*B+r*z)*K,e[6]=(f*A-_*g-p*L)*K,e[7]=(h*g-u*A+m*L)*K,e[8]=(a*Y-o*B+c*T)*K,e[9]=(n*B-t*Y-r*T)*K,e[10]=(_*I-b*A+p*M)*K,e[11]=(d*A-h*I-m*M)*K,e[12]=(o*z-a*H-l*T)*K,e[13]=(t*H-n*z+s*T)*K,e[14]=(b*L-_*U-f*M)*K,e[15]=(h*U-d*L+u*M)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,_=r*d,b=a*h,f=a*d,p=o*d,M=l*c,L=l*h,A=l*d,U=n.x,I=n.y,g=n.z;return s[0]=(1-(b+p))*U,s[1]=(m+A)*U,s[2]=(_-L)*U,s[3]=0,s[4]=(m-A)*I,s[5]=(1-(u+p))*I,s[6]=(f+M)*I,s[7]=0,s[8]=(_+L)*g,s[9]=(f-M)*g,s[10]=(1-(u+b))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),l=ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,d=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,t.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===bn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Ts)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===bn)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===Ts)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ao.prototype.isMatrix4=!0;var at=Ao,ss=new q,Un=new at,Pf=new q(0,0,0),Lf=new q(1,1,1),Mi=new q,Sa=new q,dn=new q,Xh=new at,qh=new Zn,gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qh.setFromEuler(this),this.setFromQuaternion(qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Df=0,Yh=new q,rs=new Zn,ai=new at,ba=new q,js=new q,Nf=new q,Uf=new Zn,Zh=new q(1,0,0),Jh=new q(0,1,0),Kh=new q(0,0,1),jh={type:"added"},Ff={type:"removed"},as={type:"childadded",child:null},zl={type:"childremoved",child:null},It=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new gn,n=new Zn,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new He}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Zh,e)}rotateY(e){return this.rotateOnAxis(Jh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zh,e)}translateY(e){return this.translateOnAxis(Jh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(js,ba,this.up):ai.lookAt(ba,js,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(ai),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),as.child=e,this.dispatchEvent(as),as.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ff),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};It.DEFAULT_UP=new q(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let f=t.getJointPose(b,n),p=this._getHandJoint(c,b);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&u>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=Uc(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=kl(a,r,e+1/3),this.g=kl(a,r,e),this.b=kl(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=Qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return $e.workingToColorSpace(Zt.copy(this),e),Math.round(Qe(Zt.r*255,0,255))*65536+Math.round(Qe(Zt.g*255,0,255))*256+Math.round(Qe(Zt.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=pn){$e.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ta);let n=lr(Si.h,Ta.h,t),s=lr(Si.s,Ta.s,t),r=lr(Si.l,Ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new ze;ze.NAMES=Qu;var gr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _r=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new q,oi=new q,Gl=new q,li=new q,os=new q,ls=new q,$h=new q,Vl=new q,Hl=new q,Wl=new q,Xl=new xt,ql=new xt,Yl=new xt,ui=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),oi.subVectors(n,t),Gl.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(oi),l=Fn.dot(Gl),c=oi.dot(oi),h=oi.dot(Gl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),Yl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xl,r.x),a.addScaledVector(ql,r.y),a.addScaledVector(Yl,r.z),a}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),oi.subVectors(e,t),Fn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Fn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;os.subVectors(s,n),ls.subVectors(r,n),Vl.subVectors(e,n);let l=os.dot(Vl),c=ls.dot(Vl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,s);let h=os.dot(Hl),d=ls.dot(Hl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(os,a);Wl.subVectors(e,r);let m=os.dot(Wl),_=ls.dot(Wl);if(_>=0&&m<=_)return t.copy(r);let b=m*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(ls,o);let f=h*_-m*d;if(f<=0&&d-h>=0&&m-_>=0)return $h.subVectors(r,s),o=(d-h)/(d-h+(m-_)),t.copy(s).addScaledVector($h,o);let p=1/(f+b+u);return a=b*p,o=u*p,t.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Ea.subVectors(this.max,$s),cs.subVectors(e.a,$s),hs.subVectors(e.b,$s),us.subVectors(e.c,$s),bi.subVectors(hs,cs),Ti.subVectors(us,hs),Hi.subVectors(cs,us);let t=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Hi.z,Hi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Hi.z,0,-Hi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Hi.y,Hi.x,0];return!Zl(t,cs,hs,us,Ea)||(t=[1,0,0,0,1,0,0,0,1],!Zl(t,cs,hs,us,Ea))?!1:(wa.crossVectors(bi,Ti),t=[wa.x,wa.y,wa.z],Zl(t,cs,hs,us,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new q,new q,new q,new q,new q,new q,new q,new q],On=new q,Aa=new Jn,cs=new q,hs=new q,us=new q,bi=new q,Ti=new q,Hi=new q,$s=new q,Ea=new q,wa=new q,Wi=new q;function Zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ct=new q,Ca=new Be,Bf=0,on=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bc(e,this.array)}};var xr=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vr=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},zf=new Jn,Qs=new q,Jl=new q,mi=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(Jl)),this.expandByPoint(Qs.copy(e.center).sub(Jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kf=0,Sn=new at,Kl=new It,ds=new q,fn=new Jn,er=new Jn,Bt=new q,Kt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uf(e)?vr:xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(fn.min,er.min),fn.expandByPoint(Bt),Bt.addVectors(fn.max,er.max),fn.expandByPoint(Bt)):(fn.expandByPoint(er.min),fn.expandByPoint(er.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bt.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(e,c),Bt.add(ds)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new q,l[z]=new q;let h=new q,d=new q,u=new q,m=new Be,_=new Be,b=new Be,f=new q,p=new q;function M(z,B,H){c[z]=c[B]=c[H]=1,h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,B),u.fromBufferAttribute(n,H),m.fromBufferAttribute(r,z),_.fromBufferAttribute(r,B),b.fromBufferAttribute(r,H),d.sub(h),u.sub(h),_.sub(m),b.sub(m);let Y=1/(_.x*b.y-b.x*_.y);isFinite(Y)&&(f.copy(d).multiplyScalar(b.y).addScaledVector(u,-_.y).multiplyScalar(Y),p.copy(u).multiplyScalar(_.x).addScaledVector(d,-b.x).multiplyScalar(Y),o[z].add(f),o[B].add(f),o[H].add(f),l[z].add(p),l[B].add(p),l[H].add(p))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let z=0,B=L.length;z<B;++z){let H=L[z],Y=H.start,ne=H.count;for(let O=Y,K=Y+ne;O<K;O+=3)M(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let A=new q,U=new q,I=new q,g=new q;function T(z){I.fromBufferAttribute(s,z),g.copy(I);let B=o[z];A.copy(B),A.sub(I.multiplyScalar(I.dot(B))).normalize(),U.crossVectors(g,B);let Y=U.dot(l[z])<0?-1:1;a.setXYZW(z,A.x,A.y,A.z,Y)}for(let z=0,B=n.count;z<B;++z)c[z]&&T(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,h=new q,d=new q;if(e)for(let u=0,m=e.count;u<m;u+=3){let _=e.getX(u+0),b=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,_=0;for(let b=0,f=l.length;b<f;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*h;for(let p=0;p<h;p++)u[_++]=c[m++]}return new on(u,h,d)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=e(u,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var tn=new q,yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?dl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bc(e,this.data.array)}},jl=new q,Gf=new q,Vf=new He,Bn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jl.subVectors(n,t).cross(Gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vf.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hf=0,zn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Us,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yi=class extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fs,tr=new q,ps=new q,ms=new q,gs=new Be,nr=new Be,ed=new at,Ra=new q,ir=new q,Ia=new q,eu=new Be,$l=new Be,tu=new Be,Rs=class extends It{constructor(e=new Yi){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lo(t,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new yr(n,3,0,!1)),fs.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=fs,this.material=e,this.center=new Be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Pa(Ra.set(-.5,-.5,0),ms,a,ps,s,r),Pa(ir.set(.5,-.5,0),ms,a,ps,s,r),Pa(Ia.set(.5,.5,0),ms,a,ps,s,r),eu.set(0,0),$l.set(1,0),tu.set(1,1);let o=e.ray.intersectTriangle(Ra,ir,Ia,!1,tr);if(o===null&&(Pa(ir.set(-.5,.5,0),ms,a,ps,s,r),$l.set(0,1),o=e.ray.intersectTriangle(Ra,Ia,ir,!1,tr),o===null))return;let l=e.ray.origin.distanceTo(tr);l<e.near||l>e.far||t.push({distance:l,point:tr.clone(),uv:ui.getInterpolation(tr,Ra,ir,Ia,eu,$l,tu,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Pa(i,e,t,n,s,r){gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(nr.x=r*gs.x-s*gs.y,nr.y=s*gs.x+r*gs.y):nr.copy(gs),i.copy(e),i.x+=nr.x,i.y+=nr.y,i.applyMatrix4(ed)}var hi=new q,Ql=new q,La=new q,Da=new q,Mr=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ql.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Da.copy(this.origin).sub(Ql);let r=e.distanceTo(t)*.5,a=-this.direction.dot(La),o=Da.dot(this.direction),l=-Da.dot(La),c=Da.lengthSq(),h=Math.abs(1-a*a),d,u,m,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let b=1/h;d*=b,u*=b,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ql).addScaledVector(La,u),m}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,m=e.z-a.z,_=t.x-a.x,b=t.y-a.y,f=t.z-a.z,p=n.x-a.x,M=n.y-a.y,L=n.z-a.z,A=Math.abs(l),U=Math.abs(c),I=Math.abs(h),g,T,z,B,H,Y,ne,O,K,re,$,de;if(A>=U&&A>=I?(z=l,Y=d,K=_,de=p,l>=0?(g=c,T=h,B=u,H=m,ne=b,O=f,re=M,$=L):(g=h,T=c,B=m,H=u,ne=f,O=b,re=L,$=M)):U>=I?(z=c,Y=u,K=b,de=M,c>=0?(g=h,T=l,B=m,H=d,ne=f,O=_,re=L,$=p):(g=l,T=h,B=d,H=m,ne=_,O=f,re=p,$=L)):(z=h,Y=m,K=f,de=L,h>=0?(g=l,T=c,B=d,H=u,ne=_,O=b,re=p,$=M):(g=c,T=l,B=u,H=d,ne=b,O=_,re=M,$=p)),z===0)return null;let ie=g/z,le=T/z,se=1/z,be=B-ie*Y,ke=H-le*Y,oe=ne-ie*K,ee=O-le*K,Me=re-ie*de,Ae=$-le*de,Q=Me*ee-Ae*oe,Te=be*Ae-ke*Me,Ve=oe*ke-ee*be;if(s){if(Q<0||Te<0||Ve<0)return null}else if((Q<0||Te<0||Ve<0)&&(Q>0||Te>0||Ve>0))return null;let fe=Q+Te+Ve;if(fe===0)return null;let Ye=se*(Q*Y+Te*K+Ve*de);return(fe>0?Ye<0:Ye>0)?null:this.at(Ye/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zi=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nu=new at,Xi=new Mr,Na=new mi,iu=new q,Ua=new q,Fa=new q,Oa=new q,ec=new q,Ba=new q,su=new q,za=new q,zt=class extends It{constructor(e=new Kt,t=new Zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ec.fromBufferAttribute(d,e),a?Ba.addScaledVector(ec,h):Ba.addScaledVector(ec.sub(t),h))}t.add(Ba)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Na.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Na,iu)===null||Xi.origin.distanceToSquared(iu)>(e.far-e.near)**2))&&(nu.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(nu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let f=u[_],p=a[f.materialIndex],M=Math.max(f.start,m.start),L=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let A=M,U=L;A<U;A+=3){let I=o.getX(A),g=o.getX(A+1),T=o.getX(A+2);s=ka(this,p,e,n,c,h,d,I,g,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let f=_,p=b;f<p;f+=3){let M=o.getX(f),L=o.getX(f+1),A=o.getX(f+2);s=ka(this,a,e,n,c,h,d,M,L,A),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let f=u[_],p=a[f.materialIndex],M=Math.max(f.start,m.start),L=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let A=M,U=L;A<U;A+=3){let I=A,g=A+1,T=A+2;s=ka(this,p,e,n,c,h,d,I,g,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let f=_,p=b;f<p;f+=3){let M=f,L=f+1,A=f+2;s=ka(this,a,e,n,c,h,d,M,L,A),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Wf(i,e,t,n,s,r,a,o){let l;if(e.side===Vt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Pi,o),l===null)return null;za.copy(o),za.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(za);return c<t.near||c>t.far?null:{distance:c,point:za.clone(),object:i}}function ka(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ua),i.getVertexPosition(l,Fa),i.getVertexPosition(c,Oa);let h=Wf(i,e,t,n,Ua,Fa,Oa,su);if(h){let d=new q;ui.getBarycoord(su,Ua,Fa,Oa,d),s&&(h.uv=ui.getInterpolatedAttribute(s,o,l,c,d,new Be)),r&&(h.uv1=ui.getInterpolatedAttribute(r,o,l,c,d,new Be)),a&&(h.normal=ui.getInterpolatedAttribute(a,o,l,c,d,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new q,materialIndex:0};ui.getNormal(Ua,Fa,Oa,u.normal),h.face=u,h.barycoord=d}return h}var Sr=class extends sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Rt,h=Rt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends on{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new at,ru=new at,Ga=[],au=new Jn,Xf=new at,sr=new zt,rr=new mi,Tr=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),au.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),rr.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),ru.multiplyMatrices(n,_s),sr.matrixWorld=ru,sr.raycast(e,Ga);for(let a=0,o=Ga.length;a<o;a++){let l=Ga[a];l.instanceId=r,l.object=this,t.push(l)}Ga.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(s*this.count),s,this.count,Lo,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qi=new mi,qf=new Be(.5,.5),Va=new q,Kn=class{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],_=r[8],b=r[9],f=r[10],p=r[11],M=r[12],L=r[13],A=r[14],U=r[15];if(s[0].setComponents(c-a,m-h,p-_,U-M).normalize(),s[1].setComponents(c+a,m+h,p+_,U+M).normalize(),s[2].setComponents(c+o,m+d,p+b,U+L).normalize(),s[3].setComponents(c-o,m-d,p-b,U-L).normalize(),n)s[4].setComponents(l,u,f,A).normalize(),s[5].setComponents(c-l,m-u,p-f,U-A).normalize();else if(s[4].setComponents(c-l,m-u,p-f,U-A).normalize(),t===bn)s[5].setComponents(c+l,m+u,p+f,U+A).normalize();else if(t===Ts)s[5].setComponents(l,u,f,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=qf.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ou=new at,co=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Kn),n[s].setFromProjectionMatrix(ou,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Kn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Is=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lu=new at,ac=new Mr,Ha=new mi,Wa=new q,Ar=class extends It{constructor(e=new Kt,t=new Is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;lu.copy(s).invert(),ac.copy(e.ray).applyMatrix4(lu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=u,b=m;_<b;_++){let f=c.getX(_);Wa.fromBufferAttribute(d,f),cu(Wa,f,l,s,e,t,this)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=u,b=m;_<b;_++)Wa.fromBufferAttribute(d,_),cu(Wa,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cu(i,e,t,n,s,r,a){let o=ac.distanceSqToPoint(i);if(o<t){let l=new q;ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Er=class extends sn{constructor(e=[],t=$i,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wr=class extends sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends sn{constructor(e,t,n=kn,s,r,a,o=Rt,l=Rt,c,h=pi,d=1){if(h!==pi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cr=class extends gi{constructor(e,t=kn,n=$i,s,r,a=Rt,o=Rt,l,c=pi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ei=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function _(b,f,p,M,L,A,U,I,g,T,z){let B=A/g,H=U/T,Y=A/2,ne=U/2,O=I/2,K=g+1,re=T+1,$=0,de=0,ie=new q;for(let le=0;le<re;le++){let se=le*H-ne;for(let be=0;be<K;be++){let ke=be*B-Y;ie[b]=ke*M,ie[f]=se*L,ie[p]=O,c.push(ie.x,ie.y,ie.z),ie[b]=0,ie[f]=0,ie[p]=I>0?1:-1,h.push(ie.x,ie.y,ie.z),d.push(be/g),d.push(1-le/T),$+=1}}for(let le=0;le<T;le++)for(let se=0;se<g;se++){let be=u+se+K*le,ke=u+se+K*(le+1),oe=u+(se+1)+K*(le+1),ee=u+(se+1)+K*le;l.push(be,ke,ee),l.push(ke,oe,ee),de+=6}o.addGroup(m,de,z),m+=de,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ji=class i extends Kt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],_=0,b=[],f=n/2,p=0;M(),a===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(m,2));function M(){let A=new q,U=new q,I=0,g=(t-e)/n;for(let T=0;T<=r;T++){let z=[],B=T/r,H=B*(t-e)+e;for(let Y=0;Y<=s;Y++){let ne=Y/s,O=ne*l+o,K=Math.sin(O),re=Math.cos(O);U.x=H*K,U.y=-B*n+f,U.z=H*re,d.push(U.x,U.y,U.z),A.set(K,g,re).normalize(),u.push(A.x,A.y,A.z),m.push(ne,1-B),z.push(_++)}b.push(z)}for(let T=0;T<s;T++)for(let z=0;z<r;z++){let B=b[z][T],H=b[z+1][T],Y=b[z+1][T+1],ne=b[z][T+1];(e>0||z!==0)&&(h.push(B,H,ne),I+=3),(t>0||z!==r-1)&&(h.push(H,Y,ne),I+=3)}c.addGroup(p,I,0),p+=I}function L(A){let U=_,I=new Be,g=new q,T=0,z=A===!0?e:t,B=A===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,f*B,0),u.push(0,B,0),m.push(.5,.5),_++;let H=_;for(let Y=0;Y<=s;Y++){let O=Y/s*l+o,K=Math.cos(O),re=Math.sin(O);g.x=z*re,g.y=f*B,g.z=z*K,d.push(g.x,g.y,g.z),u.push(0,B,0),I.x=K*.5+.5,I.y=re*.5*B+.5,m.push(I.x,I.y),_++}for(let Y=0;Y<s;Y++){let ne=U+Y,O=H+Y;A===!0?h.push(O,O+1,ne):h.push(O+1,O,ne),T+=3}c.addGroup(p,T,A===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ir=class i extends Ji{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class i extends Kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let L=new q,A=new q,U=new q;for(let I=0;I<t.length;I+=3)m(t[I+0],L),m(t[I+1],A),m(t[I+2],U),l(L,A,U,M)}function l(M,L,A,U){let I=U+1,g=[];for(let T=0;T<=I;T++){g[T]=[];let z=M.clone().lerp(A,T/I),B=L.clone().lerp(A,T/I),H=I-T;for(let Y=0;Y<=H;Y++)Y===0&&T===I?g[T][Y]=z:g[T][Y]=z.clone().lerp(B,Y/H)}for(let T=0;T<I;T++)for(let z=0;z<2*(I-T)-1;z++){let B=Math.floor(z/2);z%2===0?(u(g[T][B+1]),u(g[T+1][B]),u(g[T][B])):(u(g[T][B+1]),u(g[T+1][B+1]),u(g[T+1][B]))}}function c(M){let L=new q;for(let A=0;A<r.length;A+=3)L.x=r[A+0],L.y=r[A+1],L.z=r[A+2],L.normalize().multiplyScalar(M),r[A+0]=L.x,r[A+1]=L.y,r[A+2]=L.z}function h(){let M=new q;for(let L=0;L<r.length;L+=3){M.x=r[L+0],M.y=r[L+1],M.z=r[L+2];let A=f(M)/2/Math.PI+.5,U=p(M)/Math.PI+.5;a.push(A,1-U)}_(),d()}function d(){for(let M=0;M<a.length;M+=6){let L=a[M+0],A=a[M+2],U=a[M+4],I=Math.max(L,A,U),g=Math.min(L,A,U);I>.9&&g<.1&&(L<.2&&(a[M+0]+=1),A<.2&&(a[M+2]+=1),U<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function m(M,L){let A=M*3;L.x=e[A+0],L.y=e[A+1],L.z=e[A+2]}function _(){let M=new q,L=new q,A=new q,U=new q,I=new Be,g=new Be,T=new Be;for(let z=0,B=0;z<r.length;z+=9,B+=6){M.set(r[z+0],r[z+1],r[z+2]),L.set(r[z+3],r[z+4],r[z+5]),A.set(r[z+6],r[z+7],r[z+8]),I.set(a[B+0],a[B+1]),g.set(a[B+2],a[B+3]),T.set(a[B+4],a[B+5]),U.copy(M).add(L).add(A).divideScalar(3);let H=f(U);b(I,B+0,M,H),b(g,B+2,L,H),b(T,B+4,A,H)}}function b(M,L,A,U){U<0&&M.x===1&&(a[L]=M.x-1),A.x===0&&A.z===0&&(a[L]=U/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Lr=class i extends Pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Dr=class i extends Pr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wi=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,m=[],_=[],b=[],f=[];for(let p=0;p<h;p++){let M=p*u-a;for(let L=0;L<c;L++){let A=L*d-r;_.push(A,-M,0),b.push(0,0,1),f.push(L/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let L=M+c*p,A=M+c*(p+1),U=M+1+c*(p+1),I=M+1+c*p;m.push(L,A,I),m.push(A,U,I)}this.setIndex(m),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(b,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nr=class i extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new q,u=new q,m=[],_=[],b=[],f=[];for(let p=0;p<=n;p++){let M=[],L=p/n,A=a+L*o,U=e*Math.cos(A),I=Math.sqrt(e*e-U*U),g=0;p===0&&a===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){let z=T/t,B=s+z*r;d.x=-I*Math.cos(B),d.y=U,d.z=I*Math.sin(B),_.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),f.push(z+g,1-L),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let L=h[p][M+1],A=h[p][M],U=h[p+1][M],I=h[p+1][M+1];(p!==0||a>0)&&m.push(L,A,I),(p!==n-1||l<Math.PI)&&m.push(A,U,I)}this.setIndex(m),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(b,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ur=class i extends Kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new q,m=new q,_=new q;for(let b=0;b<=n;b++){let f=a+b/n*o;for(let p=0;p<=s;p++){let M=p/s*r;m.x=(e+t*Math.cos(f))*Math.cos(M),m.y=(e+t*Math.cos(f))*Math.sin(M),m.z=t*Math.sin(f),c.push(m.x,m.y,m.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),_.subVectors(m,u).normalize(),h.push(_.x,_.y,_.z),d.push(p/s),d.push(b/n)}}for(let b=1;b<=n;b++)for(let f=1;f<=s;f++){let p=(s+1)*b+f-1,M=(s+1)*(b-1)+f-1,L=(s+1)*(b-1)+f,A=(s+1)*b+f;l.push(p,M,A),l.push(M,L,A)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(hu(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let s in n)e[s]=n[s]}return e}function hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var td={clone:es,merge:jt},Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ho=class extends Tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fr=class extends zn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ze(16777215),this.specular=new ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=qr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Or=class extends zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=qr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uo=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fo=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},po=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sc:r=e,o=2*t-n;break;case rc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:a=e,l=2*n-t;break;case rc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),b=_*_,f=b*_,p=-u*f+2*u*b-u*_,M=(1+u)*f+(-1.5-2*u)*b+(-.5+u)*_+1,L=(-1-m)*f+(1.5+m)*b+.5*_,A=m*f-m*b;for(let U=0;U!==o;++U)r[U]=p*a[h+U]+M*a[c+U]+L*a[l+U]+A*a[d+U];return r}},mo=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},go=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_o=class extends Ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-t)/(s-t),b=1-_;for(let f=0;f!==o;++f)r[f]=a[c+f]*b+a[l+f]*_;return r}let u=o*2,m=e-1;for(let _=0;_!==o;++_){let b=a[c+_],f=a[l+_],p=m*u+_*2,M=d[p],L=d[p+1],A=e*u+_*2,U=h[A],I=h[A+1],g=jf(n,t,M,U,s);r[_]=nd(g,b,L,I,f)}return r}};function nd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=nd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xa(e.settings)&&(n.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break;case nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Za;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xa(this.settings)&&(uu(this.settings.inTangents,e),uu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xa(this.settings)&&(du(this.settings.inTangents,e),du(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&df(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,m=d+n;for(let _=0;_!==n;++_){let b=t[d+_];if(b!==t[u+_]||b!==t[m+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=so;var Ri=class extends _n{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=cr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="color";var vo=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="number";var yo=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Br=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends _n{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=cr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="vector";var So=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},id=new So,bo=class{constructor(e){this.manager=e!==void 0?e:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zr=class extends Ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tc=new at,fu=new q,pu=new q,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kn,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(fu),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qa=new q,Ya=new Zn,Xn=new q,Gr=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qa,Ya,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qa,Ya,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new q,mu=new Be,gu=new Be,Jt=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var oc=class extends kr{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},Ls=class extends Ps{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vr=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lc=class extends kr{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new lc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vs=-90,ys=1,Ds=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(vs,ys,e,t);s.layers=this.layers,this.add(s);let r=new Jt(vs,ys,e,t);r.layers=this.layers,this.add(r);let a=new Jt(vs,ys,e,t);a.layers=this.layers,this.add(a);let o=new Jt(vs,ys,e,t);o.layers=this.layers,this.add(o);let l=new Jt(vs,ys,e,t);l.layers=this.layers,this.add(l);let c=new Jt(vs,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},To=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",$f=new RegExp("["+kc+"]","g"),Gc="[^"+kc+"]",Qf="[^"+kc.replace("\\.","")+"]",ep=/((?:WC+[\/:])*)/.source.replace("WC",Gc),tp=/(WCOD+)?/.source.replace("WCOD",Qf),np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),sp=new RegExp("^"+ep+tp+np+ip+"$"),rp=["material","materials","bones","map"],cc=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($f,"")}static parseTrackName(e){let t=sp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=cc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var px=new Float32Array(1);var Yc=class Yc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Yc.prototype.isMatrix2=!0;var hc=Yc;function Vc(i,e,t,n){let s=ap(n);switch(t){case Cc:return i*e;case Lo:return i*e/s.components*s.byteLength;case Do:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case No:return i*e*2/s.components*s.byteLength;case Rc:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case Uo:return i*e*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:case zo:return Math.max(i,16)*Math.max(e,8)/4;case Fo:case Bo:return Math.max(i,8)*Math.max(e,8)/2;case ko:case Go:case Ho:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case $r:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case ol:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qr:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ap(i){switch(i){case ln:case Tc:return{byteLength:1,components:1};case Os:case Ac:case Gn:return{byteLength:2,components:1};case Io:case Po:return{byteLength:2,components:4};case kn:case Ro:case En:return{byteLength:4,components:1};case Ec:case wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ad(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let u=0;for(let m=1;m<d.length;m++){let _=d[u],b=d[m];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++u,d[u]=b)}d.length=u+1;for(let m=0,_=d.length;m<_;m++){let b=d[m];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mp=`#ifdef USE_AOMAP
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
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,bp=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lp=`#define PI 3.141592653589793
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
} // validated`,Dp=`vec3 transformedNormal = objectNormal;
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
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,am=`uniform sampler2D dfgLUT;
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
}`,om=`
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xm=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ym=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c0=`uniform sampler2D t2D;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform float backgroundBlurriness;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`#include <common>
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
}`,m0=`#if DEPTH_PACKING == 3200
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
}`,g0=`#define DISTANCE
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
}`,_0=`#define DISTANCE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
}`,M0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,b0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,E0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,C0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,I0=`#define PHONG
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
}`,P0=`#define PHONG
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
}`,L0=`#define STANDARD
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
}`,D0=`#define STANDARD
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
}`,N0=`#define TOON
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
}`,U0=`#define TOON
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
}`,F0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,z0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:cp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:dp,alphatest_fragment:fp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:_p,batching_vertex:xp,begin_vertex:vp,beginnormal_vertex:yp,bsdfs:Mp,iridescence_fragment:Sp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:wp,color_fragment:Cp,color_pars_fragment:Rp,color_pars_vertex:Ip,color_vertex:Pp,common:Lp,defaultnormal_vertex:Dp,displacementmap_pars_vertex:Np,displacementmap_vertex:Up,emissivemap_fragment:Fp,emissivemap_pars_fragment:Op,colorspace_fragment:Bp,colorspace_pars_fragment:zp,envmap_fragment:kp,envmap_common_pars_fragment:Gp,envmap_pars_fragment:Vp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:em,envmap_vertex:Wp,fog_vertex:Xp,fog_pars_vertex:qp,fog_fragment:Yp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:Kp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:$p,lights_pars_begin:Qp,lights_toon_fragment:tm,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:am,lights_fragment_begin:om,lights_fragment_maps:lm,lights_fragment_end:cm,lightprobes_pars_fragment:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:dm,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:_m,map_particle_pars_fragment:xm,metalnessmap_fragment:vm,metalnessmap_pars_fragment:ym,morphinstance_vertex:Mm,morphcolor_vertex:Sm,morphnormal_vertex:bm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Am,normal_fragment_begin:Em,normal_fragment_maps:wm,normal_pars_fragment:Cm,normal_pars_vertex:Rm,normal_vertex:Im,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Um,opaque_fragment:Fm,packing:Om,premultiplied_alpha_fragment:Bm,project_vertex:zm,dithering_fragment:km,dithering_pars_fragment:Gm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:Xm,shadowmap_vertex:qm,shadowmask_pars_fragment:Ym,skinbase_vertex:Zm,skinning_pars_vertex:Jm,skinning_vertex:Km,skinnormal_vertex:jm,specularmap_fragment:$m,specularmap_pars_fragment:Qm,tonemapping_fragment:e0,tonemapping_pars_fragment:t0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:a0,worldpos_vertex:o0,background_vert:l0,background_frag:c0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:d0,cube_frag:f0,depth_vert:p0,depth_frag:m0,distance_vert:g0,distance_frag:_0,equirect_vert:x0,equirect_frag:v0,linedashed_vert:y0,linedashed_frag:M0,meshbasic_vert:S0,meshbasic_frag:b0,meshlambert_vert:T0,meshlambert_frag:A0,meshmatcap_vert:E0,meshmatcap_frag:w0,meshnormal_vert:C0,meshnormal_frag:R0,meshphong_vert:I0,meshphong_frag:P0,meshphysical_vert:L0,meshphysical_frag:D0,meshtoon_vert:N0,meshtoon_frag:U0,points_vert:F0,points_frag:O0,shadow_vert:B0,shadow_frag:z0,sprite_vert:k0,sprite_frag:G0},ye={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Qn={basic:{uniforms:jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:jt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:jt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ze(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:jt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:jt([ye.points,ye.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:jt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:jt([ye.common,ye.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:jt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:jt([ye.sprite,ye.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:jt([ye.common,ye.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:jt([ye.lights,ye.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Qn.physical={uniforms:jt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var pl={r:0,b:0,g:0},V0=new at,Ed=new He;Ed.set(-1,0,0,0,1,0,0,0,1);function H0(i,e,t,n,s,r){let a=new ze(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function m(M){let L=M.isScene===!0?M.background:null;if(L&&L.isTexture){let A=M.backgroundBlurriness>0;L=e.get(L,A)}return L}function _(M){let L=!1,A=m(M);A===null?f(a,o):A&&A.isColor&&(f(A,1),L=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(M,L){let A=m(L);A&&A.isCubeTexture?(c===void 0&&(c=new zt(new Ei(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:es(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,I,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(L.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ed),c.material.toneMapped=$e.getTransfer(A.colorSpace)!==ot,(h!==A||d!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new zt(new wi(2,2),new Tn({name:"BackgroundMaterial",uniforms:es(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=$e.getTransfer(A.colorSpace)!==ot,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,d=A.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,L){M.getRGB(pl,zc(i)),t.buffers.color.setClear(pl.r,pl.g,pl.b,L,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,L=1){a.set(M),o=L,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(a,o)},render:_,addToRenderList:b,dispose:p}}function W0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(H,Y,ne,O,K){let re=!1,$=d(H,O,ne,Y);r!==$&&(r=$,c(r.object)),re=m(H,O,ne,K),re&&_(H,O,ne,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,A(H,Y,ne,O),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function h(H){return i.deleteVertexArray(H)}function d(H,Y,ne,O){let K=O.wireframe===!0,re=n[Y.id];re===void 0&&(re={},n[Y.id]=re);let $=H.isInstancedMesh===!0?H.id:0,de=re[$];de===void 0&&(de={},re[$]=de);let ie=de[ne.id];ie===void 0&&(ie={},de[ne.id]=ie);let le=ie[K];return le===void 0&&(le=u(l()),ie[K]=le),le}function u(H){let Y=[],ne=[],O=[];for(let K=0;K<t;K++)Y[K]=0,ne[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:ne,attributeDivisors:O,object:H,attributes:{},index:null}}function m(H,Y,ne,O){let K=r.attributes,re=Y.attributes,$=0,de=ne.getAttributes();for(let ie in de)if(de[ie].location>=0){let se=K[ie],be=re[ie];if(be===void 0&&(ie==="instanceMatrix"&&H.instanceMatrix&&(be=H.instanceMatrix),ie==="instanceColor"&&H.instanceColor&&(be=H.instanceColor)),se===void 0||se.attribute!==be||be&&se.data!==be.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function _(H,Y,ne,O){let K={},re=Y.attributes,$=0,de=ne.getAttributes();for(let ie in de)if(de[ie].location>=0){let se=re[ie];se===void 0&&(ie==="instanceMatrix"&&H.instanceMatrix&&(se=H.instanceMatrix),ie==="instanceColor"&&H.instanceColor&&(se=H.instanceColor));let be={};be.attribute=se,se&&se.data&&(be.data=se.data),K[ie]=be,$++}r.attributes=K,r.attributesNum=$,r.index=O}function b(){let H=r.newAttributes;for(let Y=0,ne=H.length;Y<ne;Y++)H[Y]=0}function f(H){p(H,0)}function p(H,Y){let ne=r.newAttributes,O=r.enabledAttributes,K=r.attributeDivisors;ne[H]=1,O[H]===0&&(i.enableVertexAttribArray(H),O[H]=1),K[H]!==Y&&(i.vertexAttribDivisor(H,Y),K[H]=Y)}function M(){let H=r.newAttributes,Y=r.enabledAttributes;for(let ne=0,O=Y.length;ne<O;ne++)Y[ne]!==H[ne]&&(i.disableVertexAttribArray(ne),Y[ne]=0)}function L(H,Y,ne,O,K,re,$){$===!0?i.vertexAttribIPointer(H,Y,ne,K,re):i.vertexAttribPointer(H,Y,ne,O,K,re)}function A(H,Y,ne,O){b();let K=O.attributes,re=ne.getAttributes(),$=Y.defaultAttributeValues;for(let de in re){let ie=re[de];if(ie.location>=0){let le=K[de];if(le===void 0&&(de==="instanceMatrix"&&H.instanceMatrix&&(le=H.instanceMatrix),de==="instanceColor"&&H.instanceColor&&(le=H.instanceColor)),le!==void 0){let se=le.normalized,be=le.itemSize,ke=e.get(le);if(ke===void 0)continue;let oe=ke.buffer,ee=ke.type,Me=ke.bytesPerElement,Ae=ee===i.INT||ee===i.UNSIGNED_INT||le.gpuType===Ro;if(le.isInterleavedBufferAttribute){let Q=le.data,Te=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Ve=le.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let fe=0;fe<ie.locationSize;fe++)p(ie.location+fe,Q.meshPerAttribute);H.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<ie.locationSize;fe++)f(ie.location+fe);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let fe=0;fe<ie.locationSize;fe++)L(ie.location+fe,be/ie.locationSize,ee,se,Te*Me,(Ve+be/ie.locationSize*fe)*Me,Ae)}else{if(le.isInstancedBufferAttribute){for(let Q=0;Q<ie.locationSize;Q++)p(ie.location+Q,le.meshPerAttribute);H.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Q=0;Q<ie.locationSize;Q++)f(ie.location+Q);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Q=0;Q<ie.locationSize;Q++)L(ie.location+Q,be/ie.locationSize,ee,se,be*Me,be/ie.locationSize*Q*Me,Ae)}}else if($!==void 0){let se=$[de];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(ie.location,se);break;case 3:i.vertexAttrib3fv(ie.location,se);break;case 4:i.vertexAttrib4fv(ie.location,se);break;default:i.vertexAttrib1fv(ie.location,se)}}}}M()}function U(){z();for(let H in n){let Y=n[H];for(let ne in Y){let O=Y[ne];for(let K in O){let re=O[K];for(let $ in re)h(re[$].object),delete re[$];delete O[K]}}delete n[H]}}function I(H){if(n[H.id]===void 0)return;let Y=n[H.id];for(let ne in Y){let O=Y[ne];for(let K in O){let re=O[K];for(let $ in re)h(re[$].object),delete re[$];delete O[K]}}delete n[H.id]}function g(H){for(let Y in n){let ne=n[Y];for(let O in ne){let K=ne[O];if(K[H.id]===void 0)continue;let re=K[H.id];for(let $ in re)h(re[$].object),delete re[$];delete K[H.id]}}}function T(H){for(let Y in n){let ne=n[Y],O=H.isInstancedMesh===!0?H.id:0,K=ne[O];if(K!==void 0){for(let re in K){let $=K[re];for(let de in $)h($[de].object),delete $[de];delete K[re]}delete ne[O],Object.keys(ne).length===0&&delete n[Y]}}}function z(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:B,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:f,disableUnusedAttributes:M}}function X0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function q0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Vn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let T=g===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ln&&g!==En&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:M,maxVaryings:L,maxFragmentUniforms:A,maxSamples:U,samples:I}}function Y0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Bn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,m){let _=d.clippingPlanes,b=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{let M=r?0:n,L=M*4,A=p.clippingState||null;l.value=A,A=h(_,u,L,m);for(let U=0;U!==L;++U)A[U]=t[U];p.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,m,_){let b=d!==null?d.length:0,f=null;if(b!==0){if(f=l.value,_!==!0||f===null){let p=m+b*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<p)&&(f=new Float32Array(p));for(let L=0,A=m;L!==b;++L,A+=4)a.copy(d[L]).applyMatrix4(M,o),a.normal.toArray(f,A),f[A+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,f}}var ia=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Ki});r.uniforms.tEquirect.value=t;let a=new zt(s,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=nn),new Ds(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},sd=256,Z0=3,J0=20,wd=256,Cd=16,K0=3,j0=new q,$0=new ze,gl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new zt(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=j0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor($0));let f=new Ds(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=_,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sd,Fc(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===Fs?this._setSize(e.image.length===0?sd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rd(e,!1,!1),n=Math.log2(e)-Z0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$i||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q0(),this._integrationMaterial=eg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-K0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(wd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function rd(i,e,t){return new ia(i,{minFilter:_i,generateMipmaps:e,type:Gn,colorSpace:hr,depthBuffer:t})}function sa(i,e,t){return new Tn({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Vt,blending:Ki,depthTest:!1,depthWrite:!1})}function Q0(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wd}u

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
	`)}function eg(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cd}},`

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
	`)}function tg(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J0}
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
	`)}function ad(){return sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function od(){return sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ng(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Eo||m===wo)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new ia(_.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===Eo||m===wo,b=m===$i||m===Fs;if(_||b){let f=t.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new gl(i)),f=_?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let M=u.image;return _&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new gl(i)),f=_?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,m){return m===Eo?u.mapping=$i:m===wo&&(u.mapping=Fs),u}function l(u){let m=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ar("WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let f in _.attributes)e.remove(_.attributes[f]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(e.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(_){let b=_.attributes;for(let f in b)e.update(b[f],i.ARRAY_BUFFER)}function d(_){let b=_.index,f=_.attributes.position,p=0;if(f===void 0)return;let M=b!==null?b.array.length:f.array.length/3-1,L=f.count>=65535?vr:xr,A=new L(Math.ceil(M/3)*6,1),U=A.array;if(b!==null){let g=b.array;p=b.version;for(let T=0,z=0;T<M;T+=3){let B=g[T+0],H=g[T+1],Y=g[T+2];U[z++]=B,U[z++]=H,U[z++]=H,U[z++]=Y,U[z++]=Y,U[z++]=B}}else{p=f.version;for(let g=0,T=0;g<M;g+=3){let z=g+0,B=g+1,H=g+2;U[T++]=z,U[T++]=B,U[T++]=B,U[T++]=H,U[T++]=H,U[T++]=z}}A.version=p;let I=r.get(_);I&&e.remove(I),r.set(_,A)}function u(_){let b=r.get(_);if(b){let f=_.index;f!==null&&b.version<f.version&&d(_)}else d(_);return r.get(_)}function m(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function rg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),t.update(u,n,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let b=0;for(let f=0;f<m;f++)b+=u[f];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ag(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function og(i,e,t){let n=new WeakMap,s=new xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let z=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],L=0;m===!0&&(L=1),_===!0&&(L=2),b===!0&&(L=3);let A=o.attributes.position.count*L,U=1;A>e.maxTextureSize&&(U=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let I=new Float32Array(A*U*4*d),g=new pr(I,A,U,d);g.type=En,g.needsUpdate=!0;let T=L*4;for(let B=0;B<d;B++){let H=f[B],Y=p[B],ne=M[B],O=A*U*4*B;for(let K=0;K<H.count;K++){let re=K*T;m===!0&&(s.fromBufferAttribute(H,K),I[O+re+0]=s.x,I[O+re+1]=s.y,I[O+re+2]=s.z,I[O+re+3]=0),_===!0&&(s.fromBufferAttribute(Y,K),I[O+re+4]=s.x,I[O+re+5]=s.y,I[O+re+6]=s.z,I[O+re+7]=0),b===!0&&(s.fromBufferAttribute(ne,K),I[O+re+8]=s.x,I[O+re+9]=s.y,I[O+re+10]=s.z,I[O+re+11]=ne.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Be(A,U)},n.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function lg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var cg={[gc]:"LINEAR_TONE_MAPPING",[_c]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[Mc]:"AGX_TONE_MAPPING",[Sc]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};function hg(i,e,t,n,s,r){let a=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Kt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let d=new ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new zt(h,d),m=new Vr(-1,1,1,-1,0,1),_=null,b=null,f=!1,p,M=null,L=[],A=!1;this.setSize=function(U,I){a.setSize(U,I),o!==null&&o.setSize(U,I),l!==null&&l.setSize(U,I);for(let g=0;g<L.length;g++){let T=L[g];T.setSize&&T.setSize(U,I)}},this.setEffects=function(U){L=U,A=L.length>0&&L[0].isRenderPass===!0;let I=a.width,g=a.height;L.length>0&&o===null&&(o=new mn(I,g,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(I,g,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&L.some(z=>z.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new gi(I,g),r===!0&&(c.format=xi,c.type=Qi)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let z=0;z<L.length;z++){let B=L[z];B.setSize&&B.setSize(I,g),T&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(U,I){if(f||U.toneMapping===jn&&L.length===0)return!1;if(M=I,I!==null){let g=I.width,T=I.height;(a.width!==g||a.height!==T)&&this.setSize(g,T)}return A===!1&&U.setRenderTarget(a),p=U.toneMapping,U.toneMapping=jn,!0},this.hasRenderPass=function(){return A},this.end=function(U,I){U.toneMapping=p,f=!0;let g=a,T=o;for(let z=0;z<L.length;z++){let B=L[z];B.enabled!==!1&&(B.render(U,T,g,I),B.needsSwap!==!1&&(g=T,T=T===o?l:o))}if(_!==U.outputColorSpace||b!==U.toneMapping){_=U.outputColorSpace,b=U.toneMapping,d.defines={},$e.getTransfer(_)===ot&&(d.defines.SRGB_TRANSFER="");let z=cg[b];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,U.setRenderTarget(M),U.render(u,m),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Rd=new sn,Id=new gi(1,1),Pd=new Cr(1),Ld=new pr,Dd=new oo,Nd=new Er,ld=[],cd=[],hd=new Float32Array(16),ud=new Float32Array(9),dd=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ld[s];if(r===void 0&&(r=new Float32Array(s),ld[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xl(i,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;dd.set(n),i.uniformMatrix2fv(this.addr,!1,dd),Dt(t,n)}}function gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;ud.set(n),i.uniformMatrix3fv(this.addr,!1,ud),Dt(t,n)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;hd.set(n),i.uniformMatrix4fv(this.addr,!1,hd),Dt(t,n)}}function xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function vl(i){return i.version===0&&(i.compareFunction=Lc,i.needsUpdate=!0),i}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vl(Id):r=Rd,t.setTexture2D(e||r,s)}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dd,s)}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vl(Pd):r=Nd,t.setTextureCube(e||r,s)}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ld,s)}function Ig(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(i,e){i.uniform1fv(this.addr,e)}function Lg(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function Dg(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ng(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function Ug(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fg(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Og(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bg(i,e){i.uniform1iv(this.addr,e)}function zg(i,e){i.uniform2iv(this.addr,e)}function kg(i,e){i.uniform3iv(this.addr,e)}function Gg(i,e){i.uniform4iv(this.addr,e)}function Vg(i,e){i.uniform1uiv(this.addr,e)}function Hg(i,e){i.uniform2uiv(this.addr,e)}function Wg(i,e){i.uniform3uiv(this.addr,e)}function Xg(i,e){i.uniform4uiv(this.addr,e)}function qg(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vl(Id):a=Rd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Yg(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dd,r[a])}function Zg(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vl(Pd):a=Nd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Jg(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ld,r[a])}function Kg(i){switch(i){case 5126:return Pg;case 35664:return Lg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ig(t.type)}},jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kg(t.type)}},$c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function fd(i,e){i.seq.push(e),i.map[e.id]=e}function jg(i,e,t){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),a=Zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fd(t,c===void 0?new Kc(o,i,e):new jc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new $c(o),fd(t,d)),t=d}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function pd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $g=37297,Qg=0;function e_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var md=new He;function t_(i){$e._getMatrix(md,$e.workingColorSpace,i);let e=`mat3( ${md.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case ur:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+e_(i.getShaderSource(e),o)}else return r}function n_(i,e){let t=t_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i_={[gc]:"Linear",[_c]:"Reinhard",[xc]:"Cineon",[vc]:"ACESFilmic",[Mc]:"AgX",[Sc]:"Neutral",[yc]:"Custom"};function s_(i,e){let t=i_[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new q;function r_(){$e.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function o_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function na(i){return i!==""}function _d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(c_,h_)}function h_(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qc(t)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace(u_,d_)}function d_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var f_={[Wr]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function p_(i){return f_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m_={[Fs]:"ENVMAP_MODE_REFRACTION"};function g_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[qr]:"ENVMAP_BLENDING_MULTIPLY",[Bu]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function x_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":__[i.combine]||"ENVMAP_BLENDING_NONE"}function v_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=p_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g_(t),d=x_(t),u=a_(t),m=o_(r),_=s.createProgram(),b,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(na).join(`
`),b.length>0&&(b+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(na).join(`
`),f.length>0&&(f+=`
`)):(b=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),f=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?qe.tonemapping_pars_fragment:"",t.toneMapping!==jn?s_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,n_("linearToOutputTexel",t.outputColorSpace),r_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=Qc(a),a=_d(a,t),a=xd(a,t),o=Qc(o),o=_d(o,t),o=xd(o,t),a=vd(a),o=vd(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,f=["#define varying in",t.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=p+b+a,L=p+f+o,A=pd(s,s.VERTEX_SHADER,M),U=pd(s,s.FRAGMENT_SHADER,L);s.attachShader(_,A),s.attachShader(_,U),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(B){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(A)||"",ne=s.getShaderInfoLog(U)||"",O=H.trim(),K=Y.trim(),re=ne.trim(),$=!0,de=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,U);else{let ie=gd(s,A,"vertex"),le=gd(s,U,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+O+`
`+ie+`
`+le)}else O!==""?Fe("WebGLProgram: Program Info Log:",O):(K===""||re==="")&&(de=!1);de&&(B.diagnostics={runnable:$,programLog:O,vertexShader:{log:K,prefix:b},fragmentShader:{log:re,prefix:f}})}s.deleteShader(A),s.deleteShader(U),g=new Bs(s,_),T=l_(s,_)}let g;this.getUniforms=function(){return g===void 0&&I(this),g};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(_,$g)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=U,this}var y_=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function M_(i){return i===Li||i===$r||i===Qr}function S_(i,e,t,n,s,r){let a=new mr,o=new eh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,T,z,B,H,Y){let ne=B.fog,O=H.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?B.environment:null,re=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,$=e.get(g.envMap||K,re),de=u[g.type],ie=n.precision;g.precision!==null&&(ie=n.getMaxPrecision(g.precision),ie!==g.precision&&Fe("WebGLProgram.getParameters:",g.precision,"not supported, using",ie,"instead."));let le=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,se=le!==void 0?le.length:0,be=0;O.morphAttributes.position!==void 0&&(be=1),O.morphAttributes.normal!==void 0&&(be=2),O.morphAttributes.color!==void 0&&(be=3);let ke,oe,ee,Me;if(de){let xe=Qn[de];ke=xe.vertexShader,oe=xe.fragmentShader}else{ke=g.vertexShader,oe=g.fragmentShader;let xe=o.getVertexShaderStage(g),Le=o.getFragmentShaderStage(g);o.update(g,xe,Le),ee=xe.id,Me=Le.id}let Ae=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),Te=H.isInstancedMesh===!0,Ve=H.isBatchedMesh===!0,fe=!!g.map,Ye=!!g.matcap,et=!!$,ve=et&&$.isPMREMTexture===!0,tt=!!g.aoMap,it=!!g.lightMap,Ut=!!g.bumpMap&&g.wireframe===!1,lt=!!g.normalMap,Ft=!!g.displacementMap,bt=!!g.emissiveMap,mt=!!g.metalnessMap,$t=!!g.roughnessMap,kt=g.anisotropy>0,V=g.clearcoat>0,an=g.diffuseRoughness>0,ut=g.dispersion>0,dt=g.retroreflectivity>0,me=g.iridescence>0,Tt=g.sheen>0,Ne=g.transmission>0,Oe=kt&&!!g.anisotropyMap,P=V&&!!g.clearcoatMap,x=V&&!!g.clearcoatNormalMap,S=V&&!!g.clearcoatRoughnessMap,F=an&&!!g.diffuseRoughnessMap,R=me&&!!g.iridescenceMap,C=me&&!!g.iridescenceThicknessMap,D=Tt&&!!g.sheenColorMap,w=Tt&&!!g.sheenRoughnessMap,N=!!g.specularMap,G=!!g.specularColorMap,E=!!g.specularIntensityMap,X=Ne&&!!g.transmissionMap,W=Ne&&!!g.thicknessMap,J=!!g.gradientMap,ae=!!g.alphaMap,ce=g.alphaTest>0,ge=!!g.alphaHash,Re=!!g.extensions,he=jn;g.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(he=i.toneMapping);let Pe=ve?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,We={shaderID:de,shaderType:g.type,shaderName:g.name,vertexShader:ke,fragmentShader:oe,defines:g.defines,customVertexShaderID:ee,customFragmentShaderID:Me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ie,batching:Ve,batchingColor:Ve&&H._colorsTexture!==null,instancing:Te,instancingColor:Te&&H.instanceColor!==null,instancingMorph:Te&&H.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:fe,matcap:Ye,envMap:et,envMapMode:et&&$.mapping,envMapPMREM:ve,envMapMaxLod:ve?Pe.length-1:null,envMapSize:ve?Pe[0].width:null,aoMap:tt,lightMap:it,bumpMap:Ut,normalMap:lt,displacementMap:Ft,emissiveMap:bt,normalMapObjectSpace:lt&&g.normalMapType===Vu,normalMapTangentSpace:lt&&g.normalMapType===ea,packedNormalMap:lt&&g.normalMapType===ea&&M_(g.normalMap.format),metalnessMap:mt,roughnessMap:$t,anisotropy:kt,anisotropyMap:Oe,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:x,clearcoatRoughnessMap:S,diffuseRoughness:an,diffuseRoughnessMap:F,dispersion:ut,retroreflection:dt,iridescence:me,iridescenceMap:R,iridescenceThicknessMap:C,sheen:Tt,sheenColorMap:D,sheenRoughnessMap:w,specularMap:N,specularColorMap:G,specularIntensityMap:E,transmission:Ne,transmissionMap:X,thicknessMap:W,gradientMap:J,opaque:g.transparent===!1&&g.blending===Us&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:ge,combine:g.combine,mapUv:fe&&m(g.map.channel),aoMapUv:tt&&m(g.aoMap.channel),lightMapUv:it&&m(g.lightMap.channel),bumpMapUv:Ut&&m(g.bumpMap.channel),normalMapUv:lt&&m(g.normalMap.channel),displacementMapUv:Ft&&m(g.displacementMap.channel),emissiveMapUv:bt&&m(g.emissiveMap.channel),metalnessMapUv:mt&&m(g.metalnessMap.channel),roughnessMapUv:$t&&m(g.roughnessMap.channel),anisotropyMapUv:Oe&&m(g.anisotropyMap.channel),clearcoatMapUv:P&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:S&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:R&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:C&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:D&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:w&&m(g.sheenRoughnessMap.channel),specularMapUv:N&&m(g.specularMap.channel),specularColorMapUv:G&&m(g.specularColorMap.channel),specularIntensityMapUv:E&&m(g.specularIntensityMap.channel),transmissionMapUv:X&&m(g.transmissionMap.channel),thicknessMapUv:W&&m(g.thicknessMap.channel),alphaMapUv:ae&&m(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(lt||kt),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!O.attributes.uv&&(fe||ae),fog:!!ne,useFog:g.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&lt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Q,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:be,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:Y.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:fe&&g.map.isVideoTexture===!0&&$e.getTransfer(g.map.colorSpace)===ot,decodeVideoTextureEmissive:bt&&g.emissiveMap.isVideoTexture===!0&&$e.getTransfer(g.emissiveMap.colorSpace)===ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===An,flipSided:g.side===Vt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Re&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&g.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function b(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let z in g.defines)T.push(z),T.push(g.defines[z]);return g.isRawShaderMaterial===!1&&(f(T,g),p(T,g),T.push(i.outputColorSpace)),T.push(g.customProgramCacheKey),T.join()}function f(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbes),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function p(g,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let T=u[g.type],z;if(T){let B=Qn[T];z=td.clone(B.uniforms)}else z=g.uniforms;return z}function L(g,T){let z=h.get(T);return z!==void 0?++z.usedTimes:(z=new v_(i,T,g,s),c.push(z),h.set(T,z)),z}function A(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function U(g){o.remove(g)}function I(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:M,acquireProgram:L,releaseProgram:A,releaseShaderCache:U,programs:c,dispose:I}}function b_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Md(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,_,b,f,p){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:m,material:_,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:f,group:p},i[e]=M):(M.id=u.id,M.object=u,M.geometry=m,M.material=_,M.materialVariant=a(u),M.groupOrder=b,M.renderOrder=u.renderOrder,M.z=f,M.group=p),e++,M}function l(u,m,_,b,f,p,M){M.reversedDepth===!0&&(f=-f);let L=o(u,m,_,b,f,p);_.transmission>0?n.push(L):_.transparent===!0?s.push(L):t.push(L)}function c(u,m,_,b,f,p){let M=o(u,m,_,b,f,p);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,m){t.length>1&&t.sort(u||T_),n.length>1&&n.sort(m||Md),s.length>1&&s.sort(m||Md)}function d(){for(let u=e,m=i.length;u<m;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function A_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Sd,i.set(n,[a])):s>=r.length?(a=new Sd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function E_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new ze};break;case"SpotLight":t={position:new q,direction:new q,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function w_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var C_=0;function R_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I_(i){let e=new E_,t=w_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let s=new q,r=new at,a=new at;function o(c){let h=0,d=0,u=0;for(let Y=0;Y<9;Y++)n.probe[Y].set(0,0,0);let m=0,_=0,b=0,f=0,p=0,M=0,L=0,A=0,U=0,I=0,g=0,T=0,z=0,B=0;c.sort(R_);for(let Y=0,ne=c.length;Y<ne;Y++){let O=c[Y],K=O.color,re=O.intensity,$=O.distance,de=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Li?de=O.shadow.map.texture:de=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=K.r*re,d+=K.g*re,u+=K.b*re;else if(O.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(O.sh.coefficients[ie],re);B++}else if(O.isSunLight){let ie=e.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let le=O.shadow,se=t.get(O);se.shadowIntensity=le.intensity,se.shadowBias=le.bias,se.shadowNormalBias=le.normalBias,se.shadowRadius=le.radius,se.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[_]=se,n.sunShadowMap[_]=de;let be=le.getViewportCount();for(let ke=0;ke<be;ke++)n.sunShadowMatrix[b+ke]=le.getMatrix(ke),n.sunShadowCascade[b+ke]=le._cascadeData[ke];b+=be,_++}n.sun[m]=ie,m++}else if(O.isDirectionalLight){let ie=e.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let le=O.shadow,se=t.get(O);se.shadowIntensity=le.intensity,se.shadowBias=le.bias,se.shadowNormalBias=le.normalBias,se.shadowRadius=le.radius,se.shadowMapSize=le.mapSize,n.directionalShadow[f]=se,n.directionalShadowMap[f]=de,n.directionalShadowMatrix[f]=O.shadow.matrix,U++}n.directional[f]=ie,f++}else if(O.isSpotLight){let ie=e.get(O);ie.position.setFromMatrixPosition(O.matrixWorld),ie.color.copy(K).multiplyScalar(re),ie.distance=$,ie.coneCos=Math.cos(O.angle),ie.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ie.decay=O.decay,n.spot[M]=ie;let le=O.shadow;if(O.map&&(n.spotLightMap[T]=O.map,T++,le.updateMatrices(O),O.castShadow&&z++),n.spotLightMatrix[M]=le.matrix,O.castShadow){let se=t.get(O);se.shadowIntensity=le.intensity,se.shadowBias=le.bias,se.shadowNormalBias=le.normalBias,se.shadowRadius=le.radius,se.shadowMapSize=le.mapSize,n.spotShadow[M]=se,n.spotShadowMap[M]=de,g++}M++}else if(O.isRectAreaLight){let ie=e.get(O);ie.color.copy(K).multiplyScalar(re),ie.halfWidth.set(O.width*.5,0,0),ie.halfHeight.set(0,O.height*.5,0),n.rectArea[L]=ie,L++}else if(O.isPointLight){let ie=e.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity),ie.distance=O.distance,ie.decay=O.decay,O.castShadow){let le=O.shadow,se=t.get(O);se.shadowIntensity=le.intensity,se.shadowBias=le.bias,se.shadowNormalBias=le.normalBias,se.shadowRadius=le.radius,se.shadowMapSize=le.mapSize,se.shadowCameraNear=le.camera.near,se.shadowCameraFar=le.camera.far,n.pointShadow[p]=se,n.pointShadowMap[p]=de,n.pointShadowMatrix[p]=O.shadow.matrix,I++}n.point[p]=ie,p++}else if(O.isHemisphereLight){let ie=e.get(O);ie.skyColor.copy(O.color).multiplyScalar(re),ie.groundColor.copy(O.groundColor).multiplyScalar(re),n.hemi[A]=ie,A++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let H=n.hash;(H.sunLength!==m||H.directionalLength!==f||H.pointLength!==p||H.spotLength!==M||H.rectAreaLength!==L||H.hemiLength!==A||H.numSunShadows!==_||H.numDirectionalShadows!==U||H.numPointShadows!==I||H.numSpotShadows!==g||H.numSpotMaps!==T||H.numLightProbes!==B)&&(n.sun.length=m,n.directional.length=f,n.spot.length=M,n.rectArea.length=L,n.point.length=p,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-z,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=B,H.sunLength=m,H.directionalLength=f,H.pointLength=p,H.spotLength=M,H.rectAreaLength=L,H.hemiLength=A,H.numSunShadows=_,H.numDirectionalShadows=U,H.numPointShadows=I,H.numSpotShadows=g,H.numSpotMaps=T,H.numLightProbes=B,n.version=C_++)}function l(c,h){let d=0,u=0,m=0,_=0,b=0,f=0,p=h.matrixWorldInverse;for(let M=0,L=c.length;M<L;M++){let A=c[M];if(A.isSunLight){let U=n.sun[d];U.direction.setFromMatrixPosition(A.matrixWorld),U.direction.transformDirection(p),d++}else if(A.isDirectionalLight){let U=n.directional[u];U.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(p),u++}else if(A.isSpotLight){let U=n.spot[_];U.position.setFromMatrixPosition(A.matrixWorld),U.position.applyMatrix4(p),U.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(p),_++}else if(A.isRectAreaLight){let U=n.rectArea[b];U.position.setFromMatrixPosition(A.matrixWorld),U.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),b++}else if(A.isPointLight){let U=n.point[m];U.position.setFromMatrixPosition(A.matrixWorld),U.position.applyMatrix4(p),m++}else if(A.isHemisphereLight){let U=n.hemi[f];U.direction.setFromMatrixPosition(A.matrixWorld),U.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:n}}function bd(i){let e=new I_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function P_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bd(i),e.set(s,[o])):r>=a.length?(o=new bd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`,N_=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],U_=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Td=new at,ta=new q,Jc=new q;function F_(i,e,t){let n=new Kn,s=new Be,r=new Be,a=new xt,o=new uo,l=new fo,c={},h=t.maxTextureSize,d={[Pi]:Vt,[Vt]:Pi,[An]:An},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:L_,fragmentShader:D_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new Kt;_.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new zt(_,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let p=this.type;this.render=function(I,g,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||I.length===0)return;this.type===vu&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let z=i.getRenderTarget(),B=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Ki),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ne=p!==this.type;ne&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(K=>K.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,K=I.length;O<K;O++){let re=I[O],$=re.shadow;if($===void 0){Fe("WebGLShadowMap:",re,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let de=$.getFrameExtents();s.multiply(de),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,$.mapSize.y=r.y));let ie=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=ie,$.map===null||ne===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ns){if(re.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new mn(s.x,s.y,{format:Li,type:Gn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),$.map.texture.name=re.name+".shadowMap",$.map.depthTexture=new gi(s.x,s.y,En),$.map.depthTexture.name=re.name+".shadowMapDepth",$.map.depthTexture.format=pi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Rt,$.map.depthTexture.magFilter=Rt}else re.isPointLight?($.map=new ia(s.x),$.map.depthTexture=new Cr(s.x,kn)):($.map=new mn(s.x,s.y),$.map.depthTexture=new gi(s.x,s.y,kn)),$.map.depthTexture.name=re.name+".shadowMap",$.map.depthTexture.format=pi,this.type===Wr?($.map.depthTexture.compareFunction=ie?Pc:Ic,$.map.depthTexture.minFilter=nn,$.map.depthTexture.magFilter=nn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Rt,$.map.depthTexture.magFilter=Rt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let le=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();re.isPointLight!==!0&&$.updateMatrices(re,T);let se=($.camera.layers.mask&4294967294)!==0?$.camera.layers:T.layers;for(let be=0;be<le;be++){let ke=$.getCamera(be);if(re.isPointLight){let oe=$.camera,ee=$.matrix,Me=re.distance||oe.far;Me!==oe.far&&(oe.far=Me,oe.updateProjectionMatrix()),ta.setFromMatrixPosition(re.matrixWorld),oe.position.copy(ta),Jc.copy(oe.position),Jc.add(N_[be]),oe.up.copy(U_[be]),oe.lookAt(Jc),oe.updateMatrixWorld(),ee.makeTranslation(-ta.x,-ta.y,-ta.z),Td.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Td,oe.coordinateSystem,oe.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,be),i.clear();else{be===0&&(i.setRenderTarget($.map),i.clear());let oe=$.getViewport(be);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),Y.viewport(a)}n=$.getFrustum(be),A(g,T,ke,re,se,this.type)}$.isPointLightShadow!==!0&&this.type===Ns&&M($,T),$.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(z,B,H)};function M(I,g){let T=e.update(b);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null?I.mapPass=new mn(s.x,s.y,{format:Li,type:Gn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),u.uniforms.shadow_pass.value=I.map.depthTexture,u.uniforms.resolution.value.set(I.map.width,I.map.height),u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(g,null,T,u,b,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(g,null,T,m,b,null)}function L(I,g,T,z){let B=null,H=T.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)B=H;else if(B=T.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Y=B.uuid,ne=g.uuid,O=c[Y];O===void 0&&(O={},c[Y]=O);let K=O[ne];K===void 0&&(K=B.clone(),O[ne]=K,g.addEventListener("dispose",U)),B=K}if(B.visible=g.visible,B.wireframe=g.wireframe,z===Ns?B.side=g.shadowSide!==null?g.shadowSide:g.side:B.side=g.shadowSide!==null?g.shadowSide:d[g.side],B.alphaMap=g.alphaMap,B.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,B.map=g.map,B.clipShadows=g.clipShadows,B.clippingPlanes=g.clippingPlanes,B.clipIntersection=g.clipIntersection,B.displacementMap=g.displacementMap,B.displacementScale=g.displacementScale,B.displacementBias=g.displacementBias,B.wireframeLinewidth=g.wireframeLinewidth,B.linewidth=g.linewidth,T.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let Y=i.properties.get(B);Y.light=T}return B}function A(I,g,T,z,B,H){if(I.visible===!1)return;if(I.layers.test(B)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&H===Ns)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,I.matrixWorld);let O=e.update(I),K=I.material;if(Array.isArray(K)){let re=O.groups;for(let $=0,de=re.length;$<de;$++){let ie=re[$],le=K[ie.materialIndex];if(le&&le.visible){let se=L(I,le,z,H);I.onBeforeShadow(i,I,g,T,O,se,ie),i.renderBufferDirect(T,null,O,se,I,ie),I.onAfterShadow(i,I,g,T,O,se,ie)}}}else if(K.visible){let re=L(I,K,z,H);I.onBeforeShadow(i,I,g,T,O,re,null),i.renderBufferDirect(T,null,O,re,I,null),I.onAfterShadow(i,I,g,T,O,re,null)}}let ne=I.children;for(let O=0,K=ne.length;O<K;O++)A(ne[O],g,T,z,B,H)}function U(I){I.target.removeEventListener("dispose",U);for(let T in c){let z=c[T],B=I.target.uuid;B in z&&(z[B].dispose(),delete z[B])}}}function O_(i,e){function t(){let E=!1,X=new xt,W=null,J=new xt(0,0,0,0);return{setMask:function(ae){W!==ae&&!E&&(i.colorMask(ae,ae,ae,ae),W=ae)},setLocked:function(ae){E=ae},setClear:function(ae,ce,ge,Re,he){he===!0&&(ae*=Re,ce*=Re,ge*=Re),X.set(ae,ce,ge,Re),J.equals(X)===!1&&(i.clearColor(ae,ce,ge,Re),J.copy(X))},reset:function(){E=!1,W=null,J.set(-1,0,0,0)}}}function n(){let E=!1,X=!1,W=null,J=null,ae=null;return{setReversed:function(ce){if(X!==ce){let ge=e.get("EXT_clip_control");ce?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),X=ce;let Re=ae;ae=null,this.setClear(Re)}},getReversed:function(){return X},setTest:function(ce){ce?Q(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ce){W!==ce&&!E&&(i.depthMask(ce),W=ce)},setFunc:function(ce){if(X&&(ce=$u[ce]),J!==ce){switch(ce){case Ka:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case to:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ce}},setLocked:function(ce){E=ce},setClear:function(ce){ae!==ce&&(ae=ce,X&&(ce=1-ce),i.clearDepth(ce))},reset:function(){E=!1,W=null,J=null,ae=null,X=!1}}}function s(){let E=!1,X=null,W=null,J=null,ae=null,ce=null,ge=null,Re=null,he=null;return{setTest:function(Pe){E||(Pe?Q(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Pe){X!==Pe&&!E&&(i.stencilMask(Pe),X=Pe)},setFunc:function(Pe,We,xe){(W!==Pe||J!==We||ae!==xe)&&(i.stencilFunc(Pe,We,xe),W=Pe,J=We,ae=xe)},setOp:function(Pe,We,xe){(ce!==Pe||ge!==We||Re!==xe)&&(i.stencilOp(Pe,We,xe),ce=Pe,ge=We,Re=xe)},setLocked:function(Pe){E=Pe},setClear:function(Pe){he!==Pe&&(i.clearStencil(Pe),he=Pe)},reset:function(){E=!1,X=null,W=null,J=null,ae=null,ce=null,ge=null,Re=null,he=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,_=[],b=null,f=!1,p=null,M=null,L=null,A=null,U=null,I=null,g=null,T=new ze(0,0,0),z=0,B=!1,H=null,Y=null,ne=null,O=null,K=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,de=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(ie)[1]),$=de>=1):ie.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),$=de>=2);let le=null,se={},be=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),oe=new xt().fromArray(be),ee=new xt().fromArray(ke);function Me(E,X,W,J){let ae=new Uint8Array(4),ce=i.createTexture();i.bindTexture(E,ce),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<W;ge++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(X+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ce}let Ae={};Ae[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Ss),Ut(!1),lt(uc),Q(i.CULL_FACE),tt(Ki);function Q(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function Te(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function Ve(E,X){return u[E]!==X?(i.bindFramebuffer(E,X),u[E]=X,E===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=X),E===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=X),!0):!1}function fe(E,X){let W=_,J=!1;if(E){W=m.get(X),W===void 0&&(W=[],m.set(X,W));let ae=E.textures;if(W.length!==ae.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,ge=ae.length;ce<ge;ce++)W[ce]=i.COLOR_ATTACHMENT0+ce;W.length=ae.length,J=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,J=!0);J&&i.drawBuffers(W)}function Ye(E){return b!==E?(i.useProgram(E),b=E,!0):!1}let et={[ji]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};et[bu]=i.MIN,et[Tu]=i.MAX;let ve={[Au]:i.ZERO,[Eu]:i.ONE,[wu]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Nu]:i.CONSTANT_COLOR,[Uu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(E,X,W,J,ae,ce,ge,Re,he,Pe){if(E===Ki){f===!0&&(Te(i.BLEND),f=!1);return}if(f===!1&&(Q(i.BLEND),f=!0),E!==yu){if(E!==p||Pe!==B){if((M!==ji||U!==ji)&&(i.blendEquation(i.FUNC_ADD),M=ji,U=ji),Pe)switch(E){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",E);break}else switch(E){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",E);break}L=null,A=null,I=null,g=null,T.set(0,0,0),z=0,p=E,B=Pe}return}ae=ae||X,ce=ce||W,ge=ge||J,(X!==M||ae!==U)&&(i.blendEquationSeparate(et[X],et[ae]),M=X,U=ae),(W!==L||J!==A||ce!==I||ge!==g)&&(i.blendFuncSeparate(ve[W],ve[J],ve[ce],ve[ge]),L=W,A=J,I=ce,g=ge),(Re.equals(T)===!1||he!==z)&&(i.blendColor(Re.r,Re.g,Re.b,he),T.copy(Re),z=he),p=E,B=!1}function it(E,X){E.side===An?Te(i.CULL_FACE):Q(i.CULL_FACE);let W=E.side===Vt;X&&(W=!W),Ut(W),E.blending===Us&&E.transparent===!1?tt(Ki):tt(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let J=E.stencilWrite;o.setTest(J),J&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),bt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(E){H!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),H=E)}function lt(E){E!==_u?(Q(i.CULL_FACE),E!==Y&&(E===uc?i.cullFace(i.BACK):E===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),Y=E}function Ft(E){E!==ne&&($&&i.lineWidth(E),ne=E)}function bt(E,X,W){E?(Q(i.POLYGON_OFFSET_FILL),(O!==X||K!==W)&&(O=X,K=W,a.getReversed()&&(X=-X,W=-W),i.polygonOffset(X,W))):Te(i.POLYGON_OFFSET_FILL)}function mt(E){E?Q(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function $t(E){E===void 0&&(E=i.TEXTURE0+re-1),le!==E&&(i.activeTexture(E),le=E)}function kt(E,X,W){W===void 0&&(le===null?W=i.TEXTURE0+re-1:W=le);let J=se[W];J===void 0&&(J={type:void 0,texture:void 0},se[W]=J),(J.type!==E||J.texture!==X)&&(le!==W&&(i.activeTexture(W),le=W),i.bindTexture(E,X||Ae[E]),J.type=E,J.texture=X)}function V(){let E=se[le];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(E){Ge("WebGLState:",E)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(E){Ge("WebGLState:",E)}}function dt(){try{i.texSubImage2D(...arguments)}catch(E){Ge("WebGLState:",E)}}function me(){try{i.texSubImage3D(...arguments)}catch(E){Ge("WebGLState:",E)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Ge("WebGLState:",E)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Ge("WebGLState:",E)}}function Oe(){try{i.texStorage2D(...arguments)}catch(E){Ge("WebGLState:",E)}}function P(){try{i.texStorage3D(...arguments)}catch(E){Ge("WebGLState:",E)}}function x(){try{i.texImage2D(...arguments)}catch(E){Ge("WebGLState:",E)}}function S(){try{i.texImage3D(...arguments)}catch(E){Ge("WebGLState:",E)}}function F(E){return d[E]!==void 0?d[E]:i.getParameter(E)}function R(E,X){d[E]!==X&&(i.pixelStorei(E,X),d[E]=X)}function C(E){oe.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),oe.copy(E))}function D(E){ee.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),ee.copy(E))}function w(E,X){let W=c.get(X);W===void 0&&(W=new WeakMap,c.set(X,W));let J=W.get(E);J===void 0&&(J=i.getUniformBlockIndex(X,E.name),i.uniformBlockBinding(X,J,J),W.set(E,J))}function N(E,X,W){let ae=c.get(X).get(E);l[ae]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,W),l[ae]=W)}function G(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},le=null,se={},u={},l={},m=new WeakMap,_=[],b=null,f=!1,p=null,M=null,L=null,A=null,U=null,I=null,g=null,T=new ze(0,0,0),z=0,B=!1,H=null,Y=null,ne=null,O=null,K=null,oe.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:Te,bindFramebuffer:Ve,drawBuffers:fe,useProgram:Ye,setBlending:tt,setMaterial:it,setFlipSided:Ut,setCullFace:lt,setLineWidth:Ft,setPolygonOffset:bt,setScissorTest:mt,activeTexture:$t,bindTexture:kt,unbindTexture:V,compressedTexImage2D:an,compressedTexImage3D:ut,texImage2D:x,texImage3D:S,pixelStorei:R,getParameter:F,updateUBOMapping:w,uniformBlockBinding:N,texStorage2D:Oe,texStorage3D:P,texSubImage2D:dt,texSubImage3D:me,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ne,scissor:C,viewport:D,reset:G}}function B_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,d=new Set,u,m=new WeakMap,_=new Set,b=new FinalizationRegistry(P=>_.delete(P)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,x){return f?new OffscreenCanvas(P,x):dr("canvas")}function M(P,x,S){let F=1,R=Oe(P);if((R.width>S||R.height>S)&&(F=S/Math.max(R.width,R.height)),F<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let C=Math.floor(F*R.width),D=Math.floor(F*R.height);u===void 0&&(u=p(C,D));let w=x?p(C,D):u;return w.width=C,w.height=D,w.getContext("2d").drawImage(P,0,0,C,D),Fe("WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+C+"x"+D+")."),w}else return"data"in P&&Fe("WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),P;return P}function L(P){return P.generateMipmaps}function A(P){i.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(P,x,S,F,R,C=!1){if(P!==null){if(i[P]!==void 0)return i[P];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let D;F&&(D=e.get("EXT_texture_norm16"),D||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let w=x;if(x===i.RED&&(S===i.FLOAT&&(w=i.R32F),S===i.HALF_FLOAT&&(w=i.R16F),S===i.UNSIGNED_BYTE&&(w=i.R8),S===i.UNSIGNED_SHORT&&D&&(w=D.R16_EXT),S===i.SHORT&&D&&(w=D.R16_SNORM_EXT)),x===i.RED_INTEGER&&(S===i.UNSIGNED_BYTE&&(w=i.R8UI),S===i.UNSIGNED_SHORT&&(w=i.R16UI),S===i.UNSIGNED_INT&&(w=i.R32UI),S===i.BYTE&&(w=i.R8I),S===i.SHORT&&(w=i.R16I),S===i.INT&&(w=i.R32I)),x===i.RG&&(S===i.FLOAT&&(w=i.RG32F),S===i.HALF_FLOAT&&(w=i.RG16F),S===i.UNSIGNED_BYTE&&(w=i.RG8),S===i.UNSIGNED_SHORT&&D&&(w=D.RG16_EXT),S===i.SHORT&&D&&(w=D.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(S===i.UNSIGNED_BYTE&&(w=i.RG8UI),S===i.UNSIGNED_SHORT&&(w=i.RG16UI),S===i.UNSIGNED_INT&&(w=i.RG32UI),S===i.BYTE&&(w=i.RG8I),S===i.SHORT&&(w=i.RG16I),S===i.INT&&(w=i.RG32I)),x===i.RGB_INTEGER&&(S===i.UNSIGNED_BYTE&&(w=i.RGB8UI),S===i.UNSIGNED_SHORT&&(w=i.RGB16UI),S===i.UNSIGNED_INT&&(w=i.RGB32UI),S===i.BYTE&&(w=i.RGB8I),S===i.SHORT&&(w=i.RGB16I),S===i.INT&&(w=i.RGB32I)),x===i.RGBA_INTEGER&&(S===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),S===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),S===i.UNSIGNED_INT&&(w=i.RGBA32UI),S===i.BYTE&&(w=i.RGBA8I),S===i.SHORT&&(w=i.RGBA16I),S===i.INT&&(w=i.RGBA32I)),x===i.RGB&&(S===i.UNSIGNED_SHORT&&D&&(w=D.RGB16_EXT),S===i.SHORT&&D&&(w=D.RGB16_SNORM_EXT),S===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),S===i.UNSIGNED_INT_10F_11F_11F_REV&&(w=i.R11F_G11F_B10F)),x===i.RGBA){let N=C?ur:$e.getTransfer(R);S===i.FLOAT&&(w=i.RGBA32F),S===i.HALF_FLOAT&&(w=i.RGBA16F),S===i.UNSIGNED_BYTE&&(w=N===ot?i.SRGB8_ALPHA8:i.RGBA8),S===i.UNSIGNED_SHORT&&D&&(w=D.RGBA16_EXT),S===i.SHORT&&D&&(w=D.RGBA16_SNORM_EXT),S===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),S===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&e.get("EXT_color_buffer_float"),w}function g(P,x){let S;return P?x===null||x===kn||x===Qi?S=i.DEPTH24_STENCIL8:x===En?S=i.DEPTH32F_STENCIL8:x===Os&&(S=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===kn||x===Qi?S=i.DEPTH_COMPONENT24:x===En?S=i.DEPTH_COMPONENT32F:x===Os&&(S=i.DEPTH_COMPONENT16),S}function T(P,x){return L(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rt&&P.minFilter!==nn?Math.log2(Math.max(x.width,x.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?x.mipmaps.length:1}function z(P){let x=new WeakRef(P);n.get(P).__ref=x,_.add(x),b.register(P,x,x)}function B(P){let x=n.get(P).__ref;x!==void 0&&(_.delete(x),b.unregister(x))}function H(P){ne(P.target)}function Y(P){O(P.target)}function ne(P){P.removeEventListener("dispose",H),B(P),re(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function O(P){P.removeEventListener("dispose",Y),B(P),de(P)}function K(){for(let P of _){let x=P.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):ne(x))}_.clear(),d.clear()}function re(P){let x=n.get(P);if(x.__webglInit===void 0)return;let S=P.source,F=m.get(S);if(F){let R=F[x.__cacheKey];R.usedTimes--,R.usedTimes===0&&$(P),Object.keys(F).length===0&&m.delete(S)}n.remove(P)}function $(P){let x=n.get(P);i.deleteTexture(x.__webglTexture);let S=P.source,F=m.get(S);delete F[x.__cacheKey],a.memory.textures--}function de(P){let x=n.get(P);x.__depthDisposeCallback&&x.__depthDisposeCallback();let S=P.depthTexture;if(S&&S.renderTarget===P&&ne(S),P.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(x.__webglFramebuffer[R]))for(let C=0;C<x.__webglFramebuffer[R].length;C++)i.deleteFramebuffer(x.__webglFramebuffer[R][C]);else i.deleteFramebuffer(x.__webglFramebuffer[R]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[R])}else{if(Array.isArray(x.__webglFramebuffer))for(let R=0;R<x.__webglFramebuffer.length;R++)i.deleteFramebuffer(x.__webglFramebuffer[R]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let R=0;R<x.__webglColorRenderbuffer.length;R++)x.__webglColorRenderbuffer[R]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[R]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=P.textures;for(let R=0,C=F.length;R<C;R++){let D=n.get(F[R]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(F[R])}n.remove(P)}let ie=0;function le(){ie=0}function se(){return ie}function be(P){ie=P}function ke(){let P=ie;return P>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),ie+=1,P}function oe(P){let x=[];return x.push(P.wrapS),x.push(P.wrapT),x.push(P.wrapR||0),x.push(P.magFilter),x.push(P.minFilter),x.push(P.anisotropy),x.push(P.internalFormat),x.push(P.format),x.push(P.type),x.push(P.generateMipmaps),x.push(P.mipmapsAutoUpdate),x.push(P.premultiplyAlpha),x.push(P.flipY),x.push(P.unpackAlignment),x.push(P.colorSpace),x.join()}function ee(P,x){let S=n.get(P);if(P.isVideoTexture&&Tt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&S.__version!==P.version){let F=P.image;if(F===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{it(S,P,x);return}}else P.isExternalTexture&&(S.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,S.__webglTexture,i.TEXTURE0+x)}function Me(P,x){let S=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&S.__version!==P.version){it(S,P,x);return}else P.isExternalTexture&&(S.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,S.__webglTexture,i.TEXTURE0+x)}function Ae(P,x){let S=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&S.__version!==P.version){it(S,P,x);return}t.bindTexture(i.TEXTURE_3D,S.__webglTexture,i.TEXTURE0+x)}function Q(P,x){let S=n.get(P);if(P.version>0&&S.__version!==P.version){Ut(S,P,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+x)}let Te={[bs]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},Ve={[Rt]:i.NEAREST,[ku]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},fe={[Wu]:i.NEVER,[Lc]:i.ALWAYS,[Xu]:i.LESS,[Ic]:i.LEQUAL,[qu]:i.EQUAL,[Pc]:i.GEQUAL,[Yu]:i.GREATER,[Zu]:i.NOTEQUAL};function Ye(P,x){if(x.type===En&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===nn||x.magFilter===Co||x.magFilter===Yr||x.magFilter===_i||x.minFilter===nn||x.minFilter===Co||x.minFilter===Yr||x.minFilter===_i)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Te[x.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Te[x.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Te[x.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ve[x.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ve[x.minFilter]),x.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,fe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Rt||x.minFilter!==Yr&&x.minFilter!==_i||x.type===En&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let S=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,S.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function et(P,x){let S=!1;P.__webglInit===void 0&&(P.__webglInit=!0,x.addEventListener("dispose",H),z(x));let F=x.source,R=m.get(F);R===void 0&&(R={},m.set(F,R));let C=oe(x);if(C!==P.__cacheKey){R[C]===void 0&&(R[C]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,S=!0),R[C].usedTimes++;let D=R[P.__cacheKey];D!==void 0&&(R[P.__cacheKey].usedTimes--,D.usedTimes===0&&$(x)),P.__cacheKey=C,P.__webglTexture=R[C].texture}return S}function ve(P,x,S){return Math.floor(Math.floor(P/S)/x)}function tt(P,x,S,F){let C=P.updateRanges;if(C.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,S,F,x.data);else{C.sort((E,X)=>E.start-X.start);let D=0;for(let E=1;E<C.length;E++){let X=C[D],W=C[E],J=X.start+X.count,ae=ve(W.start,x.width,4),ce=ve(X.start,x.width,4);W.start<=J+1&&ae===ce&&ve(W.start+W.count-1,x.width,4)===ae?X.count=Math.max(X.count,W.start+W.count-X.start):(++D,C[D]=W)}C.length=D+1;let w=t.getParameter(i.UNPACK_ROW_LENGTH),N=t.getParameter(i.UNPACK_SKIP_PIXELS),G=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let E=0,X=C.length;E<X;E++){let W=C[E],J=Math.floor(W.start/4),ae=Math.ceil(W.count/4),ce=J%x.width,ge=Math.floor(J/x.width),Re=ae,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,ce,ge,Re,he,S,F,x.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,w),t.pixelStorei(i.UNPACK_SKIP_PIXELS,N),t.pixelStorei(i.UNPACK_SKIP_ROWS,G)}}function it(P,x,S){let F=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(F=i.TEXTURE_3D);let R=et(P,x),C=x.source;t.bindTexture(F,P.__webglTexture,i.TEXTURE0+S);let D=n.get(C);if(C.version!==D.__version||R===!0){if(t.activeTexture(i.TEXTURE0+S),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let he=$e.getPrimaries($e.workingColorSpace),Pe=x.colorSpace===vi?null:$e.getPrimaries(x.colorSpace),We=x.colorSpace===vi||he===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let N=M(x.image,!1,s.maxTextureSize);N=Ne(x,N);let G=r.convert(x.format,x.colorSpace),E=r.convert(x.type),X=I(x.internalFormat,G,E,x.normalized,x.colorSpace,x.isVideoTexture);Ye(F,x);let W,J=x.mipmaps,ae=x.isVideoTexture!==!0,ce=D.__version===void 0||R===!0,ge=C.dataReady,Re=T(x,N);if(x.isDepthTexture)X=g(x.format===xi,x.type),ce&&(ae?t.texStorage2D(i.TEXTURE_2D,1,X,N.width,N.height):t.texImage2D(i.TEXTURE_2D,0,X,N.width,N.height,0,G,E,null));else if(x.isDataTexture)if(J.length>0){ae&&ce&&t.texStorage2D(i.TEXTURE_2D,Re,X,J[0].width,J[0].height);for(let he=0,Pe=J.length;he<Pe;he++)W=J[he],ae?ge&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,W.width,W.height,G,E,W.data):t.texImage2D(i.TEXTURE_2D,he,X,W.width,W.height,0,G,E,W.data);x.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(i.TEXTURE_2D,Re,X,N.width,N.height),ge&&tt(x,N,G,E)):t.texImage2D(i.TEXTURE_2D,0,X,N.width,N.height,0,G,E,N.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,X,J[0].width,J[0].height,N.depth);for(let he=0,Pe=J.length;he<Pe;he++)if(W=J[he],x.format!==Vn)if(G!==null)if(ae){if(ge)if(x.layerUpdates.size>0){let We=Vc(W.width,W.height,x.format,x.type);for(let xe of x.layerUpdates){let Le=W.data.subarray(xe*We/W.data.BYTES_PER_ELEMENT,(xe+1)*We/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,xe,W.width,W.height,1,G,Le)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,W.width,W.height,N.depth,G,W.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,X,W.width,W.height,N.depth,0,W.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,W.width,W.height,N.depth,G,E,W.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,X,W.width,W.height,N.depth,0,G,E,W.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(i.TEXTURE_2D,Re,X,J[0].width,J[0].height);for(let he=0,Pe=J.length;he<Pe;he++)W=J[he],x.format!==Vn?G!==null?ae?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,W.width,W.height,G,W.data):t.compressedTexImage2D(i.TEXTURE_2D,he,X,W.width,W.height,0,W.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ge&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,W.width,W.height,G,E,W.data):t.texImage2D(i.TEXTURE_2D,he,X,W.width,W.height,0,G,E,W.data)}else if(x.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,X,N.width,N.height,N.depth),ge)if(x.layerUpdates.size>0){let he=Vc(N.width,N.height,x.format,x.type);for(let Pe of x.layerUpdates){let We=N.data.subarray(Pe*he/N.data.BYTES_PER_ELEMENT,(Pe+1)*he/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,N.width,N.height,1,G,E,We)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,G,E,N.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,N.width,N.height,N.depth,0,G,E,N.data);else if(x.isData3DTexture)ae?(ce&&t.texStorage3D(i.TEXTURE_3D,Re,X,N.width,N.height,N.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,G,E,N.data)):t.texImage3D(i.TEXTURE_3D,0,X,N.width,N.height,N.depth,0,G,E,N.data);else if(x.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(i.TEXTURE_2D,Re,X,N.width,N.height);else{let he=N.width,Pe=N.height;for(let We=0;We<Re;We++)t.texImage2D(i.TEXTURE_2D,We,X,he,Pe,0,G,E,null),he>>=1,Pe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let he=i.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),N.parentNode!==he){he.appendChild(N),d.add(x),he.onpaint=Pe=>{let We=Pe.changedElements;for(let xe of d)We.includes(xe.image)&&(xe.needsUpdate=!0)},he.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,N);else{let We=i.RGBA,xe=i.RGBA,Le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,We,xe,Le,N)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(J.length>0){if(ae&&ce){let he=Oe(J[0]);t.texStorage2D(i.TEXTURE_2D,Re,X,he.width,he.height)}for(let he=0,Pe=J.length;he<Pe;he++)W=J[he],ae?ge&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,G,E,W):t.texImage2D(i.TEXTURE_2D,he,X,G,E,W);x.generateMipmaps=!1}else if(ae){if(ce){let he=Oe(N);t.texStorage2D(i.TEXTURE_2D,Re,X,he.width,he.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,G,E,N)}else t.texImage2D(i.TEXTURE_2D,0,X,G,E,N);L(x)&&x.mipmapsAutoUpdate===!0&&A(F),D.__version=C.version,x.onUpdate&&x.onUpdate(x)}P.__version=x.version}function Ut(P,x,S){if(x.image.length!==6)return;let F=et(P,x),R=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+S);let C=n.get(R);if(R.version!==C.__version||F===!0){t.activeTexture(i.TEXTURE0+S);let D=$e.getPrimaries($e.workingColorSpace),w=x.colorSpace===vi?null:$e.getPrimaries(x.colorSpace),N=x.colorSpace===vi||D===w?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let G=x.isCompressedTexture||x.image[0].isCompressedTexture,E=x.image[0]&&x.image[0].isDataTexture,X=[];for(let xe=0;xe<6;xe++)!G&&!E?X[xe]=M(x.image[xe],!0,s.maxCubemapSize):X[xe]=E?x.image[xe].image:x.image[xe],X[xe]=Ne(x,X[xe]);let W=X[0],J=r.convert(x.format,x.colorSpace),ae=r.convert(x.type),ce=I(x.internalFormat,J,ae,x.normalized,x.colorSpace),ge=x.isVideoTexture!==!0,Re=C.__version===void 0||F===!0,he=R.dataReady,Pe=T(x,W);Ye(i.TEXTURE_CUBE_MAP,x);let We;if(x.isDepthTexture){if(ce=g(x.format===xi,x.type),Re)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,W.width,W.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,W.width,W.height,0,J,ae,null)}else if(G){ge&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ce,W.width,W.height);for(let xe=0;xe<6;xe++){We=X[xe].mipmaps;for(let Le=0;Le<We.length;Le++){let Ze=We[Le];x.format!==Vn?J!==null?ge?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,0,0,Ze.width,Ze.height,J,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,ce,Ze.width,Ze.height,0,Ze.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,0,0,Ze.width,Ze.height,J,ae,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,ce,Ze.width,Ze.height,0,J,ae,Ze.data)}}}else{if(We=x.mipmaps,ge&&Re){We.length>0&&Pe++;let xe=Oe(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ce,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(E){ge?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,X[xe].width,X[xe].height,J,ae,X[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,X[xe].width,X[xe].height,0,J,ae,X[xe].data);for(let Le=0;Le<We.length;Le++){let Et=We[Le].image[xe].image;ge?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,0,0,Et.width,Et.height,J,ae,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,ce,Et.width,Et.height,0,J,ae,Et.data)}}else{ge?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,J,ae,X[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,J,ae,X[xe]);for(let Le=0;Le<We.length;Le++){let Ze=We[Le];ge?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,0,0,J,ae,Ze.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,ce,J,ae,Ze.image[xe])}}}L(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),C.__version=R.version,x.onUpdate&&x.onUpdate(x)}P.__version=x.version}function lt(P,x,S,F,R,C){let D=r.convert(S.format,S.colorSpace),w=r.convert(S.type),N=I(S.internalFormat,D,w,S.normalized,S.colorSpace),G=n.get(x),E=n.get(S);if(E.__renderTarget=x,!G.__hasExternalTextures){let X=Math.max(1,x.width>>C),W=Math.max(1,x.height>>C);R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?t.texImage3D(R,C,N,X,W,x.depth,0,D,w,null):t.texImage2D(R,C,N,X,W,0,D,w,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,R,E.__webglTexture,0,dt(x)):(R===i.TEXTURE_2D||R>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,R,E.__webglTexture,C),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(P,x,S){if(i.bindRenderbuffer(i.RENDERBUFFER,P),x.depthBuffer){let F=x.depthTexture,R=F&&F.isDepthTexture?F.type:null,C=g(x.stencilBuffer,R),D=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(x),C,x.width,x.height):S?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(x),C,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,C,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,P)}else{let F=x.textures;for(let R=0;R<F.length;R++){let C=F[R],D=r.convert(C.format,C.colorSpace),w=r.convert(C.type),N=I(C.internalFormat,D,w,C.normalized,C.colorSpace);me(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(x),N,x.width,x.height):S?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(x),N,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,N,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(P,x,S){let F=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let R=n.get(x.depthTexture);R.__renderTarget=x;let C=F?x.depthTexture.image[0]:x.depthTexture.image;(!R.__webglTexture||C.width!==x.width||C.height!==x.height)&&(C.width=x.width,C.height=x.height,x.depthTexture.needsUpdate=!0),F?Q(x.depthTexture,0):ee(x.depthTexture,0);let D=R.__webglTexture,w=dt(x),N=F?i.TEXTURE_CUBE_MAP_POSITIVE_X+S:i.TEXTURE_2D,G=x.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===pi)me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,N,D,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,G,N,D,0);else if(x.depthTexture.format===xi)me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,N,D,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,G,N,D,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(P){let x=n.get(P),S=P.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==P.depthTexture){let F=P.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),F){let R=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,F.removeEventListener("dispose",R)};F.addEventListener("dispose",R),x.__depthDisposeCallback=R}x.__boundDepthTexture=F}if(P.depthTexture&&!x.__autoAllocateDepthBuffer)if(S)for(let F=0;F<6;F++)bt(x.__webglFramebuffer[F],P,F);else P.texture.mipmaps.length>0?bt(x.__webglFramebuffer[0],P,0):bt(x.__webglFramebuffer,P,0);else if(S){x.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[F]),x.__webglDepthbuffer[F]===void 0)x.__webglDepthbuffer[F]=i.createRenderbuffer(),Ft(x.__webglDepthbuffer[F],P,!1);else{let R=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=x.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,C)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ft(x.__webglDepthbuffer,P,!1);else{let R=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,C)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(P,x,S){let F=n.get(P);x!==void 0&&lt(F.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),S!==void 0&&mt(P)}function kt(P){let x=P.texture,S=n.get(P),F=n.get(x);P.addEventListener("dispose",Y),z(P);let R=P.textures,C=P.isWebGLCubeRenderTarget===!0,D=R.length>1;if(D||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=x.version,a.memory.textures++),C){S.__webglFramebuffer=[];for(let w=0;w<6;w++)if(x.mipmaps.length>0){S.__webglFramebuffer[w]=[];for(let N=0;N<x.mipmaps.length;N++)S.__webglFramebuffer[w][N]=i.createFramebuffer()}else S.__webglFramebuffer[w]=i.createFramebuffer()}else{if(x.mipmaps.length>0){S.__webglFramebuffer=[];for(let w=0;w<x.mipmaps.length;w++)S.__webglFramebuffer[w]=i.createFramebuffer()}else S.__webglFramebuffer=i.createFramebuffer();if(D)for(let w=0,N=R.length;w<N;w++){let G=n.get(R[w]);G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&me(P)===!1){S.__webglMultisampledFramebuffer=i.createFramebuffer(),S.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer);for(let w=0;w<R.length;w++){let N=R[w];S.__webglColorRenderbuffer[w]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,S.__webglColorRenderbuffer[w]);let G=r.convert(N.format,N.colorSpace),E=r.convert(N.type),X=I(N.internalFormat,G,E,N.normalized,N.colorSpace,P.isXRRenderTarget===!0),W=dt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,X,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+w,i.RENDERBUFFER,S.__webglColorRenderbuffer[w])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(S.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(S.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(C){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,x);for(let w=0;w<6;w++)if(x.mipmaps.length>0)for(let N=0;N<x.mipmaps.length;N++)lt(S.__webglFramebuffer[w][N],P,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+w,N);else lt(S.__webglFramebuffer[w],P,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+w,0);L(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(D){for(let w=0,N=R.length;w<N;w++){let G=R[w],E=n.get(G),X=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(X=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,E.__webglTexture),Ye(X,G),lt(S.__webglFramebuffer,P,G,i.COLOR_ATTACHMENT0+w,X,0),L(G)&&A(X)}t.unbindTexture()}else{let w=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(w=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(w,F.__webglTexture),Ye(w,x),x.mipmaps.length>0)for(let N=0;N<x.mipmaps.length;N++)lt(S.__webglFramebuffer[N],P,x,i.COLOR_ATTACHMENT0,w,N);else lt(S.__webglFramebuffer,P,x,i.COLOR_ATTACHMENT0,w,0);L(x)?A(w):x.mipmaps.length>0&&i.texParameteri(w,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&mt(P)}function V(P){let x=P.textures;for(let S=0,F=x.length;S<F;S++){let R=x[S];if(L(R)&&R.mipmapsAutoUpdate===!0){let C=U(P),D=n.get(R).__webglTexture;t.bindTexture(C,D),A(C),t.unbindTexture()}}}let an=[];function ut(P){if(P.samples>0){if(me(P)===!1){let x=P.textures,S=P.width,F=P.height,R=i.COLOR_BUFFER_BIT,C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=n.get(P),w=x.length>1;if(w)for(let G=0;G<x.length;G++)t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let G=0;G<x.length;G++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(R|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(R|=i.STENCIL_BUFFER_BIT)),w){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,D.__webglColorRenderbuffer[G]);let E=n.get(x[G]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,E,0)}i.blitFramebuffer(0,0,S,F,0,0,S,F,R,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+G),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&an.push(C),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),w)for(let G=0;G<x.length;G++){t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,D.__webglColorRenderbuffer[G]);let E=n.get(x[G]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,E,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let x=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function dt(P){return Math.min(s.maxSamples,P.samples)}function me(P){let x=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Tt(P){let x=a.render.frame;h.get(P)!==x&&(h.set(P,x),P.update())}function Ne(P,x){let S=P.colorSpace,F=P.format,R=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||S!==hr&&S!==vi&&($e.getTransfer(S)===ot?(F!==Vn||R!==ln)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",S)),x}function Oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=le,this.getTextureUnits=se,this.setTextureUnits=be,this.setTexture2D=ee,this.setTexture2DArray=Me,this.setTexture3D=Ae,this.setTextureCube=Q,this.rebindTextures=$t,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=me,this.dispose=K}function z_(i,e){function t(n,s=vi){let r,a=$e.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return i.BYTE;if(n===Ac)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Ro)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===Cc)return i.ALPHA;if(n===Rc)return i.RGB;if(n===Vn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===No)return i.RG_INTEGER;if(n===Uo)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===Kr||n===jr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fo||n===Oo||n===Bo||n===zo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ko||n===Go||n===Vo||n===Ho||n===Wo||n===$r||n===Xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ko||n===Go)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ho)return r.COMPRESSED_R11_EAC;if(n===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qo||n===Yo||n===Zo||n===Jo||n===Ko||n===jo||n===$o||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===Qr||n===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tn({vertexShader:k_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,_=null,b=typeof XRWebGLBinding<"u",f=new nh,p={},M=t.getContextAttributes(),L=null,A=null,U=[],I=[],g=new Be,T=null,z=null,B=new Jt;B.viewport=new xt;let H=new Jt;H.viewport=new xt;let Y=[B,H],ne=new To,O=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ee=U[oe];return ee===void 0&&(ee=new Cs,U[oe]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(oe){let ee=U[oe];return ee===void 0&&(ee=new Cs,U[oe]=ee),ee.getGripSpace()},this.getHand=function(oe){let ee=U[oe];return ee===void 0&&(ee=new Cs,U[oe]=ee),ee.getHandSpace()};function re(oe){let ee=I.indexOf(oe.inputSource);if(ee===-1)return;let Me=U[ee];Me!==void 0&&(Me.update(oe.inputSource,oe.frame,c||a),Me.dispatchEvent({type:oe.type,data:oe.inputSource}))}function $(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",de);for(let oe=0;oe<U.length;oe++){let ee=I[oe];ee!==null&&(I[oe]=null,U[oe].disconnect(ee))}O=null,K=null,f.reset();for(let oe in p)delete p[oe];if(e.setRenderTarget(L),m=null,u=null,d=null,s=null,A=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(g.width,g.height,!1),z!==null){let oe=z.camera;oe.fov=z.fov,oe.zoom=z.zoom,oe.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",$),s.addEventListener("inputsourceschange",de),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ae=null,Q=null;M.depth&&(Q=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=M.stencil?xi:pi,Ae=M.stencil?Qi:kn);let Te={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new mn(u.textureWidth,u.textureHeight,{format:Vn,type:ln,depthTexture:new gi(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new mn(m.framebufferWidth,m.framebufferHeight,{format:Vn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function de(oe){for(let ee=0;ee<oe.removed.length;ee++){let Me=oe.removed[ee],Ae=I.indexOf(Me);Ae>=0&&(I[Ae]=null,U[Ae].disconnect(Me))}for(let ee=0;ee<oe.added.length;ee++){let Me=oe.added[ee],Ae=I.indexOf(Me);if(Ae===-1){for(let Te=0;Te<U.length;Te++)if(Te>=I.length){I.push(Me),Ae=Te;break}else if(I[Te]===null){I[Te]=Me,Ae=Te;break}if(Ae===-1)break}let Q=U[Ae];Q&&Q.connect(Me)}}function ie(oe,ee){ee===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ee.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let ee=oe.near,Me=oe.far;f.texture!==null&&(f.depthNear>0&&(ee=f.depthNear),f.depthFar>0&&(Me=f.depthFar)),ne.near=H.near=B.near=ee,ne.far=H.far=B.far=Me,(O!==ne.near||K!==ne.far)&&(s.updateRenderState({depthNear:ne.near,depthFar:ne.far}),O=ne.near,K=ne.far),ne.layers.mask=oe.layers.mask|6,B.layers.mask=ne.layers.mask&-5,H.layers.mask=ne.layers.mask&-3;let Ae=oe.parent,Q=ne.cameras;ie(ne,Ae);for(let Te=0;Te<Q.length;Te++)ie(Q[Te],Ae);ne.projectionMatrix.copy(B.projectionMatrix),ne.projectionMatrixInverse.copy(B.projectionMatrixInverse),z===null&&oe.isPerspectiveCamera&&(z={camera:oe,fov:oe.fov,zoom:oe.zoom}),le(oe,ne,Ae)};function le(oe,ee,Me){Me===null?oe.matrix.copy(ee.matrixWorld):(oe.matrix.copy(Me.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ee.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ee.projectionMatrix),oe.projectionMatrixInverse.copy(ee.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Es*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(oe){l=oe,u!==null&&(u.fixedFoveation=oe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=oe)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(ne)},this.getCameraTexture=function(oe){return p[oe]};let se=null;function be(oe,ee){if(h=ee.getViewerPose(c||a),_=ee,h!==null){let Me=h.views;m!==null&&(e.setRenderTargetFramebuffer(A,m.framebuffer),e.setRenderTarget(A));let Ae=!1;Me.length!==ne.cameras.length&&(ne.cameras.length=0,Ae=!0);for(let fe=0;fe<Me.length;fe++){let Ye=Me[fe],et=null;if(m!==null)et=m.getViewport(Ye);else{let tt=d.getViewSubImage(u,Ye);et=tt.viewport,fe===0&&(e.setRenderTargetTextures(A,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(A))}let ve=Y[fe];ve===void 0&&(ve=new Jt,ve.layers.enable(fe),ve.viewport=new xt,Y[fe]=ve),ve.matrix.fromArray(Ye.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Ye.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(et.x,et.y,et.width,et.height),fe===0&&(ne.matrix.copy(ve.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),Ae===!0&&ne.cameras.push(ve)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let fe=d.getDepthInformation(Me[0]);fe&&fe.isValid&&fe.texture&&f.init(fe,s.renderState)}if(Q&&Q.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let fe=0;fe<Me.length;fe++){let Ye=Me[fe].camera;if(Ye){let et=p[Ye];et||(et=new Rr,p[Ye]=et);let ve=d.getCameraImage(Ye);et.sourceTexture=ve}}}}for(let Me=0;Me<U.length;Me++){let Ae=I[Me],Q=U[Me];Ae!==null&&Q!==void 0&&Q.update(Ae,ee,c||a)}se&&se(oe,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),_=null}let ke=new Ad;ke.setAnimationLoop(be),this.setAnimationLoop=function(oe){se=oe},this.dispose=function(){}}},V_=new at,Ud=new He;Ud.set(-1,0,0,0,1,0,0,0,1);function H_(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,zc(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,M,L,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&m(f,p,A)):p.isMeshMatcapMaterial?(r(f,p),_(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),b(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,M,L):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Vt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Vt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let M=e.get(p),L=M.envMap,A=M.envMapRotation;L&&(f.envMap.value=L,f.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(A)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ud),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,M,L){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*M,f.scale.value=L*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,M){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,p){p.matcap&&(f.matcap.value=p.matcap)}function b(f,p){let M=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W_(i,e,t,n){let s={},r={};function a(M,L){let A=L.program;n.uniformBlockBinding(M,A,s[M.id])}function o(M,L){let A=s[M.id];A===void 0&&(_(M),A=l(M),s[M.id]=A,M.addEventListener("dispose",f));let U=L.program;n.updateUBOMapping(M,U);let I=e.render.frame;r[M.id]!==I&&(c(M),r[M.id]=I)}function l(M){let L=i.createBuffer(),A=M.__size,U=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,A,U),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(M){let L=s[M.id],A=M.uniforms,U=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let I=0,g=A.length;I<g;I++){let T=A[I];if(Array.isArray(T))for(let z=0,B=T.length;z<B;z++)h(T[z],I,z,U);else h(T,I,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,L,A,U){if(u(M,L,A,U)===!0){let I=M.__offset,g=M.value;if(Array.isArray(g)){let T=0;for(let z=0;z<g.length;z++){let B=g[z],H=b(B,!0);d(B,M.__data,T),T+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,M.__data)}}function d(M,L,A){typeof M=="number"||typeof M=="boolean"?L[A]=M:M.isMatrix3?(L[A]=M.elements[0],L[A+1]=M.elements[1],L[A+2]=M.elements[2],L[A+3]=0,L[A+4]=M.elements[3],L[A+5]=M.elements[4],L[A+6]=M.elements[5],L[A+7]=0,L[A+8]=M.elements[6],L[A+9]=M.elements[7],L[A+10]=M.elements[8],L[A+11]=0):ArrayBuffer.isView(M)?L.set(M.subarray(0,L.length-A),A):M.toArray(L,A)}function u(M,L,A,U){let I=M.value,g=L+"_"+A;if(Array.isArray(I)){U[g]===void 0&&(U[g]=[]);let T=U[g],z=!1;for(let B=0;B<I.length;B++)m(I[B],T,B)===!0&&(z=!0);return z}return m(I,U,g)}function m(M,L,A){if(L[A]===void 0)return typeof M=="number"||typeof M=="boolean"?L[A]=M:ArrayBuffer.isView(M)?L[A]=M.slice():L[A]=M.clone(),!0;{let U=L[A];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return L[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(U.equals(M)===!1)return U.copy(M),!0}}return!1}function _(M){let L=M.uniforms,A=0,U=16;for(let g=0,T=L.length;g<T;g++){let z=Array.isArray(L[g])?L[g]:[L[g]];for(let B=0,H=z.length;B<H;B++){let Y=z[B],ne=Array.isArray(Y.value)?Y.value:[Y.value],O=Array.isArray(L[g])||Array.isArray(Y.value),K=A;for(let $=0,de=ne.length;$<de;$++){let ie=ne[$],le=b(ie,O),se=A%U,be=se%le.boundary,ke=se+be;A+=be,ke!==0&&U-ke<le.storage&&(A+=U-ke),$===0&&(K=A),A+=le.storage}let re=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new re((A-K)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=K}}let I=A%U;return I>0&&(A+=U-I),M.__size=A,M.__cache={},this}function b(M,L){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",M),L===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function f(M){let L=M.target;L.removeEventListener("dispose",f),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function q_(){return $n===null&&($n=new Sr(X_,16,16,Li,Gn),$n.name="DFG_LUT",$n.minFilter=nn,$n.magFilter=nn,$n.wrapS=qn,$n.wrapT=qn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var _l=class{constructor(e={}){let{canvas:t=Ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=ln}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=m,f=new Set([Uo,No,Do]),p=new Set([ln,kn,Os,Qi,Io,Po]),M=new Uint32Array(4),L=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},U=null,I=null,g=[],T=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,H=!1,Y=null,ne=null,O=null,K=null;this._outputColorSpace=pn;let re=0,$=0,de=null,ie=-1,le=null,se=new xt,be=new xt,ke=null,oe=new ze(0),ee=0,Me=t.width,Ae=t.height,Q=1,Te=null,Ve=null,fe=new xt(0,0,Me,Ae),Ye=new xt(0,0,Me,Ae),et=!1,ve=new Kn,tt=new co,it=!1,Ut=!1,lt=new at,Ft=new q,bt=new xt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function kt(){return de===null?Q:1}let V=n;function an(v,k){return t.getContext(v,k)}let ut,dt,me,Tt,Ne,Oe,P,x,S,F,R,C,D,w,N,G,E,X,W,J,ae,ce,ge;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",xe,!1),V===null){let k="webgl2";if(V=an(k,v),V===null)throw an(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(v){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ge("WebGLRenderer: "+v.message),v}function Re(){ut=new ig(V),ut.init(),ae=new z_(V,ut),dt=new q0(V,ut,e,ae),me=new O_(V,ut),dt.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),ne=V.createFramebuffer(),O=V.createFramebuffer(),K=V.createFramebuffer(),Tt=new ag(V),Ne=new b_,Oe=new B_(V,ut,me,Ne,dt,ae,Tt),P=new ng(B),x=new lp(V),ce=new W0(V,x),S=new sg(V,x,Tt,ce),F=new lg(V,S,x,ce,Tt),X=new og(V,dt,Oe),N=new Y0(Ne),R=new S_(B,P,ut,dt,ce,N),C=new H_(B,Ne),D=new A_,w=new P_(ut),E=new H0(B,P,me,F,_,l),G=new F_(B,F,dt),ge=new W_(V,Tt,dt,me),W=new X0(V,ut,Tt),J=new rg(V,ut,Tt),Tt.programs=R.programs,B.capabilities=dt,B.extensions=ut,B.properties=Ne,B.renderLists=D,B.shadowMap=G,B.state=me,B.info=Tt}b!==ln&&(z=new hg(b,t.width,t.height,o,s,r));let he=new ih(B,V);this.xr=he,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let v=ut.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ut.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(v){v!==void 0&&(Q=v,this.setSize(Me,Ae,!1))},this.getSize=function(v){return v.set(Me,Ae)},this.setSize=function(v,k,te=!0){if(he.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=v,Ae=k,t.width=Math.floor(v*Q),t.height=Math.floor(k*Q),te===!0&&(t.style.width=v+"px",t.style.height=k+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,v,k)},this.getDrawingBufferSize=function(v){return v.set(Me*Q,Ae*Q).floor()},this.setDrawingBufferSize=function(v,k,te){Me=v,Ae=k,Q=te,t.width=Math.floor(v*te),t.height=Math.floor(k*te),this.setViewport(0,0,v,k)},this.setEffects=function(v){if(b===ln){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let k=0;k<v.length;k++)if(v[k].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(se)},this.getViewport=function(v){return v.copy(fe)},this.setViewport=function(v,k,te,Z){v.isVector4?fe.set(v.x,v.y,v.z,v.w):fe.set(v,k,te,Z),me.viewport(se.copy(fe).multiplyScalar(kt()).round())},this.getScissor=function(v){return v.copy(Ye)},this.setScissor=function(v,k,te,Z){v.isVector4?Ye.set(v.x,v.y,v.z,v.w):Ye.set(v,k,te,Z),me.scissor(be.copy(Ye).multiplyScalar(kt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(v){me.setScissorTest(et=v)},this.setOpaqueSort=function(v){Te=v},this.setTransparentSort=function(v){Ve=v},this.getClearColor=function(v){return v.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(v=!0,k=!0,te=!0){let Z=0;if(v){let j=!1;if(de!==null){let _e=de.texture.format;j=f.has(_e)}if(j){let _e=de.texture.type,Ee=p.has(_e),pe=E.getClearColor(),Se=E.getClearAlpha(),Ie=pe.r,Xe=pe.g,Ke=pe.b;Ee?(M[0]=Ie,M[1]=Xe,M[2]=Ke,M[3]=Se,V.clearBufferuiv(V.COLOR,0,M)):(L[0]=Ie,L[1]=Xe,L[2]=Ke,L[3]=Se,V.clearBufferiv(V.COLOR,0,L))}else Z|=V.COLOR_BUFFER_BIT}k&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),Y=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),E.dispose(),D.dispose(),w.dispose(),Oe.dispose(),Ne.dispose(),P.dispose(),F.dispose(),S.dispose(),ce.dispose(),ge.dispose(),R.dispose(),he.dispose(),he.removeEventListener("sessionstart",vn),he.removeEventListener("sessionend",yn),zi.stop()};function Pe(v){v.preventDefault(),fr("WebGLRenderer: Context Lost."),H=!0}function We(){fr("WebGLRenderer: Context Restored."),H=!1;let v=Tt.autoReset,k=G.enabled,te=G.autoUpdate,Z=G.needsUpdate,j=G.type;Re(),Tt.autoReset=v,G.enabled=k,G.autoUpdate=te,G.needsUpdate=Z,G.type=j}function xe(v){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Le(v){let k=v.target;k.removeEventListener("dispose",Le),Ze(k)}function Ze(v){Et(v),Ne.remove(v)}function Et(v){let k=Ne.get(v).programs;k!==void 0&&(k.forEach(function(te){R.releaseProgram(te)}),v.isShaderMaterial&&R.releaseShaderCache(v))}this.renderBufferDirect=function(v,k,te,Z,j,_e){k===null&&(k=mt);let Ee=j.isMesh&&j.matrixWorld.determinantAffine()<0,pe=nf(v,k,te,Z,j);me.setMaterial(Z,Ee);let Se=te.index,Ie=1;if(Z.wireframe===!0){if(Se=S.getWireframeAttribute(te),Se===void 0)return;Ie=2}let Xe=te.drawRange,Ke=te.attributes.position,we=Xe.start*Ie,je=(Xe.start+Xe.count)*Ie;_e!==null&&(we=Math.max(we,_e.start*Ie),je=Math.min(je,(_e.start+_e.count)*Ie)),Se!==null?(we=Math.max(we,0),je=Math.min(je,Se.count)):Ke!=null&&(we=Math.max(we,0),je=Math.min(je,Ke.count));let wt=je-we;if(wt<0||wt===1/0)return;ce.setup(j,Z,pe,te,Se);let ft,ht=W;if(Se!==null&&(ft=x.get(Se),ht=J,ht.setIndex(ft)),j.isMesh)Z.wireframe===!0?(me.setLineWidth(Z.wireframeLinewidth*kt()),ht.setMode(V.LINES)):ht.setMode(V.TRIANGLES);else if(j.isLine){let Xt=Z.linewidth;Xt===void 0&&(Xt=1),me.setLineWidth(Xt*kt()),j.isLineSegments?ht.setMode(V.LINES):j.isLineLoop?ht.setMode(V.LINE_LOOP):ht.setMode(V.LINE_STRIP)}else j.isPoints?ht.setMode(V.POINTS):j.isSprite&&ht.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))ht.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Xt=j._multiDrawStarts,Ce=j._multiDrawCounts,Qt=j._multiDrawCount,rt=Se?x.get(Se).bytesPerElement:1,ki=Ne.get(Z).currentProgram.getUniforms();for(let qt=0;qt<Qt;qt++)ki.setValue(V,"_gl_DrawID",qt),ht.render(Xt[qt]/rt,Ce[qt])}else if(j.isInstancedMesh)ht.renderInstances(we,wt,j.count);else if(te.isInstancedBufferGeometry){let Xt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ce=Math.min(te.instanceCount,Xt);ht.renderInstances(we,wt,Ce)}else ht.render(we,wt)};function In(v,k,te,Z){Y!==null&&v.isNodeMaterial&&Y.setObject(Z,v),it===!0&&N.setState(v,te,!1),v.transparent===!0&&v.side===An&&v.forceSinglePass===!1?(v.side=Vt,v.needsUpdate=!0,Xs(v,k,Z),v.side=Pi,v.needsUpdate=!0,Xs(v,k,Z),v.side=An):Xs(v,k,Z)}this.compile=function(v,k,te=null){te===null&&(te=v),Y!==null&&Y.renderStart(v,k,te),I=w.get(te),I.init(k),T.push(I),te.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(I.pushLight(j),j.castShadow&&I.pushShadow(j))}),v!==te&&v.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(I.pushLight(j),j.castShadow&&I.pushShadow(j))}),I.setupLights(),Y!==null&&Y.updateLights(I.state.lightsArray),Ut=this.localClippingEnabled,it=N.init(this.clippingPlanes,Ut),it===!0&&N.setGlobalState(this.clippingPlanes,k),Y!==null&&G.render(I.state.shadowsArray,te,k);let Z=new Set;return v.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _e=j.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){let pe=_e[Ee];In(pe,te,k,j),Z.add(pe)}else In(_e,te,k,j),Z.add(_e)}),I=T.pop(),Y!==null&&Y.renderEnd(),Z},this.compileAsync=function(v,k,te=null){let Z=this.compile(v,k,te);return new Promise(j=>{function _e(){if(Z.forEach(function(Ee){let Se=Ne.get(Ee).currentProgram;(Se===void 0||Se.isReady())&&Z.delete(Ee)}),Z.size===0){j(v);return}setTimeout(_e,10)}ut.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let hn=null;function Pn(v){hn&&hn(v)}function vn(){zi.stop()}function yn(){zi.start()}let zi=new Ad;zi.setAnimationLoop(Pn),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(v){hn=v,he.setAnimationLoop(v),v===null?zi.stop():zi.start()},he.addEventListener("sessionstart",vn),he.addEventListener("sessionend",yn),this.render=function(v,k){if(k!==void 0&&k.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;Y!==null&&Y.renderStart(v,k);let te=he.enabled===!0&&he.isPresenting===!0,Z=z!==null&&(de===null||te)&&z.begin(B,de);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(k),k=he.getCamera()),v.isScene===!0&&v.onBeforeRender(B,v,k,de),I=w.get(v,T.length),I.init(k),I.state.textureUnits=Oe.getTextureUnits(),T.push(I),lt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?tt.setFromArrayCamera(k):ve.setFromProjectionMatrix(lt,bn,k.reversedDepth),Ut=this.localClippingEnabled,it=N.init(this.clippingPlanes,Ut),U=D.get(v,g.length),U.init(),g.push(U),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ee=B.xr.getDepthSensingMesh();Ee!==null&&Il(Ee,k,-1/0,B.sortObjects)}Il(v,k,0,B.sortObjects),U.finish(),Y!==null&&Y.updateLights(I.state.lightsArray),B.sortObjects===!0&&U.sort(Te,Ve),$t=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,$t&&E.addToRenderList(U,v),this.info.autoReset===!0&&this.info.reset(),it===!0&&N.beginShadows();let j=I.state.shadowsArray;if(G.render(j,v,k),it===!0&&N.endShadows(),(Z&&z.hasRenderPass())===!1){let Ee=U.opaque,pe=U.transmissive;if(I.setupLights(),k.isArrayCamera){let Se=k.cameras;if(pe.length>0)for(let Ie=0,Xe=Se.length;Ie<Xe;Ie++){let Ke=Se[Ie];xh(Ee,pe,v,Ke)}$t&&E.render(v);for(let Ie=0,Xe=Se.length;Ie<Xe;Ie++){let Ke=Se[Ie];_h(U,v,Ke,Ke.viewport)}}else pe.length>0&&xh(Ee,pe,v,k),$t&&E.render(v),_h(U,v,k)}de!==null&&$===0&&(Oe.updateMultisampleRenderTarget(de),Oe.updateRenderTargetMipmap(de)),Z&&z.end(B),v.isScene===!0&&v.onAfterRender(B,v,k),ce.resetDefaultState(),ie=-1,le=null,T.pop(),T.length>0?(I=T[T.length-1],Oe.setTextureUnits(I.state.textureUnits),it===!0&&N.setGlobalState(B.clippingPlanes,I.state.camera)):I=null,g.pop(),g.length>0?U=g[g.length-1]:U=null,Y!==null&&Y.renderEnd()};function Il(v,k,te,Z){if(v.visible===!1)return;if(v.layers.test(k.layers)){if(v.isGroup)te=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(k);else if(v.isLight)I.pushLight(v),v.castShadow&&I.pushShadow(v);else if(v.isSprite){let Ee=k.isArrayCamera?tt:ve;if(!v.frustumCulled||v.intersectsFrustum(Ee)){Z&&bt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(lt);let pe=F.update(v),Se=v.material;Se.visible&&U.push(v,pe,Se,te,bt.z,null,k)}}else if(v.isMesh||v.isLine||v.isPoints){let Ee=k.isArrayCamera?tt:ve;if(!v.frustumCulled||v.intersectsFrustum(Ee)){let pe=F.update(v),Se=v.material;if(Z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),bt.copy(v.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),bt.copy(pe.boundingSphere.center)),bt.applyMatrix4(v.matrixWorld).applyMatrix4(lt)),Array.isArray(Se)){let Ie=pe.groups;for(let Xe=0,Ke=Ie.length;Xe<Ke;Xe++){let we=Ie[Xe],je=Se[we.materialIndex];je&&je.visible&&U.push(v,pe,je,te,bt.z,we,k)}}else Se.visible&&U.push(v,pe,Se,te,bt.z,null,k)}}}let _e=v.children;for(let Ee=0,pe=_e.length;Ee<pe;Ee++)Il(_e[Ee],k,te,Z)}function _h(v,k,te,Z){let{opaque:j,transmissive:_e,transparent:Ee}=v;I.setupLightsView(te),it===!0&&N.setGlobalState(B.clippingPlanes,te),Z&&me.viewport(se.copy(Z)),j.length>0&&ma(j,k,te),_e.length>0&&ma(_e,k,te),Ee.length>0&&ma(Ee,k,te),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function xh(v,k,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[Z.id]===void 0){let we=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[Z.id]=new mn(1,1,{generateMipmaps:!0,type:we?Gn:ln,minFilter:_i,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let _e=I.state.transmissionRenderTarget[Z.id],Ee=Z.viewport||se;_e.setSize(Ee.z*B.transmissionResolutionScale,Ee.w*B.transmissionResolutionScale);let pe=B.getRenderTarget(),Se=B.getActiveCubeFace(),Ie=B.getActiveMipmapLevel();B.setRenderTarget(_e),B.getClearColor(oe),ee=B.getClearAlpha(),ee<1&&B.setClearColor(16777215,.5),B.clear(),$t&&E.render(te);let Xe=B.toneMapping;B.toneMapping=jn;let Ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),I.setupLightsView(Z),it===!0&&N.setGlobalState(B.clippingPlanes,Z),ma(v,te,Z),Oe.updateMultisampleRenderTarget(_e),Oe.updateRenderTargetMipmap(_e),ut.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let je=0,wt=k.length;je<wt;je++){let ft=k[je],{object:ht,geometry:Xt,material:Ce,group:Qt}=ft;if(Ce.side===An&&ht.layers.test(Z.layers)){let rt=Ce.side;Ce.side=Vt,Ce.needsUpdate=!0,vh(ht,te,Z,Xt,Ce,Qt),Ce.side=rt,Ce.needsUpdate=!0,we=!0}}we===!0&&(Oe.updateMultisampleRenderTarget(_e),Oe.updateRenderTargetMipmap(_e))}B.setRenderTarget(pe,Se,Ie),B.setClearColor(oe,ee),Ke!==void 0&&(Z.viewport=Ke),B.toneMapping=Xe}function ma(v,k,te){let Z=k.isScene===!0?k.overrideMaterial:null;for(let j=0,_e=v.length;j<_e;j++){let Ee=v[j],{object:pe,geometry:Se,group:Ie}=Ee,Xe=Ee.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),pe.layers.test(te.layers)&&vh(pe,k,te,Se,Xe,Ie)}}function vh(v,k,te,Z,j,_e){Y!==null&&j.isNodeMaterial&&Y.setObject(v,j),v.onBeforeRender(B,k,te,Z,j,_e),v.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),j.onBeforeRender(B,k,te,Z,v,_e),j.transparent===!0&&j.side===An&&j.forceSinglePass===!1?(j.side=Vt,j.needsUpdate=!0,B.renderBufferDirect(te,k,Z,j,v,_e),j.side=Pi,j.needsUpdate=!0,B.renderBufferDirect(te,k,Z,j,v,_e),j.side=An):B.renderBufferDirect(te,k,Z,j,v,_e),v.onAfterRender(B,k,te,Z,j,_e)}function yh(v){let k=0;for(let te of v)te.texture!==null&&k++;return k}function Xs(v,k,te){k.isScene!==!0&&(k=mt);let Z=Ne.get(v),j=I.state.lights,_e=I.state.shadowsArray,Ee=j.state.version,pe=R.getParameters(v,j.state,_e,k,te,I.state.lightProbeGridArray),Se=R.getProgramCacheKey(pe),Ie=Z.programs;Z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let Xe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;Z.envMap=P.get(v.envMap||Z.environment,Xe),Z.envMapRotation=Z.environment!==null&&v.envMap===null?k.environmentRotation:v.envMapRotation,Ie===void 0&&(v.addEventListener("dispose",Le),Ie=new Map,Z.programs=Ie,Z.programVariants=new Map);let Ke=Ie.get(Se);if(Ke!==void 0){if(Z.currentProgram===Ke&&Z.lightsStateVersion===Ee)return Sh(v,pe),Ke}else pe.uniforms=R.getUniforms(v),Y!==null&&v.isNodeMaterial&&Y.build(v,te,pe),v.onBeforeCompile(pe,B),Ke=R.acquireProgram(pe,Se),Ie.set(Se,Ke),Z.uniforms=pe.uniforms;let we=Z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(we.clippingPlanes=N.uniform),Sh(v,pe),Z.needsLights=rf(v),Z.lightsStateVersion=Ee,Z.needsLights&&(we.ambientLightColor.value=j.state.ambient,we.lightProbe.value=j.state.probe,we.sunLights.value=j.state.sun,we.sunLightShadows.value=j.state.sunShadow,we.directionalLights.value=j.state.directional,we.directionalLightShadows.value=j.state.directionalShadow,we.spotLights.value=j.state.spot,we.spotLightShadows.value=j.state.spotShadow,we.rectAreaLights.value=j.state.rectArea,we.ltc_1.value=j.state.rectAreaLTC1,we.ltc_2.value=j.state.rectAreaLTC2,we.pointLights.value=j.state.point,we.pointLightShadows.value=j.state.pointShadow,we.hemisphereLights.value=j.state.hemi,we.sunShadowMatrix.value=j.state.sunShadowMatrix,we.sunShadowCascade.value=j.state.sunShadowCascade,we.directionalShadowMatrix.value=j.state.directionalShadowMatrix,we.spotLightMatrix.value=j.state.spotLightMatrix,we.spotLightMap.value=j.state.spotLightMap,we.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=yh(I.state.lightProbeGridArray),Z.currentProgram=Ke,Z.uniformsList=null,Ke}function tf(v,k,te,Z,j){let _e=Ne.get(v),Ee=_e.currentProgram.id+","+Z+","+j,pe=_e.programVariants.get(Ee);return pe===void 0?(pe=Xs(v,k,te),_e.programVariants.set(Ee,pe)):(_e.currentProgram=pe,_e.uniformsList=null,_e.outputColorSpace=Z,_e.toneMapping=j),pe}function Mh(v){if(v.uniformsList===null){let k=v.currentProgram.getUniforms();v.uniformsList=Bs.seqWithValue(k.seq,v.uniforms)}return v.uniformsList}function Sh(v,k){let te=Ne.get(v);te.outputColorSpace=k.outputColorSpace,te.batching=k.batching,te.batchingColor=k.batchingColor,te.instancing=k.instancing,te.instancingColor=k.instancingColor,te.instancingMorph=k.instancingMorph,te.skinning=k.skinning,te.morphTargets=k.morphTargets,te.morphNormals=k.morphNormals,te.morphColors=k.morphColors,te.morphTargetsCount=k.morphTargetsCount,te.numClippingPlanes=k.numClippingPlanes,te.numIntersection=k.numClipIntersection,te.vertexAlphas=k.vertexAlphas,te.vertexTangents=k.vertexTangents,te.toneMapping=k.toneMapping}function nf(v,k,te,Z,j){k.isScene!==!0&&(k=mt),Oe.resetTextureUnits();let _e=k.fog,Ee=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,pe=de===null?B.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:$e.workingColorSpace,Se=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ie=P.get(Z.envMap||Ee,Se),Xe=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ke=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),we=!!te.morphAttributes.position,je=!!te.morphAttributes.normal,wt=!!te.morphAttributes.color,ft=jn;Z.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ft=B.toneMapping);let ht=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Xt=ht!==void 0?ht.length:0,Ce=Ne.get(Z),Qt=I.state.lights;if(it===!0&&(Ut===!0||v!==le)){let yt=v===le&&Z.id===ie;N.setState(Z,v,yt)}let rt=!1,ki=!1;Z.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Qt.state.version||j.isBatchedMesh&&Ce.batching===!1||!j.isBatchedMesh&&Ce.batching===!0||j.isBatchedMesh&&Ce.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ce.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ce.instancing===!1||!j.isInstancedMesh&&Ce.instancing===!0||j.isSkinnedMesh&&Ce.skinning===!1||!j.isSkinnedMesh&&Ce.skinning===!0||j.isInstancedMesh&&Ce.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ce.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ce.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ce.instancingMorph===!1&&j.morphTexture!==null||Ce.envMap!==Ie||Z.fog===!0&&Ce.fog!==_e||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==N.numPlanes||Ce.numIntersection!==N.numIntersection)||Ce.vertexAlphas!==Xe||Ce.vertexTangents!==Ke||Ce.morphTargets!==we||Ce.morphNormals!==je||Ce.morphColors!==wt||Ce.morphTargetsCount!==Xt||Ce.numLightProbeGrids!==yh(I.state.lightProbeGridArray)?rt=!0:(Ce.outputColorSpace!==pe||Ce.toneMapping!==ft)&&(ki=!0):(rt=!0,Ce.__version=Z.version);let qt=Ce.currentProgram;(rt===!0||ki===!0)&&(qt=ki===!0?tf(Z,k,j,pe,ft):Xs(Z,k,j),Y&&Z.isNodeMaterial&&Y.onUpdateProgram(Z,qt,Ce));let ga=!1,yi=!1,Gi=!1,st=qt.getUniforms(),Gt=Ce.uniforms;if(me.useProgram(qt.program)&&(ga=!0,yi=!0,Gi=!0),Z.id!==ie&&(ie=Z.id,yi=!0),ga||le!==v){me.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),st.setValue(V,"projectionMatrix",v.projectionMatrix),st.setValue(V,"viewMatrix",v.matrixWorldInverse);let Ot=st.map.cameraPosition;Ot!==void 0&&Ot.setValue(V,Ft.setFromMatrixPosition(v.matrixWorld)),dt.logarithmicDepthBuffer&&st.setValue(V,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&st.setValue(V,"isOrthographic",v.isOrthographicCamera===!0),le!==v&&(le=v,yi=!0,Gi=!0)}if(Ce.needsLights&&(Qt.state.sunShadowMap.length>0&&st.setValue(V,"sunShadowMap",Qt.state.sunShadowMap,Oe),Qt.state.directionalShadowMap.length>0&&st.setValue(V,"directionalShadowMap",Qt.state.directionalShadowMap,Oe),Qt.state.spotShadowMap.length>0&&st.setValue(V,"spotShadowMap",Qt.state.spotShadowMap,Oe),Qt.state.pointShadowMap.length>0&&st.setValue(V,"pointShadowMap",Qt.state.pointShadowMap,Oe)),j.isSkinnedMesh){st.setOptional(V,j,"bindMatrix"),st.setOptional(V,j,"bindMatrixInverse");let yt=j.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),st.setValue(V,"boneTexture",yt.boneTexture,Oe))}j.isBatchedMesh&&(st.setOptional(V,j,"batchingTexture"),st.setValue(V,"batchingTexture",j._matricesTexture,Oe),st.setOptional(V,j,"batchingIdTexture"),st.setValue(V,"batchingIdTexture",j._indirectTexture,Oe),st.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&st.setValue(V,"batchingColorTexture",j._colorsTexture,Oe));let Ln=te.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&X.update(j,te,qt),(yi||Ce.receiveShadow!==j.receiveShadow)&&(Ce.receiveShadow=j.receiveShadow,st.setValue(V,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(Gt.envMapIntensity.value=k.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=q_()),yi){if(st.setValue(V,"toneMappingExposure",B.toneMappingExposure),Ce.needsLights&&sf(Gt,Gi),_e&&Z.fog===!0&&C.refreshFogUniforms(Gt,_e),C.refreshMaterialUniforms(Gt,Z,Q,Ae,I.state.transmissionRenderTarget[v.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let yt=A,Ot=0;for(let ni of I.state.lightProbeGridArray)ni.texture!==null&&(yt.textures[Ot]=ni.texture,yt.min[Ot]=ni.boundingBox.min,yt.max[Ot]=ni.boundingBox.max,yt.resolution[Ot]=ni.resolution,Ot++);for(let ni in yt)yt[ni].length=Ot;Gt.probesSH.value=yt.textures,Gt.probesMin.value=yt.min,Gt.probesMax.value=yt.max,Gt.probesResolution.value=yt.resolution}Bs.upload(V,Mh(Ce),Gt,Oe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Bs.upload(V,Mh(Ce),Gt,Oe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&st.setValue(V,"center",j.center),st.setValue(V,"modelViewMatrix",j.modelViewMatrix),st.setValue(V,"normalMatrix",j.normalMatrix),st.setValue(V,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){let yt=Z.uniformsGroups;for(let Ot=0,ni=yt.length;Ot<ni;Ot++){let Th=yt[Ot];ge.update(Th,qt),ge.bind(Th,qt)}}return qt}function sf(v,k){v.ambientLightColor.needsUpdate=k,v.lightProbe.needsUpdate=k,v.sunLights.needsUpdate=k,v.sunLightShadows.needsUpdate=k,v.directionalLights.needsUpdate=k,v.directionalLightShadows.needsUpdate=k,v.pointLights.needsUpdate=k,v.pointLightShadows.needsUpdate=k,v.spotLights.needsUpdate=k,v.spotLightShadows.needsUpdate=k,v.rectAreaLights.needsUpdate=k,v.hemisphereLights.needsUpdate=k}function rf(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(v,k,te){let Z=Ne.get(v);Z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ne.get(v.texture).__webglTexture=k,Ne.get(v.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,k){let te=Ne.get(v);te.__webglFramebuffer=k,te.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(v,k=0,te=0){de=v,re=k,$=te;let Z=null,j=!1,_e=!1;if(v){let pe=Ne.get(v);if(pe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(V.FRAMEBUFFER,pe.__webglFramebuffer),se.copy(v.viewport),be.copy(v.scissor),ke=v.scissorTest,me.viewport(se),me.scissor(be),me.setScissorTest(ke),ie=-1;return}else if(pe.__webglFramebuffer===void 0)Oe.setupRenderTarget(v);else if(pe.__hasExternalTextures)Oe.rebindTextures(v,Ne.get(v.texture).__webglTexture,Ne.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Xe=v.depthTexture;if(pe.__boundDepthTexture!==Xe){if(Xe!==null&&Ne.has(Xe)&&(v.width!==Xe.image.width||v.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(v)}}let Se=v.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(_e=!0);let Ie=Ne.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ie[k])?Z=Ie[k][te]:Z=Ie[k],j=!0):v.samples>0&&Oe.useMultisampledRTT(v)===!1?Z=Ne.get(v).__webglMultisampledFramebuffer:Array.isArray(Ie)?Z=Ie[te]:Z=Ie,se.copy(v.viewport),be.copy(v.scissor),ke=v.scissorTest}else se.copy(fe).multiplyScalar(Q).floor(),be.copy(Ye).multiplyScalar(Q).floor(),ke=et;if(te!==0&&(Z=ne),me.bindFramebuffer(V.FRAMEBUFFER,Z)&&me.drawBuffers(v,Z),me.viewport(se),me.scissor(be),me.setScissorTest(ke),j){let pe=Ne.get(v.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,te)}else if(_e){let pe=k;for(let Se=0;Se<v.textures.length;Se++){let Ie=Ne.get(v.textures[Se]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Se,Ie.__webglTexture,te,pe)}}else if(v!==null&&te!==0){let pe=Ne.get(v.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pe.__webglTexture,te)}ie=-1};function bh(v){let k=Ne.get(v);return(k.__readFormat!==v.format||k.__readType!==v.type)&&(k.__readFormat=v.format,k.__readType=v.type,k.__formatReadable=dt.textureFormatReadable(v.format),k.__typeReadable=dt.textureTypeReadable(v.type)),k}this.readRenderTargetPixels=function(v,k,te,Z,j,_e,Ee,pe=0){if(!(v&&v.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ne.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ee!==void 0&&(Se=Se[Ee],Array.isArray(Se)&&(Se=Se[0])),Se){me.bindFramebuffer(V.FRAMEBUFFER,Se);try{let Ie=v.textures[pe],Xe=Ie.format,Ke=Ie.type;v.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);let we=bh(Ie);if(we.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=v.width-Z&&te>=0&&te<=v.height-j&&V.readPixels(k,te,Z,j,ae.convert(Xe),ae.convert(Ke),_e)}finally{let Ie=de!==null?Ne.get(de).__webglFramebuffer:null;me.bindFramebuffer(V.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(v,k,te,Z,j,_e,Ee,pe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ne.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ee!==void 0&&(Se=Se[Ee],Array.isArray(Se)&&(Se=Se[0])),Se)if(k>=0&&k<=v.width-Z&&te>=0&&te<=v.height-j){me.bindFramebuffer(V.FRAMEBUFFER,Se);let Ie=v.textures[pe],Xe=Ie.format,Ke=Ie.type;v.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);let we=bh(Ie);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,je),V.bufferData(V.PIXEL_PACK_BUFFER,_e.byteLength,V.STREAM_READ),V.readPixels(k,te,Z,j,ae.convert(Xe),ae.convert(Ke),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let wt=de!==null?Ne.get(de).__webglFramebuffer:null;me.bindFramebuffer(V.FRAMEBUFFER,wt);let ft=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ju(V,ft,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,je),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_e),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(je),V.deleteSync(ft),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,k=null,te=0){let Z=Math.pow(2,-te),j=Math.floor(v.image.width*Z),_e=Math.floor(v.image.height*Z),Ee=k!==null?k.x:0,pe=k!==null?k.y:0;Oe.setTexture2D(v,0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,Ee,pe,j,_e),me.unbindTexture()},this.copyTextureToTexture=function(v,k,te=null,Z=null,j=0,_e=0){let Ee,pe,Se,Ie,Xe,Ke,we,je,wt,ft=v.isCompressedTexture?v.mipmaps[_e]:v.image;if(te!==null)Ee=te.max.x-te.min.x,pe=te.max.y-te.min.y,Se=te.isBox3?te.max.z-te.min.z:1,Ie=te.min.x,Xe=te.min.y,Ke=te.isBox3?te.min.z:0;else{let st=Math.pow(2,-j);Ee=Math.floor(ft.width*st),pe=Math.floor(ft.height*st),v.isDataArrayTexture?Se=ft.depth:v.isData3DTexture?Se=Math.floor(ft.depth*st):Se=1,Ie=0,Xe=0,Ke=0}Z!==null?(we=Z.x,je=Z.y,wt=Z.z):(we=0,je=0,wt=0);let ht=ae.convert(k.format),Xt=ae.convert(k.type),Ce;k.isData3DTexture?(Oe.setTexture3D(k,0),Ce=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Oe.setTexture2DArray(k,0),Ce=V.TEXTURE_2D_ARRAY):(Oe.setTexture2D(k,0),Ce=V.TEXTURE_2D),me.activeTexture(V.TEXTURE0),me.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),me.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),me.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let Qt=me.getParameter(V.UNPACK_ROW_LENGTH),rt=me.getParameter(V.UNPACK_IMAGE_HEIGHT),ki=me.getParameter(V.UNPACK_SKIP_PIXELS),qt=me.getParameter(V.UNPACK_SKIP_ROWS),ga=me.getParameter(V.UNPACK_SKIP_IMAGES);me.pixelStorei(V.UNPACK_ROW_LENGTH,ft.width),me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ft.height),me.pixelStorei(V.UNPACK_SKIP_PIXELS,Ie),me.pixelStorei(V.UNPACK_SKIP_ROWS,Xe),me.pixelStorei(V.UNPACK_SKIP_IMAGES,Ke);let yi=v.isDataArrayTexture||v.isData3DTexture,Gi=k.isDataArrayTexture||k.isData3DTexture;if(v.isDepthTexture){let st=Ne.get(v),Gt=Ne.get(k),Ln=Ne.get(st.__renderTarget),yt=Ne.get(Gt.__renderTarget);me.bindFramebuffer(V.READ_FRAMEBUFFER,Ln.__webglFramebuffer),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ot=0;Ot<Se;Ot++)yi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ne.get(v).__webglTexture,j,Ke+Ot),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ne.get(k).__webglTexture,_e,wt+Ot)),V.blitFramebuffer(Ie,Xe,Ie+Ee,Xe+pe,we,je,we+Ee,je+pe,V.DEPTH_BUFFER_BIT,V.NEAREST);me.bindFramebuffer(V.READ_FRAMEBUFFER,null),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||v.isRenderTargetTexture||Ne.has(v)){let st=Ne.get(v),Gt=Ne.get(k);me.bindFramebuffer(V.READ_FRAMEBUFFER,O),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,K);for(let Ln=0;Ln<Se;Ln++)yi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,st.__webglTexture,j,Ke+Ln):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,st.__webglTexture,j),Gi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.__webglTexture,_e,wt+Ln):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Gt.__webglTexture,_e),j!==0?V.blitFramebuffer(Ie,Xe,Ie+Ee,Xe+pe,we,je,we+Ee,je+pe,V.COLOR_BUFFER_BIT,V.NEAREST):Gi?V.copyTexSubImage3D(Ce,_e,we,je,wt+Ln,Ie,Xe,Ee,pe):V.copyTexSubImage2D(Ce,_e,we,je,Ie,Xe,Ee,pe);me.bindFramebuffer(V.READ_FRAMEBUFFER,null),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Gi?v.isDataTexture||v.isData3DTexture?V.texSubImage3D(Ce,_e,we,je,wt,Ee,pe,Se,ht,Xt,ft.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(Ce,_e,we,je,wt,Ee,pe,Se,ht,ft.data):V.texSubImage3D(Ce,_e,we,je,wt,Ee,pe,Se,ht,Xt,ft):v.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_e,we,je,Ee,pe,ht,Xt,ft.data):v.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_e,we,je,ft.width,ft.height,ht,ft.data):V.texSubImage2D(V.TEXTURE_2D,_e,we,je,Ee,pe,ht,Xt,ft);me.pixelStorei(V.UNPACK_ROW_LENGTH,Qt),me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,rt),me.pixelStorei(V.UNPACK_SKIP_PIXELS,ki),me.pixelStorei(V.UNPACK_SKIP_ROWS,qt),me.pixelStorei(V.UNPACK_SKIP_IMAGES,ga),_e===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(Ce),me.unbindTexture()},this.initRenderTarget=function(v){Ne.get(v).__webglFramebuffer===void 0&&Oe.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Oe.setTextureCube(v,0):v.isData3DTexture?Oe.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Oe.setTexture2DArray(v,0):Oe.setTexture2D(v,0),me.unbindTexture()},this.resetState=function(){re=0,$=0,de=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var sh=[[4879482,331809,12045509,6712678,6505777,16755796],[4207672,855576,13732960,7694179,10383683,16761191],[10704709,1183277,16756564,6836315,13472065,16759609],[11810600,5309721,16742705,10379590,7943976,16764517],[1522520,394259,11864619,4416381,10955074,16724772],[1458788,591146,2750671,5458318,6514095,7798746],[4665397,1903656,15108163,6964539,12420158,16764787],[6435386,2361128,14716030,8869701,14263118,16759690],[2238539,66331,5066704,4605296,9666002,8642047],[8549481,1581123,16768920,11772296,13608016,16772533]];function Od(i){let e=sh[i];return new zt(new Nr(160,32,18),new Tn({uniforms:{t:{value:0},topCol:{value:new ze(e[1])},bot:{value:new ze(e[2])},r:{value:i===2?.18:i===0?.062:i===3?.103:.09},cold:{value:i===0||i===5||i===8?1:0}},depthWrite:!1,side:Vt,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
 uniform vec3 topCol,bot;uniform float t,r,cold;
 float h(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 b=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(b),h(b+vec2(1,0)),u.x),mix(h(b+vec2(0,1)),h(b+1.),u.x),u.y);}
 float f(vec2 p){float a=0.,w=.52;for(int j=0;j<5;j++){a+=w*n(p);p=mat2(1.7,-1.2,1.2,1.7)*p+3.;w*=.5;}return a;}
 void main(){vec3 d=normalize(v);float y=abs(d.y);
 vec2 p=d.xz/(y+.15)*2.1+vec2(t*.012,0.);float b=f(p);b=f(p+2.*b);
 vec3 col=mix(bot,topCol,smoothstep(-.05,.67,y+b*.22))*mix(.18,1.35,smoothstep(.22,.74,b));
 vec2 st=(d.xy/(abs(d.z)+.6)+d.xz*.08)*218.;
 col+=pow(h(floor(st)),110.)*(1.-smoothstep(.0,.48,length(fract(st)-.5)))*(.4+y)*1.8;
 float q=distance(d,normalize(vec3(.24,.34,-1.)))/r;
 vec3 flare=mix(vec3(1.,.26,.034),vec3(.62,.95,1.),cold);
 col+=flare*(.32+2.*b)*exp(-max(q-1.,0.)*2.9);
 col=mix(vec3(.002,.003,.008),col,smoothstep(.945,1.,q));
 col+=flare*3.*exp(-abs(q-1.)*39.);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}))}function rh(i,e){let t=document.createElement("canvas"),n=t.width=t.height=256,s=t.getContext("2d");if(i==="halo"){let a=s.createRadialGradient(128,128,0,128,128,128);for(let[o,l]of[[0,1],[.09,.75],[.26,.34],[.55,.085],[1,0]])a.addColorStop(o,"rgba(255,255,255,"+l+")");s.fillStyle=a,s.fillRect(0,0,n,n)}else{s.fillStyle="#444",s.fillRect(0,0,n,n);for(let o=0;o<8;o++)for(let l=-1;l<5;l++){let c=l*64+o%2*32,h=o*32;s.fillStyle="#eee",s.fillRect(c+1,h+1,63,31);let d=140+e()*84;s.fillStyle="rgb("+d+","+d+","+d+")",s.fillRect(c+2,h+2,61,29);for(let u=0;u<8;u++)s.fillStyle="rgba(25,21,17,.08)",s.fillRect(c+e()*54,h+e()*26,e()*12,e()*6)}let a=s.getImageData(0,0,n,n);for(let o=0;o<a.data.length;o+=4){let l=(e()-.5)*68;for(let c=0;c<3;c++)a.data[o+c]+=l}s.putImageData(a,0,0)}let r=new wr(t);return r.wrapS=r.wrapT=bs,r.magFilter=Rt,r}function Bd(i){let e=new _l({canvas:i,antialias:!1,powerPreference:"high-performance"}),t,n="",s,r=-1,a=new Jt(70,1,.045,190),o={b:new Ei,c:new Ji(.5,.5,1,10),s:new Lr(.5,0),p:new Ir(.5,1,8),d:new Dr(.5),o:new Ur(.5,.028,5,32),l:new Ji(.33,.51,1,5),q:new wi},l,c,h,d,u=[],m,_,b,f,p,M,L,A,U,I,g,T,z,B,H=[],Y=[],ne,O,K,re,$,de,ie,le,se,be,ke,oe,ee=()=>(re=Math.imul(re,1664525)+1013904223>>>0)/4294967296,Me=new It;function Ae(S=0,F=0,R=0,C=d){let D=new di;return D.position.set(S,F,R),C.add(D),D}function Q(S,F,R,C,D,w,N=w,G=w,E=0,X=0,W=0,J=""){let ae=S+J,ce=ke.get(J);if(ce||(ce=J==="lit"?new Zi:new Or({map:J==="rock"?ie:null,flatShading:!0,side:An}),ke.set(J,ce)),Me.position.set(R,C,D),Me.scale.set(w,N,G),Me.rotation.set(X,W,E),Me.updateMatrix(),$===de)be.has(ae)||be.set(ae,{k:S,mat:ce,items:[]}),be.get(ae).items.push([Me.matrix.clone(),new ze(F)]);else{let ge=new zt(o[S],ce.clone());return ge.material.color.set(F),ge.applyMatrix4(Me.matrix),$.add(ge),ge}}let Te=(S,...F)=>Q("b",S,...F),Ve=(S,...F)=>Q("s",S,...F),fe=(S,F,R,C,D,w,N=w,G=w,E=0,X=0,W=0)=>Q(S,F,R,C,D,w,N,G,E,X,W,"lit");function Ye(S,F,R,C,D,w,N,G=0){Q("b",S,F,R,C,D,w,N,0,0,G,"rock")}function et(S,F,R,C,D,w=$){let N=new Rs(new Yi({map:le,color:C,depthWrite:!1,transparent:!0,opacity:.58,blending:Xr}));return N.position.set(S,F,R),N.scale.set(D,D,1),w.add(N),N}let ve=12094284,tt=14075557,it=1052441;function Ut(S,F,R,C,D=C){let w=new zt(o.q,l);w.position.set(S,F+.044,R),w.scale.set(C,D,1),w.rotation.x=-Math.PI/2,$.add(w)}function lt(S,F,R,C,D,w){Q("c",w,S,F+C*.42,R,D,C*.84,D,0,0,0,"rock");for(let N of[.09,.68,.81])Q("c",w,S,F+C*N,R,D*1.14,D*.15,D*1.14);Q("p",1777707,S,F+C,R,D*1.24,C*.47,D*1.24);for(let N=-1;N<=1;N++)fe("b",se,S+N*D*.24,F+C*.54,R+D*.48,D*.064,C*.105,D*.025);Q("p",ve,S,F+C*1.25,R,D*.09,C*.18,D*.09)}function Ft(S,F,R,C,D,w=0){let N=K[3],G=Math.cos(w),E=Math.sin(w);for(let X of[-1,1]){let W=S+X*C*.5*G,J=R-X*C*.5*E;Q("c",N,W,F+D*.34,J,.54,D*.68,.54,0,0,0,"rock");for(let ae of[0,.08,.56,.63,.67])Q("c",ae===.63?ve:N,W,F+ae*D,J,.79,.19,.79);Q("p",N,W,F+D*.81,J,.51,D*.38,.51);for(let ae=0;ae<9;ae++){let ce=(ae+.5)/9,ge=(1-ce*ce)*C*.5,Re=Q("b",ae%3===0?K[4]:N,S+X*ge*G,F+D*(.68+.34*ce),R-X*ge*E,.46,Math.hypot(C*ce,D*.34)/9+.07,.5,0,0,0),he=new gn(0,w,X*Math.atan(C*ce/(D*.34)),"YXZ");Re?Re.rotation.copy(he):(Me.rotation.copy(he),Me.updateMatrix(),be.get("b").items.at(-1)[0].copy(Me.matrix))}}fe("d",se,S,F+D,R,.24,.63,.24)}function bt(S,F,R,C){let D=ee()<.5?2302247:3549997;function w(N,G,E,X,W,J,ae,ce){let ge=new q(0,X,0).applyEuler(new gn(J,0,ae));if(Q("l",D,N+ge.x/2,G+ge.y/2,E+ge.z/2,W,X*1.12,W,ae,J),N+=ge.x,G+=ge.y,E+=ge.z,ce>0)for(let Re of[-1,1])w(N,G,E,X*(.68+ee()*.19),W*.65,J+(ee()-.5)*1.15,ae+Re*(.22+ee()*.63),ce-1);else ee()<.46&&Ve([1518378,2702642,6304553,2110005][Math.floor(ee()*4)],N,G,E,X*1.42,X*.62,X*1.24,ae)}w(S,F,R,C*.39,C*.115,ee()*.24-.12,ee()*.28-.14,4);for(let N=0;N<6;N++)Q("p",D,S+(ee()-.5)*1.1,F+.5,R+ee()-.5,.48,1.8,.57,ee()-.5)}function mt(S,F,R,C,D=tt){Ve(D,S,F,R,C,C*1.12,C*.89),Te(D,S,F-C*.39,R+C*.19,C*.62,C*.56,C*.43);for(let w of[-1,1])Ve(it,S+w*C*.21,F,R+C*.373,C*.31,C*.32,C*.18);Q("d",it,S,F-C*.21,R+C*.422,C*.14,C*.2,.04);for(let w=-2;w<=2;w++)Te(it,S+C*w*.105,F-C*.53,R+C*.41,.017,C*.22,.025)}function $t(S,F,R){Ut(S,F,R,1.86),Q("c",3287078,S,F+.51,R,.1,1.02,.1),Q("l",ve,S,F+1.1,R,.35,.27,.35,Math.PI),fe("d",16747056,S,F+1.43,R,.24,.73,.24),fe("s",16771994,S,F+1.36,R+.048,.19,.43,.19),H.push(et(S,F+1.43,R,16740389,2.65))}function kt(S,F,R,C,D=2.7){let w=Math.cos(C),N=Math.sin(C);function G(X,W,J,ae,ce,ge,Re){Te(X,S+w*W+N*ae,F+J,R-N*W+w*ae,ce,ge,Re,0,0,C)}G(ve,0,0,0,D,3.8,.2),G(3612193,0,0,.12,D-.16,3.64,.1),G(1184547,0,0,.2,D-.31,3.47,.08);let E=ee()>.5;for(let X=-1;X<=1;X++)for(let W of[-1,1])G(16764025,W*(D/2-.09),X*1.76,.18,.16,.18,.18);Ve(E?tt:5718068,S+.24*N,F+.47,R+.24*w,.83,1.22,.31,0,0,C),Ve(2363422,S+.29*N,F-.88,R+.29*w,1.83,1.67,.26,0,0,C);for(let X of[-1,1])fe("s",16751974,S+.41*N+X*.16*w,F+.54,R+.41*w-X*.16*N,.095,.044,.095)}function V(S,F,R,C,D){for(let w of[-1,1])for(let N=0;N<12;N++){let G=N/12;Q("l",N%2?D:5324888,S+w*C*(.64+G*.7),F+C*(.05+G*.66),R-.1*N,.24*C,C*(1.9-G*.7),.15*C,w*(.42+G*.82),.12)}}function an(S,F,R,C,D){let w=O,N=Math.atan2(-C,-D),G=Math.cos(N),E=Math.sin(N),X=K[3],W=K[4];if([1,4,6,7].includes(w)){if(w===4&&ee()<.52)for(let J=0;J<9;J++){let ae=(J-4)*.47;Q("l",3744059,S+G*ae+.23*E,F+5.22,R-E*ae+.23*G,.18,2+ee()*2,.18,.2*Math.sin(J))}Ye(X,S+C*.27,F+5,R+D*.27,5.08,11,.52,N);for(let J of[.28,1.23,5.8,8.2])Te(W,S,F+J,R,5.05,.14,.23,0,0,N);if(w===1){Ft(S,F,R,4.4,9,N);for(let J=-3;J<=3;J++)fe("b",J%2?10630201:16756319,S+J*.38*G+.06*E,F+4.8,R-J*.38*E+.06*G,.24,4.6-.42*Math.abs(J),.1,0,0,N);for(let J=0;J<12;J++)mt(S+ee()*2*G-G+.38*E,F+.23+ee()*.79,R-ee()*2*E+E+.38*G,.44+ee()*.28)}else if(w===4){for(let J=-2;J<=2;J++)Ve(7348277,S+J*.68*G,F+2.7,R-J*.68*E,.99,4+ee()*2,.63,J*.07,0,N);Ve(tt,S+.32*E,F+2.85,R+.32*G,2.6,1.37,.7,0,0,N),fe("s",se,S+.6*E,F+2.85,R+.6*G,1,1,.5),Ve(it,S+.84*E,F+2.85,R+.84*G,.18,.73,.16)}else if(w===6&&ee()<.4)for(let J=0;J<5;J++){Te(W,S,F+J*.91+.5,R,4.9,.13,.42,0,0,N);for(let ae=-11;ae<=11;ae++)Te([6168614,2503985,9068592,2628387][Math.floor(ee()*4)],S+.197*ae*G,F+J*.91+.92,R-.197*ae*E,.168,.52+ee()*.28,.34,0,0,N)}else if(w===6)kt(S,F+3.09,R,N);else{for(let J=-3;J<=3;J++)Ve(6693689,S+.56*J*G,F+4.6,R-.56*J*E,.71,8.8,.7,0,0,N);mt(S+.48*E,F+3,R+.48*G,1.55,ve)}}else if(w===0){ee()<.74?bt(S+C*(1.7+ee()*2),F-.55,R+D*2.7,6+ee()*8):(Ye(6643797,S,F+.63,R,.89,1.64,.42,N),Te(5197127,S,F+1.58,R,1.26,.21,.24,0,0,N));for(let J=0;J<18;J++)Q("p",J%3?4742459:7557174,S+(ee()-.5)*4*G,F+.12,R-(ee()-.5)*4*E,.17,.3+ee()*.56,.13,ee()-.5)}else if(w===3)if(ee()<.35)lt(S+C*2,F-2,R+D*2,5+ee()*10,2.8,X);else for(let J=-2;J<=2;J++)Q("d",J%2?X:W,S+J*G+C*1.3,F-.39,R-J*E+D*1.3,2.7,2+ee()*4,2.3,.24);else if(w===5){if(ee()<.38){mt(S+C*2,F+2+ee()*4,R+D*2,1+ee()*3,5397162);for(let J=-2;J<=2;J++)fe("b",J%2?4090058:3647127,S+C*2+J*.53*G,F-9,R+D*2-J*.53*E,.028,22+ee()*4,.028)}}else w===9&&ee()<.42?(Q("l",X,S+C*2,F+3,R+D*2,2.5,7,2.5),V(S+C*2,F+6,R+D*2,2.7,tt),Ve(it,S+C*2,F+6.6,R+D*2,1.2,1.7,1.2),fe("o",se,S+C*2,F+7.7,R+D*2,2,2,2,0,1.57)):ee()<.43&&(Q("c",X,S,F+1,R,.45,2,.45),Q("p",W,S,F+2.6,R,.6,1.4,.6))}function ut(){let S=O,F=K[3],R=K[4];if([0,2,3,9].includes(S)){for(let C=0;C<68;C++){let D=C*2.4,w=52+ee()*39,N=Math.sin(D)*w,G=Math.cos(D)*w-31;for(let E=0;E<5;E++)Q("d",S===3?E%2?6887713:8990762:1582644,N+ee()*14,-11,G+ee()*9,17+ee()*19,17+ee()*49,21,ee()*.58-.29,.12)}for(let C=0;C<32;C++){let D=ee()*32-16;lt(D,-6,-77-ee()*12,(26-Math.abs(D))*(ee()*.65+.6),2+ee()*4,F)}if(S===0){for(let C=0;C<38;C++){let D=(C%2?1:-1)*(17+ee()*24);bt(D,-2,14-ee()*90,9+ee()*12)}for(let C=0;C<5;C++){let D=-19-C*3,w=1-C*9;Ye(F,D,1.3,w,5,4,6),Q("p",3481124,D,4.7,w,6,3.8,7,0,0,.78),fe("b",se,D+2.52,2,w,.05,1,.6)}I=new zt(new wi(230,230),new Fr({color:2315354,specular:10070715,shininess:22,normalMap:ie,normalScale:new Be(.13,.13)})),I.rotation.x=-Math.PI/2,I.position.y=-.83,d.add(I)}}if(S===8||S===5||S===2)for(let C=0;C<145;C++){let D=(ee()-.5)*95,w=-ee()*85,N=ee()*27+7;if(S===8){fe("d",se,D,N,w,.27,.54,.27);let G=ee()*4;fe("b",7431354,D+2,N+G/2,w,Math.hypot(4,G),.025,.025,Math.atan(G/4))}else Q("d",F,D,-ee()*18-2,w,2,ee()*8,2,ee()*3)}for(let{x:C,y:D,id:w}of ne.tiles){let N=ri(D),G=-D;if(w==="G"){for(let E=0;E<10;E++)Ye(F,C,(E+1)*.2-.22,G+2.25-E*.5,5,.44,.51);Ft(0,0,G,4.6,7)}else{if(Ye(F,C,N-.41,G,5,.82,5),[2,5,8,9].includes(S)&&(Q("p",2500155,C,N-4.1,G,6.8,7,6.8,Math.PI),Te(R,C,N-.37,G,5.08,.12,5.08)),[1,6,7,9].includes(S)&&C===0){Te(S===9?13940352:6427687,C,N+.015,G,2.52,.025,5);for(let E of[-1,1])Te(ve,E*1.12,N+.031,G,.046,.014,5)}if([0,3].includes(S))for(let E=0;E<21;E++)Ve(E%2?4080708:7365197,C+ee()*4.9-2.45,N,G+ee()*4.9-2.45,.07+ee()*.33,.06,.24);if(S===3&&w==="A"){Te(R,C,N+1,G,1.7,.45,1.6);for(let E of[-1,1])Q("o",ve,C+E*.85,N+.54,G,1.2,1.2,1.2,0,0,1.57)}(S===1||S===7)&&Ye(F,C,11,G,5.02,.37,5.02),(S===1&&D%10===0||S===7&&D%15===0||S===9&&D%20===0)&&Ft(C,N,G,4.87,10),S===2&&D%10===0&&Q("o",R,C,N-.2,G,7,7,7,0,1.57)}for(let[E,X]of[[1,0],[-1,0],[0,1],[0,-1]])if(!ne.has(C+5*E,D-5*X)){let W=C+E*2.5,J=G+X*2.5;if(w!=="G"&&an(W,N,J,E,X),Te(R,W,N+.08,J,E?.18:5,.21,X?.18:5),[0,3].includes(S))for(let ae=0;ae<11;ae++){let ce=W-E*(.2+ee()*.51)+X*(ee()-.5)*4.7,ge=J-X*(.2+ee()*.5)+E*(ee()-.5)*4.7;for(let Re=0;Re<4;Re++)Q("p",Re%2?4674354:6378289,ce,N+.11,ge,.056,.12+ee()*.53,.043,(Re-2)*.35);ae%2&&Q("d",ee()<.5?9516567:10642980,ce,N+.15,ge,.13,.06,.17,.6)}(D%15===0||w==="@")&&E&&w!=="G"&&$t(W-E*.45,N,J)}}if(Ft(0,2,-65,3.5,5.8),S===0){Ft(0,0,-15,4.88,5.4);for(let C of[-1,1]){Te(3746850,C*2.35,.49,-8,.099,.085,10.5),lt(C*4.4,-1,-15,10,3.4,F);for(let D=0;D<4;D++)lt(C*(3.25+D*.65),-.3,-13.7,4.2+ee()*3,.63,4341305);for(let D=0;D<6;D++)Q("c",ve,C*2.35,.24,-3-D*2,.15,.68,.15)}}}function dt(S){let{id:F,x:R}=S,C=-S.y,D=ri(S.y),w=O;if("BG@".includes(F))return;let N=F==="H"?7465974:F==="L"||F==="T"?9161471:se;if(Ut(R,D,C,4.4,4.4),"123".includes(F)){let G=Number(F),E=D+2.55,X=1.6-.23*G;Ft(R,D,C,3.8,4.7);for(let W=0;W<3;W++)Q("c",W===1?ve:K[3],R,D+.17+W*.27,C,1.9-W*.24,.31,1.9-W*.24);Q("c",ve,R,E+.95,C,.07,2.1,.07),Q("l",ve,R,E,C,X,1.17,X);for(let W of[-.57,-.41,.4])Q("c",tt,R,E+W,C,X*(W>0?.83:1.13),.082,X*(W>0?.83:1.13));fe("s",se,R,E-.79,C,.34);for(let W=0;W<G;W++)fe("d",se,R+(W-(G-1)/2)*.34,E+.03,C+X*.48,.18,.4,.18);et(R,E-.76,C,se,2.2);for(let W of[-1,1])$t(R+W*1.6,D,C+.38);return}if(F==="X"){fe("o",se,R,4.1,C,3.1),et(R,4,C,se,5);return}for(let G=0;G<3;G++)Q("c",G===1?ve:K[3],R,D+[.09,.24,.68][G],C,[1.34,1.14,.91][G],[.18,.13,.8][G],[1.34,1.14,.91][G]);if(Q("c",ve,R,D+1.1,C,1.15,.095,1.15),F==="P"){Te(6496791,R,1.27,C,.84,.16,.51,0,.33),Te(tt,R,1.36,C,.78,.051,.47,0,.33);for(let G=0;G<4;G++)Te(3744028,R-.05,1.43-G*.024,C-.12+G*.077,.51-G*.04,.008,.021,0,.33);Q("c",11933975,R+.24,1.39,C+.09,.15,.07,.15,0,.33),fe("d",16768147,R,1.81,C,.075,.29,.075),et(R,1.61,C,16763750,1.46);return}if(ne.sites.P===void 0&&F==="A"){kt(R,2.29,C,0),fe("o",N,R,2,C+.5,1.6);return}if(!(F==="R"&&w===0)){if(F==="R"){if(w===1)mt(R,1.53,C,.68),Q("p",ve,R,2.04,C,.52,.8,.55);else if(w===2)Q("o",ve,R,1.94,C,1.55),fe("s",se,R,1.94,C,.5);else if(w===3){for(let G of[-1,1])Q("l",7349299,R+G*.26,1.55,C,.31,1.1,.42,G*.38);Q("c",3222057,R,2.1,C,.61,.47,.6)}else if(w===4)Ve(12002097,R,1.73,C,.89,1.08,.87),fe("s",se,R,1.73,C+.39,.51,.33,.2),Ve(it,R,1.73,C+.5,.09,.26,.09);else if(w===5)mt(R,1.79,C,.76,8427512),fe("o",se,R,2.39,C,.84,.84,.84,0,1.57);else if(w===6)kt(R,1.89,C,0,2);else if(w===7){mt(R,1.79,C,.8,ve);for(let G=-2;G<=2;G++)Q("p",ve,G*.15,2.22,C,.23,.69,.19,-G*.21)}else if(w===8){for(let G=0;G<3;G++)Q("o",ve,R,1.92,C,1.6,1.6,1.6,0,G*.7,G*.45);fe("d",se,R,1.92,C,.62,1.08,.62)}else V(R,1.62,C,.81,tt);et(R,1.86,C,se,2.1);return}if(F==="H"){fe("d",N,R,D+1.85,C,.44,1.31,.44),Q("o",ve,R,D+1.9,C,1.6);for(let G=0;G<7;G++){let E=G*.897;fe("b",16767910,R+.72*Math.cos(E),.25,C+.72*Math.sin(E),.078,.5,.078)}}else if(F==="L")Te(tt,R,1.33,C,.8,.08,.56,0,.33),fe("o",N,R,1.92,C,.47);else if(F==="T")mt(R,1.7,C,.88),fe("o",N,R,2.32,C,1,1,1,0,1.57);else{if(F==="R")return;if(w===1||w===0&&F==="D")Q("l",ve,R,1.83,C,1.12,.97,1.12),Q("c",ve,R,1.38,C,1.29,.17,1.29),Ve(ve,R,1.23,C,.24),Q("o",ve,R,2.39,C,.36);else if(w===6)kt(R,2.29,C,0),F==="A"&&fe("o",N,R,2,C+.5,1.6);else if(w===0)Ye(K[3],R,1.6,C,.82,1.22,.42),fe("b",se,R,1.74,C+.219,.05,.69,.03),fe("b",se,R,1.84,C+.22,.45,.05,.03);else if(w===4||w===7||w===5)mt(R,1.82,C,1.04,w===4?12269883:tt);else{for(let G=0;G<3;G++)Q("o",ve,R,1.96,C,1.72,1.72,1.72,0,G*.63,G*.24);fe("d",N,R,1.96,C,.54,.81,.54)}}et(R,1.96,C,N,2.47)}}function me(S,F){let R=$=Ae(),C=F?2694705:[1450794,7756119,3550027,6429220,7673636,2571121,4984870,6497078,1381418,6377797][S];if(!F&&S===2){for(let D=0;D<3;D++)Q("o",ve,0,1.94,0,2.1+D*.41,2.1+D*.41,2.1+D*.41,0,D*.66,.45*D);Ve(it,0,1.94,0,1.74),fe("o",se,0,1.94,.39,1.69);for(let D=0;D<24;D++){let w=D*Math.PI/12;Q("p",D%2?ve:tt,1.32*Math.sin(w),1.94+1.32*Math.cos(w),0,.1,D%2?.77:1.55,.14,-w)}for(let D=-1;D<2;D++)fe("d",se,D*.35,1.85,.89,.12,.32,.11)}else if(!F&&S===5){for(let D=0;D<9;D++){let w=D*2.399;mt(Math.sin(w)*1.12,1+D*.29,.49*Math.cos(w),.53,8558538);for(let N=0;N<4;N++)fe("b",N%2?3439238:4220087,Math.sin(w)*1.12+N*.06,.48+D*.145,.49*Math.cos(w),.016,1+D*.29,.017)}fe("o",se,0,1.96,-.55,3.54),mt(0,1.92,.1,1.15,tt)}else if(!F&&S===8){Ve(it,0,2,0,2.36),fe("o",8940252,0,2,.37,2.33);for(let D=0;D<46;D++){let w=D*2.4,N=.17+D*.021;fe("d",D%3?se:tt,Math.cos(w)*N,2+Math.sin(w)*N,1.13-N*.23,.06,.12,.06)}for(let D=0;D<9;D++){let w=D*.698;for(let N=0;N<6;N++){let G=1.28+N*.135,E=w+N*.14;Q("l",N===5?ve:3351627,Math.sin(E)*G,2+G*Math.cos(E),-.22+N*.12,.34-N*.036,.43,.32-N*.034,-E-.84)}}}else if(S===4&&!F){for(let D=0;D<18;D++){let w=D*.349;Ve(C,Math.sin(w),1.53+1.29*Math.cos(w),0,.62,.66,.55),Q("p",tt,.84*Math.sin(w),1.53+1.07*Math.cos(w),.22,.19,.63,.17,Math.PI-w)}fe("s",se,0,1.55,0,1.1,.63,.5),Ve(it,0,1.54,.26,.23,.69,.16)}else{Q("l",C,0,.78,0,1.14,1.64,.85);for(let D=-3;D<=3;D++)Q("p",D%2?C:2235178,.122*D,.71,.29,.24,1.49,.21,D*.067);if(Q("l",F?C:K[4],0,1.49,0,.85,.81,.59,Math.PI),Ve(it,0,2.04,0,.68,.83,.68),(S===1||S===7||S===5)&&mt(0,2,.19,.54),S===6&&!F){for(let D of[-1,1]){Te(ve,D*1.13,1.85,-.54,.12,3.65,.18),Te(ve,0,1.85+1.79*D,-.54,2.38,.13,.18);for(let w=0;w<7;w++)Q("d",tt,D*1.13,.37+w*.5,-.4,.15,.22,.11)}for(let D=0;D<6;D++){let w=D*1.047;Ve(6701155,.43*Math.sin(w),2.33+.46*Math.cos(w),.03,.22,.63,.24,-w),fe("s",se,.43*Math.sin(w),2.33+.46*Math.cos(w),.16,.093,.062,.1)}}if(S===3&&!F){for(let D=0;D<6;D++)Q("l",D%2?5326152:4539473,0,1.01+D*.123,0,.78+D*.037,.2,.77);Te(5460832,0,2.1,0,.6,.62,.55),Te(1050384,0,2.06,.31,.58,.13,.086),Q("c",4657959,-.88,1.24,.32,1.17,.23,1.17,0,1.57),Q("o",ve,-.88,1.24,.47,1.1),Q("d",ve,-.88,1.24,.51,.37,.75,.19),Q("d",11058893,.87,.55,.44,.17,1.38,.1)}S===0&&Q("p",5327184,0,1.94,.53,.36,.83,.33,0,1.79);for(let D of[-1,1]){Ve(ve,D*.435,1.78,0,.47,.29,.54);let w=$=Ae(D*.435,1.78,0,R);Q("l",C,0,-.26,0,.32,.6,.36);let N=$=Ae(0,-.52,0,w);Q("l",K[4],0,-.19,0,.22,.46,.24),Ve(tt,0,-.46,.03,.19,.32,.23);for(let G=-1;G<=1;G++)Q("p",tt,G*.06,-.66,.08,.05,.27,.055,Math.PI,-.3);(R.userData.arms??=[]).push({shoulder:w,elbow:N,side:D}),$=R,fe("s",F?16729139:se,D*.119,2.077,.329,.094,.049,.079),(S===7||S===5)&&mt(D*.68,2.43,.04,.47),(S===0||S===3||S===8)&&Q("p",ve,D*.31,2.42,0,.23,.78,.22,-D*.43)}if(!F){fe("o",se,0,2.16,-.37,1.68),[0,2,9].includes(S)&&V(0,1.77,-.27,1.14,S===9?tt:2433323),(S===1||S===6)&&(Q("c",ve,.81,1.47,.19,.05,2.94,.05),Q("o",ve,.81,3.09,.19,.48));for(let D=-2;D<=2;D++)Q("p",ve,D*.119,2.42,.12,.17,.42,.18,-D*.12)}}return Ut(0,-.045,0,4),R.scale.setScalar(F?1:1.88),R}function Tt(){let S=$=Ae();Ve(1451062,0,.32,0,.41,.53,.78,0,-.35),Ve(it,0,.61,.29,.41),Q("p",4603196,0,.59,.63,.183,.47,.17,0,1.64);for(let F of[-1,1]){fe("s",se,F*.17,.65,.38,.064),Q("c",it,F*.1,.14,0,.038,.29,.04);let R=$=Ae(F*.14,.45,0,S);for(let C=0;C<6;C++)Q("l",C%2?1646905:725534,F*(.42-C*.022),-.028,-C*.12,.16,1-C*.049,.15,F*1.39,.12);R.name="wing",R.userData.s=F,$=S}for(let F=-2;F<=2;F++)Q("l",it,F*.044,.24,-.54,.1,.76,.13,0,1.67,F*.08);return S}function Ne(S){d&&(t?.shadow.dispose(),d.traverse(w=>{w.isInstancedMesh&&w.dispose(),!w.isSprite&&w.geometry&&!Object.values(o).includes(w.geometry)&&w.geometry.dispose(),w.material?.dispose()}),ie.dispose(),le.dispose()),ne=Dn(S),O=S.inside?8:S.i,K=sh[O],se=K[5],re=7124+O,H=[],d=new _r,d.add(a),a.clear(),d.background=new ze(K[0]),d.fog=new gr(K[0],O===0?.033:.024),m=Od(O),m.renderOrder=99,d.add(m),d.add(new zr(O===3?16757915:12770559,8540994,1.52)),t=new Hr(O===0?13630207:16770753,2.23),t.position.set(6,10,-8),d.add(t),t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.1,far:90}),t.shadow.camera.updateProjectionMatrix(),t.shadow.normalBias=.06,d.add(t.target),s=new Ls(se,12,10,1.45),d.add(s),n="",r=-1,L=new Ls(16759672,14,9,1.6),d.add(L),be=new Map,ke=new Map,I=null,ie=rh("stone",ee),le=rh("halo",ee),l=new Zi({map:le,color:0,transparent:!0,opacity:.94,depthWrite:!1}),u=[],$=de=Ae(),ut(),Ft(0,1,-45,5.5,7.2);for(let w of[-1,1]){lt(w*3.35,1,-45,9+O%4,1.05,K[3]);for(let N=0;N<3;N++)Ye(K[3],w*(3.45+N*.45),4-N*.63,-45,.65,6-N*1.25,1.45)}let F=6+O;for(let w=0;w<F;w++){let N=w*Math.PI*2/F;fe("d",w%2?K[4]:se,Math.sin(N)*1.12,9.75+Math.cos(N)*1.12,-44.85,3.8/F,1.7,.19,-N)}for(let w of[1.05,3.94,4.27])Q("o",ve,0,9.75,-45,w);fe("s",se,0,9.75,-45,.71);for(let w of Object.values(ne.sites))dt(w);for(let{k:w,mat:N,items:G}of be.values()){let E=new Tr(o[w],N,G.length);if(G.forEach(([X,W],J)=>{E.setMatrixAt(J,X),E.setColorAt(J,W)}),E.receiveShadow=!0,E.castShadow=!N.isMeshBasicMaterial,de.add(E),G.length>36){o[w].computeBoundingSphere();let X=G.map(([W])=>o[w].boundingSphere.clone().applyMatrix4(W));E.frustumCulled=!1,u.push({a:E,bounds:X,items:G})}}be.clear(),p=$=Ae(0,1,-45);for(let w=-6;w<=6;w++)Q("c",ve,w*.35,2.2,0,.09,5.76,.09),Q("p",ve,w*.35,-.61,0,.26,.53,.26,Math.PI);for(let w=0;w<3;w++)Te(K[4],0,w*1.56,0,4.86,.13,.19);M=$=Ae(0,0,-22.5),Ye(K[3],0,2,0,5,5,.18),h=$=Ae();for(let w=0;w<7;w++){let N=(w-3)*.07;Q("p",1185306,N,.94,0,.19,1.9,.27,N*.36)}Ve(it,0,1.87,0,.41,.59,.49);for(let w of[-.08,.08])fe("s",15268607,w,1.91,.225,.043);z=me(O,!1),f=me(O,!0),b=Tt(),g=$=Ae(),fe("d",16768906,0,0,0,.16,.41,.16),et(0,0,0,16759891,1.1),T=$=Ae();for(let w=0;w<16;w++)fe("d",8585186,0,0,0,.085,.12,.15);B=$=Ae(0,0,0,a),Q("l",4596011,0,-.1,0,.073,.28,.078),Q("d",13753053,0,.27,0,.067,.69,.053),Te(ve,0,.006,0,.24,.022,.038),fe("d",6744311,0,.02,.031,.034,.051,.035);let R=new Float32Array(1500);for(let w=0;w<R.length;w+=3)R[w]=ee()*54-27,R[w+1]=ee()*15,R[w+2]=ee()*-75;let C=new Kt;C.setAttribute("position",new on(R,3)),A=new Ar(C,new Is({color:se,size:.055,transparent:!0,opacity:.8})),d.add(A),c=Ae();let D=new Yi({map:le,color:K[1],transparent:!0,depthWrite:!1});for(let w=0;w<14;w++){let N=new Rs(D);N.position.set(0,.27+ri(w*5),-w*5),N.scale.set(14,1.9+w%3*.51,1),c.add(N)}}let Oe="",P=0;function x(S,F,R,C,D,w,N){if(ne!==Dn(S)&&(Ne(S),Oe=""),r!==R.quality&&(r=R.quality,e.shadowMap.enabled=r>=3,t.castShadow=r>=3,d.traverse(Le=>{Le.material&&(Le.material.needsUpdate=!0)}),n=""),r>=3){let Le=Math.round(S.x/2.75)*2.75,Ze=-Math.round(S.y/2.75)*2.75;t.shadow.autoUpdate=!1,(t.target.position.x!==Le||t.target.position.z!==Ze||!n)&&(t.shadow.needsUpdate=!0),t.position.set(Le+12,27,Ze-16),t.target.position.set(Le,0,Ze)}s.position.set(D.x,ri(D.y)+2.55,-D.y+1),s.intensity=(R.markers?13:0)*(1+.12*Math.sin(F*3));let G=innerWidth,E=innerHeight,X=Math.min(devicePixelRatio,[1,1,1,1.5,2][R.quality]),W=Math.min(G*X,[540,850,1280,1920,3e3][R.quality]),J=G+" "+E+" "+W+" "+R.fov;J!==Oe&&(e.setSize(W,W*E/G,!1),a.aspect=G/E,a.fov=R.fov,a.updateProjectionMatrix(),Oe=J);let ae=ri(S.y),ce=F===0?.033:Math.min(.1,Math.abs(F-P));P=F,a.position.set(S.x,ae+N.h,-S.y),a.rotation.set(S.pitch,-S.a,0,"YXZ"),m.position.copy(a.position),m.material.uniforms.t.value=F,I&&(I.position.y=-.88+.06*Math.sin(F*.9),I.rotation.z=.03*Math.sin(F*.24)),L.position.copy(a.position),L.position.y+=.21,L.color.set(S.eye?6487039:S.ink>60?16737877:16760967),L.intensity=13+R.effects*.01*Math.sin(F*5),d.fog.density=(O===0?.029:.022)+(S.eye?-.009:S.ink*64e-6),H.forEach((Le,Ze)=>Le.material.opacity=.58+Math.sin(Ze+F*7)*.09*R.effects/100),p.position.y=fl.damp(p.position.y,S.open?9:1,7,ce),M.visible=O===1&&S.stage===1,A.position.set(Math.sin(F*.32)*1.23,1.7*Math.sin(F*.45),0),A.visible=R.effects>10,A.geometry.setDrawRange(0,[60,125,225,370,500][r]),c.visible=r>0&&R.mist>0&&R.effects>0,c.visible&&(c.children[0].material.opacity=.21*R.mist*R.effects/1e4*(S.eye?.25:1),c.children.forEach((Le,Ze)=>{Le.visible=Math.abs(Le.position.z+S.y)<r*7+6,Le.position.x=5*Math.sin(Ze*4+(R.still?0:F*.13))})),z.position.set(0,2.13+.14*Math.sin(F*1.9),-55),z.rotation.y=Math.atan2(S.x,55-S.y),z.visible=S.votes.length<=S.i&&!S.inside&&(r>1||S.y>22),f.visible=!!C&&(!C.hidden||S.eye)&&(r>1||en(S,C)<(r?28:20)),C&&(f.position.set(C.x,ri(C.y)+.11+.095*Math.sin(F*4),-C.y),f.rotation.y=Math.atan2(S.x-C.x,C.y-S.y),f.rotation.x=C.timer>.78?-.32:0);let ge=ne.sites.R,Re=S.read&&en(S,ge)>3,he=Math.cos(S.a),Pe=Math.sin(S.a),We=new q(Re?S.x+1.7*Pe-1.08*he:ge.x+(S.i?1.16:0),Re?ae+2.04+.21*Math.sin(F*2):O===0?1.18:1.47,Re?-S.y-1.7*he-1.08*Pe:-ge.y);h.visible=N.haunt>0&&R.effects>0,h.visible?(h.userData.locked||(h.position.set(S.x+Pe*3+he*1.22,ae,-S.y-he*3+Pe*1.22),h.rotation.y=-S.a,h.userData.locked=!0),h.scale.setScalar(Math.min(1,N.haunt))):h.userData.locked=!1,b.userData.ready||(b.position.copy(We),b.userData.ready=!0),b.position.lerp(We,1-Math.exp(-ce*5)),b.rotation.y=Re?-S.a+Math.PI:1.17+.28*Math.sin(F*1.2),b.children.forEach(Le=>{Le.name==="wing"&&(Le.rotation.z=Le.userData.s*(Re?.71*Math.sin(F*9):-.34),Le.rotation.y=Le.userData.s*(Re?.1:1.18))}),b.scale.setScalar(Re?.48:1.17),b.visible=S.i===0||Re,g.visible=R.markers,g.position.set(D.x,ri(D.y)+(D.id==="R"&&S.i===6?4.21:2.96)+Math.sin(F*2)*.12,-D.y),T.visible=S.eye,S.eye&&T.children.forEach((Le,Ze)=>{let Et=w[Math.floor(Ze/3)]||D,In=w[Math.floor(Ze/3)+1]||D,hn=Ze%3/3;Le.position.set(Et.x+(In.x-Et.x)*hn,ri(Et.y)+.19+.04*Math.sin(F*3+Ze),-Et.y-(In.y-Et.y)*hn)}),B.visible=N.attack>0||N.block||R.blade,B.position.set(.32-N.attack*.31,-.34+N.attack*.17+(N.block?.16:0),-.54),B.rotation.set(-.71-N.attack*1.25,0,N.block?1.36:-.27+N.attack*1.32),B.scale.y=[1,.72,1.17,1.45][S.weapon],C&&(f.rotation.z=.065*Math.sin(F*(2+O*.3)),f.scale.y=1+.06*Math.sin(F*2.7+O));for(let Le of[f,z]){if(!Le.visible||!Le.userData.arms)continue;let Et=Le===f&&C.timer>.78?Math.sin((1.48-C.timer)*4.48):0,In=Le===f?(C.hit||0)*2:0,hn=Le===f&&C.alert>0?.46:.09;for(let{shoulder:Pn,elbow:vn,side:yn}of Le.userData.arms)Pn.rotation.z=yn*(.35+In),Pn.rotation.x=fl.damp(Pn.rotation.x,yn*hn*Math.sin(F*(hn>.1?6:1.75))-Et*1.36+In,16,ce),vn.rotation.x=-.57+.22*Math.sin(F*2+yn)+Et*.38}z.rotation.z=.024*Math.sin(F+O),z.scale.y=1.88+.055*Math.sin(F*1.7);let xe=[S.x,S.y,S.a,S.pitch,N.h,J].join(",");if(xe!==n){n=xe,a.updateMatrixWorld();let Le=new Kn().setFromProjectionMatrix(new at().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));for(let{a:Ze,bounds:Et,items:In}of u){let hn=0;for(let Pn=0;Pn<Et.length;Pn++){let vn=Et[Pn];if(r<3&&!Le.intersectsSphere(vn))continue;let yn=vn.center.distanceToSquared(a.position);r<=1&&vn.radius<.85&&yn>225||r===0&&yn>576&&vn.radius<4||vn.radius<.42&&yn>1050||vn.radius<1.6&&yn>2200||vn.radius<6.5&&yn>6300||(Ze.setMatrixAt(hn,In[Pn][0]),Ze.setColorAt(hn++,In[Pn][1]))}Ze.count=hn,Ze.instanceMatrix.needsUpdate=!0,Ze.instanceColor.needsUpdate=!0}}e.render(d,a)}return{frame:x,web:e,invalidate(){r=-1,n=""}}}function zd(i){let e,t,n,s=-1,r,a,o,l,c;function h(){if(e)for(let[_,b]of[[a,i.music*.0045],[o,i.air*.002],[c,i.voices*.003],[l,i.fx*.003]])_.gain.setTargetAtTime(b,e.currentTime,.08)}function d(){if(!e){e=new AudioContext,[a,o,l,c]=[1,2,3,4].map(()=>{let f=e.createGain();return f.connect(e.destination),f}),t=e.createBuffer(1,e.sampleRate*5,e.sampleRate);let _=t.getChannelData(0);for(let f=0;f<_.length;f++)_[f]=Math.random()*2-1;let b=e.createBufferSource();b.buffer=t,b.loop=!0,r=e.createBiquadFilter(),r.type="lowpass",r.Q.value=2,b.connect(r).connect(o),b.start(),h()}e.state==="suspended"&&e.resume()}function u(_){if(!e||s===_)return;s=_;let b=e.currentTime;if(n){n.vol.gain.setTargetAtTime(0,b,.33);let L=n;setTimeout(()=>{L.el.pause(),L.el.removeAttribute("src"),L.src.disconnect(),L.vol.disconnect()},1700)}let f=new Audio(window.tleScore?.[_]??"./media/"+_+".mp3");f.loop=!0;let p=e.createMediaElementSource(f),M=e.createGain();p.connect(M).connect(a),M.gain.value=0,M.gain.setTargetAtTime(1,b,.63),f.play().catch(()=>{}),n={el:f,src:p,vol:M},r.frequency.setTargetAtTime([350,670,230,1100,770,185,550,300,480,220,780,150,310][_],b,.6)}function m(_,b=0){if(!e)return;let f={step:[92,.17,.27,1],soil:[370,.19,.33,1],blade:[1140,.28,.45,1],hurt:[57,.6,.54,0],click:[450,.15,.13,0],bell:[196,2.4,.33,0],high:[294,1.8,.31,0],low:[130,3,.43,0],eye:[659,1,.19,0],raven:[510,.51,.34,2],gate:[88,2.4,.51,1],ghost:[240,3,.23,2],heal:[392,1,.24,0]},[p,M,L,A]=f[_]||f.click,U=e.currentTime,I=e.createGain(),g=e.createStereoPanner();if(g.pan.value=Math.min(1,Math.max(-1,b)),I.connect(g).connect(_==="ghost"||_==="raven"?c:l),I.gain.setValueAtTime(1e-4,U),I.gain.linearRampToValueAtTime(L,U+.018),I.gain.exponentialRampToValueAtTime(1e-4,U+M),A===1){let T=e.createBiquadFilter(),z=e.createBufferSource();T.type="lowpass",T.frequency.value=p*2,T.Q.value=5,z.buffer=t,z.connect(T).connect(I),z.start(U,Math.random()),z.stop(U+M)}else for(let T of A===2?[.48,.53,1.05,1.17]:[1,1.5,2.008]){let z=e.createOscillator();z.type=A===2?"triangle":"sine",z.frequency.value=p*T,z.frequency.exponentialRampToValueAtTime(p*T*(A===2?.52:1.003),U+M),z.connect(I),z.start(),z.stop(U+M)}}return{unlock:d,play:u,sound:m,levels:h}}var rn=i=>document.getElementById(i),Cn=rn("screen"),yl=rn("panel"),ah=rn("sheet"),Wd=rn("hud"),wn=new Set,Y_={lang:0,music:56,air:54,fx:65,voices:60,mist:60,quality:2,bright:105,contrast:112,fov:69,sens:50,pad:50,invert:!1,still:!1,flash:!1,effects:80,font:100,markers:!0,compass:!0,tips:!0,mini:!1,difficulty:1,blade:!1,subs:!0},Xd={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",use:"KeyE",eye:"KeyQ",journal:"KeyJ",map:"KeyM",bag:"KeyI",heal:"KeyF",hint:"KeyH",spell:"KeyR",lure:"KeyT",dodge:"Space",run:"ShiftLeft",sneak:"KeyC",hit:"KeyZ",heavy:"KeyX",block:"KeyV",pause:"Escape"},qd=0,ei=0,Ui=0,Gs="",El;try{El=localStorage}catch{}var aa=Bh(El),Ue={...Y_},Wt={...Xd};try{let i=JSON.parse(El.getItem("tle-options"));for(let e in Ue)typeof i[e]==typeof Ue[e]&&(typeof Ue[e]!="number"||Number.isFinite(i[e])&&i[e]>=0&&i[e]<=200)&&(Ue[e]=i[e]);for(let e in Wt)/^[A-Za-z0-9]{2,18}$/.test(i.bind[e])&&(Wt[e]=i.bind[e])}catch{}Ue.quality=si(Math.round(Ue.quality),0,4);Ue.lang=+!!Ue.lang;Ue.difficulty=si(Math.round(Ue.difficulty),0,2);var Je=zd(Ue),y=null,Tl,ct=null,ca="home",cn=!1;var oa=null,hh,wl=!1,ti="",kd,ts=0,la=0,Gd=0,Ml=0,Sl=0,oh=0,bl=[],Ni=[0,0,0,0],uh=xa(),Vd,Cl=!1;var Ht={h:1.62,attack:0,block:!1},ue=i=>{let e=String(i).split("|");return e[Ue.lang]??e[0]},xn=i=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][i],St=i=>ue(Nn[y.i][i]),De=(i,e,t=!1)=>[ue(i),e,t],ks=i=>Wt[i].replace(/^Key/,"").replace("ShiftLeft","Shift"),dh=["Avanzar|Forward","Retroceder|Back","Izquierda|Left","Derecha|Right","Interactuar|Interact","Ojo|Eye","Diario|Journal","Mapa|Map","Inventario|Inventory","Curar|Heal","Cuervo|Raven","Pulso|Pulse","Distracci\xF3n|Distract","Esquivar|Dodge","Correr|Sprint","Sigilo|Sneak","Ligero|Light","Fuerte|Heavy","Bloquear|Block","Pausa|Pause"],fh=["El velador|Watcher","Monaguillo hueco|Hollow acolyte","Centinela solar|Solar sentinel","Desertor|Deserter","El nervio|The Nerve","Ahogado|Drowned","Mancha|Stain","Usurpador|Usurper","El vig\xEDa|Lookout","\xC1ngel ciego|Blind angel"],Yd=["Pulso \xB7 +6 corrupci\xF3n|Pulse \xB7 +6 corruption","Velo \xB7 12 s de sigilo|Veil \xB7 12 s stealth","\xC9gida \xB7 10 s de protecci\xF3n|Aegis \xB7 10 s protection","Retorno \xB7 +30 PS, +8 corrupci\xF3n|Recall \xB7 +30 HP, +8 corruption"],Zd=["Estoque de bronce|Bronze rapier","Daga de sal|Salt knife","Sable estelar|Star sabre","Vara del coro \xB7 ahuyenta|Choir staff \xB7 repels"],Z_={P:"Carta|Letter",R:"El cuervo|The raven",H:"Santuario|Sanctuary",L:"Memoria|Memory",T:"Testigo|Witness",X:"Umbral|Threshold",G:"Reja|Grille"};function At(i){return["1","2","3"].includes(i)?ue(Eh[+i-1]):i==="B"?St(1):"ACD".includes(i)?St(8+"ACD".indexOf(i)):i==="R"&&y.i?ue("Testimonio|Testimony"):ue(Z_[i]||"")}function nt(i,e=3300){clearTimeout(kd),rn("msg").textContent=ue(i),kd=setTimeout(()=>rn("msg").textContent="",e)}function ph(i){Ue.flash||!Ue.effects||(clearTimeout(Vd),rn("veil").style.backgroundColor=i,Vd=setTimeout(()=>rn("veil").style.backgroundColor="",140))}function Bi(){Gs="";try{El.setItem("tle-options",JSON.stringify({...Ue,bind:Wt}))}catch{}document.documentElement.lang=Ue.lang?"en":"es",document.documentElement.style.setProperty("--size",Ue.font/100),document.body.classList.toggle("still",Ue.still),Je.levels(),Cn.style.filter="brightness("+Ue.bright+"%) contrast("+Ue.contrast+"%)"+(y?.eye?" hue-rotate(35deg) saturate(1.38)":"")}function Mt(i=0){return y&&!aa.write(i,y)?(nt("No se pudo guardar. Exporta una copia.|Save failed. Export a copy."),!1):!0}function Rl(){return[...ah.querySelectorAll("button:not(:disabled)")]}function lh(i){let e=Rl();e[(e.indexOf(document.activeElement)+i+e.length)%e.length]?.focus(),Je.sound("click")}function Pt(i,e,t,n,s,r="V H A L D R I S",a=0){ca=i,hh=s,cn=!1,wn.clear(),Ni.fill(0),Cl=!1,document.exitPointerLock?.(),Wd.hidden=!0,yl.hidden=!1,yl.className=i==="home"?"home":"",nt(""),ah.innerHTML=(e?"<small>"+ue(r)+"</small><h2>"+ue(e)+"</h2>":"")+t;for(let[o,l,c]of n){let h=document.createElement("button");h.textContent=o,h.setAttribute("aria-label",o),h.disabled=c,h.onclick=()=>{Je.unlock(),Je.sound("click"),l()},ah.append(h)}yl.scrollTop=0,Rl()[a]?.focus({preventScroll:!0})}var vt=i=>De("Volver|Back",i);function Rn(){y=null,ct=null,Je.play(0),Cn.hidden=!0,Pt("home","",'<div class="minor">\u2727\u3000 4 0 4 \u3000\u2727</div><h1><span>THE LAST</span>ECLIPSE</h1><div class="subtitle">THE GODS BEYOND THE SUN</div><div class="sigil">\u263C</div><footer><span>ESTUDIO 404</span><span>\u03B2\u30000.6.0</span></footer>',[De("Nueva partida|New game",()=>aa.read(0)?Pt("new","Nueva partida|New game","<p>"+ue("Se sustituir\xE1 el autoguardado. Las ranuras manuales se conservan.|This replaces the autosave. Manual slots are kept.")+"</p>",[vt(Rn),De("Comenzar|Begin",Hd)],Rn):Hd()),De("Continuar|Continue",()=>Hs(aa.read(0)),!aa.read(0)),De("Cargar partida|Load game",()=>Vs(!1)),De("Opciones|Options",()=>ha(0)),De("Controles|Controls",ua),De("Accesibilidad|Accessibility",()=>ha(1)),De("Cr\xE9ditos|Credits",Jd),De(Ue.lang?"ES \xB7 Espa\xF1ol":"EN \xB7 English",()=>{Ue.lang^=1,Bi(),Rn()})],null)}function Jd(){Pt("credits","The Last Eclipse","<p>I. Roig \xB7 Estudio 404<br>The Gods Beyond the Sun</p><p>"+ue("Dise\xF1o y producci\xF3n con asistencia de IA. M\xFAsica original por s\xEDntesis, ilustraci\xF3n generativa y modelos procedurales.|AI-assisted design and production. Original synthesized music, generative artwork and procedural models.")+"</p><p>Three.js \xB7 MIT<br>Cinzel & Alegreya \xB7 SIL OFL</p>",[vt(Rn)],Rn)}function Hd(){Pt("intro","La Noche Inm\xF3vil|The Still Night","<p>"+ue("A\xF1o 317 sin amanecer. Los ni\xF1os de Vhaldris nacen sin sombra. Esta noche un cuervo ha golpeado el cristal de tu ventana con un anillo de boda.|Year 317 without dawn. The children of Vhaldris are born without shadows. Tonight a raven tapped your window with a wedding ring.")+"</p><p><b>"+ue("\xABAldren Voss. Has muerto nueve veces. Esta es la \xFAltima\xBB.|\u201CAldren Voss. You have died nine times. This is the last.\u201D")+"</b></p>",[De("Seguir al cuervo|Follow the raven",()=>Hs(Ys())),vt(Rn)],Rn,"I\u3000\xB7\u3000Vhaldris")}function Hs(i){if(!Zs(i)){nt("Partida ilegible|Unreadable save");return}if(!Tl)try{Tl=Bd(Cn)}catch{nt("Necesitas WebGL 2. Activa la aceleraci\xF3n gr\xE1fica.|WebGL 2 required. Enable hardware acceleration.",7e3);return}y=i,ei=Ui=0,Gs="",ti="",Ml=0,Sl=0,uh=xa(),Ht.h=1.62,Ht.attack=0,Ht.haunt=0,ts=0,la=0,mh(),Bi(),Mt(),pt(),nt(xn(y.i)+"   \xB7   "+St(0),2200)}function pt(){if(Gs="",qd=performance.now()+240,ca="play",yl.hidden=!0,Cn.hidden=!1,cn=!0,Wd.hidden=!1,wn.clear(),oh=performance.now(),Je.play(y.i+1),nt(""),!wl)try{Cn.requestPointerLock()?.catch(()=>{})}catch{}}function Ws(){y&&(Mt(),Pt("pause",St(0),"",[De("Reanudar|Resume",pt),De("Diario|Journal",Oi),De("Mapa|Map",fa),De("Inventario|Inventory",Al),De("Guardar partida|Save game",()=>Vs(!0)),De("Cargar partida|Load game",()=>Vs(!1)),De("Opciones|Options",()=>ha(0)),De("Controles|Controls",ua),De("Accesibilidad|Accessibility",()=>ha(1)),De("Men\xFA principal|Main menu",Rn)],pt,"Aldren Voss \xB7 "+xn(y.i)))}var Fi=()=>y?Ws():Rn();function Vs(i){let e=[];for(let t=i?1:0;t<=3;t++){let n=aa.read(t),s=(t?ue("Ranura |Slot ")+t:"Auto")+"\u3000"+(n?xn(n.i)+" \xB7 "+ue(Nn[n.i][0])+" \xB7 "+Math.floor(n.time/60)+" min":ue("Vac\xEDa|Empty")),r=()=>{Mt(t)&&(Ws(),nt("Guardado|Saved"))};e.push(De(s,()=>i?n?Pt("replace","\xBFSobrescribir?|Overwrite?","",[vt(()=>Vs(!0)),De("Confirmar|Confirm",r)],()=>Vs(!0)):r():Hs(n),!i&&!n))}y&&e.push(De("Exportar JSON|Export JSON",()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(y)],{type:"application/json"})),t.download="Vhaldris-"+xn(y.i)+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)})),e.push(De("Importar JSON|Import JSON",()=>rn("file").click()),vt(Fi)),Pt("slots",i?"Guardar|Save":"Cargar|Load","",e,Fi)}rn("file").onchange=async i=>{let e=i.target.files[0];if(i.target.value="",!!e)try{if(e.size>32768)throw Error();let t=JSON.parse(await e.text());if(!Zs(t))throw Error();Pt("import","\xBFUsar como autoguardado?|Use as autosave?","<p>"+ue(Nn[t.i][0])+"</p>",[vt(Fi),De("Importar|Import",()=>Hs(t))],Fi)}catch{nt("Archivo inv\xE1lido. Sin cambios.|Invalid file. Nothing changed.")}};var J_=[[["quality","Gr\xE1ficos|Graphics",["Retro","Bajo|Low","Medio|Medium","Alto|High","Ultra"]],["fov","FOV",[55,62,69,75,82,90]],["sens","Rat\xF3n|Mouse",[20,35,50,70,95]],["pad","Mando|Gamepad",[20,35,50,70,95]],["invert","Invertir Y|Invert Y"],["blade","Arma visible|Show weapon"],["music","M\xFAsica|Music"],["air","Ambiente|Ambience"],["voices","Voces y susurros|Voices and whispers"],["mist","Niebla baja|Ground mist"],["fx","Efectos|Effects"],["lang","Idioma|Language",["ES","EN"]]],[["difficulty","Dificultad|Difficulty",["Exploraci\xF3n|Explore","Normal","Pesadilla|Nightmare"]],["font","Texto|Text",[85,100,115,130]],["bright","Brillo|Brightness",[85,95,105,115,130,145]],["contrast","Contraste|Contrast",[90,100,112,120,130]],["still","Reducir movimiento|Reduce motion"],["flash","Reducir destellos|Reduce flashes"],["effects","Intensidad visual|Visual effects"],["markers","Marcadores|Markers"],["compass","Br\xFAjula|Compass"],["tips","Ayudas|Hints"],["mini","HUD m\xEDnimo|Minimal HUD"],["subs","Subt\xEDtulos ambientales|Ambient captions"]]];function ha(i,e=0){let t=J_[i].map(([n,s,r],a)=>{let o=typeof Ue[n]=="boolean",l=typeof r?.[0]=="string";return r=r||[0,20,40,60,80,100],De(ue(s)+"\u3000\xB7\u3000"+(o?ue(Ue[n]?"S\xED|On":"No|Off"):l?ue(r[Ue[n]]):Ue[n]),()=>{Ue[n]=o?!Ue[n]:l?(Ue[n]+1)%r.length:r[(r.indexOf(Ue[n])+1)%r.length],Bi(),ha(i,a),Rl()[a].scrollIntoView({block:"nearest"})})});Pt("settings",i?"Accesibilidad|Accessibility":"Opciones|Options","",[...t,vt(Fi)],Fi,"\u21B5\u3000\xB7\u3000"+ue("Cambiar|Cycle"))}function ua(){Pt("controls","Controles|Controls",'<div class="log"><p>'+ue("Rat\xF3n o flechas para mirar. Clic izquierdo ataca, derecho bloquea. Tambi\xE9n puedes arrastrar para girar.|Look with mouse or arrows. Left click attacks, right blocks. You may also drag to turn.")+"</p><p>"+Object.keys(Wt).map((i,e)=>"<b>"+ks(i)+"</b> "+ue(dh[e])).join("\u3000")+"</p><p>"+ue("Mando est\xE1ndar \xB7 Sticks mover/mirar. A interactuar, B esquiva/volver, X ataque, Y Ojo. LB bloqueo, RB correr, LT sigilo, RT fuerte. Cruceta \u2191 pista, \u2193 curar, \u2190 mapa, \u2192 diario. Start pausa, Select inventario, L3 distraer, R3 pulso.|Standard pad \xB7 Sticks move/look. A use, B dodge/back, X attack, Y Eye. LB block, RB sprint, LT sneak, RT heavy. D-pad \u2191 hint, \u2193 heal, \u2190 map, \u2192 journal. Start pause, Select inventory, L3 distract, R3 pulse.")+"</p></div>",[De("Reasignar teclas|Rebind keys",()=>Kd()),De("Restablecer teclas|Reset keys",()=>{Object.assign(Wt,Xd),Bi(),ua()}),vt(Fi)],Fi)}function Kd(i=0){Pt("rebind","Teclado|Keyboard","",[...Object.keys(Wt).map((e,t)=>De(ue(dh[t])+" \xB7 "+ks(e),()=>{oa=[e,t],nt("Pulsa una tecla \xB7 Esc cancela|Press a key \xB7 Esc cancels",1e4)})),vt(ua)],ua,"404",i),Rl()[i]?.scrollIntoView({block:"nearest"})}function K_(){return y.mem.map(i=>"<h3>"+xn(i)+" \xB7 "+ue(Nn[i][0])+"</h3><p>"+ue(Nn[i][4])+"</p>").join("")}function da(){return y.open?ue(Mn[y.i][0])+" \xB7 "+(y.songs.includes(y.i)?"\u2713":Mn[y.i][1].split("").join("  "))+"\u3000\u2726 "+y.songs.length+"/10":y.i===2||y.i===8?["A","C","D"].map((i,e)=>At(i)+" "+y.dials[e]).join(" \xB7 "):y.i===7||y.i===4?y.dials.map((i,e)=>At("ACD"[e])+(i?" \u2713":" \u25CB")).join(" \xB7 "):Math.min(3,y.stage)+" / 3"}function Oi(){let i='<div class="log"><b>'+ue("Objetivo|Objective")+" \xB7 "+At(ns(y))+"</b><p>"+(y.read?St(2)+"<br>"+St(3):ue("Ac\xE9rcate a la se\xF1al de oro.|Approach the golden sign."))+"</p>"+da()+"<p>"+ue("Testigos ocultos en I, III, V, VII y IX. Recoge una memoria en cada regi\xF3n antes de cruzar el umbral.|Witnesses hide in I, III, V, VII and IX. Find one memory per region before crossing the threshold.")+"</p></div>";Pt("journal",St(0),i,[De("Archivo y decisiones|Archive and decisions",j_),De("Cartas de Iria|Iria\u2019s letters",$_),De("Bestiario|Bestiary",Q_),De("Mapa|Map",fa),vt(pt)],pt,"Aldren \xB7 "+xn(y.i))}function j_(){Pt("archive","Archivo|Archive",'<div class="log">'+y.votes.map((i,e)=>"<p>"+xn(e)+" \xB7 "+ue(Nn[e][1])+"<br><b>"+ue(Nn[e][6+i])+"</b></p>").join("")+K_()+"</div>",[vt(Oi)],Oi,y.mem.length+" / 10")}function $_(){let i='<div class="log"><p>'+ue("Cada carta comienza en una regi\xF3n impar y tiene respuesta en la siguiente. Busca P en el mapa. Resolver el intercambio reduce la corrupci\xF3n o restaura la salud.|Every odd region has a letter with an answer in the next. Find P on the map. Finish an exchange to reduce corruption or restore health.")+"</p>";for(let e of y.letters){let t=y.debts[Math.floor(e/2)];i+="<h3>"+xn(e)+" \xB7 "+ue(Vi[e][0])+"</h3><p>"+ue(Vi[e][1])+(e%2&&t?"<br><b>"+ue(Vi[e][t+3])+"</b>":"")+"</p>"}Pt("letters","Cartas de Iria|Iria\u2019s letters",i+"</div>",[vt(Oi)],Oi,y.letters.length+" / 10")}function Q_(){Pt("beasts","Bestiario|Bestiary",'<div class="log">'+y.seen.map(i=>"<p>"+xn(i)+" \xB7 "+ue(fh[i])+" \xB7 "+ue($d[i%4])+(y.slain.includes(i)?" \u2020":"")+"</p>").join("")+y.votes.map((i,e)=>"<p>"+ue(Nn[e][1])+"</p>").join("")+"</div>",[vt(Oi)],Oi)}function jd(){let i=Js(y);Pt("routes","Senda del bronce|Bronze road","<p>"+ue("Viaja junto a un santuario H. \u2726 Hay un eco de Iria en el cuervo R. Busca memorias L en la regi\xF3n siguiente.|Travel beside a sanctuary H. \u2726 Iria\u2019s echo awaits at raven R. Seek memories L in the next region.")+"</p>",[...Nn.map((e,t)=>De(xn(t)+" \xB7 "+(t>i?"\u2014":ue(e[0]))+(t===y.i?" \u25C9":_a(y,t)?" \u2726":""),()=>{pa()?.id==="H"&&!y.inside&&Hs(Pl(y,t))},t===y.i||t>i||pa()?.id!=="H"||y.inside)),vt(fa)],fa)}function fa(){let i=Dn(y),e=ti||ns(y),t='<div class="map">';for(let r=i.rows.length-1;r>=0;r--)for(let a=0;a<9;a++){let o=a===Math.round(y.x/5)+4&&r===Math.round(y.y/5),l=i.rows[r][a];t+='<i class="'+(o?"here":l===e?"there":l==="."?"":"tile")+'">'+(o?"\u25CF":".+@".includes(l)?"":l)+"</i>"}t+="</div><p>\u25CF "+ue("T\xFA|You")+"\u3000"+Object.keys(i.sites).filter(r=>!"@G".includes(r)).map(r=>r+" "+At(r)).join(" \xB7 ")+"</p>";let n=r=>{ti=r,pt(),r==="P"&&nt(ue("Carta \xB7 |Letter \xB7 ")+ue(Vi[y.i][0]))},s=[De(ue("Principal|Main")+" \xB7 "+At(ns(y)),()=>n(""))];y.open&&!y.songs.includes(y.i)&&s.push(De(ue(Mn[y.i][0])+" \xB7 "+(y.beat+1)+"/"+Mn[y.i][1].length,()=>n(Mn[y.i][1][y.beat]))),y.inside||s.push(De("Senda del bronce \xB7 H|Bronze road \xB7 H",jd));for(let r of"HLTP")i.sites[r]&&s.push(De("\u25C7 "+At(r),()=>n(r)));Pt("map",St(0),t,[...s,vt(pt)],pt,"\u2191 N\u3000\xB7\u3000"+ue("Fijar destino|Track destination"))}function Al(){let i="<p>"+ue("Recuerdos|Memories")+" "+y.mem.length+"/10\u3000\xB7\u3000"+ue("Reliquias|Relics")+" "+y.seals.length+"/5<br>"+y.seals.map(e=>ue(Ma[e/2])).join(" \xB7 ")+"</p><p>"+ue("Pulso del Ojo \xB7 Repele a cambio de corrupci\xF3n. La daga consume menos resistencia. El sable inflige m\xE1s da\xF1o.|Eye pulse \xB7 Repel at the cost of corruption. The knife uses less stamina. The sabre deals more damage.")+"</p>";Pt("bag","Inventario|Inventory",i,[De(ue("Hechizo|Spell")+" \xB7 "+ue(Yd[y.spell]),()=>{let e=qs(y);y.spell=e[(e.indexOf(y.spell)+1)%e.length],Mt(),Al()},qs(y).length<2),De(ue("Beber b\xE1lsamo|Drink balm")+" \xD7 "+y.flask,()=>{pt(),Qd()},!y.flask||y.hp>=100),...Zd.map((e,t)=>De((y.weapon===t?"\u25C6 ":"")+ue(e),()=>{y.weapon=t,Mt(),Al()},t===1&&!y.mem.length||t===2&&y.seals.length<2||t===3&&!y.songs.length)),vt(pt)],pt,"Aldren Voss")}function pa(){return Object.values(Dn(y).sites).filter(i=>!"@G".includes(i.id)&&en(i,y)<(i.id==="B"?3.3:2.55)&&Ks(y,y,i)).sort((i,e)=>en(y,i)-en(y,e))[0]}function Nt(i,e,t=[De("Seguir|Proceed",pt)],n=pt){Pt("dialog",i,"<p>"+ue(e)+"</p>",t,n,xn(y.i)+"\u3000\xB7\u3000"+St(0))}function Hn(i){y.ink=si(y.ink+i,0,100)}function ch(){if(y.open&&!y.songs.includes(y.i)){nt(da()+" \xB7 "+ue("Una marca por n\xFAmero. Sigue el orden.|One notch per number. Follow the sequence."),6e3);return}Je.sound("raven",-.52),nt(y.read?y.open?ue("Sube las gradas del norte.|Climb the northern steps."):St(3)+"\u3000"+da():ue("Sigue el rombo dorado. Interact\xFAa de cerca.|Follow the golden diamond. Interact up close."),7500)}function ex(){let i=pa();if(!i){nt("Ac\xE9rcate a la se\xF1al. Abre el mapa para trazar una ruta.|Move closer. Open the map to plot a route.");return}let{id:e}=i,t=y.i,n="ACD".indexOf(e);if(e===ti&&(ti=""),"123".includes(e)){let[r,a,o]=Mn[t],l=wh(y,e);if(Je.sound(["low","bell","high"][+e-1],(i.x-y.x)/3),Mt(),l==="done"||l==="won")return Nt(r,ue(o)+"<br>\u2726 "+y.songs.length+"/10"+(l==="won"?ue(" \xB7 +1 b\xE1lsamo \xB7 \u221210 corrupci\xF3n| \xB7 +1 balm \xB7 \u221210 corruption"):""));ti=a[y.beat],nt(ue(l==="miss"?"Se rompe el comp\xE1s|Rhythm broken":"Resuena|Resonance")+" \xB7 "+a.split("").join("  ")+" \xB7 "+y.beat+"/"+a.length,4500);return}if(e==="R"){if(t<Js(y)&&y.mem.includes(t+1)){let a=_a(y,t);return a&&(y.atlas.echoes.push(t),Hn(-8),Mt(),Je.sound("ghost")),Nt("Los a\xF1os prestados|Borrowed years",ue(Ah[t])+"<br>\u2726 "+y.atlas.echoes.length+"/9"+(a?ue(" \xB7 \u22128 corrupci\xF3n \xB7 Retorno en inventario| \xB7 \u22128 corruption \xB7 Recall in inventory"):""))}y.read=!0,Je.sound("raven"),Mt();let r=t&&y.mem.includes(t-1)?"<p>"+ue("El cuervo recuerda|The raven remembers")+" \xB7 "+ue(Nn[t-1][6+y.votes[t-1]])+"</p>":"";Nt(At(e),St(2)+"<br><br><b>"+St(3)+"</b>"+r);return}if(e==="P"){let r=Vi[t],a=Math.floor(t/2);if(y.letters.includes(t)||y.letters.push(t),Mt(),t%2&&y.letters.includes(t-1)&&!y.debts[a]){let o=l=>{y.debts[a]=l,l===1?Hn(-12):(y.hp=100,y.flask=Math.min(y.flask+1,5)),Mt(),Je.sound("heal"),Nt(r[0],r[l+3])};Nt(r[0],r[1],[De(ue(r[2])+" \xB7 \u221212 "+ue("corrupci\xF3n|corruption"),()=>o(1)),De(ue(r[3])+" \xB7 +\u271A",()=>o(2)),vt(pt)])}else Nt(r[0],ue(r[1])+"<br><br><b>"+ue(t%2?y.debts[a]?r[y.debts[a]+3]:"Falta la carta anterior.|The previous letter is missing.":"Busca la respuesta en la siguiente regi\xF3n.|Find the reply in the next region.")+"</b>");return}if(e==="H"){let r=()=>{y.rest=!0,y.hp=y.st=100,y.flask=Math.max(y.flask,3),y.eye=!1,Hn(-18),Bi(),Je.sound("heal"),Mt(),pt(),nt("El bronce recuerda tu nombre.|The bronze remembers your name.")};Nt(At(e),"Descansar restablece la salud y tres b\xE1lsamos. Disipa 18 de corrupci\xF3n.|Rest restores health and three balms. Clears 18 corruption.",[De("Descansar|Rest",r),De("Guardar|Save",()=>Vs(!0)),De("Senda del bronce|Bronze road",jd),vt(pt)]);return}if(e==="L"){y.mem.includes(t)||(y.mem.push(t),y.flask=Math.min(5,y.flask+1),Je.sound("eye"),Mt()),Nt(At(e)+" \xB7 "+y.mem.length+"/10",St(4)+"<br><br><b>"+ue("B\xE1lsamo|Balm")+" +"+(48+y.mem.length*2)+(y.mem.length>=5?ue(" \xB7 Ojo sereno| \xB7 Calm Eye"):"")+(y.mem.length>=8?ue(" \xB7 Aura de temor| \xB7 Aura of fear"):"")+"</b>");return}if(e==="T"){if(y.seals.includes(t))return Nt(At(e),Ma[t/2]);if(!y.eye)return nt("Oyes una voz detr\xE1s de la piedra. Abre el Ojo.|A voice behind stone. Open the Eye.");let r=a=>{y.seals.push(t),a?Hn(16):y.hp=Math.max(1,y.hp-15),Mt(),Je.sound("bell"),Nt(At(e),Ma[t/2])};Nt(At(e),zh[t/2],[De("Compartir el dolor \xB7 \u221215 PS|Share the pain \xB7 \u221215 HP",()=>r(0)),De("Tomar su recuerdo \xB7 +16 corrupci\xF3n|Take their memory \xB7 +16 corruption",()=>r(1)),vt(pt)]);return}if(e==="X"){if(y.votes.length<=t)return nt("Todav\xEDa te esperan en el trono.|You are still expected at the throne.");let r=(y.songs.includes(t)?"":ue(Mn[t][0])+" \xB7 ")+(y.mem.includes(t)?"":At("L"))+(t%2===0&&!y.seals.includes(t)?"\u3000"+At("T"):"");Nt(At(e),ue("Los santuarios te permiten regresar.|Sanctuaries allow you to return.")+(r?"<br>"+ue("Pendiente|Missing")+" \xB7 "+r:""),[De("Cruzar|Cross",()=>Hs(Uh(y))),vt(pt)]);return}if(e==="B"){if(!y.open)return ch();if(t===9)return tx();if(y.votes.length>t)return nt(At("X"));Je.play(11),Nt(St(1),St(5)+(y.ink>=55?"<br><b>"+ue("El sol habla contigo a la vez.|The sun speaks in unison with you.")+"</b>":""),[0,1].map(r=>De(St(6+r)+(r?"\u3000\u25C6 +10":"\u3000\u25C7 \u22125"),()=>{y.votes.push(r),Hn(r?10:-5),y.hp=Math.min(100,y.hp+(r?20:8)),Mt(),Je.sound("low"),pt(),nt(ue(r?"Una voz se queda contigo.|A voice stays within you.":"El cuervo repite la voz liberada.|The raven repeats the freed voice.")+"\u3000\xB7\u3000"+At("X"))})).concat([vt(pt)]));return}if(n<0||!y.read)return ch();if(y.open)return nt("La reja est\xE1 abierta.|The gate is open.");let s=(r=-1)=>{let a=y.inside,o=Fh(y,e,r);if(o==="accuse")return Nt("\xBFQui\xE9n suplanta a un vivo?|Who impersonates the living?",St(3),Nl[2][0].map((l,c)=>De(l,()=>s(c))).concat([vt(pt)]));if(o==="eye")return nt(ue("Abre el Ojo|Open the Eye")+" \xB7 "+ks("eye")+" / Y");if(o==="wrong"){Hn(3),Mt(),pt(),Je.sound("hurt"),nt(St(3),6200);return}y.inside!==a&&(ti="",mh(),ph("#6bd0ff44")),t===1&&y.stage===1&&Math.abs(y.x)<2.6&&Math.abs(y.y-22.5)<.48&&(y.y=21.9),Je.sound(t===1?["high","bell","low"][n]:o==="open"?"gate":"bell"),Mt(),pt(),t===0&&e==="A"?(Ht.haunt=4,uh=xa(),Je.sound("ghost",-.7),Nt("La d\xE9cima tumba|The tenth grave","Bajo la l\xE1pida, una mano con tu anillo tira desde dentro de la tierra. En la palma se enciende una ra\xEDz.|Beneath the stone a hand wearing your ring pulls from inside the earth. A root lights up in its palm.")):nt(o==="open"?"Gradas abiertas. Mapa \u2192 vigilia opcional junto al trono.|Stairs open. Map \u2192 optional vigil near the throne.":t===3&&n<2?ue(n?"El ciervo rojo certifica el paso.|The red stag certifies the pass.":"El paso lleva el sello del ciervo.|The pass bears the stag seal."):da(),3600)};if(t===4||t===3&&n===2)return Nt(At(e),t===4?St(3):"\xBFQu\xE9 ruta se\xF1alas?|Which route do you signal?",Nl[t===4?0:1][n].map((r,a)=>De(r,()=>s(a))).concat([vt(pt)]));if(t===7)return Nt(At(e),["Nac\xED el primer invierno. Mi madre dibujaba mi sombra con tiza.|I was born the first winter. Mother drew my shadow in chalk.","Ayer cumpl\xED treinta. Al alba mi sombra cay\xF3 sobre el vino.|I turned thirty yesterday. At dawn my shadow fell across the wine.","Tengo trescientos veinte a\xF1os. A\xFAn recuerdo c\xF3mo mi sombra pisaba la de mi padre.|I am three hundred and twenty. I remember my shadow stepping on my father\u2019s."][n],[De("Anotar|Record",()=>s())]);s()}function tx(){Je.play(12);let i=Oh(y);Nt(St(1),St(5)+"<br><br>"+ue("Voces compartidas|Voices shared")+" "+y.votes.filter(e=>!e).length+"/9\u3000\xB7\u3000"+ue("Recuerdos|Memories")+" "+y.mem.length+"/10\u3000\xB7\u3000"+ue("Testigos|Witnesses")+" "+y.seals.length+"/5",i.map(e=>De(ya[e][0],()=>nx(e))).concat([vt(pt)]))}function nx(i){Mt(),Je.sound("bell"),Pt("end",ya[i][0],"<p>"+ue(ya[i][1])+(y.atlas.echoes.length===9?ue("<br>En la cocina, Iria apaga de un soplo las nueve velas. Me ofrece el trozo de tarta con la flor de az\xFAcar. Esta vez lo parto en dos.|<br>In the kitchen Iria blows out all nine candles. She offers me the slice with the sugar flower. This time I cut it in half."):"")+(y.songs.length===10?ue("<br>Las diez vigilias responden. Los ni\xF1os de Vhaldris cantan por primera vez sin que nadie les dicte la letra.|<br>Ten vigils answer. For the first time the children of Vhaldris sing words of their own."):"")+"</p><p><b>"+ue(y.votes[1]?"En la catedral, las voces siguen bajo las losas.|In the cathedral the voices remain under the stones.":"Los ni\xF1os de Enna abandonan la catedral de dos en dos.|Enna\u2019s children leave the cathedral in pairs.")+"</b></p>"+y.debts.map((e,t)=>e?"<p>"+ue(Vi[t*2+1][e+3])+"</p>":"").join(""),[De("Cr\xE9ditos|Credits",()=>{y=null,Jd()}),De("Men\xFA principal|Main menu",Rn)],Rn,"\u2726\u3000"+xn(i)+"\u3000\xB7\u3000"+ue("Ep\xEDlogo|Epilogue"))}var $d=["Vigila. Mant\xE9n la distancia.|Watches. Keep your distance.","Rastrea el ruido. Ag\xE1chate.|Follows noise. Crouch.","Teme al Ojo. \xDAsalo para ahuyentarle.|Fears the Eye. Drive it away.","Acecha. El Ojo lo descubre.|Stalks. The Eye reveals it."];function mh(){let i=y.i,e=Dn(y).sites.C;ct=y.slain.includes(i)||y.inside?null:{x:e.x,y:e.y+1.48,hp:56+i*3,timer:0,alert:0,style:i%4,hidden:i%4===3,home:{x:e.x,y:e.y+1.48},lure:0,fear:0}}function ix(i,e,t){let n=ct;if(!n||Ue.difficulty===0||!y.read)return;if(Ui>0){n.alert=0,n.lure=0,n.fear=.3;return}let s=en(y,n),r=s<12&&Ks(y,n,y),a=s<(t?1.8:e?12:6);r&&!y.seen.includes(y.i)&&(y.seen.push(y.i),nt(ue(fh[y.i])+" \xB7 "+ue($d[n.style]),3500)),y.i===4&&a&&!r&&n.alert<=0&&n.lure<=0&&(n.bait={x:y.x,y:y.y},n.lure=3),y.i===9&&y.eye&&r&&(n.alert=4,n.last={x:y.x,y:y.y}),n.timer-=i,n.lure-=i,n.fear-=i,n.alert-=i;let o=r&&Math.cos(Math.atan2(n.x-y.x,n.y-y.y)-y.a)>.81;if(y.i===6&&o){n.hidden=!1,n.timer=Math.max(.35,n.timer);return}if(y.i===5&&y.eye&&r&&(n.lure=1,n.bait=n.home),y.i===8&&y.ink>50&&r&&(n.alert=5,n.last={x:y.x,y:y.y}),y.eye&&(n.style===2||y.mem.length>=8)&&(n.fear=2),(r&&s<(n.style===0?3.7:n.style===1?2:6)+y.ink*.035||a&&n.style===1)&&n.lure<=0&&(n.alert=3,n.last={x:y.x,y:y.y}),n.hidden=n.style===3&&n.alert<=0&&s>3,n.alert>0&&r&&n.fear<=0&&n.lure<=0&&s<1.58&&n.timer<=0&&(n.timer=1.48,y.hp-=ei>0?0:Ht.block&&y.st>10?3:Ue.difficulty===2?26:14,Ht.block&&!ei&&(y.st=Math.max(0,y.st-10)),Je.sound("hurt"),ph("#b0201966"),y.hp<=0)){let d=Dn(y).sites.H;y.x=y.rest?d.x:0,y.y=y.rest?d.y-1.42:0,Wn(y,y.x,y.y)||(y.x=y.y=0),y.hp=85,y.flask=2,Hn(6),mh(),Mt(),Nt("Otra vigilia|Another vigil","Despiertas con tierra entre los dientes. Conservas tus recuerdos.|You wake with dirt between your teeth. You keep your memories.");return}let l=n.lure>0?n.bait:n.alert>0?n.last:n.home;if(n.alert<=0&&n.style===1&&(l={x:n.home.x+Math.sin(y.time)*1.78,y:n.home.y}),!Ks(y,n,l)){let d=[y.open,y.stage,...[n.x,n.y,l.x,l.y].map(u=>Math.round(u/5))].join(":");(n.route!==d||y.time>=n.until)&&(n.route=d,n.until=y.time+.45,n.node=Ll(y,n,l)[0]),l=n.node||n.home}let c=Math.atan2(l.x-n.x,l.y-n.y),h=i*(n.alert>0?y.i===3&&s>3?3.5:y.i===6?2.9:1.82:1.04)*(n.fear>0?-1:1);if(en(n,l)>(n.alert>0?1.1:.35)||n.fear>0){let d={x:n.x,y:n.y};va(y,n,Math.sin(c)*h,Math.cos(c)*h),en(d,n)<.004&&va(y,n,Math.cos(c)*h,-Math.sin(c)*h)}}function Qd(){y.flask&&y.hp<100?(y.flask--,y.hp=Math.min(100,y.hp+48+y.mem.length*2),Je.sound("heal"),Mt()):nt("No puedes beber ahora.|Cannot drink now.")}function sx(i){if(ts>0)return;if(i==="spell"&&y.spell!==0){if(y.st<28)return nt("Falta resistencia|Low stamina");if(y.spell===1)Ui=12;else if(y.spell===3){if(y.hp>=100)return nt("Salud completa|Full health");y.hp=Math.min(100,y.hp+30)}else ei=10;y.st-=28,ts=1,Hn(8),Je.sound("eye"),ph("#2d889846"),nt(Yd[y.spell]);return}let e=i==="spell",t=i==="heavy",n=e?14:(t?31:16)-[0,5,-2,-4][y.weapon];if(y.st<n||(y.st-=n,ts=t?.84:e?1.08:.46,Ht.attack=1,e&&Hn(6),Je.sound(e?"eye":"blade"),!ct))return;let s=en(y,ct),r=Math.atan2(ct.x-y.x,ct.y-y.y)-y.a;Ks(y,y,ct)&&s<(e?8:t?3.3:2.65)&&(e||Math.cos(r)>.39)&&(ct.hp-=e?22:(t?44:23)+[0,-4,9,-12][y.weapon]+y.seals.length,ct.alert=3,ct.last={x:y.x,y:y.y},(e||y.weapon===3)&&(ct.fear=e?2.7:1.75),ct.hit=.32,Je.sound("hurt"),nt(ue(fh[y.i])+"\u3000"+Math.max(0,ct.hp),800),ct.hp<=0&&(y.slain.push(y.i),ct=null,Mt(),Je.sound("low")))}function gh(i){cn&&(i==="use"&&ex(),i==="journal"&&Oi(),i==="map"&&fa(),i==="bag"&&Al(),i==="pause"&&Ws(),i==="hint"&&ch(),i==="heal"&&Qd(),i==="eye"&&(y.eye=!y.eye,y.eye&&Hn(1),Bi(),Je.sound("eye"),nt(y.eye?"Ojo abierto \xB7 La corrupci\xF3n aumenta|Eye open \xB7 Corruption rises":"Ojo cerrado|Eye closed",1350)),i==="dodge"&&y.st>=20&&(y.st-=20,la=.21,Je.sound("blade")),i==="lure"&&ct&&(ct.lure=6,ct.bait={x:y.x+Math.sin(y.a)*6,y:y.y+Math.cos(y.a)*6},Wn(y,ct.bait.x,ct.bait.y,!1)||(ct.bait=ct.home),Je.sound("bell",.8)),["hit","heavy","spell"].includes(i)&&sx(i))}function rx(i){ei=Math.max(0,ei-i),Ui=Math.max(0,Ui-i),y.time+=i,Ml+=i,Sl+=i,ts-=i,la-=i,ct&&(ct.hit=Math.max(0,(ct.hit||0)-i)),Ht.attack=Math.max(0,Ht.attack-i*3),Ht.haunt=Math.max(0,Ht.haunt-i);let e=u=>wn.has(Wt[u]),t=u=>!!bl[u],n=Number(wn.has("ArrowRight"))-Number(wn.has("ArrowLeft")),s=Number(wn.has("ArrowUp"))-Number(wn.has("ArrowDown"));y.a+=(n*1.95+Ni[2]*Ue.pad*.045)*i,y.pitch=si(y.pitch+(s*1.34-Ni[3]*Ue.pad*.033*(Ue.invert?-1:1))*i,-1.34,1.34);let r=e("sneak")||t(6),a=(e("run")||t(5))&&!r&&y.st>3;Ht.block=e("block")||t(4)||wn.has("Mouse2"),Ht.h+=((r?1.04:1.62)-Ht.h)*(1-Math.exp(-i*13));let o=Number(e("forward"))-Number(e("back"))-Ni[1],l=Number(e("right"))-Number(e("left"))+Ni[0];la>0&&!o&&!l&&(o=-1);let c=Math.hypot(o,l),h=i*(la>0?9:r?1.62:a?5.85:3.34)/Math.max(1,c);if(va(y,y,(Math.sin(y.a)*o+Math.cos(y.a)*l)*h,(Math.cos(y.a)*o-Math.sin(y.a)*l)*h),Wn(y,y.x,y.y)||(y.x=y.y=0,y.pitch=y.a=0),c&&Ml>Gd&&(Gd=Ml+(a?.33:r?.79:.51),Je.sound([0,3].includes(y.i)?"soil":"step")),y.st=si(y.st+i*(c&&a?-14:ts<=0?17:0),0,100),y.eye&&Hn(i*(y.mem.length>=5?.28:.48)),y.ink>=90&&Ue.difficulty>0&&(y.hp=Math.max(Math.min(y.hp,15),y.hp-i*.42)),ix(i,a,r),!cn)return;Sl>8&&(Mt(),Sl=0);let d=uh(y,i,c,ct?.alert>0||ts>0||Ht.haunt>0||pa()?.id==="H");if(d){let{kind:u,pan:m}=d;Ht.haunt=u===2?0:u===1?5:3.6,Je.sound(u===2?"raven":u===1?"ghost":y.i===1?"low":"ghost",m),Ue.subs&&nt(u===0?ax[y.i]:u===1?"Una sombra imita tu respiraci\xF3n.|A shadow copies your breathing.":_a(y,y.i)?"Iria llama desde el cuervo.|Iria calls from the raven.":"El cuervo grazna junto a una puerta.|A raven calls by a door.",4e3)}}var ax=["Tu propia voz te llama desde la tumba.|Your voice calls from the grave.","Una cuarta campana, bajo tus pies.|A fourth bell beneath your feet.","Cruje una cadena en el cielo.|A chain creaks in the sky.","Ruedas sobre grava. Luego, un caballo solo.|Wheels on gravel. Then a lone horse.","Cuatro golpes detr\xE1s del muro.|Four knocks behind the wall.","Tu madre pronuncia un nombre equivocado.|Mother calls you by the wrong name.","Se rasga un lienzo en una sala vac\xEDa.|A canvas tears in an empty room.","Los invitados brindan por tu viuda.|The guests raise a toast to your widow.","Las estrellas deletrean IRIA.|The stars spell IRIA.","Respiras. El cielo espera su turno.|You breathe. The sky waits its turn."];function ox(){let i=Array.from(navigator.getGamepads?.()||[]).find(Boolean);if(!i){bl=[],Ni.fill(0);return}Ni=Ni.map((t,n)=>Math.abs(i.axes[n]||0)>.19?i.axes[n]:0);let e=i.buttons.map(t=>t.pressed);e.forEach((t,n)=>{!t||bl[n]||(wl=!0,Je.unlock(),cn?gh(["use","dodge","hit","eye","block","run","sneak","heavy","bag","pause","lure","spell","hint","heal","map","journal"][n]):(n===0&&document.activeElement?.click(),(n===1||n===9)&&(oa=null,hh?.()),(n===12||n===14)&&lh(-1),(n===13||n===15)&&lh(1)))}),bl=e}document.addEventListener("keydown",i=>{if(wl=!1,Je.unlock(),y||Je.play(0),oa){let[e,t]=oa;if(oa=null,i.code!=="Escape"&&!i.code.startsWith("Arrow")&&/^[A-Za-z0-9]{2,18}$/.test(i.code)){let n=Object.keys(Wt).find(s=>Wt[s]===i.code);n&&(Wt[n]=Wt[e]),Wt[e]=i.code,Bi()}Kd(t),i.preventDefault();return}if(!cn){i.code==="Escape"&&(i.preventDefault(),hh?.()),["ArrowDown","ArrowUp"].includes(i.code)&&(lh(i.code==="ArrowDown"?1:-1),i.preventDefault()),!i.repeat&&y&&["journal","bag","map"].includes(ca)&&i.code===Wt[ca]&&pt();return}i.ctrlKey||i.metaKey||i.altKey||(i.preventDefault(),wn.add(i.code),i.repeat||gh(Object.keys(Wt).find(e=>Wt[e]===i.code)))});document.addEventListener("keyup",i=>wn.delete(i.code));document.addEventListener("pointerdown",()=>{Je.unlock(),y||Je.play(0)});Cn.addEventListener("mousedown",i=>{if(cn)if(i.button===2)wn.add("Mouse2");else if(document.pointerLockElement===Cn)gh("hit");else{Cl=!0;try{Cn.requestPointerLock()?.catch(()=>{})}catch{}}});document.addEventListener("mouseup",()=>{Cl=!1,wn.delete("Mouse2")});Cn.addEventListener("webglcontextlost",i=>{i.preventDefault(),cn&&(Mt(),Ws()),nt("Contexto gr\xE1fico perdido|Graphics context lost")});Cn.addEventListener("webglcontextrestored",()=>{Tl?.invalidate(),Gs="",nt("Gr\xE1ficos recuperados|Graphics restored")});Cn.oncontextmenu=i=>i.preventDefault();document.addEventListener("mousemove",i=>{performance.now()>qd&&Math.abs(i.movementX)<220&&Math.abs(i.movementY)<220&&cn&&(Cl||document.pointerLockElement===Cn)&&(y.a+=i.movementX*Ue.sens*45e-6,y.pitch=si(y.pitch-i.movementY*Ue.sens*42e-6*(Ue.invert?-1:1),-1.34,1.34))});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&cn&&!wl&&Ws()});addEventListener("blur",()=>{cn&&Ws()});addEventListener("pagehide",()=>{cn&&Mt()});function ra(){let i=Dn(y),e=ti||ns(y),t=i.sites[e]||i.sites.R,n=pa(),s=[y.i,y.inside,y.open,y.stage,e,Math.round(y.x/5),Math.round(y.y/5)].join(":");ra.routeId!==s&&(ra.routeId=s,ra.points=Ll(y,y,t));let r=ra.points,a=en(y,t)<3?t:r.find(u=>en(u,y)>1.65)||t,o=Math.atan2(a.x-y.x,a.y-y.y)-y.a,l=Math.atan2(Math.sin(o),Math.cos(o)),c=Math.round(en(y,t)),h=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(l*4/Math.PI)+8)%8],d=[e,n?.id,h,c,Math.round(y.a*180/Math.PI),y.stage,Math.ceil(y.hp),Math.round(y.st),Math.floor(y.ink),y.open,y.flask,y.weapon,y.read,y.eye,y.dials.join(),Math.ceil(ei),Math.ceil(Ui),Ue.mini,Ue.tips,Ue.compass,Ue.lang,ks("use"),ca].join(",");if(Gs!==d){Gs=d,rn("north").textContent=Ue.compass?Math.round((y.a*180/Math.PI%360+360)%360)+"\xB0\u3000"+h+"\u3000"+c+" m":"",rn("task").innerHTML=Ue.mini?"":"<small>"+xn(y.i)+" \xB7 "+St(0)+"</small><br>"+At(e)+(Dl(y,e)&&!y.eye?" \xB7 "+ue("Abre el Ojo|Open the Eye"):"")+(y.read&&(!y.open||ti&&"123".includes(ti))?"<br>"+da():"");let u=(m,_)=>'<i><u style="width:'+m+"%;background:"+_+'"></u></i>';rn("meters").innerHTML=Ue.mini?"":u(y.hp,"#e25b49")+u(y.st,"#80c9ab")+u(y.ink,"#c390eb")+ue("Vida |HP ")+Math.ceil(y.hp)+"\u3000"+ue("Corrupci\xF3n |Corruption ")+Math.floor(y.ink)+"<br>"+ue(Zd[y.weapon])+" \xB7 \u271A "+y.flask+(ei||Ui?"<br>"+ue(ei?"\xC9gida|Aegis":"Velo|Veil")+" "+Math.ceil(ei||Ui)+" s":""),rn("prompt").innerHTML=n?"<kbd>"+ks("use")+" / A</kbd>\u3000"+At(n.id):"",rn("tips").textContent=Ue.mini||!Ue.tips?"":!y.read&&y.i===0?ue("WASD \xB7 Mover\u3000 Rat\xF3n / flechas \xB7 Mirar\u3000 E / A \xB7 Interactuar|WASD \xB7 Move\u3000 Mouse / arrows \xB7 Look\u3000 E / A \xB7 Interact"):["eye","hint","journal","map","bag","pause"].map(m=>ks(m)+" "+ue(dh[Object.keys(Wt).indexOf(m)])).join("\u3000")}Tl.frame(y,Ue.still?0:y.time,Ue,ct,t,[y,...r],Ht)}function ef(i){if(ox(),cn){let e=si((i-oh)/1e3,0,.1);oh=i,rx(e),cn&&ra()}requestAnimationFrame(ef)}Bi();Rn();requestAnimationFrame(ef);typeof PORTABLE>"u"&&"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").then(i=>{i.addEventListener("updatefound",()=>{let e=i.installing;e.onstatechange=()=>{e.state==="installed"&&navigator.serviceWorker.controller&&nt("Actualizaci\xF3n lista. Cierra las pesta\xF1as del juego para aplicarla.|Update ready. Close all game tabs to apply.",6e3)}})}).catch(()=>nt("Sin cach\xE9 offline|Offline cache unavailable"));})();
