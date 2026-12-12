(()=>{var Gl=["....+.... ..K+++N.. ..+...+.. ..++Z++..",".....+... ...+++... .K++.+.Z. .+.+++++. .++N.....","....+.... .++N++++. .+..+..+. .K++Z+++. .......+.",".....+... ..++K+... ..+..++Z. .N+....+. ..++++++.","....+.... ....+++K. .Z+++..+. .+..+..+. .+++N+++.","....+.... ..+++..Z. ..+.++++. ..N....+. ..+++K++.","....+.... .K+++++N. .+.....+. .++.Z.++. ..+++++..","....+.... ...N++... .+++.+... .K.++++Z. .+++...+.","....+.... .+Z+++.N. .+...+.+. .+++++++. .....K...","....+.... .++K+N++. .+..+..+. .+..+..+. .+++Z+++."].map(n=>n.split(" ").reverse()),mn=[["El segundo entierro|Second burial","K Zkneel N","Lava el anillo en la copa. Pon la rodilla en tierra ante el aro y sella la fosa con la aguja.|Wash the ring in the cup. Kneel before the hoop and seal the grave with the needle.","Dentro del aro hay una fecha de ma\xF1ana. Iria la borra con el pulgar.|Tomorrow\u2019s date is inside the ring. Iria rubs it out with her thumb."],["Un pulm\xF3n prestado|A borrowed lung","N Kguard N Z","La aguja abre el fuelle. Protege la copa con tu guardia, vuelve a cerrar el fuelle y deja salir el aire por el aro.|The needle opens the bellows. Guard the cup, close the bellows again and vent through the hoop.","Enna se quita la venda. Silba dos notas que antes le hac\xEDan da\xF1o.|Enna unwraps her ribs. She whistles two notes that used to hurt."],["El cuadrante|The sundial","Neast Ksouth Zwest","Desde la aguja mira al amanecer. En la copa busca el sur. En el aro, el ocaso.|Face sunrise at the needle, south at the cup and sunset at the hoop.","La sombra del reloj corre hacia atr\xE1s. Iria vuelve a tener dientes de leche.|The shadow runs backwards. Iria has milk teeth again."],["La posta ciega|The blind relay","Zshut Neye Kshut","Cierra el Ojo para dejar el carro en el aro. \xC1brelo en la aguja para ver las huellas. Ci\xE9rralo al dar de beber al caballo en la copa.|Shut the Eye to leave the cart at the hoop. Open it at the needle to find tracks. Shut it at the cup to water the horse.","Un caballo gris vuelve a casa. La silla a\xFAn est\xE1 caliente.|A grey horse returns home. The saddle is still warm."],["Punto de sombra|Shadow stitch","Neye Zkneel Nshut K","Enhebra la aguja con el Ojo abierto. Arrod\xEDllate ante el aro. Vuelve a la aguja con el Ojo cerrado y lava el hilo en la copa.|Thread the needle with the Eye open. Kneel at the hoop. Return to the needle with the Eye shut and wash the thread in the cup.","El ni\xF1o pisa su sombra. Esta vez gritan los dos.|The boy steps on his shadow. This time both of them scream."],["La otra orilla|The far bank","Kkneel Znorth K N","Recoge sal de rodillas en la copa. Desde el aro mira al norte. Devuelve la sal y paga con la aguja.|Kneel at the cup for salt. Face north at the hoop. Return the salt and pay with the needle.","El barquero me entrega un diente. Conozco la muesca que dej\xF3 la ca\xEDda del columpio.|The ferryman hands me a tooth. I know the chip from the fall off the swing."],["El reverso|The reverse","Zback Keye Nback","Da la espalda al marco redondo para leer la firma. Busca tinta con el Ojo en la copa. Firma de espaldas a la aguja.|Turn your back to the round frame to read the signature. Find ink with the Eye at the cup. Sign with your back to the needle.","La copia se ha ido. Quedan dos clavos y una ventana a nuestra calle.|The copy is gone. Two nails remain and a window onto our street."],["Dos platos|Two plates","K K Nkneel Zguard","Sirve dos veces en la copa. Ag\xE1chate junto a la aguja para llamar a los perros. Haz guardia en el aro.|Serve twice at the cup. Crouch at the needle to call the dogs. Stand guard at the hoop.","Los perros se sientan ante dos sillas vac\xEDas. Alguien les da pan.|The dogs sit by two empty chairs. Someone feeds them bread."],["Firma del cielo|Sky signature","Zup Ndown Kup","Copia el cielo de arriba abajo y de nuevo arriba. Aro, aguja, copa. Mira al cielo o al suelo antes de tocar.|Copy the sky from top to bottom and back up. Hoop, needle, cup. Look skyward or down before touching.","Una estrella se apaga cada vez que Iria levanta la pluma.|A star goes out each time Iria lifts her pen."],["La cinta que falta|The missing ribbon","K N Zeye","Con la voz libre, ata copa, aguja y aro. Con el pasadizo abierto, invierte el orden. Solo el aro exige el Ojo abierto.|With a freed voice bind cup, needle and hoop. With a passage reverse the order. Only the hoop requires the open Eye.","Iria me toma el pulso. Se desata la cinta para que yo le tome el suyo.|Iria feels my pulse. She unties the ribbon so I can feel hers."]],Fh={kneel:"Ag\xE1chate|Crouch",guard:"Mant\xE9n la guardia|Hold guard",eye:"Abre el Ojo|Open the Eye",shut:"Cierra el Ojo|Shut the Eye",north:"Norte \xB7 0\xB0|North \xB7 0\xB0",east:"Este \xB7 90\xB0|East \xB7 90\xB0",south:"Sur \xB7 180\xB0|South \xB7 180\xB0",west:"Oeste \xB7 270\xB0|West \xB7 270\xB0",up:"Mira arriba|Look up",down:"Mira abajo|Look down",back:"Dale la espalda|Turn your back","":"Toca|Touch"},Oh=mn.map(n=>n[1].split(" ")),Sf=[...Oh[9]].reverse();function Hl(n){return n.i===9&&n.houses[9]===5?Sf:Oh[n.i]}function ii(n){return Hl(n)[n.trials[n.i]]}function Bh(n,e,t){let i=ii(n);if(n.houses[n.i]<4||!i||i[0]!==e.id)return!1;let s=n.a;return{"":!0,kneel:t.h<1.26,guard:t.block,eye:n.eye,shut:!n.eye,north:Math.cos(s)>.85,east:Math.sin(s)>.85,south:Math.cos(s)<-.85,west:Math.sin(s)<-.85,up:n.pitch>.5,down:n.pitch<-.5,back:Math.cos(Math.atan2(e.x-n.x,e.y-n.y)-s)<-.7}[i.slice(1)]?(n.trials[n.i]++,!0):!1}var Wl=["....+.... ..+++++.. ..U...V.. ..+++++.. ....W....","...+++... ...+.+... .U++.+.+. .+.+++.V. .++++W++.","....+.... .+++++++. .+..W..+. .V..+..U. .+++++++.","....++... ..++.+... ..U..+++V ..+..+..+ ..+++W+++","..+++.... ..+.+.... ..V.+++U. ..+....+. ..++W+++.","....+.... .U+++++.. .+....+.. .+++..V.. ...W+++..","....+.... .V+++++U. .+..+..+. .+..+..+. .+++W+++.","....+.... ...+++... .+++.+U+. .V.+...+. .++W++++.","....+.... ..+++++.. ..+.+.+.. .U+.+.+V. .+++W+++.","...+++... .+++.+++. .U..W..V. .+..+..+. .+++++++."].map(n=>n.split(" ").reverse()),Ni=[["La casa del sepulturero|The gravedigger\u2019s cottage","El libro registra dos entierros de Aldren. Solo se pag\xF3 un ata\xFAd.|Two burials for Aldren. Only one coffin was paid for.","\xABLa segunda vez enterr\xE9 lo que llevaba al cuello\xBB. El cuervo saca una cadena sin anillo.|\u201CThe second time I buried what he wore around his neck.\u201D The raven draws out a chain without a ring.","\xBFQu\xE9 ocupaba la segunda fosa?|What occupied the second grave?",["Un cuerpo|A body","El anillo|The ring","La cadena|The chain"],1],["Los pulmones del \xF3rgano|The lungs of the organ","El registro de fuelles dice que el \xF3rgano dej\xF3 de respirar al mediod\xEDa.|The bellows log says the organ stopped breathing at noon.","Enna se abre la camisa. Tiene las costillas vendadas. \xABA v\xEDsperas me pidieron un do sostenido\xBB.|Enna opens her shirt. Her ribs are bound. \u201CAt vespers they asked me for a C sharp.\u201D","\xBFDe d\xF3nde vino el aire de la tarde?|Where did the evening air come from?",["De Enna|Enna","Del fuelle|The bellows","Del viento|The wind"],0],["El taller de mediod\xEDa|The noon workshop","En cada turno se entrega una llave. En el gancho de la noche a\xFAn cuelga la suya.|Each shift takes a key. The night key still hangs on its hook.","\xABEl reloj se par\xF3 despu\xE9s del desayuno. A\xFAn no hab\xEDamos servido la sopa de mediod\xEDa\xBB.|\u201CThe clock stopped after breakfast. We had not served the midday soup yet.\u201D","\xBFQu\xE9 turno ten\xEDa la llave al detenerse el reloj?|Which shift held the key when the clock stopped?",["Noche|Night","Tarde|Evening","Ma\xF1ana|Morning"],2],["La posta de los desertores|The deserters\u2019 inn","Los salvoconductos rojos exigen dos caballos. Los grises, uno. Los negros son para los muertos.|Red passes require two horses. Grey passes require one. Black passes are for the dead.","\xABIria se baj\xF3 en marcha. El \xFAnico caballo sigui\xF3 hasta aqu\xED con el carro vac\xEDo\xBB.|\u201CIria jumped off. The only horse kept going and brought the empty cart here.\u201D","\xBFQu\xE9 pase encontr\xF3 el mozo en el carro?|Which pass did the groom find in the cart?",["Rojo|Red","Gris|Grey","Negro|Black"],1],["La sala de suturas|The suture ward","En el inventario, hilo azul para piel, blanco para hueso, negro para sombra.|The inventory lists blue thread for skin, white for bone, black for shadow.","\xABEl chico sali\xF3 andando. Lo que qued\xF3 en la mesa se estir\xF3 cuando acerqu\xE9 el candil\xBB.|\u201CThe boy walked out. What stayed on the table grew longer when I brought the lamp closer.\u201D","\xBFCon qu\xE9 hilo lo vuelvo a unir?|Which thread will join them?",["Negro|Black","Azul|Blue","Blanco|White"],0],["La aduana de sal|Salt customs","En la orilla de los vivos cobran una moneda de cobre. En la otra, un diente.|The living shore collects a copper coin. The other shore takes a tooth.","\xABEl barquero me devolvi\xF3 el cobre. Cuando quise darle las gracias silb\xE9 por el hueco\xBB.|\u201CThe ferryman gave me my copper back. I whistled through the gap when I tried to thank him.\u201D","\xBFEn qu\xE9 orilla desembarc\xF3?|On which shore did she land?",["La de los vivos|The living shore","En ninguna|Neither","La de los muertos|The dead shore"],2],["El cuarto del barniz|The varnish room","Los originales llevan el nombre por detr\xE1s. Las copias lo llevan en el marco.|Originals bear a name on the back. Copies bear it on the frame.","\xABSaqu\xE9 el lienzo del marco. El nombre de mi hermano se qued\xF3 en la pared\xBB.|\u201CI took the canvas out of its frame. My brother\u2019s name stayed on the wall.\u201D","\xBFQu\xE9 se llev\xF3 Iria?|What did Iria take?",["La copia|The copy","El original|The original","El marco|The frame"],0],["La cocina de las viudas|The widows\u2019 kitchen","Hay doce platos. La cocinera aparta siempre dos para los perros.|Twelve plates. The cook always sets two aside for the dogs.","\xABSe fue un invitado antes de la sopa. Todos los dem\xE1s comieron. No sobr\xF3 nada\xBB.|\u201COne guest left before the soup. Everyone else ate. Nothing was left.\u201D","\xBFCu\xE1ntos invitados cenaron si cada uno ten\xEDa un plato?|How many guests ate if each had a plate?",["Diez|Ten","Nueve|Nine","Once|Eleven"],1],["El archivo del cielo|The sky archive","Los astr\xF3nomos firman de derecha a izquierda. En el cristal alguien grab\xF3 AIRI.|Astronomers sign from right to left. Someone carved AIRI into the glass.","\xABLa \xFAltima que subi\xF3 ten\xEDa la misma cicatriz en la ceja que t\xFA, Aldren\xBB.|\u201CThe last one up here had the same scar across her brow as you, Aldren.\u201D","\xBFQui\xE9n dej\xF3 la firma?|Who left the signature?",["Enna","Aldren","Iria"],2],["El dormitorio del sol|The sun\u2019s bedroom","En la cuna de Aldren hay nueve cintas de luto. Falta la d\xE9cima.|Nine mourning ribbons hang from Aldren\u2019s cradle. The tenth is missing.","\xABMi hermano a\xFAn respira\xBB, dice Iria. Lleva la cinta que falta en la mu\xF1eca.|\u201CMy brother still breathes,\u201D says Iria. She wears the missing ribbon around her wrist.","\xBFQu\xE9 muerte se neg\xF3 a registrar?|Which death did she refuse to record?",["La suya|Her own","La d\xE9cima de Aldren|Aldren\u2019s tenth","La del cuervo|The raven\u2019s"],1]];function Ui(n){let e=n.houses[n.i];return e&1?e&2?"W":"V":"U"}function Xl(n,e,t){let i=n.i,s=n.houses[i];return s>=4?"closed":e==="U"||e==="V"?(n.houses[i]|=e==="U"?1:2,"found"):s!==3||e!=="W"?"missing":t===Ni[i][5]?"solved":"retry"}function kh(n,e){return n.houses[n.i]!==3||![4,5].includes(e)?!1:(n.houses[n.i]=e,e===4?n.ink=Math.max(0,n.ink-12):n.flask=Math.min(5,n.flask+1),!0)}var zh=["El cuervo abre el pico. El anillo tiene la marca de dos dientes de leche. \xABTu hermana me ense\xF1\xF3 a decir tu nombre antes de aprender a decir el suyo\xBB.|The raven opens its beak. Two milk teeth have scored the ring. \u201CYour sister taught me your name before she learnt her own.\u201D","\xABCuenta los golpes\xBB. Tres. Bajo el bronce, una ni\xF1a da el cuarto con una cuchara.|\u201CCount the strokes.\u201D Three. Beneath the bronze a girl strikes the fourth with a spoon.","Una mano diminuta ha a\xF1adido un diente de cera al engranaje. El cielo se detiene justo a la hora de cenar.|A tiny hand has added a wax tooth to the gear. Heaven stops exactly at supper time.","En la rodada queda un zapato de ni\xF1a. Dentro hay una nota. \xABHe seguido a mi hermano. No mand\xE9is el coche\xBB.|A child\u2019s shoe lies in the wheel rut. A note inside reads \u201CI followed my brother. Don\u2019t send the coach.\u201D","Cuatro golpes. Iria y yo us\xE1bamos esa contrase\xF1a cuando padre cerraba la despensa. A\xFAn recuerdo la respuesta. Dos ara\xF1azos.|Four knocks. Iria and I used that password when Father locked the pantry. I still remember the reply. Two scratches.","Mi madre ha bordado dos nombres en una sola mortaja. El m\xEDo se descose tirando de un hilo rojo.|Mother embroidered two names on one shroud. Mine comes loose with a tug of red thread.","En el reverso del lienzo hay nueve bocetos de mi cara. En cada uno, Iria parece un a\xF1o mayor.|Nine sketches of my face cover the back of the canvas. In each, Iria looks a year older.","La silla de Iria sigue caliente. Bajo el plato encuentro la cuenta. Nueve a\xF1os por un hermano.|Iria\u2019s chair is still warm. Under her plate I find the bill. Nine years for one brother.","\xAB\xBFCu\xE1ntos a\xF1os ten\xEDa Iria cuando te fuiste?\xBB. El cuervo espera. Por primera vez no sabe la respuesta.|\u201CHow old was Iria when you left?\u201D The raven waits. For the first time it does not know the answer."],Ia=(n,e)=>n.mem.includes(e+1)&&!n.atlas.echoes.includes(e),rr=n=>[0,...n.mem.length>=2?[1]:[],...n.mem.length>=4?[2]:[],...n.atlas.echoes.length?[3]:[]];function ql(){let n=0,e=0,t=0,i=-1;return(s,r,a,o,l=!1)=>{if(o||s.inside||!s.read||s.beat){n=0;return}t+=((l?1.6:+!!a)-t)*Math.min(1,r/5),n+=r;let c=(e?47:19)+s.i%3*3+t*6+(s.hp<45?20:0)+(s.houses[s.i]===4?8:0)-s.ink*.08;if(e>=3||n<c)return;let h=s.haunts.includes(s.i)?s.eye||s.ink>=50||s.houses[s.i]===5?1:2:0;return i===h&&(h=h===1?2:1),h||s.haunts.push(s.i),i=h,n=0,e++,{kind:h,pan:(e+s.i)%2?.78:-.78}}}var Vh=["Luna \xB7 grave|Moon \xB7 low","Espina \xB7 media|Thorn \xB7 middle","Corona \xB7 aguda|Crown \xB7 high"],Cn=[["El nido de los exp\xF3sitos|Nest of the foundlings","132","Los huevos llevan fechas de entierro. Uno acaba de abrirse.|Burial dates mark the eggs. One has just hatched."],["La capilla del eco|Chapel of echoes","321","Enna cuenta dieciocho respiraciones. Por primera vez la \xFAltima llega a tiempo.|Enna counts eighteen breaths. For once the last is on time."],["El meridiano roto|Broken meridian","2132","La aguja se\xF1ala una ciudad en la cara interior del sol.|The needle points to a city inside the sun."],["El paso de los desertores|Deserters\u2019 pass","3121","Al fondo de la garganta los caballos vuelven solos. Ninguno lleva silla.|The horses return alone through the gorge. All are bareback."],["La c\xE1mara del pulso|Pulse chamber","1213","Entre dos latidos oyes a Iria decir que a\xFAn tiene las manos limpias.|Between heartbeats Iria says her hands are still clean."],["El arrecife de voces|Reef of voices","23123","Entierras una concha. Al otro lado del agua alguien deja de llorar.|You bury a shell. Across the water someone stops crying."],["El taller sellado|Sealed atelier","32123","La pintura fresca en tus dedos tiene el color de la cocina de tu infancia.|The wet paint on your fingers is the colour of your childhood kitchen."],["El palco vac\xEDo|Empty box","11322","El apuntador levanta la cabeza. Ha estado leyendo tus labios toda la noche.|The prompter looks up. He has been reading your lips all night."],["La \xF3rbita perdida|Lost orbit","231132","Una estrella cae hacia arriba. Su estela dibuja una llave.|A star falls upward. Its wake traces a key."],["El d\xE9cimo asiento|Tenth seat","312213","Una silla peque\xF1a espera junto al trono. En el respaldo hay marcas de dientes de leche.|A small chair waits beside the throne. Baby teeth have marked its back."]];function Gh(n,e){let t=Cn[n.i][1];return n.songs.includes(n.i)?"done":t[n.beat]!==e?(n.beat=0,"miss"):++n.beat<t.length?"again":(n.beat=0,n.songs.push(n.i),n.ink=Math.max(0,n.ink-10),n.flask=Math.min(5,n.flask+1),"won")}var gn=5,Tf="RACDHLTBXP123UVWKNZ",qh=["....@.... ...++H... .A.+R+... .+.+++... .+++.+..T ..L..++++ ...C.+... ...+++D.. ....+....","....@.... ..++R++.. ..+.H.+.. ..A+++D.. ..+.+++.. .L++++++. ..+.+.+.. ..++C++.. ....+....","....@.... ....R.... .T+++++H. ..+...+.. ..C...A.. ..+...+.. ..++D++.. ....+..L. ....++++.","....@.... ..++R+... ..+..+.L. .+A..+.+. .++..H++. ..+...+.. ..+++.+.. ....C+++D ....+....","....@.... ...+R+... ...+.+... .A++.++D. .+..H..+. .+++++++. ...+.+... .L++C++T. ....+....","....@.... ....R.... .C+++.... ...++++L. .....+... ..A..++H. ..+...+.. ..++++D.. ....+....","....@.... ..++R++.. ..+...+.. ..++H++.. ..+.A.+.. .L+++++T. ..+.+.+.. ..C+++D.. ....+....","....@.... ...+R+... .+++++++. .+..H..+. .D.+++.C. .+..A..+. .+++++++. ...+.+.L. ...+++...","....@.... .+++R+++. .+..+..+. .A..H..D. .+..+..+. .+++C+++. .L..+..T. ....+.... ....+....","....@.... ....R.... ...+++... ..++H++.. .A+++++C. ..+++++.. ...+.+... ..L+D++.. ....+...."];function Yh(n,e=!1){let t=(e?"....@.... ....R.... ....+.... ....H.... ..++A++.. ..+...+.. .+D..+C+. ..+++++.. ....+....":qh[n]).split(" ");if(!e){let[o,l]=[[-15,20],[15,25],[-10,30],[15,15],[-15,20],[-10,35],[10,20],[-15,30],[15,20],[10,35]][n],c=t[l/gn],h=o/gn+4;t[l/gn]=c.slice(0,h)+"P"+c.slice(h+1)}if(t.push("....G....","...+++...","...+B+...","...+++...","....X...."),!e){let o=[["1+++++++2",".+.+++.+.",".3.+++..."],[".1.+++..3",".+++B++++","...+++.2."],[".1+++++2.",".+.+++.+.",".+.++++3."],["1+.+++++3",".+.+++...",".2++++..."],["...+++++1","2+++B+..+","...+++++3"],["1+++++..2","...+++..+","...++++3+"],[".2++++...","...+++...","1+++++++3"],["3+.+++.+1",".+.+++.+.",".+2+++++."],["..1+++++2","...+++..+","...+++++3"],[".1+++++2.",".+.+++.+.",".++++++3."]][n];for(let l=0;l<3;l++)t[10+l]=l===1?o[l].slice(0,4)+"B"+o[l].slice(5):o[l]}let i=e?0:Wl[n].length+Gl[n].length;e||t.unshift(...Gl[n],...Wl[n]);let s={},r=[];return t.forEach((o,l)=>[...o].forEach((c,h)=>{if(c!=="."){let p={x:(h-4)*gn,y:(l-i)*gn,id:c};r.push(p),c!=="+"&&(s[c]=p)}})),{offset:i,rows:t,sites:s,tiles:r,has:(o,l)=>{let c=t[Math.round(l/gn)+i]?.[Math.round(o/gn)+4];return!!c&&c!=="."}}}var wf=qh.map((n,e)=>Yh(e)),Ef=Yh(6,!0),_n=n=>n.inside?Ef:wf[n.i],Rn=(n,e,t)=>Math.min(t,Math.max(n,e)),Ht=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),si=n=>n<0?Rn((-n-27.5)*.6,0,3):Rn((n-42.5)*.4,0,2);function ar(){return{v:3,trials:Array(10).fill(0),houses:Array(10).fill(0),atlas:{version:1,rooms:{},echoes:[]},songs:[],beat:0,i:0,x:0,y:0,a:0,pitch:0,hp:100,st:100,ink:0,flask:3,eye:!1,inside:!1,read:!1,open:!1,stage:0,dials:[0,0,0],mem:[],spell:0,haunts:[],letters:[],debts:[0,0,0,0,0],seals:[],votes:[],seen:[],slain:[],rest:!1,time:0,weapon:0}}var Hh=n=>[...new Set(n)],Zh=["read","open","stage","dials","rest","beat"];function Wh(n){return Object.fromEntries(Zh.map(e=>[e,e==="dials"?[...n.dials]:n[e]]))}function Af(n){return{open:!0,read:!0,stage:gi[n]?.length||0,rest:!1,beat:0,dials:n===2?[2,1,3]:[4,7,8].includes(n)?[1,1,1]:[0,0,0]}}var lr=n=>Math.max(n.i,...Object.keys(n.atlas.rooms).map(Number));function Yl(n,e){return n.inside||!Number.isInteger(e)||e<0||e>lr(n)||e===n.i?null:jh(n,e,n.atlas.rooms[e]||Af(e))}function jh(n,e,t){let i={...n.atlas.rooms,[n.i]:Wh(n)};return delete i[e],{...n,...Wh(t),atlas:{...n.atlas,rooms:i},i:e,x:0,y:0,a:0,pitch:0,inside:!1,eye:!1}}function Jh(n){return n.i>=9||n.votes.length<=n.i?null:Yl(n,n.i+1)||jh({...n,flask:Math.max(n.flask,2),hp:Math.max(65,n.hp)},n.i+1,ar())}function Wn(n,e,t,i=!0){let s=_n(n);if(!Number.isFinite(e+t)||!n.open&&t>44.3||n.i===1&&n.stage===1&&Math.abs(e)<2.55&&Math.abs(t-22.5)<.46)return!1;for(let r of[-.36,.36])for(let a of[-.36,.36])if(!s.has(e+r,t+a))return!1;if(i){for(let r of Object.values(s.sites))if(Tf.includes(r.id)&&Math.hypot(r.x-e,r.y-t)<(r.id==="B"?1.24:.76))return!1}return!0}function Pa(n,e,t,i){let s=Math.ceil(Math.hypot(t,i)/.18);if(!(s>200||!Number.isFinite(s)))for(let r=0;r<s;r++)Wn(n,e.x+t/s,e.y)&&(e.x+=t/s),Wn(n,e.x,e.y+i/s)&&(e.y+=i/s)}function cr(n,e,t){let i=Math.ceil(Ht(e,t)*3);for(let s=1;s<i;s++)if(!Wn(n,e.x+(t.x-e.x)*s/i,e.y+(t.y-e.y)*s/i,!1))return!1;return!0}function Zl(n,e,t){let i=_n(n),s=l=>[Math.round(l.x/gn),Math.round(l.y/gn)],r=String(s(t)),a=[[...s(e),[]]],o=new Set;for(;a.length;){let[l,c,h]=a.shift(),p=l+","+c;if(!o.has(p)){if(p===r)return[...h,t];o.add(p);for(let[u,f]of[[1,0],[0,1],[-1,0],[0,-1]]){let y=(l+u)*gn,C=(c+f)*gn;Wn(n,y,C,!1)&&Wn(n,y-u*gn/2,C-f*gn/2,!1)&&a.push([l+u,c+f,[...h,{x:y,y:C}]])}}}return[t]}var gi=["ACD","DAC","","ACD","","DAC","ACDA","","","ACD"];function ms(n){return n.read?n.open?n.votes.length>n.i?"X":"B":gi[n.i]?gi[n.i][n.stage]:n.i===2?"ACD"[n.dials.findIndex((e,t)=>e!==[2,1,3][t])]:n.i===8?"ACD"[[0,2,1].find(e=>!n.dials[e])===2?1:n.dials[0]?2:0]:"ACD"[n.dials.indexOf(0)]||"C":"R"}var jl=(n,e)=>n.i===0&&e==="A"||n.i===5&&e==="A"||n.i===9&&e==="D",Cf=[[1,0,2],[2,1,0],[0,2,1]],Jl=[[["Hablar|Speak","Callar|Remain silent","Cantar|Sing"],["Reflejo|Reflection","Sangre|Blood","Vino|Wine"],["Vela","Enna","Iria"]],[["Azul|Blue","Verde|Green","Rojo|Red"],["Cuervo|Raven","Ciervo|Stag","Lobo|Wolf"],["Paso rojo|Red pass","Paso verde|Green pass","Paso azul|Blue pass"]],[["Enna","Mael","Vela"]]];function Kh(n,e,t=-1){let i="ACD".indexOf(e),s=n.i;if(!n.read||n.open||i<0)return"wait";if(jl(n,e)&&!n.eye)return"eye";if(s===2)n.dials[i]=(n.dials[i]+1)%4,n.open=n.dials.join("")==="213";else if(s===8){for(let r of[[0,1],[1,2],[1]][i])n.dials[r]^=1;n.open=n.dials.every(Boolean)}else if(s===4){if(t!==Cf[0][i])return"wrong";n.dials[i]=1,n.open=n.dials.every(Boolean)}else if(s===7){if(n.dials[i]=1,n.dials.every(Boolean)){if(t===-1)return"accuse";if(t!==1)return"wrong";n.open=!0}}else{if(s===6&&n.inside&&e==="D"&&n.stage===1)return n.dials[2]=1,"ok";if(gi[s][n.stage]!==e)return s===1&&(n.stage=e==="D"?1:0),"wrong";if(s===3&&i===2&&t!==0)return"wrong";s===6&&e==="A"&&(n.inside=!n.inside,n.x=0,n.y=18.6,n.a=n.inside?0:Math.PI),n.stage++,s===6&&n.stage===2&&n.dials[2]&&(n.stage=3),n.open=n.stage===gi[s].length}return n.open?"open":"ok"}function $h(n){let e=n.votes.filter(t=>t===0).length;return[e<=4,e>=4,e<=3&&n.seals.length>=2,n.ink>=55||e===0,e>=6&&n.seals.length===5&&n.mem.length===10].flatMap((t,i)=>t?[i]:[])}function or(n){if(n?.v===3&&!("songs"in n)&&!("beat"in n)&&(n.songs=[],n.beat=0),n?.v===3&&!("atlas"in n)&&(n.atlas=ar().atlas),n?.v===3&&!("trials"in n)&&(n.trials=Array(10).fill(0)),n?.v===3&&!("houses"in n)&&(n.houses=Array(10).fill(0)),!n||n.v!==3||Object.keys(n).sort().join()!==Object.keys(ar()).sort().join())return!1;let e=n.atlas;if(e?.version!==1||!e.rooms||typeof e.rooms!="object"||Array.isArray(e.rooms)||!Array.isArray(e.echoes)||Object.keys(e).length!==3)return!1;let t=Object.keys(e.rooms);if(t.some(r=>!/^\d$/.test(r)||+r===n.i)||!Number.isInteger(n.i))return!1;let i=lr(n);if(!Array.isArray(n.houses)||n.houses.length!==10||!Array.isArray(n.trials)||n.trials.length!==10||n.trials.some((r,a)=>!Number.isInteger(r)||r<0||r>mn[a][1].split(" ").length||r&&n.houses[a]<4)||n.houses.some((r,a)=>!Number.isInteger(r)||r<0||r>5||a>i&&r)||e.echoes.length>9||Hh(e.echoes).length!==e.echoes.length||e.echoes.some(r=>!Number.isInteger(r)||r<0||r>=i||!Array.isArray(n.mem)||!n.mem.includes(r+1))||n.i<i&&!n.open)return!1;for(let r of t){let a=e.rooms[r];if(!a||Object.keys(a).sort().join()!==[...Zh].sort().join()||+r<i&&!a.open||!Xh({...a,i:+r,inside:!1},n.songs))return!1}let s=(r,a)=>Number.isInteger(r)&&r>=0&&r<=a;if(!s(n.i,9)||!Array.isArray(n.songs)||n.songs.length>10||new Set(n.songs).size!==n.songs.length||n.songs.some(r=>!s(r,i))||!s(n.beat,Cn[n.i][1].length-1)||n.beat&&(!n.open||n.songs.includes(n.i))||!s(n.i,9)||!s(n.stage,4)||!s(n.weapon,3)||n.weapon===3&&!n.songs.length||!s(n.flask,5))return!1;for(let r of["eye","inside","read","open","rest"])if(typeof n[r]!="boolean")return!1;for(let r of["hp","ink","st","time","a","pitch","x","y"])if(!Number.isFinite(n[r])||Math.abs(n[r])>1e8)return!1;if(n.hp<=0||n.hp>100||n.ink<0||n.ink>100||n.st<0||n.st>100||n.time<0||Math.abs(n.pitch)>1.4)return!1;for(let r of["mem","haunts","letters","seals","seen","slain","votes","dials","debts"]){let a=n[r];if(!Array.isArray(a)||a.length>10||!a.every(o=>s(o,r==="votes"?1:r==="dials"?3:r==="debts"?2:i))||!["votes","dials","debts"].includes(r)&&Hh(a).length!==a.length)return!1}return!rr(n).includes(n.spell)||n.debts.length!==5||n.debts.some((r,a)=>r&&(!n.letters.includes(2*a)||!n.letters.includes(2*a+1)))||n.seals.some(r=>r%2)||n.dials.length!==3||n.votes.length<i||n.votes.length>i+Number((n.i===i?n:n.atlas.rooms[i]).open&&i<9)?!1:Xh(n,n.songs)&&Wn(n,n.x,n.y)&&!!ms(n)}function Xh(n,e){return!(!Array.isArray(e)||!Array.isArray(n.dials)||n.dials.length!==3||n.dials.some(t=>!Number.isInteger(t)||t<0||t>3)||!Number.isInteger(n.stage)||n.stage<0||n.stage>(gi[n.i]?.length||0)||!Number.isInteger(n.beat)||n.beat<0||n.beat>=Cn[n.i][1].length||n.beat&&(!n.open||e.includes(n.i))||["read","open","rest"].some(t=>typeof n[t]!="boolean")||n.open&&!n.read||n.inside!==(n.i===6&&n.stage>0&&n.stage<4)||gi[n.i]&&n.open!==(n.stage===gi[n.i].length)||n.i===7&&n.open&&!n.dials.every(Boolean)||!gi[n.i]&&n.stage!==0||n.i===2&&n.open!==(n.dials.join("")==="213")||[4,7,8].includes(n.i)&&(n.dials.some(t=>t>1)||n.i!==7&&n.open!==n.dials.every(Boolean)))}function Qh(n){let e=s=>"tle404-v3-"+s;function t(s){for(let r of[e(s),e(s)+".bak"])try{let a=JSON.parse(n.getItem(r));if(or(a))return a}catch{}return null}function i(s,r){if(!or(r))return!1;try{let a=t(s);return a&&n.setItem(e(s)+".bak",JSON.stringify(a)),n.setItem(e(s),JSON.stringify(r)),!0}catch{return!1}}return{read:t,write:i}}var Xn=[["El Bosque de los Cuervos|The Raven Wood","El Rey de los Cuervos|The Raven King","Has muerto nueve veces. Esta es la \xFAltima. Me pediste que te despertase cuando la tierra escupiera tu anillo. Lo tengo debajo de la lengua.|You have died nine times. This is the last. You asked me to wake you when the soil spat out your ring. It is under my tongue.","Abre el Ojo junto a la l\xE1pida. Lee la ra\xEDz y llama al bronce. La cuerda est\xE1 enterrada en la tumba vac\xEDa.|Open the Eye at the headstone. Read the root and call the bronze. Its rope is buried in the empty grave.","La losa lleva mi nombre. Alguien ha tachado la fecha de mi muerte nueve veces. Reconozco la letra de mi hermana Iria.|My name is on the slab. Someone has crossed out the date of my death nine times. I know my sister Iria\u2019s hand.","Los p\xE1jaros aprenden de los ahorcados la voz de los hombres. \xBFA qui\xE9n entrego la tuya?|Birds learn human speech from the hanged. Who shall have your voice?","A los que a\xFAn no hablan|Those who cannot yet speak","Al que lleva mi anillo|The bearer of my ring","L\xE1pida de Aldren|Aldren\u2019s headstone","Ra\xEDz de plata|Silver root","Campana sepultada|Buried bell"],["La Catedral de los Millones|Cathedral of Millions","El Obispo de Hueso|The Bishop of Bone","Sor Enna, Custodios del Firmamento. \xABNo pises la nave central al tercer toque. Ayer se trag\xF3 a los ni\xF1os del coro. Hoy han cantado desde abajo\xBB.|Sister Enna, Keepers of the Firmament. \u201CStay out of the nave on the third toll. It swallowed the choirboys yesterday. Today they sang from below.\u201D","Oficio f\xFAnebre. Primero el bronce grave, despu\xE9s el agudo y por \xFAltimo el mediano. Las rejas obedecen al comp\xE1s.|Burial office. Toll the low bell, then the high one, finally the middle one. The grilles follow the beat.","Iria afina cada campana con un diente de leche. Las que no llevan diente repiten la \xFAltima palabra del difunto.|Iria tunes each bell with a baby tooth. Those without a tooth repeat the last word of the dead.","Tenemos sitio para otro cr\xE1neo. Con el tuyo podr\xEDamos devolver a los ni\xF1os. O podr\xEDas llevarte su canto.|Room for one more skull. Yours would buy the children back. Or you could take their song.","Prestar mi voz al coro|Lend my voice to the choir","Exigir el diezmo|Claim the tithe","Aguda|High bell","Mediana|Middle bell","Grave|Low bell"],["El Santuario del Sol Negro|Shrine of the Black Sun","El Guardi\xE1n del Sol Cautivo|Keeper of the Captive Sun","Vela, Peregrinos del Sol Negro. \xABSi el sol est\xE1 quieto, \xBFpor qu\xE9 a mediod\xEDa hay que tensar las cadenas?\xBB|Vela, Pilgrims of the Black Sun. \u201CIf the sun stands still, why must we tighten the chains at noon?\u201D","Gira los discos hasta que la luna marque dos, el sol uno y la corona tres. Cada giro suma una muesca de cuatro.|Turn the dials until the moon shows two, the sun one and the crown three. Each turn adds one notch out of four.","En la lente hay una huella por la cara que da al vac\xEDo. Mi mano encaja en ella desde este lado.|There is a print on the side of the lens facing the void. My hand fits it from this side.","\xBFVes ese hilo de luz? Ayer era un r\xEDo. Puedo darlo a los sembradores o hacerte una corona.|See that thread of light? Yesterday it was a river. I can give it to the farmers or make you a crown.","Encender las terrazas|Light the terraces","Ce\xF1irme la corona|Wear the crown","Luna|Moon","Sol|Sun","Corona|Crown"],["El Reino Carmes\xED|The Crimson Kingdom","El Caballero del \xDAltimo Reino|Knight of the Last Kingdom","Mael, desertor. \xABLa caravana no lleg\xF3 al puerto. Encontr\xE9 sus ruedas en la torre. Ol\xEDan a pan caliente\xBB.|Mael, deserter. \u201CThe caravan never reached the pass. I found its wheels in the tower. They smelled of warm bread.\u201D","Busca el manifiesto en el carro. Contrasta el sello con el del peaje. Desde la torre se\xF1ala el paso aut\xE9ntico.|Find the waybill in the cart. Compare the seal at the toll. From the tower signal the true pass.","La \xFAltima orden de marcha la firm\xE9 yo. Mand\xE9 a los carros vac\xEDos hacia la luz para que algo los siguiera.|I signed the last marching order. I sent empty carts towards the light so something would follow them.","Hay gente en el pr\xF3ximo convoy. Si enciendes el farol, tal vez lo que espera arriba se conforme con los caballos.|People ride the next convoy. Light the lantern and perhaps the thing above will settle for the horses.","Guiarlos por la sombra|Guide them through shadow","Ofrecer el convoy|Offer the convoy","Carro del diezmo|Tithe cart","Peaje|Tollhouse","Torre de se\xF1ales|Signal tower"],["Las Puertas de la Carne|Gates of Flesh","La Puerta Hambrienta|The Hungry Door","Enna me reconoce por la cicatriz que tengo dentro de la boca. No recuerdo hab\xE9rsela ense\xF1ado.|Enna recognises me by the scar inside my mouth. I cannot remember showing her.","Ofrece silencio al o\xEDdo, enga\xF1a al ojo con su propio reflejo y da a la boca el nombre de quien fundi\xF3 el bronce.|Offer silence to the ear, fool the eye with its reflection and give the mouth the name of the bell founder.","De peque\xF1os jug\xE1bamos a llamar a las paredes. Iria daba tres golpes. Desde dentro siempre contestaban cuatro.|As children we would knock on the walls. Iria tapped three times. From inside there were always four replies.","Ac\xE9rcate. Quiero morder una palabra que no hayas dicho nunca. \xABPerd\xF3n\xBB todav\xEDa est\xE1 entera.|Closer. I want to bite into a word you have never spoken. \u201CForgive\u201D is still whole.","Pedir perd\xF3n a Iria|Ask Iria for forgiveness","Arrancarle la lengua|Tear out its tongue","O\xEDdo|Ear","Pupila|Pupil","Boca|Mouth"],["El Oc\xE9ano de las Almas|Ocean of Souls","El Coro de los Muertos|Choir of the Dead","Vela camina sobre el agua. \xABMi madre muri\xF3 antes de aprender mi nombre. Ahora lo grita desde cada ola\xBB.|Vela walks on water. \u201CMother died before she learned my name. Now she screams it from every wave.\u201D","Reconstruye la noche al rev\xE9s. Recoge la ceniza, despu\xE9s la llama, al fin la cuna. La llama solo existe bajo el Ojo.|Rebuild the night backwards. Gather the ash, then the flame, finally the cradle. The flame exists only under the Eye.","Me despierto en un molde con forma de hombre. Tengo treinta a\xF1os y todav\xEDa llevo el cord\xF3n atado al ombligo.|I wake in a mould shaped like a man. I am thirty and the cord is still tied to my navel.","Podemos cantar todas tus vidas a la vez. A cambio tendr\xE1s que escucharnos tambi\xE9n cuando duermas.|We can sing all your lives at once. In return you must hear us even in sleep.","Abrir el cauce|Open the channel","Guardar una sola vida|Keep a single life","Llama|Flame","Cuna|Cradle","Ceniza|Ash"],["La Galer\xEDa de los Ausentes|Gallery of the Absent","El Pintor de los Ausentes|Painter of the Absent","La condesa ha cubierto los espejos. En el inventario de la casa figuro como un \xF3leo de dimensiones variables.|The countess has covered the mirrors. The house inventory lists me as an oil of variable dimensions.","Entra en el lienzo central. Dentro de la pintura recoge las dos manos. Vuelve por el mismo marco.|Enter the central canvas. Collect both hands inside the painting. Return through the same frame.","Debajo de mi rostro aparecen nueve capas de barniz. En el fondo, Iria me pinta con los ojos abiertos.|Under my face lie nine layers of varnish. At the bottom Iria paints me with my eyes open.","La habitaci\xF3n que has visto cabe en un dedal. Dentro viven mis hijos. \xBFLos sacar\xEDas sabiendo cu\xE1nto envejecen aqu\xED?|The room you saw fits inside a thimble. My children live there. Would you take them out knowing how fast they age here?","Abrir las ventanas|Open the windows","Conservar el cuadro|Preserve the picture","Lienzo del umbral|Threshold canvas","Mano zurda|Left hand","Mano diestra|Right hand"],["La Corte de los Mil Rostros|Court of a Thousand Faces","El Noble de las Mil Almas|Noble of a Thousand Souls","La Corte de los Rostros brinda por el rey. Hay una copa frente a cada invitado y nueve delante de m\xED.|The Court of Faces toasts the king. Each guest has a goblet. I have nine.","El impostor miente sobre su sombra. Escucha a los tres. Recuerda qu\xE9 les falta a los nacidos despu\xE9s del eclipse.|The impostor lies about a shadow. Hear all three. Remember what those born after the eclipse lack.","La reina madre compr\xF3 las sombras de los reci\xE9n nacidos. Sus cuentas llevan el sello de los Custodios.|The queen mother bought the shadows of newborns. Her accounts bear the seal of the Keepers.","Puedes leer el libro mayor en voz alta. Pero busca tu apellido en la columna de beneficiarios antes de hacerlo.|You may read the ledger aloud. But look for your family among the beneficiaries first.","Leer todos los nombres|Read all the names","Quemar las cuentas|Burn the accounts","Enna","Mael","Vela"],["El Coraz\xF3n del Firmamento|Heart of the Firmament","El Devorador de Estrellas|Star Eater","La luz se filtra entre dos labios enormes. Por fin entiendo por qu\xE9 todas las plegarias acaban con la boca cerrada.|Light leaks between two enormous lips. At last I understand why every prayer ends with the mouth closed.","Enciende las tres estrellas. La primera invierte I y II, la segunda II y III, la tercera solo II. Si te pierdes, repite un gesto para deshacerlo.|Light all three stars. The first flips I and II, the second II and III, the third only II. Repeat any gesture to undo it.","El eclipse es una prisi\xF3n. Nuestra noche sostiene una pausa en la pronunciaci\xF3n del nombre del mundo.|The eclipse is a prison. Our night sustains a pause in the speaking of the world\u2019s name.","Termina mi palabra y nunca m\xE1s tendr\xE1s que pensar a solas. Tu hermana dej\xF3 de escuchar justo a tiempo.|Finish my word and you will never think alone again. Your sister stopped listening just in time.","Sostener la pausa|Hold the pause","Aprender la s\xEDlaba|Learn the syllable","Aguja I|Needle I","Aguja II|Needle II","Aguja III|Needle III"],["El Trono del Dios sin Rostro|Throne of the Faceless God","El Dios que Nunca Naci\xF3|The God Never Born","El cuervo abre el pico y oigo mi primera voz. \xABYo fui el hombre que acept\xF3 morir. A ninguno de vosotros se os pregunt\xF3\xBB.|The raven opens its beak and I hear my first voice. \u201CI was the man who agreed to die. None of you were asked.\u201D","Devuelve al metal el cuerpo, al ave la voz y a tu hermana la pregunta. Abre el Ojo ante su silla.|Return the body to metal, the voice to the bird and the question to your sister. Open the Eye at her chair.","En el reverso de la carta de Iria hay una respuesta escrita por diez manos distintas. Todas dicen que s\xED.|On the back of Iria\u2019s letter is an answer in ten different hands. All of them say yes.","Mis nueve cerraduras son nueve cad\xE1veres m\xEDos. Me espera un molde caliente. Del otro lado del sol alguien contiene el aliento.|My nine locks are nine corpses of my own. A warm mould awaits. Beyond the sun someone holds their breath.","","","Molde de bronce|Bronze mould","Percha|Perch","Silla de Iria|Iria\u2019s chair"]],La=[["El amanecer imposible|The Impossible Dawn","Rompes el \xFAltimo molde. Vhaldris ve el trigo amarillo por primera vez en 317 a\xF1os. A la hora de la siega, cada espiga abre la boca y pronuncia el nombre del hombre que viene a cortarla. En el campo no queda nadie para o\xEDr la \xFAltima s\xEDlaba.|You break the last mould. Vhaldris sees yellow wheat for the first time in 317 years. At harvest each ear opens its mouth and speaks the name of its reaper. No one is left in the field to hear the final syllable."],["La noche eterna|The Eternal Night","Te tumbas en el bronce. Enna abre la escuela y ense\xF1a a los ni\xF1os a reconocer las estaciones por el tacto de la lluvia. Una ma\xF1ana sin sol, un muchacho de tu misma edad llama a su puerta. Tiene barro en la boca.|You lie down in bronze. Enna opens a school and teaches the children to tell the seasons by the touch of rain. One sunless morning a boy your age knocks at her door. There is earth in his mouth."],["El nuevo dios|The New God","Subes al cielo con las voces que guardaste. Desde tan alto puedes escuchar cada plegaria. Al cabo de un siglo respondes a la primera. Abajo, un pueblo entero se arrodilla al o\xEDr el trueno decir \xABmadre\xBB.|You rise with the voices you kept. From this high you hear every prayer. After a century you answer the first. Far below, a village kneels as thunder says \u201Cmother\u201D."],["El mundo sin nombre|The Nameless World","Borras la palabra antes de que termine. Las fronteras se deshacen. El mar atraviesa a los hombres sin ahogarlos. Algo que una vez fue tu hermana se posa en tu hombro. Durante un instante recuerdas c\xF3mo llamarla.|You erase the word before it ends. Boundaries dissolve. The sea passes through men without drowning them. Something that was once your sister alights on your shoulder. For an instant you remember what to call her."],["El d\xE9cimo recuerdo|The Tenth Memory","Colocas los cinco testigos en la mesa y lees las diez firmas. Por primera vez la carga se reparte entre quienes la eligieron. Basta un segundo de silencio al d\xEDa. Iria abre la ventana. El cuervo intenta decir tu nombre. Solo sabe graznar.|You set five witnesses on the table and read the ten signatures. For the first time the burden is shared by those who chose it. One second of silence a day is enough. Iria opens the window. The raven tries to say your name. All it can do is caw."]],Da=["Diente de Iria|Iria\u2019s tooth","Astrolabio partido|Split astrolabe","Lengua de sal|Salt tongue","Dedal de \xE1mbar|Amber thimble","\xDAltima consonante|Last consonant"],eu=["Una ni\xF1a pide su sombra. Solo conserva la forma de tus botas.|A girl asks for her shadow. It only has the shape of your boots.","Un astr\xF3nomo ciego cuenta las cadenas. Le falta una mano para acabar.|A blind astronomer counts the chains. He needs another hand to finish.","La pared quiere aprender a guardar un secreto.|The wall wants to learn how to keep a secret.","Un ni\xF1o pintado te tiende una aguja. Quiere coser la ventana.|A painted child offers you a needle. He wants to sew the window shut.","Una estrella se apaga cada vez que respiras. Pide unos segundos.|A star goes out with each breath. It asks for a few seconds."],ns=[["El libro de las cunas|The cradle book","Iria, no vuelvas al pozo. He contado las cunas. Hay diecisiete. El recaudador ha tra\xEDdo dieciocho recibos. En el \xFAltimo figura el nombre de una ni\xF1a que a\xFAn no ha nacido. \u2014Enna|Iria, stay away from the well. I counted the cradles. Seventeen. The collector brought eighteen receipts. The last bears the name of a girl yet unborn. \u2014Enna"],["El recibo en blanco|The blank receipt","El coro paga al recaudador con los nombres de los ni\xF1os. Si borras el que sobra, cobrar\xE1 al contado. Si le das el tuyo, llamar\xE1n Aldren a la ni\xF1a.|The choir pays the collector in children\u2019s names. Erase the extra one and he will demand cash. Give yours and the girl will be called Aldren.","Prestar mi nombre|Lend my name","Borrar la deuda|Erase the debt","Enna lleva a Aldren de la mano.|Enna leads little Aldren by the hand.","Enna funde la plata del altar.|Enna melts the altar silver."],["Tratado de \xF3ptica|Treatise on optics","Vela, cubre la lente con el ojo izquierdo cerrado. Los caminos rojos se reflejan dos veces. Ayer vi mi propio carro llegar a la fortaleza antes de que yo saliera de ella. \u2014Mael|Vela, cover the lens and close your left eye. The red roads reflect twice. Yesterday I saw my own cart reach the fortress before I left it. \u2014Mael"],["Dos caravanas|Two caravans","Mael reconoce las ruedas quemadas. En el fondo del barranco encuentra a otro Mael que todav\xEDa no ha desertado. Los dos te piden la misma carta.|Mael recognises the burned wheels. At the ravine floor waits another Mael who has yet to desert. Both ask you for the same letter.","Dar la carta al desertor|Give it to the deserter","Avisar al soldado|Warn the soldier","El desertor toma el camino de vuelta.|The deserter takes the road home.","El soldado abre las cuadras antes del incendio.|The soldier opens the stables before the fire."],["La costura|The seam","He cosido una campanilla en la garganta de la pared. Si alg\xFAn d\xEDa oyes mi voz y no suena el bronce, sigue de largo. Por mucho que te pida que me ayudes. \u2014Iria|I sewed a little bell into the wall\u2019s throat. If you hear my voice without the bronze, walk on. However desperately I ask for help. \u2014Iria"],["La voz sumergida|The submerged voice","En el agua Iria te pide una mano. Escuchas con atenci\xF3n. No suena nada. Entonces te ofrece la suya.|In the water Iria begs for a hand. You listen carefully. Silence. Then she offers you hers.","Dejar pasar la ola|Let the wave pass","Tomar su mano|Take her hand","Al retirarse el agua encuentras el cascabel.|The tide leaves behind a little bell.","En la palma de tu mano se abre una boca.|A mouth opens in your palm."],["Factura del pintor|Painter\u2019s invoice","A la Corte, por nueve retratos de un hombre vivo, un solo pago. Por quitar del fondo a la mujer del delantal, nueve pagos. Por borrar su sombra, precio a convenir.|To the Court, one fee for nine portraits of a living man. Nine fees to remove the woman in the apron from the background. Price for erasing her shadow subject to negotiation."],["La subasta|The auction","Vela reconoce el delantal de su madre en un lote de ropa de cocina. El subastador acepta recuerdos en lugar de dinero.|Vela spots her mother\u2019s apron among a lot of kitchen linens. The auctioneer takes memories instead of money.","Recordar por Vela|Remember for Vela","Denunciar la venta|Denounce the sale","Vela huele la harina en la tela.|Vela smells flour in the cloth.","La sala de subastas queda vac\xEDa.|The auction room stands empty."],["La tabla de las pausas|Table of pauses","En el margen de la partitura Iria anot\xF3 una d\xE9cima pausa. No cabe en la voz de una sola persona. Hay nueve huecos para firmas y una mancha de tinta en forma de pata de p\xE1jaro.|Iria marked a tenth rest in the score\u2019s margin. A single breath cannot sustain it. There are nine spaces for signatures and an ink stain shaped like a bird\u2019s foot."],["La firma|The signature","El cuervo se posa sobre el papel. Hace tres siglos le prometiste que alg\xFAn d\xEDa podr\xEDa olvidar el idioma de los hombres. El contrato solo necesita una huella.|The raven lands on the paper. Three centuries ago you promised he could one day forget human speech. The contract needs only a footprint.","Romper el contrato|Tear up the contract","Firmar con \xE9l|Sign with him","El p\xE1jaro conserva la \xFAltima palabra.|The bird keeps the last word.","El cuervo deja una huella junto a la tuya.|The raven leaves his print beside yours."]];/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Lu=0,Ac=1,Du=2;var na=1,Nu=2,Zs=3,Yi=0,Zt=1,Dn=2,cs=0,js=1,ia=2,Cc=3,Rc=4,Uu=5;var hs=100,Fu=101,Ou=102,Bu=103,ku=104,zu=200,Vu=201,Gu=202,Hu=203,Ic=204,Pc=205,Wu=206,Xu=207,qu=208,Yu=209,Zu=210,ju=211,Ju=212,Ku=213,$u=214,lo=0,co=1,ho=2,Us=3,uo=4,fo=5,po=6,mo=7,sa=0,Qu=1,ed=2,ui=0,Lc=1,Dc=2,Nc=3,Uc=4,Fc=5,Oc=6,Bc=7;var kc=300,us=301,Js=302,Bo=303,ko=304,Fs=1e3,ai=1001,go=1002,Ft=1003,td=1004;var ra=1005;var on=1006,zo=1007;var Ci=1008;var dn=1009,zc=1010,Vc=1011,Ks=1012,Vo=1013,Kn=1014,Nn=1015,$n=1016,Go=1017,Ho=1018,ds=1020,Gc=35902,Hc=35899,Wc=1021,Xc=1022,Qn=1023,wi=1026,Ri=1027,Wo=1028,Xo=1029,Zi=1030,qo=1031;var Yo=1033,aa=33776,oa=33777,la=33778,ca=33779,Zo=35840,jo=35841,Jo=35842,Ko=35843,$o=36196,Qo=37492,el=37496,tl=37488,nl=37489,ha=37490,il=37491,sl=37808,rl=37809,al=37810,ol=37811,ll=37812,cl=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,_l=37821,xl=36492,vl=36494,yl=36495,Ml=36283,bl=36284,ua=36285,Sl=36286;var br=2300,_o=2301,ao=2302,xc=2303,vc=2400,yc=2401,Mc=2402;var nd=3200;var da=0,id=1,Ii="",yn="srgb",Sr="srgb-linear",Tr="linear",dt="srgb";var oo=7680;var sd=519,rd=512,ad=513,od=514,qc=515,ld=516,cd=517,Yc=518,Zc=519,jc=35044;var Jc="300 es",Pn=2e3,Os=2001;function Rf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function If(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hd(){let n=wr("canvas");return n.style.display="block",n}var tu={},Bs=null;function Er(...n){let e="THREE."+n.shift();Bs?Bs("log",e,...n):console.log(e,...n)}function ud(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=ud(n);let e="THREE."+n.shift();if(Bs)Bs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=ud(n);let e="THREE."+n.shift();if(Bs)Bs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vr(...n){let e=n.join(" ");e in tu||(tu[e]=!0,Ge(...n))}function dd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var fd={[lo]:lo,[ho]:po,[uo]:uo,[Us]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:Us},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=1234567,yr=Math.PI/180,ks=180/Math.PI;function ji(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Kc(n,e){return(n%e+e)%e}function Pf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Lf(n,e,t){return n!==e?(t-n)/(e-n):0}function Mr(n,e,t){return(1-t)*n+t*e}function Df(n,e,t,i){return Mr(n,e,1-Math.exp(-t*i))}function Nf(n,e=1){return e-Math.abs(Kc(n,e*2)-e)}function Uf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ff(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Of(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Bf(n,e){return n+Math.random()*(e-n)}function kf(n){return n*(.5-Math.random())}function zf(n){n!==void 0&&(nu=n);let e=nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vf(n){return n*yr}function Gf(n){return n*ks}function Hf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $c(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xf(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),p=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),y=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*p,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*p,o*c);break;case"ZXZ":n.set(l*p,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*y,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*y,o*c);break;case"ZYZ":n.set(l*y,l*f,o*h,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qc(n,e){if(e.constructor===Float32Array)return n;let t=Tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function eh(n,e){if(e.constructor===Float32Array)return n;let t=Tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var fa={DEG2RAD:yr,RAD2DEG:ks,generateUUID:ji,clamp:rt,euclideanModulo:Kc,mapLinear:Pf,inverseLerp:Lf,lerp:Mr,damp:Df,pingpong:Nf,smoothstep:Uf,smootherstep:Ff,randInt:Of,randFloat:Bf,randFloatSpread:kf,seededRandom:zf,degToRad:Vf,radToDeg:Gf,isPowerOfTwo:Hf,ceilPowerOfTwo:Wf,floorPowerOfTwo:$c,setQuaternionFromProperEuler:Xf,normalize:eh,denormalize:Qc},rh=class rh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rh.prototype.isVector2=!0;var He=rh,li=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],u=r[a+0],f=r[a+1],y=r[a+2],C=r[a+3];if(p!==C||l!==u||c!==f||h!==y){let m=l*u+c*f+h*y+p*C;m<0&&(u=-u,f=-f,y=-y,C=-C,m=-m);let d=1-o;if(m<.9995){let S=Math.acos(m),D=Math.sin(S);d=Math.sin(d*S)/D,o=Math.sin(o*S)/D,l=l*d+u*o,c=c*d+f*o,h=h*d+y*o,p=p*d+C*o}else{l=l*d+u*o,c=c*d+f*o,h=h*d+y*o,p=p*d+C*o;let S=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=S,c*=S,h*=S,p*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[a],u=r[a+1],f=r[a+2],y=r[a+3];return e[t]=o*y+h*p+l*f-c*u,e[t+1]=l*y+h*u+c*p-o*f,e[t+2]=c*y+h*f+o*u-l*p,e[t+3]=h*y-o*p-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(r/2),u=l(i/2),f=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*f*y,this._y=c*f*p-u*h*y,this._z=c*h*y+u*f*p,this._w=c*h*p-u*f*y;break;case"YXZ":this._x=u*h*p+c*f*y,this._y=c*f*p-u*h*y,this._z=c*h*y-u*f*p,this._w=c*h*p+u*f*y;break;case"ZXY":this._x=u*h*p-c*f*y,this._y=c*f*p+u*h*y,this._z=c*h*y+u*f*p,this._w=c*h*p-u*f*y;break;case"ZYX":this._x=u*h*p-c*f*y,this._y=c*f*p+u*h*y,this._z=c*h*y-u*f*p,this._w=c*h*p+u*f*y;break;case"YZX":this._x=u*h*p+c*f*y,this._y=c*f*p+u*h*y,this._z=c*h*y-u*f*p,this._w=c*h*p-u*f*y;break;case"XZY":this._x=u*h*p-c*f*y,this._y=c*f*p-u*h*y,this._z=c*h*y+u*f*p,this._w=c*h*p+u*f*y;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=i+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ah=class ah{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ah.prototype.isVector3=!0;var X=ah,Kl=new X,iu=new li,oh=class oh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],f=i[5],y=i[8],C=s[0],m=s[3],d=s[6],S=s[1],D=s[4],R=s[7],N=s[2],P=s[5],x=s[8];return r[0]=a*C+o*S+l*N,r[3]=a*m+o*D+l*P,r[6]=a*d+o*R+l*x,r[1]=c*C+h*S+p*N,r[4]=c*m+h*D+p*P,r[7]=c*d+h*R+p*x,r[2]=u*C+f*S+y*N,r[5]=u*m+f*D+y*P,r[8]=u*d+f*R+y*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,u=o*l-h*r,f=c*r-a*l,y=t*p+i*u+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/y;return e[0]=p*C,e[1]=(s*c-h*i)*C,e[2]=(o*i-s*a)*C,e[3]=u*C,e[4]=(h*t-s*l)*C,e[5]=(s*r-o*t)*C,e[6]=f*C,e[7]=(i*l-c*t)*C,e[8]=(a*t-i*r)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(e,t)),this}rotate(e){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-e)),this}translate(e,t){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};oh.prototype.isMatrix3=!0;var Ze=oh,$l=new Ze,su=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){let n={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sr]:{primaries:e,whitePoint:i,transfer:Tr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var st=qf();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gs===void 0&&(gs=wr("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yf=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ql(s[a].image)):r.push(Ql(s[a]))}else r=Ql(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Zf=0,ec=new X,ln=class n extends oi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ai,s=ai,r=on,a=Ci,o=Qn,l=dn,c=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ji(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fs:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fs:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=kc;ln.DEFAULT_ANISOTROPY=1;var lh=class lh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],f=l[5],y=l[9],C=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-C)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+C)<.1&&Math.abs(y+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,R=(f+1)/2,N=(d+1)/2,P=(h+u)/4,x=(p+C)/4,E=(y+m)/4;return D>R&&D>N?D<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(D),s=P/i,r=x/i):R>N?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=P/s,r=E/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=x/r,s=E/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-y)*(m-y)+(p-C)*(p-C)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-y)/S,this.y=(p-C)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lh.prototype.isVector4=!0;var Ct=lh,vo=class extends oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends vo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ar=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oo=class Oo{constructor(e,t,i,s,r,a,o,l,c,h,p,u,f,y,C,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,p,u,f,y,C,m)}set(e,t,i,s,r,a,o,l,c,h,p,u,f,y,C,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=u,d[3]=f,d[7]=y,d[11]=C,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*p,y=o*h,C=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+y*c,t[5]=u-C*c,t[9]=-o*l,t[2]=C-u*c,t[6]=y+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*p,y=c*h,C=c*p;t[0]=u+C*o,t[4]=y*o-f,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-y,t[6]=C+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*p,y=c*h,C=c*p;t[0]=u-C*o,t[4]=-a*p,t[8]=y+f*o,t[1]=f+y*o,t[5]=a*h,t[9]=C-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*p,y=o*h,C=o*p;t[0]=l*h,t[4]=y*c-f,t[8]=u*c+C,t[1]=l*p,t[5]=C*c+u,t[9]=f*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,y=o*l,C=o*c;t[0]=l*h,t[4]=C-u*p,t[8]=y*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*p+y,t[10]=u-C*p}else if(e.order==="XZY"){let u=a*l,f=a*c,y=o*l,C=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+C,t[5]=a*h,t[9]=f*p-y,t[2]=y*p-f,t[6]=o*h,t[10]=C*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,Jf)}lookAt(e,t,i){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Fi.crossVectors(i,xn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Fi.crossVectors(i,xn)),Fi.normalize(),Na.crossVectors(xn,Fi),s[0]=Fi.x,s[4]=Na.x,s[8]=xn.x,s[1]=Fi.y,s[5]=Na.y,s[9]=xn.y,s[2]=Fi.z,s[6]=Na.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],f=i[13],y=i[2],C=i[6],m=i[10],d=i[14],S=i[3],D=i[7],R=i[11],N=i[15],P=s[0],x=s[4],E=s[8],z=s[12],O=s[1],V=s[5],W=s[9],ne=s[13],B=s[2],ee=s[6],H=s[10],q=s[14],fe=s[3],$=s[7],ce=s[11],ue=s[15];return r[0]=a*P+o*O+l*B+c*fe,r[4]=a*x+o*V+l*ee+c*$,r[8]=a*E+o*W+l*H+c*ce,r[12]=a*z+o*ne+l*q+c*ue,r[1]=h*P+p*O+u*B+f*fe,r[5]=h*x+p*V+u*ee+f*$,r[9]=h*E+p*W+u*H+f*ce,r[13]=h*z+p*ne+u*q+f*ue,r[2]=y*P+C*O+m*B+d*fe,r[6]=y*x+C*V+m*ee+d*$,r[10]=y*E+C*W+m*H+d*ce,r[14]=y*z+C*ne+m*q+d*ue,r[3]=S*P+D*O+R*B+N*fe,r[7]=S*x+D*V+R*ee+N*$,r[11]=S*E+D*W+R*H+N*ce,r[15]=S*z+D*ne+R*q+N*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],f=e[14],y=e[3],C=e[7],m=e[11],d=e[15],S=l*f-c*u,D=o*f-c*p,R=o*u-l*p,N=a*f-c*h,P=a*u-l*h,x=a*p-o*h;return t*(C*S-m*D+d*R)-i*(y*S-m*N+d*P)+s*(y*D-C*N+d*x)-r*(y*R-C*P+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],f=e[11],y=e[12],C=e[13],m=e[14],d=e[15],S=t*o-i*a,D=t*l-s*a,R=t*c-r*a,N=i*l-s*o,P=i*c-r*o,x=s*c-r*l,E=h*C-p*y,z=h*m-u*y,O=h*d-f*y,V=p*m-u*C,W=p*d-f*C,ne=u*d-f*m,B=S*ne-D*W+R*V+N*O-P*z+x*E;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ee=1/B;return e[0]=(o*ne-l*W+c*V)*ee,e[1]=(s*W-i*ne-r*V)*ee,e[2]=(C*x-m*P+d*N)*ee,e[3]=(u*P-p*x-f*N)*ee,e[4]=(l*O-a*ne-c*z)*ee,e[5]=(t*ne-s*O+r*z)*ee,e[6]=(m*R-y*x-d*D)*ee,e[7]=(h*x-u*R+f*D)*ee,e[8]=(a*W-o*O+c*E)*ee,e[9]=(i*O-t*W-r*E)*ee,e[10]=(y*P-C*R+d*S)*ee,e[11]=(p*R-h*P-f*S)*ee,e[12]=(o*z-a*V-l*E)*ee,e[13]=(t*V-i*z+s*E)*ee,e[14]=(C*D-y*N-m*S)*ee,e[15]=(h*N-p*D+u*S)*ee,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,u=r*c,f=r*h,y=r*p,C=a*h,m=a*p,d=o*p,S=l*c,D=l*h,R=l*p,N=i.x,P=i.y,x=i.z;return s[0]=(1-(C+d))*N,s[1]=(f+R)*N,s[2]=(y-D)*N,s[3]=0,s[4]=(f-R)*P,s[5]=(1-(u+d))*P,s[6]=(m+S)*P,s[7]=0,s[8]=(y+D)*x,s[9]=(m-S)*x,s[10]=(1-(u+C))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,p=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=p,qn.elements[9]*=p,qn.elements[10]*=p,t.setFromRotationMatrix(qn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Pn,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),y,C;if(l)y=r/(a-r),C=a*r/(a-r);else if(o===Pn)y=-(a+r)/(a-r),C=-2*a*r/(a-r);else if(o===Os)y=-a/(a-r),C=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=C,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Pn,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),y,C;if(l)y=1/(a-r),C=a/(a-r);else if(o===Pn)y=-2/(a-r),C=-(a+r)/(a-r);else if(o===Os)y=-1/(a-r),C=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=y,c[14]=C,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Oo.prototype.isMatrix4=!0;var ut=Oo,_s=new X,qn=new ut,jf=new X(0,0,0),Jf=new X(1,1,1),Fi=new X,Na=new X,xn=new X,au=new ut,ou=new li,bn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(au,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kf=0,lu=new X,xs=new li,_i=new ut,Ua=new X,hr=new X,$f=new X,Qf=new li,cu=new X(1,0,0),hu=new X(0,1,0),uu=new X(0,0,1),du={type:"added"},ep={type:"removed"},vs={type:"childadded",child:null},tc={type:"childremoved",child:null},Ot=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new bn,i=new li,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ze}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(cu,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return lu.copy(e).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cu,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ua.copy(e):Ua.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(hr,Ua,this.up):_i.lookAt(Ua,hr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(_i),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(du),vs.child=e,this.dispatchEvent(vs),vs.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(du),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,$f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),f=a(e.animations),y=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ot.DEFAULT_UP=new X(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let C of e.hand.values()){let m=t.getJointPose(C,i),d=this._getHandJoint(c,C);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,y=.005;c.inputState.pinching&&u>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function nc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=Kc(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=nc(a,r,e+1/3),this.g=nc(a,r,e),this.b=nc(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=yn){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let i=pd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return st.workingToColorSpace(en.copy(this),e),Math.round(rt(en.r*255,0,255))*65536+Math.round(rt(en.g*255,0,255))*256+Math.round(rt(en.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(en.copy(this),t);let i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=yn){st.workingToColorSpace(en.copy(this),e);let t=en.r,i=en.g,s=en.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Fa);let i=Mr(Oi.h,Fa.h,t),s=Mr(Oi.s,Fa.s,t),r=Mr(Oi.l,Fa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new We;We.NAMES=pd;var Rr=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ir=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new X,xi=new X,ic=new X,vi=new X,ys=new X,Ms=new X,fu=new X,sc=new X,rc=new X,ac=new X,oc=new Ct,lc=new Ct,cc=new Ct,bi=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yn.subVectors(s,t),xi.subVectors(i,t),ic.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(xi),l=Yn.dot(ic),c=xi.dot(xi),h=xi.dot(ic),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(c*l-o*h)*u,y=(a*h-o*l)*u;return r.set(1-f-y,y,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return oc.setScalar(0),lc.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,i),cc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(oc,r.x),a.addScaledVector(lc,r.y),a.addScaledVector(cc,r.z),a}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),xi.subVectors(e,t),Yn.cross(xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Yn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),Ms.subVectors(r,i),sc.subVectors(e,i);let l=ys.dot(sc),c=Ms.dot(sc);if(l<=0&&c<=0)return t.copy(i);rc.subVectors(e,s);let h=ys.dot(rc),p=Ms.dot(rc);if(h>=0&&p<=h)return t.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(ys,a);ac.subVectors(e,r);let f=ys.dot(ac),y=Ms.dot(ac);if(y>=0&&f<=y)return t.copy(r);let C=f*c-l*y;if(C<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(i).addScaledVector(Ms,o);let m=h*y-f*p;if(m<=0&&p-h>=0&&f-y>=0)return fu.subVectors(r,s),o=(p-h)/(p-h+(f-y)),t.copy(s).addScaledVector(fu,o);let d=1/(m+C+u);return a=C*d,o=u*d,t.copy(i).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oa.copy(i.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),Ba.subVectors(this.max,ur),bs.subVectors(e.a,ur),Ss.subVectors(e.b,ur),Ts.subVectors(e.c,ur),Bi.subVectors(Ss,bs),ki.subVectors(Ts,Ss),is.subVectors(bs,Ts);let t=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-is.z,is.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,is.z,0,-is.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-is.y,is.x,0];return!hc(t,bs,Ss,Ts,Ba)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,bs,Ss,Ts,Ba))?!1:(ka.crossVectors(Bi,ki),t=[ka.x,ka.y,ka.z],hc(t,bs,Ss,Ts,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new X,new X,new X,new X,new X,new X,new X,new X],Zn=new X,Oa=new ci,bs=new X,Ss=new X,Ts=new X,Bi=new X,ki=new X,is=new X,ur=new X,Ba=new X,ka=new X,ss=new X;function hc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ss.fromArray(n,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ut=new X,za=new He,np=0,un=class extends oi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?Tl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):eh(e,this.array)}};var Pr=class extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lr=class extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var At=class extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}},ip=new ci,dr=new X,uc=new X,Ei=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ip.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(dr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(uc)),this.expandByPoint(dr.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sp=0,In=new ut,dc=new Ot,ws=new X,vn=new ci,fr=new ci,Wt=new X,nn=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rf(e)?Lr:Pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(vn.min,fr.min),vn.expandByPoint(Wt),Wt.addVectors(vn.max,fr.max),vn.expandByPoint(Wt)):(vn.expandByPoint(fr.min),vn.expandByPoint(fr.max))}vn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(e,c),Wt.add(ws)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new X,l[z]=new X;let h=new X,p=new X,u=new X,f=new He,y=new He,C=new He,m=new X,d=new X;function S(z,O,V){c[z]=c[O]=c[V]=1,h.fromBufferAttribute(i,z),p.fromBufferAttribute(i,O),u.fromBufferAttribute(i,V),f.fromBufferAttribute(r,z),y.fromBufferAttribute(r,O),C.fromBufferAttribute(r,V),p.sub(h),u.sub(h),y.sub(f),C.sub(f);let W=1/(y.x*C.y-C.x*y.y);isFinite(W)&&(m.copy(p).multiplyScalar(C.y).addScaledVector(u,-y.y).multiplyScalar(W),d.copy(u).multiplyScalar(y.x).addScaledVector(p,-C.x).multiplyScalar(W),o[z].add(m),o[O].add(m),o[V].add(m),l[z].add(d),l[O].add(d),l[V].add(d))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let z=0,O=D.length;z<O;++z){let V=D[z],W=V.start,ne=V.count;for(let B=W,ee=W+ne;B<ee;B+=3)S(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let R=new X,N=new X,P=new X,x=new X;function E(z){P.fromBufferAttribute(s,z),x.copy(P);let O=o[z];R.copy(O),R.sub(P.multiplyScalar(P.dot(O))).normalize(),N.crossVectors(x,O);let W=N.dot(l[z])<0?-1:1;a.setXYZW(z,R.x,R.y,R.z,W)}for(let z=0,O=i.count;z<O;++z)c[z]&&E(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,p=new X;if(e)for(let u=0,f=e.count;u<f;u+=3){let y=e.getX(u+0),C=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,C),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,C),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(C,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),f=0,y=0;for(let C=0,m=l.length;C<m;C++){o.isInterleavedBufferAttribute?f=l[C]*o.data.stride+o.offset:f=l[C]*h;for(let d=0;d<h;d++)u[y++]=c[f++]}return new un(u,h,p)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function pu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ji()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var an=new X,Dr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Tl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):eh(e,this.data.array)}},fc=new X,rp=new X,ap=new Ze,jn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=fc.subVectors(i,t).cross(rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ap.getNormalMatrix(e),s=this.coplanarPoint(fc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},op=0,Jn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=js,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Pc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new jn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},os=class extends Jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Es,pr=new X,As=new X,Cs=new X,Rs=new He,mr=new He,md=new ut,Va=new X,gr=new X,Ga=new X,mu=new He,pc=new He,gu=new He,Gs=class extends Ot{constructor(e=new os){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new nn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Mo(t,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Dr(i,3,0,!1)),Es.setAttribute("uv",new Dr(i,2,3,!1))}this.geometry=Es,this.material=e,this.center=new He(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Cs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Ha(Va.set(-.5,-.5,0),Cs,a,As,s,r),Ha(gr.set(.5,-.5,0),Cs,a,As,s,r),Ha(Ga.set(.5,.5,0),Cs,a,As,s,r),mu.set(0,0),pc.set(1,0),gu.set(1,1);let o=e.ray.intersectTriangle(Va,gr,Ga,!1,pr);if(o===null&&(Ha(gr.set(-.5,.5,0),Cs,a,As,s,r),pc.set(0,1),o=e.ray.intersectTriangle(Va,Ga,gr,!1,pr),o===null))return;let l=e.ray.origin.distanceTo(pr);l<e.near||l>e.far||t.push({distance:l,point:pr.clone(),uv:bi.getInterpolation(pr,Va,gr,Ga,mu,pc,gu,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ha(n,e,t,i,s,r){Rs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(mr.x=r*Rs.x-s*Rs.y,mr.y=s*Rs.x+r*Rs.y):mr.copy(Rs),n.copy(e),n.x+=mr.x,n.y+=mr.y,n.applyMatrix4(md)}var Mi=new X,mc=new X,Wa=new X,Xa=new X,Nr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){mc.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(mc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),h=Math.abs(1-a*a),p,u,f,y;if(h>0)if(p=a*l-o,u=a*o-l,y=r*h,p>=0)if(u>=-y)if(u<=y){let C=1/h;p*=C,u*=C,f=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u<=-y?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c):u<=y?(p=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(mc).addScaledVector(Wa,u),f}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,f=e.z-a.z,y=t.x-a.x,C=t.y-a.y,m=t.z-a.z,d=i.x-a.x,S=i.y-a.y,D=i.z-a.z,R=Math.abs(l),N=Math.abs(c),P=Math.abs(h),x,E,z,O,V,W,ne,B,ee,H,q,fe;if(R>=N&&R>=P?(z=l,W=p,ee=y,fe=d,l>=0?(x=c,E=h,O=u,V=f,ne=C,B=m,H=S,q=D):(x=h,E=c,O=f,V=u,ne=m,B=C,H=D,q=S)):N>=P?(z=c,W=u,ee=C,fe=S,c>=0?(x=h,E=l,O=f,V=p,ne=m,B=y,H=D,q=d):(x=l,E=h,O=p,V=f,ne=y,B=m,H=d,q=D)):(z=h,W=f,ee=m,fe=D,h>=0?(x=l,E=c,O=p,V=u,ne=y,B=C,H=d,q=S):(x=c,E=l,O=u,V=p,ne=C,B=y,H=S,q=d)),z===0)return null;let $=x/z,ce=E/z,ue=1/z,Re=O-$*W,me=V-ce*W,re=ne-$*ee,Ee=B-ce*ee,Pe=H-$*fe,oe=q-ce*fe,be=Pe*Ee-oe*re,Ue=Re*oe-me*Pe,se=re*me-Ee*Re;if(s){if(be<0||Ue<0||se<0)return null}else if((be<0||Ue<0||se<0)&&(be>0||Ue>0||se>0))return null;let ge=be+Ue+se;if(ge===0)return null;let Oe=ue*(be*W+Ue*ee+se*fe);return(ge>0?Oe<0:Oe>0)?null:this.at(Oe/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_u=new ut,rs=new Nr,qa=new Ei,xu=new X,Ya=new X,Za=new X,ja=new X,gc=new X,Ja=new X,vu=new X,Ka=new X,Xt=class extends Ot{constructor(e=new nn,t=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(gc.fromBufferAttribute(p,e),a?Ja.addScaledVector(gc,h):Ja.addScaledVector(gc.sub(t),h))}t.add(Ja)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(qa.containsPoint(rs.origin)===!1&&(rs.intersectSphere(qa,xu)===null||rs.origin.distanceToSquared(xu)>(e.far-e.near)**2))&&(_u.copy(r).invert(),rs.copy(e.ray).applyMatrix4(_u),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,C=u.length;y<C;y++){let m=u[y],d=a[m.materialIndex],S=Math.max(m.start,f.start),D=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let R=S,N=D;R<N;R+=3){let P=o.getX(R),x=o.getX(R+1),E=o.getX(R+2);s=$a(this,d,e,i,c,h,p,P,x,E),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),C=Math.min(o.count,f.start+f.count);for(let m=y,d=C;m<d;m+=3){let S=o.getX(m),D=o.getX(m+1),R=o.getX(m+2);s=$a(this,a,e,i,c,h,p,S,D,R),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,C=u.length;y<C;y++){let m=u[y],d=a[m.materialIndex],S=Math.max(m.start,f.start),D=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let R=S,N=D;R<N;R+=3){let P=R,x=R+1,E=R+2;s=$a(this,d,e,i,c,h,p,P,x,E),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),C=Math.min(l.count,f.start+f.count);for(let m=y,d=C;m<d;m+=3){let S=m,D=m+1,R=m+2;s=$a(this,a,e,i,c,h,p,S,D,R),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function lp(n,e,t,i,s,r,a,o){let l;if(e.side===Zt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Yi,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ka);return c<t.near||c>t.far?null:{distance:c,point:Ka.clone(),object:n}}function $a(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ya),n.getVertexPosition(l,Za),n.getVertexPosition(c,ja);let h=lp(n,e,t,i,Ya,Za,ja,vu);if(h){let p=new X;bi.getBarycoord(vu,Ya,Za,ja,p),s&&(h.uv=bi.getInterpolatedAttribute(s,o,l,c,p,new He)),r&&(h.uv1=bi.getInterpolatedAttribute(r,o,l,c,p,new He)),a&&(h.normal=bi.getInterpolatedAttribute(a,o,l,c,p,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new X,materialIndex:0};bi.getNormal(Ya,Za,ja,u.normal),h.face=u,h.barycoord=p}return h}var Ur=class extends ln{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Ft,h=Ft,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends un{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new ut,yu=new ut,Qa=[],Mu=new ci,cp=new ut,_r=new Xt,xr=new Ei,Or=class extends Xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),Mu.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),xr.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(i),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),yu.multiplyMatrices(i,Is),_r.matrixWorld=yu,_r.raycast(e,Qa);for(let a=0,o=Qa.length;a<o;a++){let l=Qa[a];l.instanceId=r,l.object=this,t.push(l)}Qa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Wo,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},as=new Ei,hp=new He(.5,.5),eo=new X,hi=class{constructor(e=new jn,t=new jn,i=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],f=r[7],y=r[8],C=r[9],m=r[10],d=r[11],S=r[12],D=r[13],R=r[14],N=r[15];if(s[0].setComponents(c-a,f-h,d-y,N-S).normalize(),s[1].setComponents(c+a,f+h,d+y,N+S).normalize(),s[2].setComponents(c+o,f+p,d+C,N+D).normalize(),s[3].setComponents(c-o,f-p,d-C,N-D).normalize(),i)s[4].setComponents(l,u,m,R).normalize(),s[5].setComponents(c-l,f-u,d-m,N-R).normalize();else if(s[4].setComponents(c-l,f-u,d-m,N-R).normalize(),t===Pn)s[5].setComponents(c+l,f+u,d+m,N+R).normalize();else if(t===Os)s[5].setComponents(l,u,m,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=hp.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(eo.x=s.normal.x>0?e.max.x:e.min.x,eo.y=s.normal.y>0?e.max.y:e.min.y,eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new ut,bo=class n{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hi),i[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Hs=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Su=new ut,bc=new Nr,to=new Ei,no=new X,Br=class extends Ot{constructor(e=new nn,t=new Hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(s),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;Su.copy(s).invert(),bc.copy(e.ray).applyMatrix4(Su);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let y=u,C=f;y<C;y++){let m=c.getX(y);no.fromBufferAttribute(p,m),Tu(no,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let y=u,C=f;y<C;y++)no.fromBufferAttribute(p,y),Tu(no,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(n,e,t,i,s,r,a){let o=bc.distanceSqToPoint(n);if(o<t){let l=new X;bc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var kr=class extends ln{constructor(e=[],t=us,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zr=class extends ln{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends ln{constructor(e,t,i=Kn,s,r,a,o=Ft,l=Ft,c,h=wi,p=1){if(h!==wi&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vr=class extends Ai{constructor(e,t=Kn,i=us,s,r,a=Ft,o=Ft,l,c=wi){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vi=class n extends nn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,f=0;y("z","y","x",-1,-1,i,t,e,a,r,0),y("z","y","x",1,-1,i,t,-e,a,r,1),y("x","z","y",1,1,e,i,t,s,a,2),y("x","z","y",1,-1,e,i,-t,s,a,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(p,2));function y(C,m,d,S,D,R,N,P,x,E,z){let O=R/x,V=N/E,W=R/2,ne=N/2,B=P/2,ee=x+1,H=E+1,q=0,fe=0,$=new X;for(let ce=0;ce<H;ce++){let ue=ce*V-ne;for(let Re=0;Re<ee;Re++){let me=Re*O-W;$[C]=me*S,$[m]=ue*D,$[d]=B,c.push($.x,$.y,$.z),$[C]=0,$[m]=0,$[d]=P>0?1:-1,h.push($.x,$.y,$.z),p.push(Re/x),p.push(1-ce/E),q+=1}}for(let ce=0;ce<E;ce++)for(let ue=0;ue<x;ue++){let Re=u+ue+ee*ce,me=u+ue+ee*(ce+1),re=u+(ue+1)+ee*(ce+1),Ee=u+(ue+1)+ee*ce;l.push(Re,me,Ee),l.push(me,re,Ee),fe+=6}o.addGroup(f,fe,z),f+=fe,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gi=class n extends nn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],f=[],y=0,C=[],m=i/2,d=0;S(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(h),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(f,2));function S(){let R=new X,N=new X,P=0,x=(t-e)/i;for(let E=0;E<=r;E++){let z=[],O=E/r,V=O*(t-e)+e;for(let W=0;W<=s;W++){let ne=W/s,B=ne*l+o,ee=Math.sin(B),H=Math.cos(B);N.x=V*ee,N.y=-O*i+m,N.z=V*H,p.push(N.x,N.y,N.z),R.set(ee,x,H).normalize(),u.push(R.x,R.y,R.z),f.push(ne,1-O),z.push(y++)}C.push(z)}for(let E=0;E<s;E++)for(let z=0;z<r;z++){let O=C[z][E],V=C[z+1][E],W=C[z+1][E+1],ne=C[z][E+1];(e>0||z!==0)&&(h.push(O,V,ne),P+=3),(t>0||z!==r-1)&&(h.push(V,W,ne),P+=3)}c.addGroup(d,P,0),d+=P}function D(R){let N=y,P=new He,x=new X,E=0,z=R===!0?e:t,O=R===!0?1:-1;for(let W=1;W<=s;W++)p.push(0,m*O,0),u.push(0,O,0),f.push(.5,.5),y++;let V=y;for(let W=0;W<=s;W++){let B=W/s*l+o,ee=Math.cos(B),H=Math.sin(B);x.x=z*H,x.y=m*O,x.z=z*ee,p.push(x.x,x.y,x.z),u.push(0,O,0),P.x=ee*.5+.5,P.y=H*.5*O+.5,f.push(P.x,P.y),y++}for(let W=0;W<s;W++){let ne=N+W,B=V+W;R===!0?h.push(B,B+1,ne):h.push(B+1,B,ne),E+=3}c.addGroup(d,E,R===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ws=class n extends Gi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hr=class n extends nn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let D=new X,R=new X,N=new X;for(let P=0;P<t.length;P+=3)f(t[P+0],D),f(t[P+1],R),f(t[P+2],N),l(D,R,N,S)}function l(S,D,R,N){let P=N+1,x=[];for(let E=0;E<=P;E++){x[E]=[];let z=S.clone().lerp(R,E/P),O=D.clone().lerp(R,E/P),V=P-E;for(let W=0;W<=V;W++)W===0&&E===P?x[E][W]=z:x[E][W]=z.clone().lerp(O,W/V)}for(let E=0;E<P;E++)for(let z=0;z<2*(P-E)-1;z++){let O=Math.floor(z/2);z%2===0?(u(x[E][O+1]),u(x[E+1][O]),u(x[E][O])):(u(x[E][O+1]),u(x[E+1][O+1]),u(x[E+1][O]))}}function c(S){let D=new X;for(let R=0;R<r.length;R+=3)D.x=r[R+0],D.y=r[R+1],D.z=r[R+2],D.normalize().multiplyScalar(S),r[R+0]=D.x,r[R+1]=D.y,r[R+2]=D.z}function h(){let S=new X;for(let D=0;D<r.length;D+=3){S.x=r[D+0],S.y=r[D+1],S.z=r[D+2];let R=m(S)/2/Math.PI+.5,N=d(S)/Math.PI+.5;a.push(R,1-N)}y(),p()}function p(){for(let S=0;S<a.length;S+=6){let D=a[S+0],R=a[S+2],N=a[S+4],P=Math.max(D,R,N),x=Math.min(D,R,N);P>.9&&x<.1&&(D<.2&&(a[S+0]+=1),R<.2&&(a[S+2]+=1),N<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,D){let R=S*3;D.x=e[R+0],D.y=e[R+1],D.z=e[R+2]}function y(){let S=new X,D=new X,R=new X,N=new X,P=new He,x=new He,E=new He;for(let z=0,O=0;z<r.length;z+=9,O+=6){S.set(r[z+0],r[z+1],r[z+2]),D.set(r[z+3],r[z+4],r[z+5]),R.set(r[z+6],r[z+7],r[z+8]),P.set(a[O+0],a[O+1]),x.set(a[O+2],a[O+3]),E.set(a[O+4],a[O+5]),N.copy(S).add(D).add(R).divideScalar(3);let V=m(N);C(P,O+0,S,V),C(x,O+2,D,V),C(E,O+4,R,V)}}function C(S,D,R,N){N<0&&S.x===1&&(a[D]=S.x-1),R.x===0&&R.z===0&&(a[D]=N/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Wr=class n extends Hr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Xr=class n extends Hr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Hi=class n extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,u=t/l,f=[],y=[],C=[],m=[];for(let d=0;d<h;d++){let S=d*u-a;for(let D=0;D<c;D++){let R=D*p-r;y.push(R,-S,0),C.push(0,0,1),m.push(D/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){let D=S+c*d,R=S+c*(d+1),N=S+1+c*(d+1),P=S+1+c*d;f.push(D,R,P),f.push(R,N,P)}this.setIndex(f),this.setAttribute("position",new At(y,3)),this.setAttribute("normal",new At(C,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var qr=class n extends nn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new X,u=new X,f=[],y=[],C=[],m=[];for(let d=0;d<=i;d++){let S=[],D=d/i,R=a+D*o,N=e*Math.cos(R),P=Math.sqrt(e*e-N*N),x=0;d===0&&a===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let z=E/t,O=s+z*r;p.x=-P*Math.cos(O),p.y=N,p.z=P*Math.sin(O),y.push(p.x,p.y,p.z),u.copy(p).normalize(),C.push(u.x,u.y,u.z),m.push(z+x,1-D),S.push(c++)}h.push(S)}for(let d=0;d<i;d++)for(let S=0;S<t;S++){let D=h[d][S+1],R=h[d][S],N=h[d+1][S],P=h[d+1][S+1];(d!==0||a>0)&&f.push(D,R,P),(d!==i-1||l<Math.PI)&&f.push(R,N,P)}this.setIndex(f),this.setAttribute("position",new At(y,3)),this.setAttribute("normal",new At(C,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yr=class n extends nn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=new X,f=new X,y=new X;for(let C=0;C<=i;C++){let m=a+C/i*o;for(let d=0;d<=s;d++){let S=d/s*r;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),y.subVectors(f,u).normalize(),h.push(y.x,y.y,y.z),p.push(d/s),p.push(C/i)}}for(let C=1;C<=i;C++)for(let m=1;m<=s;m++){let d=(s+1)*C+m-1,S=(s+1)*(C-1)+m-1,D=(s+1)*(C-1)+m,R=(s+1)*C+m;l.push(d,S,R),l.push(S,D,R)}this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(wu(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let i=fs(n[t]);for(let s in i)e[s]=i[s]}return e}function wu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function up(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function th(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var gd={clone:fs,merge:sn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new He().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},So=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zr=class extends Jn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new We(16777215),this.specular=new We(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=sa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jr=class extends Jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=sa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},To=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wo=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ps(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function io(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Wi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eo=class extends Wi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yc:r=e,o=2*t-i;break;case Mc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yc:a=e,l=2*i-t;break;case Mc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,y=(i-t)/(s-t),C=y*y,m=C*y,d=-u*m+2*u*C-u*y,S=(1+u)*m+(-1.5-2*u)*C+(-.5+u)*y+1,D=(-1-f)*m+(1.5+f)*C+.5*y,R=f*m-f*C;for(let N=0;N!==o;++N)r[N]=d*a[h+N]+S*a[c+N]+D*a[l+N]+R*a[p+N];return r}},Ao=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},Co=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ro=class extends Wi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let y=(i-t)/(s-t),C=1-y;for(let m=0;m!==o;++m)r[m]=a[c+m]*C+a[l+m]*y;return r}let u=o*2,f=e-1;for(let y=0;y!==o;++y){let C=a[c+y],m=a[l+y],d=f*u+y*2,S=p[d],D=p[d+1],R=e*u+y*2,N=h[R],P=h[R+1],x=mp(i,t,S,N,s);r[y]=_d(x,C,D,P,m)}return r}};function _d(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function pp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function mp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=_d(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=pp(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),io(e.settings)&&(i.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ro(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case ao:t=this.InterpolantFactoryMethodSmooth;break;case xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;io(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;io(this.settings)&&(Au(this.settings.inTangents,e),Au(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&If(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ao,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,u=p-i,f=p+i;for(let y=0;y!==i;++y){let C=t[p+y];if(C!==t[u+y]||C!==t[f+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Au(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=_o;var Xi=class extends Sn{constructor(e,t,i){super(e,t,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=br;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};Io.prototype.ValueTypeName="color";var Po=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};Po.prototype.ValueTypeName="number";var Lo=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)li.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Sn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=br;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};Do.prototype.ValueTypeName="vector";var No=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],y=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xd=new No,Uo=class{constructor(e){this.manager=e!==void 0?e:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Kr=class extends Xs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_c=new ut,Cu=new X,Ru=new X,$r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cu),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){_c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(_c,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},so=new X,ro=new li,ri=new X,Qr=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(so,ro,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(so,ro,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new X,Iu=new He,Pu=new He,tn=class extends Qr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Iu,Pu),t.subVectors(Pu,Iu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Sc=class extends $r{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends Xs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Sc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ea=class extends Qr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tc=class extends $r{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Tc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ls=-90,Ds=1,Ys=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Ls,Ds,e,t);s.layers=this.layers,this.add(s);let r=new tn(Ls,Ds,e,t);r.layers=this.layers,this.add(r);let a=new tn(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let o=new tn(Ls,Ds,e,t);o.layers=this.layers,this.add(o);let l=new tn(Ls,Ds,e,t);l.layers=this.layers,this.add(l);let c=new tn(Ls,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let C=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=C,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,f),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Fo=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",gp=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",_p="[^"+nh.replace("\\.","")+"]",xp=/((?:WC+[\/:])*)/.source.replace("WC",ih),vp=/(WCOD+)?/.source.replace("WCOD",_p),yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),bp=new RegExp("^"+xp+vp+yp+Mp+"$"),Sp=["material","materials","bones","map"],wc=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gp,"")}static parseTrackName(e){let t=bp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=wc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ox=new Float32Array(1);var ch=class ch{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ch.prototype.isMatrix2=!0;var Ec=ch;function sh(n,e,t,i){let s=Tp(i);switch(t){case Wc:return n*e;case Wo:return n*e/s.components*s.byteLength;case Xo:return n*e/s.components*s.byteLength;case Zi:return n*e*2/s.components*s.byteLength;case qo:return n*e*2/s.components*s.byteLength;case Xc:return n*e*3/s.components*s.byteLength;case Qn:return n*e*4/s.components*s.byteLength;case Yo:return n*e*4/s.components*s.byteLength;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jo:case Ko:return Math.max(n,16)*Math.max(e,8)/4;case Zo:case Jo:return Math.max(n,8)*Math.max(e,8)/2;case $o:case Qo:case tl:case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:case ha:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xl:case vl:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ml:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ua:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tp(n){switch(n){case dn:case zc:return{byteLength:1,components:1};case Ks:case Vc:case $n:return{byteLength:2,components:1};case Go:case Ho:return{byteLength:2,components:4};case Kn:case Vo:case Nn:return{byteLength:4,components:1};case Gc:case Hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ep(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,h);else{p.sort((f,y)=>f.start-y.start);let u=0;for(let f=1;f<p.length;f++){let y=p[u],C=p[f];C.start<=y.start+y.count+1?y.count=Math.max(y.count,C.start+C.count-y.start):(++u,p[u]=C)}p.length=u+1;for(let f=0,y=p.length;f<y;f++){let C=p[f];n.bufferSubData(c,C.start*h.BYTES_PER_ELEMENT,h,C.start,C.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,Tm=`uniform sampler2D dfgLUT;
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
}`,wm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform float backgroundBlurriness;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,X0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define NORMAL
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
}`,Z0=`#define PHONG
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
}`,j0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,eg=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 color;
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
}`,sg=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Ap,alphahash_pars_fragment:Cp,alphamap_fragment:Rp,alphamap_pars_fragment:Ip,alphatest_fragment:Pp,alphatest_pars_fragment:Lp,aomap_fragment:Dp,aomap_pars_fragment:Np,batching_pars_vertex:Up,batching_vertex:Fp,begin_vertex:Op,beginnormal_vertex:Bp,bsdfs:kp,iridescence_fragment:zp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:Zp,color_vertex:jp,common:Jp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:$p,displacementmap_vertex:Qp,emissivemap_fragment:em,emissivemap_pars_fragment:tm,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:am,envmap_pars_vertex:om,envmap_physical_pars_fragment:xm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:dm,gradientmap_pars_fragment:fm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:_m,lights_toon_fragment:vm,lights_toon_pars_fragment:ym,lights_phong_fragment:Mm,lights_phong_pars_fragment:bm,lights_physical_fragment:Sm,lights_physical_pars_fragment:Tm,lights_fragment_begin:wm,lights_fragment_maps:Em,lights_fragment_end:Am,lightprobes_pars_fragment:Cm,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Fm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Bm,morphinstance_vertex:km,morphcolor_vertex:zm,morphnormal_vertex:Vm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Hm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:Ym,normal_vertex:Zm,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Qm,opaque_fragment:e0,packing:t0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:d0,skinning_pars_vertex:f0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:_0,tonemapping_fragment:x0,tonemapping_pars_fragment:v0,transmission_fragment:y0,transmission_pars_fragment:M0,uv_pars_fragment:b0,uv_pars_vertex:S0,uv_vertex:T0,worldpos_vertex:w0,background_vert:E0,background_frag:A0,backgroundCube_vert:C0,backgroundCube_frag:R0,cube_vert:I0,cube_frag:P0,depth_vert:L0,depth_frag:D0,distance_vert:N0,distance_frag:U0,equirect_vert:F0,equirect_frag:O0,linedashed_vert:B0,linedashed_frag:k0,meshbasic_vert:z0,meshbasic_frag:V0,meshlambert_vert:G0,meshlambert_frag:H0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:q0,meshnormal_frag:Y0,meshphong_vert:Z0,meshphong_frag:j0,meshphysical_vert:J0,meshphysical_frag:K0,meshtoon_vert:$0,meshtoon_frag:Q0,points_vert:eg,points_frag:tg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg},Ae={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},fi={basic:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:sn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:sn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:sn([Ae.points,Ae.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:sn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:sn([Ae.common,Ae.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:sn([Ae.sprite,Ae.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:sn([Ae.common,Ae.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:sn([Ae.lights,Ae.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};fi.physical={uniforms:sn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var wl={r:0,b:0,g:0},ag=new ut,Vd=new Ze;Vd.set(-1,0,0,0,1,0,0,0,1);function og(n,e,t,i,s,r){let a=new We(0),o=s===!0?0:1,l,c,h=null,p=0,u=null;function f(S){let D=S.isScene===!0?S.background:null;if(D&&D.isTexture){let R=S.backgroundBlurriness>0;D=e.get(D,R)}return D}function y(S){let D=!1,R=f(S);R===null?m(a,o):R&&R.isColor&&(m(R,1),D=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function C(S,D){let R=f(D);R&&R.isCubeTexture?(c===void 0&&(c=new Xt(new Vi(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:fs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,P,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=R,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(D.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=st.getTransfer(R.colorSpace)!==dt,(h!==R||p!==R.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=R,p=R.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Xt(new Hi(2,2),new Ln({name:"BackgroundMaterial",uniforms:fs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=st.getTransfer(R.colorSpace)!==dt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||p!==R.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=R,p=R.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,D){S.getRGB(wl,th(n)),t.buffers.color.setClear(wl.r,wl.g,wl.b,D,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,D=1){a.set(S),o=D,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:y,addToRenderList:C,dispose:d}}function lg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(V,W,ne,B,ee){let H=!1,q=p(V,B,ne,W);r!==q&&(r=q,c(r.object)),H=f(V,B,ne,ee),H&&y(V,B,ne,ee),ee!==null&&e.update(ee,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,R(V,W,ne,B),ee!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function l(){return n.createVertexArray()}function c(V){return n.bindVertexArray(V)}function h(V){return n.deleteVertexArray(V)}function p(V,W,ne,B){let ee=B.wireframe===!0,H=i[W.id];H===void 0&&(H={},i[W.id]=H);let q=V.isInstancedMesh===!0?V.id:0,fe=H[q];fe===void 0&&(fe={},H[q]=fe);let $=fe[ne.id];$===void 0&&($={},fe[ne.id]=$);let ce=$[ee];return ce===void 0&&(ce=u(l()),$[ee]=ce),ce}function u(V){let W=[],ne=[],B=[];for(let ee=0;ee<t;ee++)W[ee]=0,ne[ee]=0,B[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:ne,attributeDivisors:B,object:V,attributes:{},index:null}}function f(V,W,ne,B){let ee=r.attributes,H=W.attributes,q=0,fe=ne.getAttributes();for(let $ in fe)if(fe[$].location>=0){let ue=ee[$],Re=H[$];if(Re===void 0&&($==="instanceMatrix"&&V.instanceMatrix&&(Re=V.instanceMatrix),$==="instanceColor"&&V.instanceColor&&(Re=V.instanceColor)),ue===void 0||ue.attribute!==Re||Re&&ue.data!==Re.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function y(V,W,ne,B){let ee={},H=W.attributes,q=0,fe=ne.getAttributes();for(let $ in fe)if(fe[$].location>=0){let ue=H[$];ue===void 0&&($==="instanceMatrix"&&V.instanceMatrix&&(ue=V.instanceMatrix),$==="instanceColor"&&V.instanceColor&&(ue=V.instanceColor));let Re={};Re.attribute=ue,ue&&ue.data&&(Re.data=ue.data),ee[$]=Re,q++}r.attributes=ee,r.attributesNum=q,r.index=B}function C(){let V=r.newAttributes;for(let W=0,ne=V.length;W<ne;W++)V[W]=0}function m(V){d(V,0)}function d(V,W){let ne=r.newAttributes,B=r.enabledAttributes,ee=r.attributeDivisors;ne[V]=1,B[V]===0&&(n.enableVertexAttribArray(V),B[V]=1),ee[V]!==W&&(n.vertexAttribDivisor(V,W),ee[V]=W)}function S(){let V=r.newAttributes,W=r.enabledAttributes;for(let ne=0,B=W.length;ne<B;ne++)W[ne]!==V[ne]&&(n.disableVertexAttribArray(ne),W[ne]=0)}function D(V,W,ne,B,ee,H,q){q===!0?n.vertexAttribIPointer(V,W,ne,ee,H):n.vertexAttribPointer(V,W,ne,B,ee,H)}function R(V,W,ne,B){C();let ee=B.attributes,H=ne.getAttributes(),q=W.defaultAttributeValues;for(let fe in H){let $=H[fe];if($.location>=0){let ce=ee[fe];if(ce===void 0&&(fe==="instanceMatrix"&&V.instanceMatrix&&(ce=V.instanceMatrix),fe==="instanceColor"&&V.instanceColor&&(ce=V.instanceColor)),ce!==void 0){let ue=ce.normalized,Re=ce.itemSize,me=e.get(ce);if(me===void 0)continue;let re=me.buffer,Ee=me.type,Pe=me.bytesPerElement,oe=Ee===n.INT||Ee===n.UNSIGNED_INT||ce.gpuType===Vo;if(ce.isInterleavedBufferAttribute){let be=ce.data,Ue=be.isInterleavedBuffer===!0?be.stride:be.itemSize,se=ce.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let ge=0;ge<$.locationSize;ge++)d($.location+ge,be.meshPerAttribute);V.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ge=0;ge<$.locationSize;ge++)m($.location+ge);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ge=0;ge<$.locationSize;ge++)D($.location+ge,Re/$.locationSize,Ee,ue,Ue*Pe,(se+Re/$.locationSize*ge)*Pe,oe)}else{if(ce.isInstancedBufferAttribute){for(let be=0;be<$.locationSize;be++)d($.location+be,ce.meshPerAttribute);V.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let be=0;be<$.locationSize;be++)m($.location+be);n.bindBuffer(n.ARRAY_BUFFER,re);for(let be=0;be<$.locationSize;be++)D($.location+be,Re/$.locationSize,Ee,ue,Re*Pe,Re/$.locationSize*be*Pe,oe)}}else if(q!==void 0){let ue=q[fe];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv($.location,ue);break;case 3:n.vertexAttrib3fv($.location,ue);break;case 4:n.vertexAttrib4fv($.location,ue);break;default:n.vertexAttrib1fv($.location,ue)}}}}S()}function N(){z();for(let V in i){let W=i[V];for(let ne in W){let B=W[ne];for(let ee in B){let H=B[ee];for(let q in H)h(H[q].object),delete H[q];delete B[ee]}}delete i[V]}}function P(V){if(i[V.id]===void 0)return;let W=i[V.id];for(let ne in W){let B=W[ne];for(let ee in B){let H=B[ee];for(let q in H)h(H[q].object),delete H[q];delete B[ee]}}delete i[V.id]}function x(V){for(let W in i){let ne=i[W];for(let B in ne){let ee=ne[B];if(ee[V.id]===void 0)continue;let H=ee[V.id];for(let q in H)h(H[q].object),delete H[q];delete ee[V.id]}}}function E(V){for(let W in i){let ne=i[W],B=V.isInstancedMesh===!0?V.id:0,ee=ne[B];if(ee!==void 0){for(let H in ee){let q=ee[H];for(let fe in q)h(q[fe].object),delete q[fe];delete ee[H]}delete ne[B],Object.keys(ne).length===0&&delete i[W]}}}function z(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:O,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:C,enableAttribute:m,disableUnusedAttributes:S}}function cg(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Qn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==dn&&x!==Nn&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),D=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:y,maxTextureSize:C,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:D,maxFragmentUniforms:R,maxSamples:N,samples:P}}function ug(n){let e=this,t=null,i=0,s=!1,r=!1,a=new jn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||i!==0||s;return s=u,i=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,f){let y=p.clippingPlanes,C=p.clipIntersection,m=p.clipShadows,d=n.get(p);if(!s||y===null||y.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,D=S*4,R=d.clippingState||null;l.value=R,R=h(y,u,D,f);for(let N=0;N!==D;++N)R[N]=t[N];d.clippingState=R,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,u,f,y){let C=p!==null?p.length:0,m=null;if(C!==0){if(m=l.value,y!==!0||m===null){let d=f+C*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let D=0,R=f;D!==C;++D,R+=4)a.copy(p[D]).applyMatrix4(S,o),a.normal.toArray(m,R),m[R+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,m}}var ga=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:cs});r.uniforms.tEquirect.value=t;let a=new Xt(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=on),new Ys(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},vd=256,dg=3,fg=20,Gd=256,Hd=16,pg=3,mg=new X,gg=new We,Al=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new Xt(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=mg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,y=l.autoClearStencil,C=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,C===null&&(e.background=l.getClearColor(gg));let m=new Ys(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=y,e.background=C,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vd,$c(e))}_fromTexture(e,t){e.mapping===us||e.mapping===Js?this._setSize(e.image.length===0?vd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=yd(e,!1,!1),i=Math.log2(e)-dg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===us||e.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Md()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_g(),this._integrationMaterial=xg());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-pg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Gd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function yd(n,e,t){return new ga(n,{minFilter:Ci,generateMipmaps:e,type:$n,colorSpace:Sr,depthBuffer:t})}function _a(n,e,t){return new Ln({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Zt,blending:cs,depthTest:!1,depthWrite:!1})}function _g(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gd}u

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
	`)}function xg(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hd}},`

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
	`)}function vg(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fg}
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
	`)}function Md(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bd(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Bo||f===ko)if(e.has(u)){let y=e.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let C=new ga(y.height);return C.fromEquirectangularTexture(n,u),e.set(u,C),u.addEventListener("dispose",c),o(C.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,y=f===Bo||f===ko,C=f===us||f===Js;if(y||C){let m=t.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new Al(n)),m=y?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return y&&S&&S.height>0||C&&S&&l(S)?(i===null&&(i=new Al(n)),m=y?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Bo?u.mapping=us:f===ko&&(u.mapping=Js),u}function l(u){let f=0,y=6;for(let C=0;C<y;C++)u[C]!==void 0&&f++;return f===y}function c(u){let f=u.target;f.removeEventListener("dispose",c);let y=e.get(f);y!==void 0&&(e.delete(f),y.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let y=t.get(f);y!==void 0&&(t.delete(f),y.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Mg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vr("WebGLRenderer: "+i+" extension not supported."),s}}}function bg(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let m in y.attributes)e.remove(y.attributes[m]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let C=r.get(y);C&&(e.remove(C),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,C){return s[C.id]!==void 0||(C.addEventListener("dispose",o),s[C.id]=new WeakRef(C),a.register(C,C.id,C),t.memory.geometries++),C}function h(y){let C=y.attributes;for(let m in C)e.update(C[m],n.ARRAY_BUFFER)}function p(y){let C=y.index,m=y.attributes.position,d=0;if(m===void 0)return;let S=C!==null?C.array.length:m.array.length/3-1,D=m.count>=65535?Lr:Pr,R=new D(Math.ceil(S/3)*6,1),N=R.array;if(C!==null){let x=C.array;d=C.version;for(let E=0,z=0;E<S;E+=3){let O=x[E+0],V=x[E+1],W=x[E+2];N[z++]=O,N[z++]=V,N[z++]=V,N[z++]=W,N[z++]=W,N[z++]=O}}else{d=m.version;for(let x=0,E=0;x<S;x+=3){let z=x+0,O=x+1,V=x+2;N[E++]=z,N[E++]=O,N[E++]=O,N[E++]=V,N[E++]=V,N[E++]=z}}R.version=d;let P=r.get(y);P&&e.remove(P),r.set(y,R)}function u(y){let C=r.get(y);if(C){let m=y.index;m!==null&&C.version<m.version&&p(y)}else p(y);return r.get(y)}function f(){for(let y in s){let C=s[y].deref();C!==void 0&&l(C)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Sg(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){n.drawElements(i,u,r,p*a),t.update(u,i,1)}function c(p,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,p*a,f),t.update(u,i,f))}function h(p,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,f);let C=0;for(let m=0;m<f;m++)C+=u[m];t.update(C,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Tg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wg(n,e,t){let i=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==p){let z=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,C=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],D=0;f===!0&&(D=1),y===!0&&(D=2),C===!0&&(D=3);let R=o.attributes.position.count*D,N=1;R>e.maxTextureSize&&(N=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let P=new Float32Array(R*N*4*p),x=new Ar(P,R,N,p);x.type=Nn,x.needsUpdate=!0;let E=D*4;for(let O=0;O<p;O++){let V=m[O],W=d[O],ne=S[O],B=R*N*4*O;for(let ee=0;ee<V.count;ee++){let H=ee*E;f===!0&&(s.fromBufferAttribute(V,ee),P[B+H+0]=s.x,P[B+H+1]=s.y,P[B+H+2]=s.z,P[B+H+3]=0),y===!0&&(s.fromBufferAttribute(W,ee),P[B+H+4]=s.x,P[B+H+5]=s.y,P[B+H+6]=s.z,P[B+H+7]=0),C===!0&&(s.fromBufferAttribute(ne,ee),P[B+H+8]=s.x,P[B+H+9]=s.y,P[B+H+10]=s.z,P[B+H+11]=ne.itemSize===4?s.w:1)}}u={count:p,texture:x,size:new He(R,N)},i.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let C=0;C<c.length;C++)f+=c[C];let y=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Eg(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=e.get(c,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ag={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function Cg(n,e,t,i,s,r){let a=new Mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));let p=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(h,p),f=new ea(-1,1,1,-1,0,1),y=null,C=null,m=!1,d,S=null,D=[],R=!1;this.setSize=function(N,P){a.setSize(N,P),o!==null&&o.setSize(N,P),l!==null&&l.setSize(N,P);for(let x=0;x<D.length;x++){let E=D[x];E.setSize&&E.setSize(N,P)}},this.setEffects=function(N){D=N,R=D.length>0&&D[0].isRenderPass===!0;let P=a.width,x=a.height;D.length>0&&o===null&&(o=new Mn(P,x,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(P,x,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&D.some(z=>z.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ai(P,x),r===!0&&(c.format=Ri,c.type=ds)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let z=0;z<D.length;z++){let O=D[z];O.setSize&&O.setSize(P,x),E&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(N,P){if(m||N.toneMapping===ui&&D.length===0)return!1;if(S=P,P!==null){let x=P.width,E=P.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return R===!1&&N.setRenderTarget(a),d=N.toneMapping,N.toneMapping=ui,!0},this.hasRenderPass=function(){return R},this.end=function(N,P){N.toneMapping=d,m=!0;let x=a,E=o;for(let z=0;z<D.length;z++){let O=D[z];O.enabled!==!1&&(O.render(N,E,x,P),O.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(y!==N.outputColorSpace||C!==N.toneMapping){y=N.outputColorSpace,C=N.toneMapping,p.defines={},st.getTransfer(y)===dt&&(p.defines.SRGB_TRANSFER="");let z=Ag[C];z&&(p.defines[z]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,N.setRenderTarget(S),N.render(u,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Wd=new ln,Xd=new Ai(1,1),qd=new Vr(1),Yd=new Ar,Zd=new yo,jd=new kr,Sd=[],Td=[],wd=new Float32Array(16),Ed=new Float32Array(9),Ad=new Float32Array(4);function Qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rl(n,e){let t=Td[e];t===void 0&&(t=new Int32Array(e),Td[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Rg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function Pg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function Lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Dg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,i))return;Ad.set(i),n.uniformMatrix2fv(this.addr,!1,Ad),Vt(t,i)}}function Ng(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,i))return;Ed.set(i),n.uniformMatrix3fv(this.addr,!1,Ed),Vt(t,i)}}function Ug(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,i))return;wd.set(i),n.uniformMatrix4fv(this.addr,!1,wd),Vt(t,i)}}function Fg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function Bg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function kg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function zg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function Gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function Hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function Il(n){return n.version===0&&(n.compareFunction=Zc,n.needsUpdate=!0),n}function Wg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Il(Xd):r=Wd,t.setTexture2D(e||r,s)}function Xg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zd,s)}function qg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Il(qd):r=jd,t.setTextureCube(e||r,s)}function Yg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Yd,s)}function Zg(n){switch(n){case 5126:return Rg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return kg;case 5125:return zg;case 36294:return Vg;case 36295:return Gg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function jg(n,e){n.uniform1fv(this.addr,e)}function Jg(n,e){let t=Qs(e,this.size,2);n.uniform2fv(this.addr,t)}function Kg(n,e){let t=Qs(e,this.size,3);n.uniform3fv(this.addr,t)}function $g(n,e){let t=Qs(e,this.size,4);n.uniform4fv(this.addr,t)}function Qg(n,e){let t=Qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function e_(n,e){let t=Qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function t_(n,e){let t=Qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function n_(n,e){n.uniform1iv(this.addr,e)}function i_(n,e){n.uniform2iv(this.addr,e)}function s_(n,e){n.uniform3iv(this.addr,e)}function r_(n,e){n.uniform4iv(this.addr,e)}function a_(n,e){n.uniform1uiv(this.addr,e)}function o_(n,e){n.uniform2uiv(this.addr,e)}function l_(n,e){n.uniform3uiv(this.addr,e)}function c_(n,e){n.uniform4uiv(this.addr,e)}function h_(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Il(Xd):a=Wd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function u_(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zd,r[a])}function d_(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Il(qd):a=jd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function f_(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yd,r[a])}function p_(n){switch(n){case 5126:return jg;case 35664:return Jg;case 35665:return Kg;case 35666:return $g;case 35674:return Qg;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}var dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zg(t.type)}},fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Cd(n,e){n.seq.push(e),n.map[e.id]=e}function m_(n,e,t){let i=n.name,s=i.length;for(hh.lastIndex=0;;){let r=hh.exec(i),a=hh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cd(t,c===void 0?new dh(o,n,e):new fh(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new ph(o),Cd(t,p)),t=p}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);m_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Rd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var g_=37297,__=0;function x_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Id=new Ze;function v_(n){st._getMatrix(Id,st.workingColorSpace,n);let e=`mat3( ${Id.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Tr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+x_(n.getShaderSource(e),o)}else return r}function y_(n,e){let t=v_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[Lc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function b_(n,e){let t=M_[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new X;function S_(){st.getLuminanceCoefficients(El);let n=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function w_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function E_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ma(n){return n!==""}function Ld(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(n){return n.replace(A_,C_)}function C_(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mh(t)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(n){return n.replace(R_,I_)}function I_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ud(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var P_={[na]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function L_(n){return P_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[Js]:"ENVMAP_MODE_REFRACTION"};function N_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[sa]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[ed]:"ENVMAP_BLENDING_ADD"};function F_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":U_[n.combine]||"ENVMAP_BLENDING_NONE"}function O_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=L_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N_(t),p=F_(t),u=T_(t),f=w_(r),y=s.createProgram(),C,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ma).join(`
`),C.length>0&&(C+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ma).join(`
`),m.length>0&&(m+=`
`)):(C=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),m=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?tt.tonemapping_pars_fragment:"",t.toneMapping!==ui?b_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),a=mh(a),a=Ld(a,t),a=Dd(a,t),o=mh(o),o=Ld(o,t),o=Dd(o,t),a=Nd(a),o=Nd(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,C=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,m=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=d+C+a,D=d+m+o,R=Rd(s,s.VERTEX_SHADER,S),N=Rd(s,s.FRAGMENT_SHADER,D);s.attachShader(y,R),s.attachShader(y,N),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(O){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(y)||"",W=s.getShaderInfoLog(R)||"",ne=s.getShaderInfoLog(N)||"",B=V.trim(),ee=W.trim(),H=ne.trim(),q=!0,fe=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,R,N);else{let $=Pd(s,R,"vertex"),ce=Pd(s,N,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+B+`
`+$+`
`+ce)}else B!==""?Ge("WebGLProgram: Program Info Log:",B):(ee===""||H==="")&&(fe=!1);fe&&(O.diagnostics={runnable:q,programLog:B,vertexShader:{log:ee,prefix:C},fragmentShader:{log:H,prefix:m}})}s.deleteShader(R),s.deleteShader(N),x=new $s(s,y),E=E_(s,y)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(y,g_)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=__++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=N,this}var B_=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _h(e),t.set(e,i)),i}},_h=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function k_(n){return n===Zi||n===ha||n===ua}function z_(n,e,t,i,s,r){let a=new Cr,o=new gh,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,E,z,O,V,W){let ne=O.fog,B=V.geometry,ee=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?O.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=e.get(x.envMap||ee,H),fe=u[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ue=ce!==void 0?ce.length:0,Re=0;B.morphAttributes.position!==void 0&&(Re=1),B.morphAttributes.normal!==void 0&&(Re=2),B.morphAttributes.color!==void 0&&(Re=3);let me,re,Ee,Pe;if(fe){let he=fi[fe];me=he.vertexShader,re=he.fragmentShader}else{me=x.vertexShader,re=x.fragmentShader;let he=o.getVertexShaderStage(x),ke=o.getFragmentShaderStage(x);o.update(x,he,ke),Ee=he.id,Pe=ke.id}let oe=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ue=V.isInstancedMesh===!0,se=V.isBatchedMesh===!0,ge=!!x.map,Oe=!!x.matcap,_e=!!q,Ve=_e&&q.isPMREMTexture===!0,bt=!!x.aoMap,ve=!!x.lightMap,Qe=!!x.bumpMap&&x.wireframe===!1,qe=!!x.normalMap,hn=!!x.displacementMap,wt=!!x.emissiveMap,Rt=!!x.metalnessMap,Jt=!!x.roughnessMap,xt=x.anisotropy>0,G=x.clearcoat>0,qt=x.diffuseRoughness>0,gt=x.dispersion>0,St=x.retroreflectivity>0,we=x.iridescence>0,Lt=x.sheen>0,ze=x.transmission>0,Ye=xt&&!!x.anisotropyMap,L=G&&!!x.clearcoatMap,b=G&&!!x.clearcoatNormalMap,Y=G&&!!x.clearcoatRoughnessMap,pe=qt&&!!x.diffuseRoughnessMap,le=we&&!!x.iridescenceMap,xe=we&&!!x.iridescenceThicknessMap,ye=Lt&&!!x.sheenColorMap,ae=Lt&&!!x.sheenRoughnessMap,w=!!x.specularMap,I=!!x.specularColorMap,_=!!x.specularIntensityMap,M=ze&&!!x.transmissionMap,v=ze&&!!x.thicknessMap,A=!!x.gradientMap,U=!!x.alphaMap,F=x.alphaTest>0,Z=!!x.alphaHash,de=!!x.extensions,j=ui;x.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(j=n.toneMapping);let Q=Ve?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Me={shaderID:fe,shaderType:x.type,shaderName:x.name,vertexShader:me,fragmentShader:re,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:Pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:se,batchingColor:se&&V._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&V.instanceColor!==null,instancingMorph:Ue&&V.morphTexture!==null,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ge,matcap:Oe,envMap:_e,envMapMode:_e&&q.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?Q.length-1:null,envMapSize:Ve?Q[0].width:null,aoMap:bt,lightMap:ve,bumpMap:Qe,normalMap:qe,displacementMap:hn,emissiveMap:wt,normalMapObjectSpace:qe&&x.normalMapType===id,normalMapTangentSpace:qe&&x.normalMapType===da,packedNormalMap:qe&&x.normalMapType===da&&k_(x.normalMap.format),metalnessMap:Rt,roughnessMap:Jt,anisotropy:xt,anisotropyMap:Ye,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:Y,diffuseRoughness:qt,diffuseRoughnessMap:pe,dispersion:gt,retroreflection:St,iridescence:we,iridescenceMap:le,iridescenceThicknessMap:xe,sheen:Lt,sheenColorMap:ye,sheenRoughnessMap:ae,specularMap:w,specularColorMap:I,specularIntensityMap:_,transmission:ze,transmissionMap:M,thicknessMap:v,gradientMap:A,opaque:x.transparent===!1&&x.blending===js&&x.alphaToCoverage===!1,alphaMap:U,alphaTest:F,alphaHash:Z,combine:x.combine,mapUv:ge&&f(x.map.channel),aoMapUv:bt&&f(x.aoMap.channel),lightMapUv:ve&&f(x.lightMap.channel),bumpMapUv:Qe&&f(x.bumpMap.channel),normalMapUv:qe&&f(x.normalMap.channel),displacementMapUv:hn&&f(x.displacementMap.channel),emissiveMapUv:wt&&f(x.emissiveMap.channel),metalnessMapUv:Rt&&f(x.metalnessMap.channel),roughnessMapUv:Jt&&f(x.roughnessMap.channel),anisotropyMapUv:Ye&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(x.sheenRoughnessMap.channel),specularMapUv:w&&f(x.specularMap.channel),specularColorMapUv:I&&f(x.specularColorMap.channel),specularIntensityMapUv:_&&f(x.specularIntensityMap.channel),transmissionMapUv:M&&f(x.transmissionMap.channel),thicknessMapUv:v&&f(x.thicknessMap.channel),alphaMapUv:U&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(qe||xt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!B.attributes.uv&&(ge||U),fog:!!ne,useFog:x.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&qe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:be,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Re,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:W.filter(he=>he.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:ge&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:wt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dn,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:de&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&x.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function C(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)E.push(z),E.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(m(E,x),d(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function d(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let E=u[x.type],z;if(E){let O=fi[E];z=gd.clone(O.uniforms)}else z=x.uniforms;return z}function D(x,E){let z=h.get(E);return z!==void 0?++z.usedTimes:(z=new O_(n,E,x,s),c.push(z),h.set(E,z)),z}function R(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function N(x){o.remove(x)}function P(){o.dispose()}return{getParameters:y,getProgramCacheKey:C,getUniforms:S,acquireProgram:D,releaseProgram:R,releaseShaderCache:N,programs:c,dispose:P}}function V_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function G_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Fd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Od(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,y,C,m,d){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:f,material:y,materialVariant:a(u),groupOrder:C,renderOrder:u.renderOrder,z:m,group:d},n[e]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=y,S.materialVariant=a(u),S.groupOrder=C,S.renderOrder=u.renderOrder,S.z=m,S.group=d),e++,S}function l(u,f,y,C,m,d,S){S.reversedDepth===!0&&(m=-m);let D=o(u,f,y,C,m,d);y.transmission>0?i.push(D):y.transparent===!0?s.push(D):t.push(D)}function c(u,f,y,C,m,d){let S=o(u,f,y,C,m,d);y.transmission>0?i.unshift(S):y.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,f){t.length>1&&t.sort(u||G_),i.length>1&&i.sort(f||Fd),s.length>1&&s.sort(f||Fd)}function p(){for(let u=e,f=n.length;u<f;u++){let y=n[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function H_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Od,n.set(i,[a])):s>=r.length?(a=new Od,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function W_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new We};break;case"SpotLight":t={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function X_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var q_=0;function Y_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Z_(n){let e=new W_,t=X_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let s=new X,r=new ut,a=new ut;function o(c){let h=0,p=0,u=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let f=0,y=0,C=0,m=0,d=0,S=0,D=0,R=0,N=0,P=0,x=0,E=0,z=0,O=0;c.sort(Y_);for(let W=0,ne=c.length;W<ne;W++){let B=c[W],ee=B.color,H=B.intensity,q=B.distance,fe=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Zi?fe=B.shadow.map.texture:fe=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=ee.r*H,p+=ee.g*H,u+=ee.b*H;else if(B.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(B.sh.coefficients[$],H);O++}else if(B.isSunLight){let $=e.get(B);if($.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ce=B.shadow,ue=t.get(B);ue.shadowIntensity=ce.intensity,ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize.copy(ce.mapSize).multiply(ce.getFrameExtents()),i.sunShadow[y]=ue,i.sunShadowMap[y]=fe;let Re=ce.getViewportCount();for(let me=0;me<Re;me++)i.sunShadowMatrix[C+me]=ce.getMatrix(me),i.sunShadowCascade[C+me]=ce._cascadeData[me];C+=Re,y++}i.sun[f]=$,f++}else if(B.isDirectionalLight){let $=e.get(B);if($.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ce=B.shadow,ue=t.get(B);ue.shadowIntensity=ce.intensity,ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize=ce.mapSize,i.directionalShadow[m]=ue,i.directionalShadowMap[m]=fe,i.directionalShadowMatrix[m]=B.shadow.matrix,N++}i.directional[m]=$,m++}else if(B.isSpotLight){let $=e.get(B);$.position.setFromMatrixPosition(B.matrixWorld),$.color.copy(ee).multiplyScalar(H),$.distance=q,$.coneCos=Math.cos(B.angle),$.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),$.decay=B.decay,i.spot[S]=$;let ce=B.shadow;if(B.map&&(i.spotLightMap[E]=B.map,E++,ce.updateMatrices(B),B.castShadow&&z++),i.spotLightMatrix[S]=ce.matrix,B.castShadow){let ue=t.get(B);ue.shadowIntensity=ce.intensity,ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize=ce.mapSize,i.spotShadow[S]=ue,i.spotShadowMap[S]=fe,x++}S++}else if(B.isRectAreaLight){let $=e.get(B);$.color.copy(ee).multiplyScalar(H),$.halfWidth.set(B.width*.5,0,0),$.halfHeight.set(0,B.height*.5,0),i.rectArea[D]=$,D++}else if(B.isPointLight){let $=e.get(B);if($.color.copy(B.color).multiplyScalar(B.intensity),$.distance=B.distance,$.decay=B.decay,B.castShadow){let ce=B.shadow,ue=t.get(B);ue.shadowIntensity=ce.intensity,ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize=ce.mapSize,ue.shadowCameraNear=ce.camera.near,ue.shadowCameraFar=ce.camera.far,i.pointShadow[d]=ue,i.pointShadowMap[d]=fe,i.pointShadowMatrix[d]=B.shadow.matrix,P++}i.point[d]=$,d++}else if(B.isHemisphereLight){let $=e.get(B);$.skyColor.copy(B.color).multiplyScalar(H),$.groundColor.copy(B.groundColor).multiplyScalar(H),i.hemi[R]=$,R++}}D>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=u;let V=i.hash;(V.sunLength!==f||V.directionalLength!==m||V.pointLength!==d||V.spotLength!==S||V.rectAreaLength!==D||V.hemiLength!==R||V.numSunShadows!==y||V.numDirectionalShadows!==N||V.numPointShadows!==P||V.numSpotShadows!==x||V.numSpotMaps!==E||V.numLightProbes!==O)&&(i.sun.length=f,i.directional.length=m,i.spot.length=S,i.rectArea.length=D,i.point.length=d,i.hemi.length=R,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=C,i.sunShadowCascade.length=C,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=O,V.sunLength=f,V.directionalLength=m,V.pointLength=d,V.spotLength=S,V.rectAreaLength=D,V.hemiLength=R,V.numSunShadows=y,V.numDirectionalShadows=N,V.numPointShadows=P,V.numSpotShadows=x,V.numSpotMaps=E,V.numLightProbes=O,i.version=q_++)}function l(c,h){let p=0,u=0,f=0,y=0,C=0,m=0,d=h.matrixWorldInverse;for(let S=0,D=c.length;S<D;S++){let R=c[S];if(R.isSunLight){let N=i.sun[p];N.direction.setFromMatrixPosition(R.matrixWorld),N.direction.transformDirection(d),p++}else if(R.isDirectionalLight){let N=i.directional[u];N.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(d),u++}else if(R.isSpotLight){let N=i.spot[y];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(d),N.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(d),y++}else if(R.isRectAreaLight){let N=i.rectArea[C];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(d),a.identity(),r.copy(R.matrixWorld),r.premultiply(d),a.extractRotation(r),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),C++}else if(R.isPointLight){let N=i.point[f];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(d),f++}else if(R.isHemisphereLight){let N=i.hemi[m];N.direction.setFromMatrixPosition(R.matrixWorld),N.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:i}}function Bd(n){let e=new Z_(n),t=[],i=[],s=[];function r(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function j_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bd(n),e.set(s,[o])):r>=a.length?(o=new Bd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`,$_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Q_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],kd=new ut,pa=new X,uh=new X;function ex(n,e,t){let i=new hi,s=new He,r=new He,a=new Ct,o=new To,l=new wo,c={},h=t.maxTextureSize,p={[Yi]:Zt,[Zt]:Yi,[Dn]:Dn},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:J_,fragmentShader:K_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let y=new nn;y.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Xt(y,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let d=this.type;this.render=function(P,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;this.type===Nu&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let z=n.getRenderTarget(),O=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),W=n.state;W.setBlending(cs),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let ne=d!==this.type;ne&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(ee=>ee.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,ee=P.length;B<ee;B++){let H=P[B],q=H.shadow;if(q===void 0){Ge("WebGLShadowMap:",H,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let fe=q.getFrameExtents();s.multiply(fe),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,q.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=$,q.map===null||ne===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Zs){if(H.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Mn(s.x,s.y,{format:Zi,type:$n,minFilter:on,magFilter:on,generateMipmaps:!1}),q.map.texture.name=H.name+".shadowMap",q.map.depthTexture=new Ai(s.x,s.y,Nn),q.map.depthTexture.name=H.name+".shadowMapDepth",q.map.depthTexture.format=wi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ft,q.map.depthTexture.magFilter=Ft}else H.isPointLight?(q.map=new ga(s.x),q.map.depthTexture=new Vr(s.x,Kn)):(q.map=new Mn(s.x,s.y),q.map.depthTexture=new Ai(s.x,s.y,Kn)),q.map.depthTexture.name=H.name+".shadowMap",q.map.depthTexture.format=wi,this.type===na?(q.map.depthTexture.compareFunction=$?Yc:qc,q.map.depthTexture.minFilter=on,q.map.depthTexture.magFilter=on):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ft,q.map.depthTexture.magFilter=Ft);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ce=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();H.isPointLight!==!0&&q.updateMatrices(H,E);let ue=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let Re=0;Re<ce;Re++){let me=q.getCamera(Re);if(H.isPointLight){let re=q.camera,Ee=q.matrix,Pe=H.distance||re.far;Pe!==re.far&&(re.far=Pe,re.updateProjectionMatrix()),pa.setFromMatrixPosition(H.matrixWorld),re.position.copy(pa),uh.copy(re.position),uh.add($_[Re]),re.up.copy(Q_[Re]),re.lookAt(uh),re.updateMatrixWorld(),Ee.makeTranslation(-pa.x,-pa.y,-pa.z),kd.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),q._frustum.setFromProjectionMatrix(kd,re.coordinateSystem,re.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Re),n.clear();else{Re===0&&(n.setRenderTarget(q.map),n.clear());let re=q.getViewport(Re);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),W.viewport(a)}i=q.getFrustum(Re),R(x,E,me,H,ue,this.type)}q.isPointLightShadow!==!0&&this.type===Zs&&S(q,E),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(z,O,V)};function S(P,x){let E=e.update(C);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null?P.mapPass=new Mn(s.x,s.y,{format:Zi,type:$n}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(x,null,E,u,C,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(x,null,E,f,C,null)}function D(P,x,E,z){let O=null,V=E.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(V!==void 0)O=V;else if(O=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=O.uuid,ne=x.uuid,B=c[W];B===void 0&&(B={},c[W]=B);let ee=B[ne];ee===void 0&&(ee=O.clone(),B[ne]=ee,x.addEventListener("dispose",N)),O=ee}if(O.visible=x.visible,O.wireframe=x.wireframe,z===Zs?O.side=x.shadowSide!==null?x.shadowSide:x.side:O.side=x.shadowSide!==null?x.shadowSide:p[x.side],O.alphaMap=x.alphaMap,O.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,O.map=x.map,O.clipShadows=x.clipShadows,O.clippingPlanes=x.clippingPlanes,O.clipIntersection=x.clipIntersection,O.displacementMap=x.displacementMap,O.displacementScale=x.displacementScale,O.displacementBias=x.displacementBias,O.wireframeLinewidth=x.wireframeLinewidth,O.linewidth=x.linewidth,E.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let W=n.properties.get(O);W.light=E}return O}function R(P,x,E,z,O,V){if(P.visible===!1)return;if(P.layers.test(O)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&V===Zs)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,P.matrixWorld);let B=e.update(P),ee=P.material;if(Array.isArray(ee)){let H=B.groups;for(let q=0,fe=H.length;q<fe;q++){let $=H[q],ce=ee[$.materialIndex];if(ce&&ce.visible){let ue=D(P,ce,z,V);P.onBeforeShadow(n,P,x,E,B,ue,$),n.renderBufferDirect(E,null,B,ue,P,$),P.onAfterShadow(n,P,x,E,B,ue,$)}}}else if(ee.visible){let H=D(P,ee,z,V);P.onBeforeShadow(n,P,x,E,B,H,null),n.renderBufferDirect(E,null,B,H,P,null),P.onAfterShadow(n,P,x,E,B,H,null)}}let ne=P.children;for(let B=0,ee=ne.length;B<ee;B++)R(ne[B],x,E,z,O,V)}function N(P){P.target.removeEventListener("dispose",N);for(let E in c){let z=c[E],O=P.target.uuid;O in z&&(z[O].dispose(),delete z[O])}}}function tx(n,e){function t(){let _=!1,M=new Ct,v=null,A=new Ct(0,0,0,0);return{setMask:function(U){v!==U&&!_&&(n.colorMask(U,U,U,U),v=U)},setLocked:function(U){_=U},setClear:function(U,F,Z,de,j){j===!0&&(U*=de,F*=de,Z*=de),M.set(U,F,Z,de),A.equals(M)===!1&&(n.clearColor(U,F,Z,de),A.copy(M))},reset:function(){_=!1,v=null,A.set(-1,0,0,0)}}}function i(){let _=!1,M=!1,v=null,A=null,U=null;return{setReversed:function(F){if(M!==F){let Z=e.get("EXT_clip_control");F?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),M=F;let de=U;U=null,this.setClear(de)}},getReversed:function(){return M},setTest:function(F){F?be(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(F){v!==F&&!_&&(n.depthMask(F),v=F)},setFunc:function(F){if(M&&(F=fd[F]),A!==F){switch(F){case lo:n.depthFunc(n.NEVER);break;case co:n.depthFunc(n.ALWAYS);break;case ho:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case uo:n.depthFunc(n.EQUAL);break;case fo:n.depthFunc(n.GEQUAL);break;case po:n.depthFunc(n.GREATER);break;case mo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}A=F}},setLocked:function(F){_=F},setClear:function(F){U!==F&&(U=F,M&&(F=1-F),n.clearDepth(F))},reset:function(){_=!1,v=null,A=null,U=null,M=!1}}}function s(){let _=!1,M=null,v=null,A=null,U=null,F=null,Z=null,de=null,j=null;return{setTest:function(Q){_||(Q?be(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Q){M!==Q&&!_&&(n.stencilMask(Q),M=Q)},setFunc:function(Q,Me,he){(v!==Q||A!==Me||U!==he)&&(n.stencilFunc(Q,Me,he),v=Q,A=Me,U=he)},setOp:function(Q,Me,he){(F!==Q||Z!==Me||de!==he)&&(n.stencilOp(Q,Me,he),F=Q,Z=Me,de=he)},setLocked:function(Q){_=Q},setClear:function(Q){j!==Q&&(n.clearStencil(Q),j=Q)},reset:function(){_=!1,M=null,v=null,A=null,U=null,F=null,Z=null,de=null,j=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},u={},f=new WeakMap,y=[],C=null,m=!1,d=null,S=null,D=null,R=null,N=null,P=null,x=null,E=new We(0,0,0),z=0,O=!1,V=null,W=null,ne=null,B=null,ee=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,fe=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec($)[1]),q=fe>=1):$.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=fe>=2);let ce=null,ue={},Re=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),re=new Ct().fromArray(Re),Ee=new Ct().fromArray(me);function Pe(_,M,v,A){let U=new Uint8Array(4),F=n.createTexture();n.bindTexture(_,F),n.texParameteri(_,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(_,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<v;Z++)_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY?n.texImage3D(M,0,n.RGBA,1,1,A,0,n.RGBA,n.UNSIGNED_BYTE,U):n.texImage2D(M+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,U);return F}let oe={};oe[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),oe[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),oe[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(n.DEPTH_TEST),a.setFunc(Us),Qe(!1),qe(Ac),be(n.CULL_FACE),bt(cs);function be(_){h[_]!==!0&&(n.enable(_),h[_]=!0)}function Ue(_){h[_]!==!1&&(n.disable(_),h[_]=!1)}function se(_,M){return u[_]!==M?(n.bindFramebuffer(_,M),u[_]=M,_===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=M),_===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=M),!0):!1}function ge(_,M){let v=y,A=!1;if(_){v=f.get(M),v===void 0&&(v=[],f.set(M,v));let U=_.textures;if(v.length!==U.length||v[0]!==n.COLOR_ATTACHMENT0){for(let F=0,Z=U.length;F<Z;F++)v[F]=n.COLOR_ATTACHMENT0+F;v.length=U.length,A=!0}}else v[0]!==n.BACK&&(v[0]=n.BACK,A=!0);A&&n.drawBuffers(v)}function Oe(_){return C!==_?(n.useProgram(_),C=_,!0):!1}let _e={[hs]:n.FUNC_ADD,[Fu]:n.FUNC_SUBTRACT,[Ou]:n.FUNC_REVERSE_SUBTRACT};_e[Bu]=n.MIN,_e[ku]=n.MAX;let Ve={[zu]:n.ZERO,[Vu]:n.ONE,[Gu]:n.SRC_COLOR,[Ic]:n.SRC_ALPHA,[Zu]:n.SRC_ALPHA_SATURATE,[qu]:n.DST_COLOR,[Wu]:n.DST_ALPHA,[Hu]:n.ONE_MINUS_SRC_COLOR,[Pc]:n.ONE_MINUS_SRC_ALPHA,[Yu]:n.ONE_MINUS_DST_COLOR,[Xu]:n.ONE_MINUS_DST_ALPHA,[ju]:n.CONSTANT_COLOR,[Ju]:n.ONE_MINUS_CONSTANT_COLOR,[Ku]:n.CONSTANT_ALPHA,[$u]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(_,M,v,A,U,F,Z,de,j,Q){if(_===cs){m===!0&&(Ue(n.BLEND),m=!1);return}if(m===!1&&(be(n.BLEND),m=!0),_!==Uu){if(_!==d||Q!==O){if((S!==hs||N!==hs)&&(n.blendEquation(n.FUNC_ADD),S=hs,N=hs),Q)switch(_){case js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ia:n.blendFunc(n.ONE,n.ONE);break;case Cc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",_);break}else switch(_){case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",_);break}D=null,R=null,P=null,x=null,E.set(0,0,0),z=0,d=_,O=Q}return}U=U||M,F=F||v,Z=Z||A,(M!==S||U!==N)&&(n.blendEquationSeparate(_e[M],_e[U]),S=M,N=U),(v!==D||A!==R||F!==P||Z!==x)&&(n.blendFuncSeparate(Ve[v],Ve[A],Ve[F],Ve[Z]),D=v,R=A,P=F,x=Z),(de.equals(E)===!1||j!==z)&&(n.blendColor(de.r,de.g,de.b,j),E.copy(de),z=j),d=_,O=!1}function ve(_,M){_.side===Dn?Ue(n.CULL_FACE):be(n.CULL_FACE);let v=_.side===Zt;M&&(v=!v),Qe(v),_.blending===js&&_.transparent===!1?bt(cs):bt(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),a.setFunc(_.depthFunc),a.setTest(_.depthTest),a.setMask(_.depthWrite),r.setMask(_.colorWrite);let A=_.stencilWrite;o.setTest(A),A&&(o.setMask(_.stencilWriteMask),o.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),o.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),wt(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(_){V!==_&&(_?n.frontFace(n.CW):n.frontFace(n.CCW),V=_)}function qe(_){_!==Lu?(be(n.CULL_FACE),_!==W&&(_===Ac?n.cullFace(n.BACK):_===Du?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),W=_}function hn(_){_!==ne&&(q&&n.lineWidth(_),ne=_)}function wt(_,M,v){_?(be(n.POLYGON_OFFSET_FILL),(B!==M||ee!==v)&&(B=M,ee=v,a.getReversed()&&(M=-M,v=-v),n.polygonOffset(M,v))):Ue(n.POLYGON_OFFSET_FILL)}function Rt(_){_?be(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function Jt(_){_===void 0&&(_=n.TEXTURE0+H-1),ce!==_&&(n.activeTexture(_),ce=_)}function xt(_,M,v){v===void 0&&(ce===null?v=n.TEXTURE0+H-1:v=ce);let A=ue[v];A===void 0&&(A={type:void 0,texture:void 0},ue[v]=A),(A.type!==_||A.texture!==M)&&(ce!==v&&(n.activeTexture(v),ce=v),n.bindTexture(_,M||oe[_]),A.type=_,A.texture=M)}function G(){let _=ue[ce];_!==void 0&&_.type!==void 0&&(n.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(_){Xe("WebGLState:",_)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(_){Xe("WebGLState:",_)}}function St(){try{n.texSubImage2D(...arguments)}catch(_){Xe("WebGLState:",_)}}function we(){try{n.texSubImage3D(...arguments)}catch(_){Xe("WebGLState:",_)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(_){Xe("WebGLState:",_)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(_){Xe("WebGLState:",_)}}function Ye(){try{n.texStorage2D(...arguments)}catch(_){Xe("WebGLState:",_)}}function L(){try{n.texStorage3D(...arguments)}catch(_){Xe("WebGLState:",_)}}function b(){try{n.texImage2D(...arguments)}catch(_){Xe("WebGLState:",_)}}function Y(){try{n.texImage3D(...arguments)}catch(_){Xe("WebGLState:",_)}}function pe(_){return p[_]!==void 0?p[_]:n.getParameter(_)}function le(_,M){p[_]!==M&&(n.pixelStorei(_,M),p[_]=M)}function xe(_){re.equals(_)===!1&&(n.scissor(_.x,_.y,_.z,_.w),re.copy(_))}function ye(_){Ee.equals(_)===!1&&(n.viewport(_.x,_.y,_.z,_.w),Ee.copy(_))}function ae(_,M){let v=c.get(M);v===void 0&&(v=new WeakMap,c.set(M,v));let A=v.get(_);A===void 0&&(A=n.getUniformBlockIndex(M,_.name),n.uniformBlockBinding(M,A,A),v.set(_,A))}function w(_,M,v){let U=c.get(M).get(_);l[U]!==v&&(n.bindBufferBase(n.UNIFORM_BUFFER,U,v),l[U]=v)}function I(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},ce=null,ue={},u={},l={},f=new WeakMap,y=[],C=null,m=!1,d=null,S=null,D=null,R=null,N=null,P=null,x=null,E=new We(0,0,0),z=0,O=!1,V=null,W=null,ne=null,B=null,ee=null,re.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Ue,bindFramebuffer:se,drawBuffers:ge,useProgram:Oe,setBlending:bt,setMaterial:ve,setFlipSided:Qe,setCullFace:qe,setLineWidth:hn,setPolygonOffset:wt,setScissorTest:Rt,activeTexture:Jt,bindTexture:xt,unbindTexture:G,compressedTexImage2D:qt,compressedTexImage3D:gt,texImage2D:b,texImage3D:Y,pixelStorei:le,getParameter:pe,updateUBOMapping:ae,uniformBlockBinding:w,texStorage2D:Ye,texStorage3D:L,texSubImage2D:St,texSubImage3D:we,compressedTexSubImage2D:Lt,compressedTexSubImage3D:ze,scissor:xe,viewport:ye,reset:I}}function nx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,p=new Set,u,f=new WeakMap,y=new Set,C=new FinalizationRegistry(L=>y.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,b){return m?new OffscreenCanvas(L,b):wr("canvas")}function S(L,b,Y){let pe=1,le=Ye(L);if((le.width>Y||le.height>Y)&&(pe=Y/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xe=Math.floor(pe*le.width),ye=Math.floor(pe*le.height);u===void 0&&(u=d(xe,ye));let ae=b?d(xe,ye):u;return ae.width=xe,ae.height=ye,ae.getContext("2d").drawImage(L,0,0,xe,ye),Ge("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+xe+"x"+ye+")."),ae}else return"data"in L&&Ge("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function D(L){return L.generateMipmaps}function R(L){n.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(L,b,Y,pe,le,xe=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ye;pe&&(ye=e.get("EXT_texture_norm16"),ye||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=b;if(b===n.RED&&(Y===n.FLOAT&&(ae=n.R32F),Y===n.HALF_FLOAT&&(ae=n.R16F),Y===n.UNSIGNED_BYTE&&(ae=n.R8),Y===n.UNSIGNED_SHORT&&ye&&(ae=ye.R16_EXT),Y===n.SHORT&&ye&&(ae=ye.R16_SNORM_EXT)),b===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.R8UI),Y===n.UNSIGNED_SHORT&&(ae=n.R16UI),Y===n.UNSIGNED_INT&&(ae=n.R32UI),Y===n.BYTE&&(ae=n.R8I),Y===n.SHORT&&(ae=n.R16I),Y===n.INT&&(ae=n.R32I)),b===n.RG&&(Y===n.FLOAT&&(ae=n.RG32F),Y===n.HALF_FLOAT&&(ae=n.RG16F),Y===n.UNSIGNED_BYTE&&(ae=n.RG8),Y===n.UNSIGNED_SHORT&&ye&&(ae=ye.RG16_EXT),Y===n.SHORT&&ye&&(ae=ye.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RG16UI),Y===n.UNSIGNED_INT&&(ae=n.RG32UI),Y===n.BYTE&&(ae=n.RG8I),Y===n.SHORT&&(ae=n.RG16I),Y===n.INT&&(ae=n.RG32I)),b===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),Y===n.UNSIGNED_INT&&(ae=n.RGB32UI),Y===n.BYTE&&(ae=n.RGB8I),Y===n.SHORT&&(ae=n.RGB16I),Y===n.INT&&(ae=n.RGB32I)),b===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ae=n.RGBA32UI),Y===n.BYTE&&(ae=n.RGBA8I),Y===n.SHORT&&(ae=n.RGBA16I),Y===n.INT&&(ae=n.RGBA32I)),b===n.RGB&&(Y===n.UNSIGNED_SHORT&&ye&&(ae=ye.RGB16_EXT),Y===n.SHORT&&ye&&(ae=ye.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),b===n.RGBA){let w=xe?Tr:st.getTransfer(le);Y===n.FLOAT&&(ae=n.RGBA32F),Y===n.HALF_FLOAT&&(ae=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ae=w===dt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&ye&&(ae=ye.RGBA16_EXT),Y===n.SHORT&&ye&&(ae=ye.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function x(L,b){let Y;return L?b===null||b===Kn||b===ds?Y=n.DEPTH24_STENCIL8:b===Nn?Y=n.DEPTH32F_STENCIL8:b===Ks&&(Y=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Kn||b===ds?Y=n.DEPTH_COMPONENT24:b===Nn?Y=n.DEPTH_COMPONENT32F:b===Ks&&(Y=n.DEPTH_COMPONENT16),Y}function E(L,b){return D(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ft&&L.minFilter!==on?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function z(L){let b=new WeakRef(L);i.get(L).__ref=b,y.add(b),C.register(L,b,b)}function O(L){let b=i.get(L).__ref;b!==void 0&&(y.delete(b),C.unregister(b))}function V(L){ne(L.target)}function W(L){B(L.target)}function ne(L){L.removeEventListener("dispose",V),O(L),H(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&p.delete(L)}function B(L){L.removeEventListener("dispose",W),O(L),fe(L)}function ee(){for(let L of y){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):ne(b))}y.clear(),p.clear()}function H(L){let b=i.get(L);if(b.__webglInit===void 0)return;let Y=L.source,pe=f.get(Y);if(pe){let le=pe[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&q(L),Object.keys(pe).length===0&&f.delete(Y)}i.remove(L)}function q(L){let b=i.get(L);n.deleteTexture(b.__webglTexture);let Y=L.source,pe=f.get(Y);delete pe[b.__cacheKey],a.memory.textures--}function fe(L){let b=i.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&ne(Y),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let xe=0;xe<b.__webglFramebuffer[le].length;xe++)n.deleteFramebuffer(b.__webglFramebuffer[le][xe]);else n.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)n.deleteFramebuffer(b.__webglFramebuffer[le]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let pe=L.textures;for(let le=0,xe=pe.length;le<xe;le++){let ye=i.get(pe[le]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(pe[le])}i.remove(L)}let $=0;function ce(){$=0}function ue(){return $}function Re(L){$=L}function me(){let L=$;return L>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,L}function re(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Ee(L,b){let Y=i.get(L);if(L.isVideoTexture&&Lt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let pe=L.image;if(pe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Y,L,b);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+b)}function Pe(L,b){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){ve(Y,L,b);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+b)}function oe(L,b){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){ve(Y,L,b);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+b)}function be(L,b){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){Qe(Y,L,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+b)}let Ue={[Fs]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[go]:n.MIRRORED_REPEAT},se={[Ft]:n.NEAREST,[td]:n.NEAREST_MIPMAP_NEAREST,[ra]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[zo]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},ge={[rd]:n.NEVER,[Zc]:n.ALWAYS,[ad]:n.LESS,[qc]:n.LEQUAL,[od]:n.EQUAL,[Yc]:n.GEQUAL,[ld]:n.GREATER,[cd]:n.NOTEQUAL};function Oe(L,b){if(b.type===Nn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===on||b.magFilter===zo||b.magFilter===ra||b.magFilter===Ci||b.minFilter===on||b.minFilter===zo||b.minFilter===ra||b.minFilter===Ci)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Ue[b.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ue[b.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ue[b.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,se[b.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ge[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ft||b.minFilter!==ra&&b.minFilter!==Ci||b.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function _e(L,b){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",V),z(b));let pe=b.source,le=f.get(pe);le===void 0&&(le={},f.set(pe,le));let xe=re(b);if(xe!==L.__cacheKey){le[xe]===void 0&&(le[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[xe].usedTimes++;let ye=le[L.__cacheKey];ye!==void 0&&(le[L.__cacheKey].usedTimes--,ye.usedTimes===0&&q(b)),L.__cacheKey=xe,L.__webglTexture=le[xe].texture}return Y}function Ve(L,b,Y){return Math.floor(Math.floor(L/Y)/b)}function bt(L,b,Y,pe){let xe=L.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,Y,pe,b.data);else{xe.sort((_,M)=>_.start-M.start);let ye=0;for(let _=1;_<xe.length;_++){let M=xe[ye],v=xe[_],A=M.start+M.count,U=Ve(v.start,b.width,4),F=Ve(M.start,b.width,4);v.start<=A+1&&U===F&&Ve(v.start+v.count-1,b.width,4)===U?M.count=Math.max(M.count,v.start+v.count-M.start):(++ye,xe[ye]=v)}xe.length=ye+1;let ae=t.getParameter(n.UNPACK_ROW_LENGTH),w=t.getParameter(n.UNPACK_SKIP_PIXELS),I=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let _=0,M=xe.length;_<M;_++){let v=xe[_],A=Math.floor(v.start/4),U=Math.ceil(v.count/4),F=A%b.width,Z=Math.floor(A/b.width),de=U,j=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,F),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,F,Z,de,j,Y,pe,b.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ae),t.pixelStorei(n.UNPACK_SKIP_PIXELS,w),t.pixelStorei(n.UNPACK_SKIP_ROWS,I)}}function ve(L,b,Y){let pe=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pe=n.TEXTURE_3D);let le=_e(L,b),xe=b.source;t.bindTexture(pe,L.__webglTexture,n.TEXTURE0+Y);let ye=i.get(xe);if(xe.version!==ye.__version||le===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let j=st.getPrimaries(st.workingColorSpace),Q=b.colorSpace===Ii?null:st.getPrimaries(b.colorSpace),Me=b.colorSpace===Ii||j===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let w=S(b.image,!1,s.maxTextureSize);w=ze(b,w);let I=r.convert(b.format,b.colorSpace),_=r.convert(b.type),M=P(b.internalFormat,I,_,b.normalized,b.colorSpace,b.isVideoTexture);Oe(pe,b);let v,A=b.mipmaps,U=b.isVideoTexture!==!0,F=ye.__version===void 0||le===!0,Z=xe.dataReady,de=E(b,w);if(b.isDepthTexture)M=x(b.format===Ri,b.type),F&&(U?t.texStorage2D(n.TEXTURE_2D,1,M,w.width,w.height):t.texImage2D(n.TEXTURE_2D,0,M,w.width,w.height,0,I,_,null));else if(b.isDataTexture)if(A.length>0){U&&F&&t.texStorage2D(n.TEXTURE_2D,de,M,A[0].width,A[0].height);for(let j=0,Q=A.length;j<Q;j++)v=A[j],U?Z&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,v.width,v.height,I,_,v.data):t.texImage2D(n.TEXTURE_2D,j,M,v.width,v.height,0,I,_,v.data);b.generateMipmaps=!1}else U?(F&&t.texStorage2D(n.TEXTURE_2D,de,M,w.width,w.height),Z&&bt(b,w,I,_)):t.texImage2D(n.TEXTURE_2D,0,M,w.width,w.height,0,I,_,w.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&F&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,M,A[0].width,A[0].height,w.depth);for(let j=0,Q=A.length;j<Q;j++)if(v=A[j],b.format!==Qn)if(I!==null)if(U){if(Z)if(b.layerUpdates.size>0){let Me=sh(v.width,v.height,b.format,b.type);for(let he of b.layerUpdates){let ke=v.data.subarray(he*Me/v.data.BYTES_PER_ELEMENT,(he+1)*Me/v.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,he,v.width,v.height,1,I,ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,v.width,v.height,w.depth,I,v.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,M,v.width,v.height,w.depth,0,v.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,v.width,v.height,w.depth,I,_,v.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,M,v.width,v.height,w.depth,0,I,_,v.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{U&&F&&t.texStorage2D(n.TEXTURE_2D,de,M,A[0].width,A[0].height);for(let j=0,Q=A.length;j<Q;j++)v=A[j],b.format!==Qn?I!==null?U?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,v.width,v.height,I,v.data):t.compressedTexImage2D(n.TEXTURE_2D,j,M,v.width,v.height,0,v.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?Z&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,v.width,v.height,I,_,v.data):t.texImage2D(n.TEXTURE_2D,j,M,v.width,v.height,0,I,_,v.data)}else if(b.isDataArrayTexture)if(U){if(F&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,M,w.width,w.height,w.depth),Z)if(b.layerUpdates.size>0){let j=sh(w.width,w.height,b.format,b.type);for(let Q of b.layerUpdates){let Me=w.data.subarray(Q*j/w.data.BYTES_PER_ELEMENT,(Q+1)*j/w.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,w.width,w.height,1,I,_,Me)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,I,_,w.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,M,w.width,w.height,w.depth,0,I,_,w.data);else if(b.isData3DTexture)U?(F&&t.texStorage3D(n.TEXTURE_3D,de,M,w.width,w.height,w.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,I,_,w.data)):t.texImage3D(n.TEXTURE_3D,0,M,w.width,w.height,w.depth,0,I,_,w.data);else if(b.isFramebufferTexture){if(F)if(U)t.texStorage2D(n.TEXTURE_2D,de,M,w.width,w.height);else{let j=w.width,Q=w.height;for(let Me=0;Me<de;Me++)t.texImage2D(n.TEXTURE_2D,Me,M,j,Q,0,I,_,null),j>>=1,Q>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let j=n.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),w.parentNode!==j){j.appendChild(w),p.add(b),j.onpaint=Q=>{let Me=Q.changedElements;for(let he of p)Me.includes(he.image)&&(he.needsUpdate=!0)},j.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,w);else{let Me=n.RGBA,he=n.RGBA,ke=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Me,he,ke,w)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(A.length>0){if(U&&F){let j=Ye(A[0]);t.texStorage2D(n.TEXTURE_2D,de,M,j.width,j.height)}for(let j=0,Q=A.length;j<Q;j++)v=A[j],U?Z&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,I,_,v):t.texImage2D(n.TEXTURE_2D,j,M,I,_,v);b.generateMipmaps=!1}else if(U){if(F){let j=Ye(w);t.texStorage2D(n.TEXTURE_2D,de,M,j.width,j.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,I,_,w)}else t.texImage2D(n.TEXTURE_2D,0,M,I,_,w);D(b)&&b.mipmapsAutoUpdate===!0&&R(pe),ye.__version=xe.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Qe(L,b,Y){if(b.image.length!==6)return;let pe=_e(L,b),le=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Y);let xe=i.get(le);if(le.version!==xe.__version||pe===!0){t.activeTexture(n.TEXTURE0+Y);let ye=st.getPrimaries(st.workingColorSpace),ae=b.colorSpace===Ii?null:st.getPrimaries(b.colorSpace),w=b.colorSpace===Ii||ye===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let I=b.isCompressedTexture||b.image[0].isCompressedTexture,_=b.image[0]&&b.image[0].isDataTexture,M=[];for(let he=0;he<6;he++)!I&&!_?M[he]=S(b.image[he],!0,s.maxCubemapSize):M[he]=_?b.image[he].image:b.image[he],M[he]=ze(b,M[he]);let v=M[0],A=r.convert(b.format,b.colorSpace),U=r.convert(b.type),F=P(b.internalFormat,A,U,b.normalized,b.colorSpace),Z=b.isVideoTexture!==!0,de=xe.__version===void 0||pe===!0,j=le.dataReady,Q=E(b,v);Oe(n.TEXTURE_CUBE_MAP,b);let Me;if(b.isDepthTexture){if(F=x(b.format===Ri,b.type),de)if(Z)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,F,v.width,v.height);else for(let he=0;he<6;he++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,F,v.width,v.height,0,A,U,null)}else if(I){Z&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Q,F,v.width,v.height);for(let he=0;he<6;he++){Me=M[he].mipmaps;for(let ke=0;ke<Me.length;ke++){let Ke=Me[ke];b.format!==Qn?A!==null?Z?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,Ke.width,Ke.height,A,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,F,Ke.width,Ke.height,0,Ke.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,0,0,Ke.width,Ke.height,A,U,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke,F,Ke.width,Ke.height,0,A,U,Ke.data)}}}else{if(Me=b.mipmaps,Z&&de){Me.length>0&&Q++;let he=Ye(M[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Q,F,he.width,he.height)}for(let he=0;he<6;he++)if(_){Z?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,M[he].width,M[he].height,A,U,M[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,F,M[he].width,M[he].height,0,A,U,M[he].data);for(let ke=0;ke<Me.length;ke++){let Bt=Me[ke].image[he].image;Z?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,Bt.width,Bt.height,A,U,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,F,Bt.width,Bt.height,0,A,U,Bt.data)}}else{Z?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,A,U,M[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,F,A,U,M[he]);for(let ke=0;ke<Me.length;ke++){let Ke=Me[ke];Z?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,0,0,A,U,Ke.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ke+1,F,A,U,Ke.image[he])}}}D(b)&&b.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),xe.__version=le.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function qe(L,b,Y,pe,le,xe){let ye=r.convert(Y.format,Y.colorSpace),ae=r.convert(Y.type),w=P(Y.internalFormat,ye,ae,Y.normalized,Y.colorSpace),I=i.get(b),_=i.get(Y);if(_.__renderTarget=b,!I.__hasExternalTextures){let M=Math.max(1,b.width>>xe),v=Math.max(1,b.height>>xe);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,xe,w,M,v,b.depth,0,ye,ae,null):t.texImage2D(le,xe,w,M,v,0,ye,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),we(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,le,_.__webglTexture,0,St(b)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,le,_.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function hn(L,b,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,L),b.depthBuffer){let pe=b.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,xe=x(b.stencilBuffer,le),ye=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(b),xe,b.width,b.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(b),xe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,xe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,L)}else{let pe=b.textures;for(let le=0;le<pe.length;le++){let xe=pe[le],ye=r.convert(xe.format,xe.colorSpace),ae=r.convert(xe.type),w=P(xe.internalFormat,ye,ae,xe.normalized,xe.colorSpace);we(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(b),w,b.width,b.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(b),w,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,w,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(L,b,Y){let pe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(b.depthTexture);le.__renderTarget=b;let xe=pe?b.depthTexture.image[0]:b.depthTexture.image;(!le.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),pe?be(b.depthTexture,0):Ee(b.depthTexture,0);let ye=le.__webglTexture,ae=St(b),w=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,I=b.depthTexture.format===Ri?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===wi)we(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,I,w,ye,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,I,w,ye,0);else if(b.depthTexture.format===Ri)we(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,I,w,ye,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,I,w,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(L){let b=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let pe=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pe){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=pe}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let pe=0;pe<6;pe++)wt(b.__webglFramebuffer[pe],L,pe);else L.texture.mipmaps.length>0?wt(b.__webglFramebuffer[0],L,0):wt(b.__webglFramebuffer,L,0);else if(Y){b.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[pe]),b.__webglDepthbuffer[pe]===void 0)b.__webglDepthbuffer[pe]=n.createRenderbuffer(),hn(b.__webglDepthbuffer[pe],L,!1);else{let le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,xe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),hn(b.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(L,b,Y){let pe=i.get(L);b!==void 0&&qe(pe.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Rt(L)}function xt(L){let b=L.texture,Y=i.get(L),pe=i.get(b);L.addEventListener("dispose",W),z(L);let le=L.textures,xe=L.isWebGLCubeRenderTarget===!0,ye=le.length>1;if(ye||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=b.version,a.memory.textures++),xe){Y.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(b.mipmaps.length>0){Y.__webglFramebuffer[ae]=[];for(let w=0;w<b.mipmaps.length;w++)Y.__webglFramebuffer[ae][w]=n.createFramebuffer()}else Y.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ae=0;ae<b.mipmaps.length;ae++)Y.__webglFramebuffer[ae]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ae=0,w=le.length;ae<w;ae++){let I=i.get(le[ae]);I.__webglTexture===void 0&&(I.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&we(L)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ae=0;ae<le.length;ae++){let w=le[ae];Y.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ae]);let I=r.convert(w.format,w.colorSpace),_=r.convert(w.type),M=P(w.internalFormat,I,_,w.normalized,w.colorSpace,L.isXRRenderTarget===!0),v=St(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,v,M,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),hn(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,b);for(let ae=0;ae<6;ae++)if(b.mipmaps.length>0)for(let w=0;w<b.mipmaps.length;w++)qe(Y.__webglFramebuffer[ae][w],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,w);else qe(Y.__webglFramebuffer[ae],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);D(b)?R(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ae=0,w=le.length;ae<w;ae++){let I=le[ae],_=i.get(I),M=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(M=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(M,_.__webglTexture),Oe(M,I),qe(Y.__webglFramebuffer,L,I,n.COLOR_ATTACHMENT0+ae,M,0),D(I)&&R(M)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,pe.__webglTexture),Oe(ae,b),b.mipmaps.length>0)for(let w=0;w<b.mipmaps.length;w++)qe(Y.__webglFramebuffer[w],L,b,n.COLOR_ATTACHMENT0,ae,w);else qe(Y.__webglFramebuffer,L,b,n.COLOR_ATTACHMENT0,ae,0);D(b)?R(ae):b.mipmaps.length>0&&n.texParameteri(ae,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Rt(L)}function G(L){let b=L.textures;for(let Y=0,pe=b.length;Y<pe;Y++){let le=b[Y];if(D(le)&&le.mipmapsAutoUpdate===!0){let xe=N(L),ye=i.get(le).__webglTexture;t.bindTexture(xe,ye),R(xe),t.unbindTexture()}}}let qt=[];function gt(L){if(L.samples>0){if(we(L)===!1){let b=L.textures,Y=L.width,pe=L.height,le=n.COLOR_BUFFER_BIT,xe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(L),ae=b.length>1;if(ae)for(let I=0;I<b.length;I++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let I=0;I<b.length;I++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[I]);let _=i.get(b[I]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_,0)}n.blitFramebuffer(0,0,Y,pe,0,0,Y,pe,le,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+I),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&qt.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let I=0;I<b.length;I++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,ye.__webglColorRenderbuffer[I]);let _=i.get(b[I]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,_,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function St(L){return Math.min(s.maxSamples,L.samples)}function we(L){let b=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(L){let b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function ze(L,b){let Y=L.colorSpace,pe=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Sr&&Y!==Ii&&(st.getTransfer(Y)===dt?(pe!==Qn||le!==dn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",Y)),b}function Ye(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=ce,this.getTextureUnits=ue,this.setTextureUnits=Re,this.setTexture2D=Ee,this.setTexture2DArray=Pe,this.setTexture3D=oe,this.setTextureCube=be,this.rebindTextures=Jt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=we,this.dispose=ee}function ix(n,e){function t(i,s=Ii){let r,a=st.getTransfer(s);if(i===dn)return n.UNSIGNED_BYTE;if(i===Go)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ho)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zc)return n.BYTE;if(i===Vc)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===Vo)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===$n)return n.HALF_FLOAT;if(i===Wc)return n.ALPHA;if(i===Xc)return n.RGB;if(i===Qn)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===Ri)return n.DEPTH_STENCIL;if(i===Wo)return n.RED;if(i===Xo)return n.RED_INTEGER;if(i===Zi)return n.RG;if(i===qo)return n.RG_INTEGER;if(i===Yo)return n.RGBA_INTEGER;if(i===aa||i===oa||i===la||i===ca)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zo||i===jo||i===Jo||i===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$o||i===Qo||i===el||i===tl||i===nl||i===ha||i===il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$o||i===Qo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===tl)return r.COMPRESSED_R11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ha)return r.COMPRESSED_RG11_EAC;if(i===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===al)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ol)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xl||i===vl||i===yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xl)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===bl||i===ua||i===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ln({vertexShader:sx,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends oi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,f=null,y=null,C=typeof XRWebGLBinding<"u",m=new xh,d={},S=t.getContextAttributes(),D=null,R=null,N=[],P=[],x=new He,E=null,z=null,O=new tn;O.viewport=new Ct;let V=new tn;V.viewport=new Ct;let W=[O,V],ne=new Fo,B=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ee=N[re];return Ee===void 0&&(Ee=new Vs,N[re]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(re){let Ee=N[re];return Ee===void 0&&(Ee=new Vs,N[re]=Ee),Ee.getGripSpace()},this.getHand=function(re){let Ee=N[re];return Ee===void 0&&(Ee=new Vs,N[re]=Ee),Ee.getHandSpace()};function H(re){let Ee=P.indexOf(re.inputSource);if(Ee===-1)return;let Pe=N[Ee];Pe!==void 0&&(Pe.update(re.inputSource,re.frame,c||a),Pe.dispatchEvent({type:re.type,data:re.inputSource}))}function q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",fe);for(let re=0;re<N.length;re++){let Ee=P[re];Ee!==null&&(P[re]=null,N[re].disconnect(Ee))}B=null,ee=null,m.reset();for(let re in d)delete d[re];if(e.setRenderTarget(D),f=null,u=null,p=null,s=null,R=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),z!==null){let re=z.camera;re.fov=z.fov,re.zoom=z.zoom,re.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&C&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",q),s.addEventListener("inputsourceschange",fe),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,oe=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=S.stencil?Ri:wi,oe=S.stencil?ds:Kn);let Ue={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),R=new Mn(u.textureWidth,u.textureHeight,{format:Qn,type:dn,depthTexture:new Ai(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function fe(re){for(let Ee=0;Ee<re.removed.length;Ee++){let Pe=re.removed[Ee],oe=P.indexOf(Pe);oe>=0&&(P[oe]=null,N[oe].disconnect(Pe))}for(let Ee=0;Ee<re.added.length;Ee++){let Pe=re.added[Ee],oe=P.indexOf(Pe);if(oe===-1){for(let Ue=0;Ue<N.length;Ue++)if(Ue>=P.length){P.push(Pe),oe=Ue;break}else if(P[Ue]===null){P[Ue]=Pe,oe=Ue;break}if(oe===-1)break}let be=N[oe];be&&be.connect(Pe)}}function $(re,Ee){Ee===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ee.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Ee=re.near,Pe=re.far;m.texture!==null&&(m.depthNear>0&&(Ee=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),ne.near=V.near=O.near=Ee,ne.far=V.far=O.far=Pe,(B!==ne.near||ee!==ne.far)&&(s.updateRenderState({depthNear:ne.near,depthFar:ne.far}),B=ne.near,ee=ne.far),ne.layers.mask=re.layers.mask|6,O.layers.mask=ne.layers.mask&-5,V.layers.mask=ne.layers.mask&-3;let oe=re.parent,be=ne.cameras;$(ne,oe);for(let Ue=0;Ue<be.length;Ue++)$(be[Ue],oe);ne.projectionMatrix.copy(O.projectionMatrix),ne.projectionMatrixInverse.copy(O.projectionMatrixInverse),z===null&&re.isPerspectiveCamera&&(z={camera:re,fov:re.fov,zoom:re.zoom}),ce(re,ne,oe)};function ce(re,Ee,Pe){Pe===null?re.matrix.copy(Ee.matrixWorld):(re.matrix.copy(Pe.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ee.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ee.projectionMatrix),re.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=ks*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(re){l=re,u!==null&&(u.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ne)},this.getCameraTexture=function(re){return d[re]};let ue=null;function Re(re,Ee){if(h=Ee.getViewerPose(c||a),y=Ee,h!==null){let Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(R,f.framebuffer),e.setRenderTarget(R));let oe=!1;Pe.length!==ne.cameras.length&&(ne.cameras.length=0,oe=!0);for(let ge=0;ge<Pe.length;ge++){let Oe=Pe[ge],_e=null;if(f!==null)_e=f.getViewport(Oe);else{let bt=p.getViewSubImage(u,Oe);_e=bt.viewport,ge===0&&(e.setRenderTargetTextures(R,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(R))}let Ve=W[ge];Ve===void 0&&(Ve=new tn,Ve.layers.enable(ge),Ve.viewport=new Ct,W[ge]=Ve),Ve.matrix.fromArray(Oe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Oe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(_e.x,_e.y,_e.width,_e.height),ge===0&&(ne.matrix.copy(Ve.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),oe===!0&&ne.cameras.push(Ve)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){p=i.getBinding();let ge=p.getDepthInformation(Pe[0]);ge&&ge.isValid&&ge.texture&&m.init(ge,s.renderState)}if(be&&be.includes("camera-access")&&C){e.state.unbindTexture(),p=i.getBinding();for(let ge=0;ge<Pe.length;ge++){let Oe=Pe[ge].camera;if(Oe){let _e=d[Oe];_e||(_e=new Gr,d[Oe]=_e);let Ve=p.getCameraImage(Oe);_e.sourceTexture=Ve}}}}for(let Pe=0;Pe<N.length;Pe++){let oe=P[Pe],be=N[Pe];oe!==null&&be!==void 0&&be.update(oe,Ee,c||a)}ue&&ue(re,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),y=null}let me=new zd;me.setAnimationLoop(Re),this.setAnimationLoop=function(re){ue=re},this.dispose=function(){}}},ax=new ut,Jd=new Ze;Jd.set(-1,0,0,0,1,0,0,0,1);function ox(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,th(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,D,R){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),p(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&f(m,d,R)):d.isMeshMatcapMaterial?(r(m,d),y(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),C(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,S,D):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Zt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Zt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=e.get(d),D=S.envMap,R=S.envMapRotation;D&&(m.envMap.value=D,m.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(R)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,D){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=D*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,S){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Zt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,d){d.matcap&&(m.matcap.value=d.matcap)}function C(m,d){let S=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lx(n,e,t,i){let s={},r={};function a(S,D){let R=D.program;i.uniformBlockBinding(S,R,s[S.id])}function o(S,D){let R=s[S.id];R===void 0&&(y(S),R=l(S),s[S.id]=R,S.addEventListener("dispose",m));let N=D.program;i.updateUBOMapping(S,N);let P=e.render.frame;r[S.id]!==P&&(c(S),r[S.id]=P)}function l(S){let D=n.createBuffer(),R=S.__size,N=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,D),n.bufferData(n.UNIFORM_BUFFER,R,N),n.bindBuffer(n.UNIFORM_BUFFER,null),D}function c(S){let D=s[S.id],R=S.uniforms,N=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,D);for(let P=0,x=R.length;P<x;P++){let E=R[P];if(Array.isArray(E))for(let z=0,O=E.length;z<O;z++)h(E[z],P,z,N);else h(E,P,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,D,R,N){if(u(S,D,R,N)===!0){let P=S.__offset,x=S.value;if(Array.isArray(x)){let E=0;for(let z=0;z<x.length;z++){let O=x[z],V=C(O,!0);p(O,S.__data,E),E+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,P,S.__data)}}function p(S,D,R){typeof S=="number"||typeof S=="boolean"?D[R]=S:S.isMatrix3?(D[R]=S.elements[0],D[R+1]=S.elements[1],D[R+2]=S.elements[2],D[R+3]=0,D[R+4]=S.elements[3],D[R+5]=S.elements[4],D[R+6]=S.elements[5],D[R+7]=0,D[R+8]=S.elements[6],D[R+9]=S.elements[7],D[R+10]=S.elements[8],D[R+11]=0):ArrayBuffer.isView(S)?D.set(S.subarray(0,D.length-R),R):S.toArray(D,R)}function u(S,D,R,N){let P=S.value,x=D+"_"+R;if(Array.isArray(P)){N[x]===void 0&&(N[x]=[]);let E=N[x],z=!1;for(let O=0;O<P.length;O++)f(P[O],E,O)===!0&&(z=!0);return z}return f(P,N,x)}function f(S,D,R){if(D[R]===void 0)return typeof S=="number"||typeof S=="boolean"?D[R]=S:ArrayBuffer.isView(S)?D[R]=S.slice():D[R]=S.clone(),!0;{let N=D[R];if(typeof S=="number"||typeof S=="boolean"){if(N!==S)return D[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(N.equals(S)===!1)return N.copy(S),!0}}return!1}function y(S){let D=S.uniforms,R=0,N=16;for(let x=0,E=D.length;x<E;x++){let z=Array.isArray(D[x])?D[x]:[D[x]];for(let O=0,V=z.length;O<V;O++){let W=z[O],ne=Array.isArray(W.value)?W.value:[W.value],B=Array.isArray(D[x])||Array.isArray(W.value),ee=R;for(let q=0,fe=ne.length;q<fe;q++){let $=ne[q],ce=C($,B),ue=R%N,Re=ue%ce.boundary,me=ue+Re;R+=Re,me!==0&&N-me<ce.storage&&(R+=N-me),q===0&&(ee=R),R+=ce.storage}let H=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new H((R-ee)/Float32Array.BYTES_PER_ELEMENT),W.__offset=ee}}let P=R%N;return P>0&&(R+=N-P),S.__size=R,S.__cache={},this}function C(S,D){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=16,R.storage=48):S.isMatrix4?(R.boundary=16,R.storage=64):S.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",S),D===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function m(S){let D=S.target;D.removeEventListener("dispose",m),n.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function d(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:d}}var cx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function hx(){return di===null&&(di=new Ur(cx,16,16,Zi,$n),di.name="DFG_LUT",di.minFilter=on,di.magFilter=on,di.wrapS=ai,di.wrapT=ai,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Cl=class{constructor(e={}){let{canvas:t=hd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=dn}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=a;let C=f,m=new Set([Yo,qo,Xo]),d=new Set([dn,Kn,Ks,ds,Go,Ho]),S=new Uint32Array(4),D=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},N=null,P=null,x=[],E=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,V=!1,W=null,ne=null,B=null,ee=null;this._outputColorSpace=yn;let H=0,q=0,fe=null,$=-1,ce=null,ue=new Ct,Re=new Ct,me=null,re=new We(0),Ee=0,Pe=t.width,oe=t.height,be=1,Ue=null,se=null,ge=new Ct(0,0,Pe,oe),Oe=new Ct(0,0,Pe,oe),_e=!1,Ve=new hi,bt=new bo,ve=!1,Qe=!1,qe=new ut,hn=new X,wt=new Ct,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function xt(){return fe===null?be:1}let G=i;function qt(T,k){return t.getContext(T,k)}let gt,St,we,Lt,ze,Ye,L,b,Y,pe,le,xe,ye,ae,w,I,_,M,v,A,U,F,Z;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",he,!1),G===null){let k="webgl2";if(G=qt(k,T),G===null)throw qt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(T){throw t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Xe("WebGLRenderer: "+T.message),T}function de(){gt=new Mg(G),gt.init(),U=new ix(G,gt),St=new hg(G,gt,e,U),we=new tx(G,gt),St.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),ne=G.createFramebuffer(),B=G.createFramebuffer(),ee=G.createFramebuffer(),Lt=new Tg(G),ze=new V_,Ye=new nx(G,gt,we,ze,St,U,Lt),L=new yg(O),b=new Ep(G),F=new lg(G,b),Y=new bg(G,b,Lt,F),pe=new Eg(G,Y,b,F,Lt),M=new wg(G,St,Ye),w=new ug(ze),le=new z_(O,L,gt,St,F,w),xe=new ox(O,ze),ye=new H_,ae=new j_(gt),_=new og(O,L,we,pe,y,l),I=new ex(O,pe,St),Z=new lx(G,Lt,St,we),v=new cg(G,gt,Lt),A=new Sg(G,gt,Lt),Lt.programs=le.programs,O.capabilities=St,O.extensions=gt,O.properties=ze,O.renderLists=ye,O.shadowMap=I,O.state=we,O.info=Lt}C!==dn&&(z=new Cg(C,t.width,t.height,o,s,r));let j=new vh(O,G);this.xr=j,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(T){T!==void 0&&(be=T,this.setSize(Pe,oe,!1))},this.getSize=function(T){return T.set(Pe,oe)},this.setSize=function(T,k,te=!0){if(j.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=T,oe=k,t.width=Math.floor(T*be),t.height=Math.floor(k*be),te===!0&&(t.style.width=T+"px",t.style.height=k+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Pe*be,oe*be).floor()},this.setDrawingBufferSize=function(T,k,te){Pe=T,oe=k,be=te,t.width=Math.floor(T*te),t.height=Math.floor(k*te),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(C===dn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ue)},this.getViewport=function(T){return T.copy(ge)},this.setViewport=function(T,k,te,J){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,k,te,J),we.viewport(ue.copy(ge).multiplyScalar(xt()).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,k,te,J){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,k,te,J),we.scissor(Re.copy(Oe).multiplyScalar(xt()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(T){we.setScissorTest(_e=T)},this.setOpaqueSort=function(T){Ue=T},this.setTransparentSort=function(T){se=T},this.getClearColor=function(T){return T.copy(_.getClearColor())},this.setClearColor=function(){_.setClearColor(...arguments)},this.getClearAlpha=function(){return _.getClearAlpha()},this.setClearAlpha=function(){_.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,te=!0){let J=0;if(T){let K=!1;if(fe!==null){let Te=fe.texture.format;K=m.has(Te)}if(K){let Te=fe.texture.type,Le=d.has(Te),Se=_.getClearColor(),Ce=_.getClearAlpha(),Fe=Se.r,Je=Se.g,nt=Se.b;Le?(S[0]=Fe,S[1]=Je,S[2]=nt,S[3]=Ce,G.clearBufferuiv(G.COLOR,0,S)):(D[0]=Fe,D[1]=Je,D[2]=nt,D[3]=Ce,G.clearBufferiv(G.COLOR,0,D))}else J|=G.COLOR_BUFFER_BIT}k&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),W=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",he,!1),_.dispose(),ye.dispose(),ae.dispose(),Ye.dispose(),ze.dispose(),L.dispose(),pe.dispose(),Y.dispose(),F.dispose(),Z.dispose(),le.dispose(),j.dispose(),j.removeEventListener("sessionstart",sr),j.removeEventListener("sessionend",je),pt.stop()};function Q(T){T.preventDefault(),Er("WebGLRenderer: Context Lost."),V=!0}function Me(){Er("WebGLRenderer: Context Restored."),V=!1;let T=Lt.autoReset,k=I.enabled,te=I.autoUpdate,J=I.needsUpdate,K=I.type;de(),Lt.autoReset=T,I.enabled=k,I.autoUpdate=te,I.needsUpdate=J,I.type=K}function he(T){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ke(T){let k=T.target;k.removeEventListener("dispose",ke),Ke(k)}function Ke(T){Bt(T),ze.remove(T)}function Bt(T){let k=ze.get(T).programs;k!==void 0&&(k.forEach(function(te){le.releaseProgram(te)}),T.isShaderMaterial&&le.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,te,J,K,Te){k===null&&(k=Rt);let Le=K.isMesh&&K.matrixWorld.determinantAffine()<0,Se=yf(T,k,te,J,K);we.setMaterial(J,Le);let Ce=te.index,Fe=1;if(J.wireframe===!0){if(Ce=Y.getWireframeAttribute(te),Ce===void 0)return;Fe=2}let Je=te.drawRange,nt=te.attributes.position,De=Je.start*Fe,it=(Je.start+Je.count)*Fe;Te!==null&&(De=Math.max(De,Te.start*Fe),it=Math.min(it,(Te.start+Te.count)*Fe)),Ce!==null?(De=Math.max(De,0),it=Math.min(it,Ce.count)):nt!=null&&(De=Math.max(De,0),it=Math.min(it,nt.count));let Nt=it-De;if(Nt<0||Nt===1/0)return;F.setup(K,J,Se,te,Ce);let Tt,vt=v;if(Ce!==null&&(Tt=b.get(Ce),vt=A,vt.setIndex(Tt)),K.isMesh)J.wireframe===!0?(we.setLineWidth(J.wireframeLinewidth*xt()),vt.setMode(G.LINES)):vt.setMode(G.TRIANGLES);else if(K.isLine){let Kt=J.linewidth;Kt===void 0&&(Kt=1),we.setLineWidth(Kt*xt()),K.isLineSegments?vt.setMode(G.LINES):K.isLineLoop?vt.setMode(G.LINE_LOOP):vt.setMode(G.LINE_STRIP)}else K.isPoints?vt.setMode(G.POINTS):K.isSprite&&vt.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))vt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Kt=K._multiDrawStarts,Ne=K._multiDrawCounts,rn=K._multiDrawCount,ht=Ce?b.get(Ce).bytesPerElement:1,es=ze.get(J).currentProgram.getUniforms();for(let $t=0;$t<rn;$t++)es.setValue(G,"_gl_DrawID",$t),vt.render(Kt[$t]/ht,Ne[$t])}else if(K.isInstancedMesh)vt.renderInstances(De,Nt,K.count);else if(te.isInstancedBufferGeometry){let Kt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ne=Math.min(te.instanceCount,Kt);vt.renderInstances(De,Nt,Ne)}else vt.render(De,Nt)};function ti(T,k,te,J){W!==null&&T.isNodeMaterial&&W.setObject(J,T),ve===!0&&w.setState(T,te,!1),T.transparent===!0&&T.side===Dn&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,pn(T,k,J),T.side=Yi,T.needsUpdate=!0,pn(T,k,J),T.side=Dn):pn(T,k,J)}this.compile=function(T,k,te=null){te===null&&(te=T),W!==null&&W.renderStart(T,k,te),P=ae.get(te),P.init(k),E.push(P),te.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(P.pushLight(K),K.castShadow&&P.pushShadow(K))}),T!==te&&T.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(P.pushLight(K),K.castShadow&&P.pushShadow(K))}),P.setupLights(),W!==null&&W.updateLights(P.state.lightsArray),Qe=this.localClippingEnabled,ve=w.init(this.clippingPlanes,Qe),ve===!0&&w.setGlobalState(this.clippingPlanes,k),W!==null&&I.render(P.state.shadowsArray,te,k);let J=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Te=K.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let Se=Te[Le];ti(Se,te,k,K),J.add(Se)}else ti(Te,te,k,K),J.add(Te)}),P=E.pop(),W!==null&&W.renderEnd(),J},this.compileAsync=function(T,k,te=null){let J=this.compile(T,k,te);return new Promise(K=>{function Te(){if(J.forEach(function(Le){let Ce=ze.get(Le).currentProgram;(Ce===void 0||Ce.isReady())&&J.delete(Le)}),J.size===0){K(T);return}setTimeout(Te,10)}gt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let wn=null;function Li(T){wn&&wn(T)}function sr(){pt.stop()}function je(){pt.start()}let pt=new zd;pt.setAnimationLoop(Li),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(T){wn=T,j.setAnimationLoop(T),T===null?pt.stop():pt.start()},j.addEventListener("sessionstart",sr),j.addEventListener("sessionend",je),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;W!==null&&W.renderStart(T,k);let te=j.enabled===!0&&j.isPresenting===!0,J=z!==null&&(fe===null||te)&&z.begin(O,fe);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),T.isScene===!0&&T.onBeforeRender(O,T,k,fe),P=ae.get(T,E.length),P.init(k),P.state.textureUnits=Ye.getTextureUnits(),E.push(P),qe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?bt.setFromArrayCamera(k):Ve.setFromProjectionMatrix(qe,Pn,k.reversedDepth),Qe=this.localClippingEnabled,ve=w.init(this.clippingPlanes,Qe),N=ye.get(T,x.length),N.init(),x.push(N),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let Le=O.xr.getDepthSensingMesh();Le!==null&&kt(Le,k,-1/0,O.sortObjects)}kt(T,k,0,O.sortObjects),N.finish(),W!==null&&W.updateLights(P.state.lightsArray),O.sortObjects===!0&&N.sort(Ue,se),Jt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Jt&&_.addToRenderList(N,T),this.info.autoReset===!0&&this.info.reset(),ve===!0&&w.beginShadows();let K=P.state.shadowsArray;if(I.render(K,T,k),ve===!0&&w.endShadows(),(J&&z.hasRenderPass())===!1){let Le=N.opaque,Se=N.transmissive;if(P.setupLights(),k.isArrayCamera){let Ce=k.cameras;if(Se.length>0)for(let Fe=0,Je=Ce.length;Fe<Je;Fe++){let nt=Ce[Fe];An(Le,Se,T,nt)}Jt&&_.render(T);for(let Fe=0,Je=Ce.length;Fe<Je;Fe++){let nt=Ce[Fe];En(N,T,nt,nt.viewport)}}else Se.length>0&&An(Le,Se,T,k),Jt&&_.render(T),En(N,T,k)}fe!==null&&q===0&&(Ye.updateMultisampleRenderTarget(fe),Ye.updateRenderTargetMipmap(fe)),J&&z.end(O),T.isScene===!0&&T.onAfterRender(O,T,k),F.resetDefaultState(),$=-1,ce=null,E.pop(),E.length>0?(P=E[E.length-1],Ye.setTextureUnits(P.state.textureUnits),ve===!0&&w.setGlobalState(O.clippingPlanes,P.state.camera)):P=null,x.pop(),x.length>0?N=x[x.length-1]:N=null,W!==null&&W.renderEnd()};function kt(T,k,te,J){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)te=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)P.pushLight(T),T.castShadow&&P.pushShadow(T);else if(T.isSprite){let Le=k.isArrayCamera?bt:Ve;if(!T.frustumCulled||T.intersectsFrustum(Le)){J&&wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qe);let Se=pe.update(T),Ce=T.material;Ce.visible&&N.push(T,Se,Ce,te,wt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Le=k.isArrayCamera?bt:Ve;if(!T.frustumCulled||T.intersectsFrustum(Le)){let Se=pe.update(T),Ce=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),wt.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),wt.copy(Se.boundingSphere.center)),wt.applyMatrix4(T.matrixWorld).applyMatrix4(qe)),Array.isArray(Ce)){let Fe=Se.groups;for(let Je=0,nt=Fe.length;Je<nt;Je++){let De=Fe[Je],it=Ce[De.materialIndex];it&&it.visible&&N.push(T,Se,it,te,wt.z,De,k)}}else Ce.visible&&N.push(T,Se,Ce,te,wt.z,null,k)}}}let Te=T.children;for(let Le=0,Se=Te.length;Le<Se;Le++)kt(Te[Le],k,te,J)}function En(T,k,te,J){let{opaque:K,transmissive:Te,transparent:Le}=T;P.setupLightsView(te),ve===!0&&w.setGlobalState(O.clippingPlanes,te),J&&we.viewport(ue.copy(J)),K.length>0&&zn(K,k,te),Te.length>0&&zn(Te,k,te),Le.length>0&&zn(Le,k,te),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function An(T,k,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[J.id]===void 0){let De=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[J.id]=new Mn(1,1,{generateMipmaps:!0,type:De?$n:dn,minFilter:Ci,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Te=P.state.transmissionRenderTarget[J.id],Le=J.viewport||ue;Te.setSize(Le.z*O.transmissionResolutionScale,Le.w*O.transmissionResolutionScale);let Se=O.getRenderTarget(),Ce=O.getActiveCubeFace(),Fe=O.getActiveMipmapLevel();O.setRenderTarget(Te),O.getClearColor(re),Ee=O.getClearAlpha(),Ee<1&&O.setClearColor(16777215,.5),O.clear(),Jt&&_.render(te);let Je=O.toneMapping;O.toneMapping=ui;let nt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),P.setupLightsView(J),ve===!0&&w.setGlobalState(O.clippingPlanes,J),zn(T,te,J),Ye.updateMultisampleRenderTarget(Te),Ye.updateRenderTargetMipmap(Te),gt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let it=0,Nt=k.length;it<Nt;it++){let Tt=k[it],{object:vt,geometry:Kt,material:Ne,group:rn}=Tt;if(Ne.side===Dn&&vt.layers.test(J.layers)){let ht=Ne.side;Ne.side=Zt,Ne.needsUpdate=!0,Vn(vt,te,J,Kt,Ne,rn),Ne.side=ht,Ne.needsUpdate=!0,De=!0}}De===!0&&(Ye.updateMultisampleRenderTarget(Te),Ye.updateRenderTargetMipmap(Te))}O.setRenderTarget(Se,Ce,Fe),O.setClearColor(re,Ee),nt!==void 0&&(J.viewport=nt),O.toneMapping=Je}function zn(T,k,te){let J=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Te=T.length;K<Te;K++){let Le=T[K],{object:Se,geometry:Ce,group:Fe}=Le,Je=Le.material;Je.allowOverride===!0&&J!==null&&(Je=J),Se.layers.test(te.layers)&&Vn(Se,k,te,Ce,Je,Fe)}}function Vn(T,k,te,J,K,Te){W!==null&&K.isNodeMaterial&&W.setObject(T,K),T.onBeforeRender(O,k,te,J,K,Te),T.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(O,k,te,J,T,Te),K.transparent===!0&&K.side===Dn&&K.forceSinglePass===!1?(K.side=Zt,K.needsUpdate=!0,O.renderBufferDirect(te,k,J,K,T,Te),K.side=Yi,K.needsUpdate=!0,O.renderBufferDirect(te,k,J,K,T,Te),K.side=Dn):O.renderBufferDirect(te,k,J,K,T,Te),T.onAfterRender(O,k,te,J,K,Te)}function pi(T){let k=0;for(let te of T)te.texture!==null&&k++;return k}function pn(T,k,te){k.isScene!==!0&&(k=Rt);let J=ze.get(T),K=P.state.lights,Te=P.state.shadowsArray,Le=K.state.version,Se=le.getParameters(T,K.state,Te,k,te,P.state.lightProbeGridArray),Ce=le.getProgramCacheKey(Se),Fe=J.programs;J.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;let Je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;J.envMap=L.get(T.envMap||J.environment,Je),J.envMapRotation=J.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",ke),Fe=new Map,J.programs=Fe,J.programVariants=new Map);let nt=Fe.get(Ce);if(nt!==void 0){if(J.currentProgram===nt&&J.lightsStateVersion===Le)return Dh(T,Se),nt}else Se.uniforms=le.getUniforms(T),W!==null&&T.isNodeMaterial&&W.build(T,te,Se),T.onBeforeCompile(Se,O),nt=le.acquireProgram(Se,Ce),Fe.set(Ce,nt),J.uniforms=Se.uniforms;let De=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=w.uniform),Dh(T,Se),J.needsLights=bf(T),J.lightsStateVersion=Le,J.needsLights&&(De.ambientLightColor.value=K.state.ambient,De.lightProbe.value=K.state.probe,De.sunLights.value=K.state.sun,De.sunLightShadows.value=K.state.sunShadow,De.directionalLights.value=K.state.directional,De.directionalLightShadows.value=K.state.directionalShadow,De.spotLights.value=K.state.spot,De.spotLightShadows.value=K.state.spotShadow,De.rectAreaLights.value=K.state.rectArea,De.ltc_1.value=K.state.rectAreaLTC1,De.ltc_2.value=K.state.rectAreaLTC2,De.pointLights.value=K.state.point,De.pointLightShadows.value=K.state.pointShadow,De.hemisphereLights.value=K.state.hemi,De.sunShadowMatrix.value=K.state.sunShadowMatrix,De.sunShadowCascade.value=K.state.sunShadowCascade,De.directionalShadowMatrix.value=K.state.directionalShadowMatrix,De.spotLightMatrix.value=K.state.spotLightMatrix,De.spotLightMap.value=K.state.spotLightMap,De.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=pi(P.state.lightProbeGridArray),J.currentProgram=nt,J.uniformsList=null,nt}function Gn(T,k,te,J,K){let Te=ze.get(T),Le=Te.currentProgram.id+","+J+","+K,Se=Te.programVariants.get(Le);return Se===void 0?(Se=pn(T,k,te),Te.programVariants.set(Le,Se)):(Te.currentProgram=Se,Te.uniformsList=null,Te.outputColorSpace=J,Te.toneMapping=K),Se}function ni(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=$s.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Dh(T,k){let te=ze.get(T);te.outputColorSpace=k.outputColorSpace,te.batching=k.batching,te.batchingColor=k.batchingColor,te.instancing=k.instancing,te.instancingColor=k.instancingColor,te.instancingMorph=k.instancingMorph,te.skinning=k.skinning,te.morphTargets=k.morphTargets,te.morphNormals=k.morphNormals,te.morphColors=k.morphColors,te.morphTargetsCount=k.morphTargetsCount,te.numClippingPlanes=k.numClippingPlanes,te.numIntersection=k.numClipIntersection,te.vertexAlphas=k.vertexAlphas,te.vertexTangents=k.vertexTangents,te.toneMapping=k.toneMapping}function yf(T,k,te,J,K){k.isScene!==!0&&(k=Rt),Ye.resetTextureUnits();let Te=k.fog,Le=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,Se=fe===null?O.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:st.workingColorSpace,Ce=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Fe=L.get(J.envMap||Le,Ce),Je=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,nt=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),De=!!te.morphAttributes.position,it=!!te.morphAttributes.normal,Nt=!!te.morphAttributes.color,Tt=ui;J.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Tt=O.toneMapping);let vt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Kt=vt!==void 0?vt.length:0,Ne=ze.get(J),rn=P.state.lights;if(ve===!0&&(Qe===!0||T!==ce)){let It=T===ce&&J.id===$;w.setState(J,T,It)}let ht=!1,es=!1;J.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==rn.state.version||K.isBatchedMesh&&Ne.batching===!1||!K.isBatchedMesh&&Ne.batching===!0||K.isBatchedMesh&&Ne.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ne.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ne.instancing===!1||!K.isInstancedMesh&&Ne.instancing===!0||K.isSkinnedMesh&&Ne.skinning===!1||!K.isSkinnedMesh&&Ne.skinning===!0||K.isInstancedMesh&&Ne.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ne.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ne.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ne.instancingMorph===!1&&K.morphTexture!==null||Ne.envMap!==Fe||J.fog===!0&&Ne.fog!==Te||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==w.numPlanes||Ne.numIntersection!==w.numIntersection)||Ne.vertexAlphas!==Je||Ne.vertexTangents!==nt||Ne.morphTargets!==De||Ne.morphNormals!==it||Ne.morphColors!==Nt||Ne.morphTargetsCount!==Kt||Ne.numLightProbeGrids!==pi(P.state.lightProbeGridArray)?ht=!0:(Ne.outputColorSpace!==Se||Ne.toneMapping!==Tt)&&(es=!0):(ht=!0,Ne.__version=J.version);let $t=Ne.currentProgram;(ht===!0||es===!0)&&($t=es===!0?Gn(J,k,K,Se,Tt):pn(J,k,K),W&&J.isNodeMaterial&&W.onUpdateProgram(J,$t,Ne));let Ra=!1,Di=!1,ts=!1,ct=$t.getUniforms(),Yt=Ne.uniforms;if(we.useProgram($t.program)&&(Ra=!0,Di=!0,ts=!0),J.id!==$&&($=J.id,Di=!0),Ra||ce!==T){we.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ct.setValue(G,"projectionMatrix",T.projectionMatrix),ct.setValue(G,"viewMatrix",T.matrixWorldInverse);let Gt=ct.map.cameraPosition;Gt!==void 0&&Gt.setValue(G,hn.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&ct.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ct.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),ce!==T&&(ce=T,Di=!0,ts=!0)}if(Ne.needsLights&&(rn.state.sunShadowMap.length>0&&ct.setValue(G,"sunShadowMap",rn.state.sunShadowMap,Ye),rn.state.directionalShadowMap.length>0&&ct.setValue(G,"directionalShadowMap",rn.state.directionalShadowMap,Ye),rn.state.spotShadowMap.length>0&&ct.setValue(G,"spotShadowMap",rn.state.spotShadowMap,Ye),rn.state.pointShadowMap.length>0&&ct.setValue(G,"pointShadowMap",rn.state.pointShadowMap,Ye)),K.isSkinnedMesh){ct.setOptional(G,K,"bindMatrix"),ct.setOptional(G,K,"bindMatrixInverse");let It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ct.setValue(G,"boneTexture",It.boneTexture,Ye))}K.isBatchedMesh&&(ct.setOptional(G,K,"batchingTexture"),ct.setValue(G,"batchingTexture",K._matricesTexture,Ye),ct.setOptional(G,K,"batchingIdTexture"),ct.setValue(G,"batchingIdTexture",K._indirectTexture,Ye),ct.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&ct.setValue(G,"batchingColorTexture",K._colorsTexture,Ye));let Hn=te.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&M.update(K,te,$t),(Di||Ne.receiveShadow!==K.receiveShadow)&&(Ne.receiveShadow=K.receiveShadow,ct.setValue(G,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(Yt.envMapIntensity.value=k.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=hx()),Di){if(ct.setValue(G,"toneMappingExposure",O.toneMappingExposure),Ne.needsLights&&Mf(Yt,ts),Te&&J.fog===!0&&xe.refreshFogUniforms(Yt,Te),xe.refreshMaterialUniforms(Yt,J,be,oe,P.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let It=R,Gt=0;for(let mi of P.state.lightProbeGridArray)mi.texture!==null&&(It.textures[Gt]=mi.texture,It.min[Gt]=mi.boundingBox.min,It.max[Gt]=mi.boundingBox.max,It.resolution[Gt]=mi.resolution,Gt++);for(let mi in It)It[mi].length=Gt;Yt.probesSH.value=It.textures,Yt.probesMin.value=It.min,Yt.probesMax.value=It.max,Yt.probesResolution.value=It.resolution}$s.upload(G,ni(Ne),Yt,Ye)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&($s.upload(G,ni(Ne),Yt,Ye),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ct.setValue(G,"center",K.center),ct.setValue(G,"modelViewMatrix",K.modelViewMatrix),ct.setValue(G,"normalMatrix",K.normalMatrix),ct.setValue(G,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let It=J.uniformsGroups;for(let Gt=0,mi=It.length;Gt<mi;Gt++){let Uh=It[Gt];Z.update(Uh,$t),Z.bind(Uh,$t)}}return $t}function Mf(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function bf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(T,k,te){let J=ze.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ze.get(T.texture).__webglTexture=k,ze.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let te=ze.get(T);te.__webglFramebuffer=k,te.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,te=0){fe=T,H=k,q=te;let J=null,K=!1,Te=!1;if(T){let Se=ze.get(T);if(Se.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(G.FRAMEBUFFER,Se.__webglFramebuffer),ue.copy(T.viewport),Re.copy(T.scissor),me=T.scissorTest,we.viewport(ue),we.scissor(Re),we.setScissorTest(me),$=-1;return}else if(Se.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(Se.__hasExternalTextures)Ye.rebindTextures(T,ze.get(T.texture).__webglTexture,ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Je=T.depthTexture;if(Se.__boundDepthTexture!==Je){if(Je!==null&&ze.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}let Ce=T.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let Fe=ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[k])?J=Fe[k][te]:J=Fe[k],K=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?J=ze.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?J=Fe[te]:J=Fe,ue.copy(T.viewport),Re.copy(T.scissor),me=T.scissorTest}else ue.copy(ge).multiplyScalar(be).floor(),Re.copy(Oe).multiplyScalar(be).floor(),me=_e;if(te!==0&&(J=ne),we.bindFramebuffer(G.FRAMEBUFFER,J)&&we.drawBuffers(T,J),we.viewport(ue),we.scissor(Re),we.setScissorTest(me),K){let Se=ze.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,Se.__webglTexture,te)}else if(Te){let Se=k;for(let Ce=0;Ce<T.textures.length;Ce++){let Fe=ze.get(T.textures[Ce]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ce,Fe.__webglTexture,te,Se)}}else if(T!==null&&te!==0){let Se=ze.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Se.__webglTexture,te)}$=-1};function Nh(T){let k=ze.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=St.textureFormatReadable(T.format),k.__typeReadable=St.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,te,J,K,Te,Le,Se=0){if(!(T&&T.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){we.bindFramebuffer(G.FRAMEBUFFER,Ce);try{let Fe=T.textures[Se],Je=Fe.format,nt=Fe.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se);let De=Nh(Fe);if(De.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-J&&te>=0&&te<=T.height-K&&G.readPixels(k,te,J,K,U.convert(Je),U.convert(nt),Te)}finally{let Fe=fe!==null?ze.get(fe).__webglFramebuffer:null;we.bindFramebuffer(G.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,k,te,J,K,Te,Le,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(k>=0&&k<=T.width-J&&te>=0&&te<=T.height-K){we.bindFramebuffer(G.FRAMEBUFFER,Ce);let Fe=T.textures[Se],Je=Fe.format,nt=Fe.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se);let De=Nh(Fe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,it),G.bufferData(G.PIXEL_PACK_BUFFER,Te.byteLength,G.STREAM_READ),G.readPixels(k,te,J,K,U.convert(Je),U.convert(nt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Nt=fe!==null?ze.get(fe).__webglFramebuffer:null;we.bindFramebuffer(G.FRAMEBUFFER,Nt);let Tt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await dd(G,Tt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,it),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Te),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(it),G.deleteSync(Tt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,te=0){let J=Math.pow(2,-te),K=Math.floor(T.image.width*J),Te=Math.floor(T.image.height*J),Le=k!==null?k.x:0,Se=k!==null?k.y:0;Ye.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,te,0,0,Le,Se,K,Te),we.unbindTexture()},this.copyTextureToTexture=function(T,k,te=null,J=null,K=0,Te=0){let Le,Se,Ce,Fe,Je,nt,De,it,Nt,Tt=T.isCompressedTexture?T.mipmaps[Te]:T.image;if(te!==null)Le=te.max.x-te.min.x,Se=te.max.y-te.min.y,Ce=te.isBox3?te.max.z-te.min.z:1,Fe=te.min.x,Je=te.min.y,nt=te.isBox3?te.min.z:0;else{let ct=Math.pow(2,-K);Le=Math.floor(Tt.width*ct),Se=Math.floor(Tt.height*ct),T.isDataArrayTexture?Ce=Tt.depth:T.isData3DTexture?Ce=Math.floor(Tt.depth*ct):Ce=1,Fe=0,Je=0,nt=0}J!==null?(De=J.x,it=J.y,Nt=J.z):(De=0,it=0,Nt=0);let vt=U.convert(k.format),Kt=U.convert(k.type),Ne;k.isData3DTexture?(Ye.setTexture3D(k,0),Ne=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ye.setTexture2DArray(k,0),Ne=G.TEXTURE_2D_ARRAY):(Ye.setTexture2D(k,0),Ne=G.TEXTURE_2D),we.activeTexture(G.TEXTURE0),we.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),we.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),we.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let rn=we.getParameter(G.UNPACK_ROW_LENGTH),ht=we.getParameter(G.UNPACK_IMAGE_HEIGHT),es=we.getParameter(G.UNPACK_SKIP_PIXELS),$t=we.getParameter(G.UNPACK_SKIP_ROWS),Ra=we.getParameter(G.UNPACK_SKIP_IMAGES);we.pixelStorei(G.UNPACK_ROW_LENGTH,Tt.width),we.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Tt.height),we.pixelStorei(G.UNPACK_SKIP_PIXELS,Fe),we.pixelStorei(G.UNPACK_SKIP_ROWS,Je),we.pixelStorei(G.UNPACK_SKIP_IMAGES,nt);let Di=T.isDataArrayTexture||T.isData3DTexture,ts=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let ct=ze.get(T),Yt=ze.get(k),Hn=ze.get(ct.__renderTarget),It=ze.get(Yt.__renderTarget);we.bindFramebuffer(G.READ_FRAMEBUFFER,Hn.__webglFramebuffer),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Gt=0;Gt<Ce;Gt++)Di&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,K,nt+Gt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(k).__webglTexture,Te,Nt+Gt)),G.blitFramebuffer(Fe,Je,Fe+Le,Je+Se,De,it,De+Le,it+Se,G.DEPTH_BUFFER_BIT,G.NEAREST);we.bindFramebuffer(G.READ_FRAMEBUFFER,null),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||ze.has(T)){let ct=ze.get(T),Yt=ze.get(k);we.bindFramebuffer(G.READ_FRAMEBUFFER,B),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,ee);for(let Hn=0;Hn<Ce;Hn++)Di?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ct.__webglTexture,K,nt+Hn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ct.__webglTexture,K),ts?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yt.__webglTexture,Te,Nt+Hn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Yt.__webglTexture,Te),K!==0?G.blitFramebuffer(Fe,Je,Fe+Le,Je+Se,De,it,De+Le,it+Se,G.COLOR_BUFFER_BIT,G.NEAREST):ts?G.copyTexSubImage3D(Ne,Te,De,it,Nt+Hn,Fe,Je,Le,Se):G.copyTexSubImage2D(Ne,Te,De,it,Fe,Je,Le,Se);we.bindFramebuffer(G.READ_FRAMEBUFFER,null),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ts?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Ne,Te,De,it,Nt,Le,Se,Ce,vt,Kt,Tt.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Ne,Te,De,it,Nt,Le,Se,Ce,vt,Tt.data):G.texSubImage3D(Ne,Te,De,it,Nt,Le,Se,Ce,vt,Kt,Tt):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Te,De,it,Le,Se,vt,Kt,Tt.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Te,De,it,Tt.width,Tt.height,vt,Tt.data):G.texSubImage2D(G.TEXTURE_2D,Te,De,it,Le,Se,vt,Kt,Tt);we.pixelStorei(G.UNPACK_ROW_LENGTH,rn),we.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ht),we.pixelStorei(G.UNPACK_SKIP_PIXELS,es),we.pixelStorei(G.UNPACK_SKIP_ROWS,$t),we.pixelStorei(G.UNPACK_SKIP_IMAGES,Ra),Te===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Ne),we.unbindTexture()},this.initRenderTarget=function(T){ze.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),we.unbindTexture()},this.resetState=function(){H=0,q=0,fe=null,we.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var yh=[[4879482,331809,12045509,6712678,6505777,16755796],[4207672,855576,13732960,7694179,10383683,16761191],[10704709,1183277,16756564,6836315,13472065,16759609],[11810600,5309721,16742705,10379590,7943976,16764517],[1522520,394259,11864619,4416381,10955074,16724772],[1458788,591146,2750671,5458318,6514095,7798746],[4665397,1903656,15108163,6964539,12420158,16764787],[6435386,2361128,14716030,8869701,14263118,16759690],[2238539,66331,5066704,4605296,9666002,8642047],[8549481,1581123,16768920,11772296,13608016,16772533]];function $d(n){let e=yh[n];return new Xt(new qr(160,32,18),new Ln({uniforms:{t:{value:0},topCol:{value:new We(e[1])},bot:{value:new We(e[2])},r:{value:n===2?.18:n===0?.062:n===3?.103:.09},cold:{value:n===0||n===5||n===8?1:0}},depthWrite:!1,side:Zt,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
 }`}))}function Mh(n,e){let t=document.createElement("canvas"),i=t.width=t.height=256,s=t.getContext("2d");if(n==="halo"){let a=s.createRadialGradient(128,128,0,128,128,128);for(let[o,l]of[[0,1],[.09,.75],[.26,.34],[.55,.085],[1,0]])a.addColorStop(o,"rgba(255,255,255,"+l+")");s.fillStyle=a,s.fillRect(0,0,i,i)}else{s.fillStyle="#444",s.fillRect(0,0,i,i);for(let o=0;o<8;o++)for(let l=-1;l<5;l++){let c=l*64+o%2*32,h=o*32;s.fillStyle="#eee",s.fillRect(c+1,h+1,63,31);let p=140+e()*84;s.fillStyle="rgb("+p+","+p+","+p+")",s.fillRect(c+2,h+2,61,29);for(let u=0;u<8;u++)s.fillStyle="rgba(25,21,17,.08)",s.fillRect(c+e()*54,h+e()*26,e()*12,e()*6)}let a=s.getImageData(0,0,i,i);for(let o=0;o<a.data.length;o+=4){let l=(e()-.5)*68;for(let c=0;c<3;c++)a.data[o+c]+=l}s.putImageData(a,0,0)}let r=new zr(t);return r.wrapS=r.wrapT=Fs,r.magFilter=Ft,r}function Qd(n){let e=new Cl({canvas:n,antialias:!1,powerPreference:"high-performance"}),t,i="",s,r=-1,a=new tn(70,1,.045,190),o={b:new Vi,c:new Gi(.5,.5,1,10),s:new Wr(.5,0),grass:new Ws(.5,1,3,1,!0),p:new Ws(.5,1,8),d:new Xr(.5),o:new Yr(.5,.028,4,24),branch:new Gi(.33,.51,1,4,1,!0),l:new Gi(.33,.51,1,5),q:new Hi},l,c,h,p,u,f,y=[],C,m,d,S,D,R,N,P,x,E,z,O,V,W,ne=[],B=[],ee,H,q,fe,$,ce,ue,Re,me,re,Ee,Pe,oe=()=>(fe=Math.imul(fe,1664525)+1013904223>>>0)/4294967296,be=new Ot;function Ue(w=0,I=0,_=0,M=f){let v=new Si;return v.position.set(w,I,_),M.add(v),v}function se(w,I,_,M,v,A,U=A,F=A,Z=0,de=0,j=0,Q=""){let Me=w+Q,he=Ee.get(Q);if(he||(he=Q==="lit"?new ls:new jr({map:Q==="rock"?ue:null,flatShading:!0,side:Dn}),Ee.set(Q,he)),be.position.set(_,M,v),be.scale.set(A,U,F),be.rotation.set(de,j,Z),be.updateMatrix(),$===ce)re.has(Me)||re.set(Me,{k:w,mat:he,items:[]}),re.get(Me).items.push([be.matrix.clone(),new We(I)]);else{let ke=new Xt(o[w],he.clone());return ke.material.color.set(I),ke.applyMatrix4(be.matrix),$.add(ke),ke}}let ge=(w,...I)=>se("b",w,...I),Oe=(w,...I)=>se("s",w,...I),_e=(w,I,_,M,v,A,U=A,F=A,Z=0,de=0,j=0)=>se(w,I,_,M,v,A,U,F,Z,de,j,"lit");function Ve(w,I,_,M,v,A,U,F=0){se("b",w,I,_,M,v,A,U,0,0,F,"rock")}function bt(w,I,_,M,v,A=$){let U=new Gs(new os({map:Re,color:M,depthWrite:!1,transparent:!0,opacity:.58,blending:ia}));return U.position.set(w,I,_),U.scale.set(v,v,1),A.add(U),U}let ve=12094284,Qe=14075557,qe=1052441;function hn(w,I,_,M,v=M){let A=new Xt(o.q,l);A.position.set(w,I+.044,_),A.scale.set(M,v,1),A.rotation.x=-Math.PI/2,$.add(A)}function wt(w,I,_,M,v,A){se("c",A,w,I+M*.42,_,v,M*.84,v,0,0,0,"rock");for(let U of[.09,.68,.81])se("c",A,w,I+M*U,_,v*1.14,v*.15,v*1.14);se("p",1777707,w,I+M,_,v*1.24,M*.47,v*1.24);for(let U=-1;U<=1;U++)_e("b",me,w+U*v*.24,I+M*.54,_+v*.48,v*.064,M*.105,v*.025);se("p",ve,w,I+M*1.25,_,v*.09,M*.18,v*.09)}function Rt(w,I,_,M,v,A=0){let U=q[3],F=Math.cos(A),Z=Math.sin(A);for(let de of[-1,1]){let j=w+de*M*.5*F,Q=_-de*M*.5*Z;se("c",U,j,I+v*.34,Q,.54,v*.68,.54,0,0,0,"rock");for(let Me of[0,.08,.56,.63,.67])se("c",Me===.63?ve:U,j,I+Me*v,Q,.79,.19,.79);se("p",U,j,I+v*.81,Q,.51,v*.38,.51);for(let Me=0;Me<9;Me++){let he=(Me+.5)/9,ke=(1-he*he)*M*.5,Ke=se("b",Me%3===0?q[4]:U,w+de*ke*F,I+v*(.68+.34*he),_-de*ke*Z,.46,Math.hypot(M*he,v*.34)/9+.07,.5,0,0,0),Bt=new bn(0,A,de*Math.atan(M*he/(v*.34)),"YXZ");Ke?Ke.rotation.copy(Bt):(be.rotation.copy(Bt),be.updateMatrix(),re.get("b").items.at(-1)[0].copy(be.matrix))}}_e("d",me,w,I+v,_,.24,.63,.24)}function Jt(w,I,_,M){let v=oe()<.5?2302247:3549997;function A(U,F,Z,de,j,Q,Me,he){let ke=new X(0,de,0).applyEuler(new bn(Q,0,Me));if(se(he?"branch":"l",v,U+ke.x/2,F+ke.y/2,Z+ke.z/2,j,de*1.12,j,Me,Q),U+=ke.x,F+=ke.y,Z+=ke.z,he>0)for(let Ke of[-1,1])A(U,F,Z,de*(.68+oe()*.19),j*.65,Q+(oe()-.5)*1.15,Me+Ke*(.22+oe()*.63),he-1);else oe()<.46&&Oe([1518378,2702642,6304553,2110005][Math.floor(oe()*4)],U,F,Z,de*1.42,de*.62,de*1.24,Me)}A(w,I,_,M*.39,M*.115,oe()*.24-.12,oe()*.28-.14,4);for(let U=0;U<6;U++)se("p",v,w+(oe()-.5)*1.1,I+.5,_+oe()-.5,.48,1.8,.57,oe()-.5)}function xt(w,I,_,M,v=Qe){Oe(v,w,I,_,M,M*1.12,M*.89),ge(v,w,I-M*.39,_+M*.19,M*.62,M*.56,M*.43);for(let A of[-1,1])Oe(qe,w+A*M*.21,I,_+M*.373,M*.31,M*.32,M*.18);se("d",qe,w,I-M*.21,_+M*.422,M*.14,M*.2,.04);for(let A=-2;A<=2;A++)ge(qe,w+M*A*.105,I-M*.53,_+M*.41,.017,M*.22,.025)}function G(w,I,_){hn(w,I,_,1.86),se("c",3287078,w,I+.51,_,.1,1.02,.1),se("l",ve,w,I+1.1,_,.35,.27,.35,Math.PI),_e("d",16747056,w,I+1.43,_,.24,.73,.24),_e("s",16771994,w,I+1.36,_+.048,.19,.43,.19),ne.push(bt(w,I+1.43,_,16740389,2.65))}function qt(w,I,_,M,v=2.7){let A=Math.cos(M),U=Math.sin(M);function F(de,j,Q,Me,he,ke,Ke){ge(de,w+A*j+U*Me,I+Q,_-U*j+A*Me,he,ke,Ke,0,0,M)}F(ve,0,0,0,v,3.8,.2),F(3612193,0,0,.12,v-.16,3.64,.1),F(1184547,0,0,.2,v-.31,3.47,.08);let Z=oe()>.5;for(let de=-1;de<=1;de++)for(let j of[-1,1])F(16764025,j*(v/2-.09),de*1.76,.18,.16,.18,.18);Oe(Z?Qe:5718068,w+.24*U,I+.47,_+.24*A,.83,1.22,.31,0,0,M),Oe(2363422,w+.29*U,I-.88,_+.29*A,1.83,1.67,.26,0,0,M);for(let de of[-1,1])_e("s",16751974,w+.41*U+de*.16*A,I+.54,_+.41*A-de*.16*U,.095,.044,.095)}function gt(w,I,_,M,v){for(let A of[-1,1])for(let U=0;U<12;U++){let F=U/12;se("l",U%2?v:5324888,w+A*M*(.64+F*.7),I+M*(.05+F*.66),_-.1*U,.24*M,M*(1.9-F*.7),.15*M,A*(.42+F*.82),.12)}}function St(w,I,_,M,v){let A=H,U=Math.atan2(-M,-v),F=Math.cos(U),Z=Math.sin(U),de=q[3],j=q[4];if([1,4,6,7].includes(A)){if(A===4&&oe()<.52)for(let Q=0;Q<9;Q++){let Me=(Q-4)*.47;se("l",3744059,w+F*Me+.23*Z,I+5.22,_-Z*Me+.23*F,.18,2+oe()*2,.18,.2*Math.sin(Q))}Ve(de,w+M*.27,I+5,_+v*.27,5.08,11,.52,U);for(let Q of[.28,1.23,5.8,8.2])ge(j,w,I+Q,_,5.05,.14,.23,0,0,U);if(A===1){Rt(w,I,_,4.4,9,U);for(let Q=-3;Q<=3;Q++)_e("b",Q%2?10630201:16756319,w+Q*.38*F+.06*Z,I+4.8,_-Q*.38*Z+.06*F,.24,4.6-.42*Math.abs(Q),.1,0,0,U);for(let Q=0;Q<12;Q++)xt(w+oe()*2*F-F+.38*Z,I+.23+oe()*.79,_-oe()*2*Z+Z+.38*F,.44+oe()*.28)}else if(A===4){for(let Q=-2;Q<=2;Q++)Oe(7348277,w+Q*.68*F,I+2.7,_-Q*.68*Z,.99,4+oe()*2,.63,Q*.07,0,U);Oe(Qe,w+.32*Z,I+2.85,_+.32*F,2.6,1.37,.7,0,0,U),_e("s",me,w+.6*Z,I+2.85,_+.6*F,1,1,.5),Oe(qe,w+.84*Z,I+2.85,_+.84*F,.18,.73,.16)}else if(A===6&&oe()<.4)for(let Q=0;Q<5;Q++){ge(j,w,I+Q*.91+.5,_,4.9,.13,.42,0,0,U);for(let Me=-11;Me<=11;Me++)ge([6168614,2503985,9068592,2628387][Math.floor(oe()*4)],w+.197*Me*F,I+Q*.91+.92,_-.197*Me*Z,.168,.52+oe()*.28,.34,0,0,U)}else if(A===6)qt(w,I+3.09,_,U);else{for(let Q=-3;Q<=3;Q++)Oe(6693689,w+.56*Q*F,I+4.6,_-.56*Q*Z,.71,8.8,.7,0,0,U);xt(w+.48*Z,I+3,_+.48*F,1.55,ve)}}else if(A===0){oe()<.74?Jt(w+M*(1.7+oe()*2),I-.55,_+v*2.7,6+oe()*8):(Ve(6643797,w,I+.63,_,.89,1.64,.42,U),ge(5197127,w,I+1.58,_,1.26,.21,.24,0,0,U));for(let Q=0;Q<18;Q++)se("p",Q%3?4742459:7557174,w+(oe()-.5)*4*F,I+.12,_-(oe()-.5)*4*Z,.17,.3+oe()*.56,.13,oe()-.5)}else if(A===3)if(oe()<.35)wt(w+M*2,I-2,_+v*2,5+oe()*10,2.8,de);else for(let Q=-2;Q<=2;Q++)se("d",Q%2?de:j,w+Q*F+M*1.3,I-.39,_-Q*Z+v*1.3,2.7,2+oe()*4,2.3,.24);else if(A===5){if(oe()<.38){xt(w+M*2,I+2+oe()*4,_+v*2,1+oe()*3,5397162);for(let Q=-2;Q<=2;Q++)_e("b",Q%2?4090058:3647127,w+M*2+Q*.53*F,I-9,_+v*2-Q*.53*Z,.028,22+oe()*4,.028)}}else A===9&&oe()<.42?(se("l",de,w+M*2,I+3,_+v*2,2.5,7,2.5),gt(w+M*2,I+6,_+v*2,2.7,Qe),Oe(qe,w+M*2,I+6.6,_+v*2,1.2,1.7,1.2),_e("o",me,w+M*2,I+7.7,_+v*2,2,2,2,0,1.57)):oe()<.43&&(se("c",de,w,I+1,_,.45,2,.45),se("p",j,w,I+2.6,_,.6,1.4,.6))}function we(w,I,_){let M=q[3],v=q[4],A=[5,8,7,5,6,6,7,5,8,7][H],U=H===0||H===3||H===7;Ve(M,w,-.36,I,5,.72,5),Ve(M,w,A+.19,I,5.02,.4,5.02);for(let F of[-1,1])ge(U?4663333:v,w+2.25*F,A-.25,I,.42,.55,5),ge(ve,w+F*2.03,A-.49,I,.045,.045,5),ge(U?7418411:v,w+F*1.14,.015,I,.065,.028,5);(_==="W"||w===0&&I===5)&&(Rt(w,0,I-2.25,4.85,A-.4),se("o",ve,w,A-.47,I,3.8,3.8,3.8,0,1.57),_e("s",me,w,A-.86,I,.45,.72,.45));for(let[F,Z]of[[1,0],[-1,0],[0,1],[0,-1]]){let j=function(Q,Me,he,ke,Ke,Bt,ti=.12,wn=.05,Li=""){se(Q,Me,w+F*(2.5-wn)-Z*he,ke,I+Z*(2.5-wn)+F*he,Ke,Bt,ti,0,0,de,Li)};if(ee.has(w+5*F,-I-5*Z))continue;let de=Math.atan2(-F,-Z);j("b",M,0,A/2,5.08,A,.44,-.22,"rock");for(let Q of[.22,A-.66,1.02])j("b",v,0,Q,5,.15);for(let Q of[-1,1])j("c",v,2.18*Q,A*.5,.34,A,.34);if(U)for(let Q=-4;Q<=4;Q++)j("b",Q%2?5714469:4400675,Q*.44,.55,.42,.9);if(H===1||H===5)for(let Q=-4;Q<=4;Q++)j("c",H===1?ve:6070942,Q*.38,A*.46,.26,A*.64-Math.abs(Q)*.43,.26),j("b",qe,Q*.38,1.8,.15,.24,.055,.21);else if(H===6||H===7){j("b",ve,0,2.81,2.25,2.89),j("b",4200743,0,2.81,2.08,2.72,.1,.13),j("s",Qe,0,3.12,.84,1.15,.22,.21);for(let Q of[-1,1])j("s",qe,Q*.14,3.22,.13,.073,.05,.31);j("l",qe,0,2.05,1.8,1.15,.32,.19)}else{j("o",ve,0,3.06,2.72,2.72,1,.14);let Q=5+H;for(let Me=0;Me<Q;Me++){let he=Me*2*Math.PI/Q;j("d",Me%2?me:Qe,Math.cos(he)*.91,3.06+Math.sin(he)*.91,.25,.49,.15,.14,"lit")}j("s",H===4?10954026:qe,0,3.06,1.21,1.21,.26,.12),j("d",me,0,3.06,.14,.71,.12,.26,"lit")}}}function Lt(){let I=q[3],_=q[4];for(let M of[-1,1]){if(wt(M*(H%2?13:10),-6,61,17+H%4*3,3,I),H===0&&Jt(M*6,-2,58,15),H===1)for(let v=0;v<7;v++){let A=21-v*1.9,U=M*(1+v*1.6);se("c",ve,U,A/2,58,1.35,A,1.35),ge(qe,U,A*.68,58-.65,.58,1,.1),_e("b",me,U,A*.68,58-.71,.5,.08,.04)}if(H===3){se("o",qe,M*5,7,58,9,9,9);for(let v=0;v<8;v++)ge(_,M*5,7,58,8.9,.18,.17,v*Math.PI/8);ge(5707042,M*7,15,58,3,11,.16,M*.13)}if(H===4)for(let v=0;v<8;v++){let A=v*.33;se("l",Qe,M*(3+3*Math.sin(A)),6+v*1.18,58,1,7,.8,-M*(1.17-A*.47)),_e("s",me,M*2,5+v*1.3,58,.43)}if(H===5)for(let v=0;v<7;v++)se("d",v%2?4485526:8697797,M*(3+v*2),0,58+v,4,19+v*3,4,-M*.27);if(H===6)for(let v=0;v<3;v++){let A=M*(2+v*4);ge(ve,A,10,58+v,3.8,13-v*2,.4),ge(qe,A,10,58+v-.27,3.2,12-v*2,.2),xt(A,10,58+v-.7,2,Qe)}if(H===7)for(let v=0;v<5;v++)Rt(M*(2+v*4),0,58,4,15-v),ge(7344421,M*(2+v*4),7,58,2.4,8-v,.22),_e("d",me,M*(2+v*4),7,58-.22,.67,2,.19)}if([0,2,5,8,9].includes(H)){let M=[3,0,8,0,0,5,0,0,7,10][H];if(_e("o",me,0,11,58,M*2,M*2,4),H===2)for(let v=0;v<12;v++){let A=v*Math.PI/6;ge(ve,6*Math.cos(A),11+6*Math.sin(A),58,1.35,.27,.25,A)}if(H===8)for(let v=0;v<4;v++)se("o",ve,0,11,58,17,17,17,v*.76,1.1);if(H===9)for(let v=-4;v<=4;v++)ge(8528690,v*1.5,14,57,.54,13+Math.cos(v)*4,.16,v*.07);Oe(qe,0,11,58,M*1.2,M*1.2,2),_e("d",me,0,11,58-1.1,.52,M*.78,.3)}}function ze(w,I,_){let M=q[3],v=q[4];if(I===30){Lt();for(let A=0;A<10;A++){Ve(M,w,.3*A,I-2.25+A*.5,5,.58,.52);for(let U of[-1,1])ge(v,w+U*2.35,.3*A+.34,I-2.25+A*.5,.28,.8,.51)}Rt(w,3,I+2.5,4.7,6);return}Ve(M,w,2.48,I,5,1.04,5),se("p",v,w,-1,I,6,7,6,Math.PI);for(let A of[-1,1]){ge(v,w+A*2.16,3.01,I,.08,.022,5),ge(v,w,3.01,I+A*2.16,5,.022,.08);for(let[U,F]of[[A,0],[0,A]]){if(ee.has(w+5*U,-I-5*F))continue;let Z=w+U*2.42,de=I+F*2.42;ge(M,Z,3.19,de,U?.27:5,.38,F?.27:5),ge(ve,Z,3.82,de,U?.1:5,.095,F?.1:5);for(let j of[-2,0,2])ge(v,Z+j*F,3.6,de+j*U,.24,1.2,.24),j||_e("d",me,Z,4.32,de,.23,.49,.23)}}_!=="+"&&se("o",ve,w,3.035,I,3.3,3.3,.5,0,1.57)}function Ye(){let w=H,I=q[3],_=q[4];if([0,2,3,9].includes(w)){for(let M=0;M<68;M++){let v=M*2.4,A=52+oe()*39,U=Math.sin(v)*A,F=Math.cos(v)*A-31;if(!(F>0&&Math.abs(U)<47))for(let Z=0;Z<5;Z++)se("d",w===3?Z%2?6887713:8990762:1582644,U+oe()*14,-11,F+oe()*9,17+oe()*19,17+oe()*49,21,oe()*.58-.29,.12)}for(let M=0;M<32;M++){let v=oe()*32-16;wt(v,-6,-77-oe()*12,(26-Math.abs(v))*(oe()*.65+.6),2+oe()*4,I)}if(w===0){for(let M=0;M<38;M++){let v=(M%2?1:-1)*(17+oe()*24);Jt(v,-2,14-oe()*90,9+oe()*12)}for(let M=0;M<5;M++){let v=-19-M*3,A=1-M*9;Ve(I,v,1.3,A,5,4,6),se("p",3481124,v,4.7,A,6,3.8,7,0,0,.78),_e("b",me,v+2.52,2,A,.05,1,.6)}E=new Xt(new Hi(230,230),new Zr({color:2315354,specular:10070715,shininess:22,normalMap:ue,normalScale:new He(.13,.13)})),E.rotation.x=-Math.PI/2,E.position.y=-.83,f.add(E)}}if(w===8||w===5||w===2)for(let M=0;M<145;M++){let v=(oe()-.5)*95,A=-oe()*85,U=oe()*27+7;if(w===8){_e("d",me,v,U,A,.27,.54,.27);let F=oe()*4;_e("b",7431354,v+2,U+F/2,A,Math.hypot(4,F),.025,.025,Math.atan(F/4))}else se("d",I,v,-oe()*18-2,A,2,oe()*8,2,oe()*3)}for(let{x:M,y:v,id:A}of ee.tiles){if(v<0){v<=-30?ze(M,-v,A):we(M,-v,A);continue}let U=si(v),F=-v;if(A==="G"){for(let Z=0;Z<10;Z++)Ve(I,M,(Z+1)*.2-.22,F+2.25-Z*.5,5,.44,.51);Rt(0,0,F,4.6,7)}else{if(Ve(I,M,U-.41,F,5,.82,5),[2,5,8,9].includes(w)&&(se("p",2500155,M,U-4.1,F,6.8,7,6.8,Math.PI),ge(_,M,U-.37,F,5.08,.12,5.08)),[1,6,7,9].includes(w)&&M===0){ge(w===9?13940352:6427687,M,U+.015,F,2.52,.025,5);for(let Z of[-1,1])ge(ve,Z*1.12,U+.031,F,.046,.014,5)}if([0,3].includes(w))for(let Z=0;Z<21;Z++)Oe(Z%2?4080708:7365197,M+oe()*4.9-2.45,U,F+oe()*4.9-2.45,.07+oe()*.33,.06,.24);if(w===3&&A==="A"){ge(_,M,U+1,F,1.7,.45,1.6);for(let Z of[-1,1])se("o",ve,M+Z*.85,U+.54,F,1.2,1.2,1.2,0,0,1.57)}(w===1||w===7)&&Ve(I,M,11,F,5.02,.37,5.02),(w===1&&v%10===0||w===7&&v%15===0||w===9&&v%20===0)&&Rt(M,U,F,4.87,10),w===2&&v%10===0&&se("o",_,M,U-.2,F,7,7,7,0,1.57)}for(let[Z,de]of[[1,0],[-1,0],[0,1],[0,-1]])if(!ee.has(M+5*Z,v-5*de)){let j=M+Z*2.5,Q=F+de*2.5;if(A!=="G"&&St(j,U,Q,Z,de),ge(_,j,U+.08,Q,Z?.18:5,.21,de?.18:5),[0,3].includes(w))for(let Me=0;Me<11;Me++){let he=j-Z*(.2+oe()*.51)+de*(oe()-.5)*4.7,ke=Q-de*(.2+oe()*.5)+Z*(oe()-.5)*4.7;for(let Ke=0;Ke<4;Ke++)se("grass",Ke%2?4674354:6378289,he,U+.11,ke,.056,.12+oe()*.53,.043,(Ke-2)*.35);Me%2&&se("d",oe()<.5?9516567:10642980,he,U+.15,ke,.13,.06,.17,.6)}(v%15===0||A==="@")&&Z&&A!=="G"&&G(j-Z*.45,U,Q)}}if(Rt(0,2,-65,3.5,5.8),w===0){Rt(0,0,-15,4.88,5.4);for(let M of[-1,1]){ge(3746850,M*2.35,.49,-8,.099,.085,10.5),wt(M*4.4,-1,-15,10,3.4,I);for(let v=0;v<4;v++)wt(M*(3.25+v*.65),-.3,-13.7,4.2+oe()*3,.63,4341305);for(let v=0;v<6;v++)se("c",ve,M*2.35,.24,-3-v*2,.15,.68,.15)}}}function L(w){let{id:I,x:_}=w,M=-w.y,v=si(w.y),A=H;if("BG@".includes(I))return;let U=I==="H"?7465974:I==="L"||I==="T"?9161471:me;if(hn(_,v,M,4.4,4.4),"KNZ".includes(I)){se("c",q[3],_,v+.56,M,1.16,1.12,1.16);for(let F of[.12,.92,1.14])se("c",ve,_,v+F,M,1.29,.08,1.29);if(I==="K")se("l",ve,_,v+1.49,M,1.46,.65,1.46,Math.PI),_e("c",me,_,v+1.82,M,1.31,.04,1.31);else if(I==="N")se("d",Qe,_,v+2,M,.49,2.32,.49),_e("d",me,_,v+3.26,M,.24,.49,.24);else for(let F of[0,1.57])_e("o",me,_,v+1.94,M,1.58,1.58,1.58,0,0,F);return}if("UVW".includes(I)){se("c",q[3],_,.55,M,1.2,1.1,1.2);for(let F of[.11,.95,1.14])se("c",ve,_,F,M,1.32,.08,1.32);if(I==="U"){ge(6496791,_,1.27,M,1.12,.18,.72);for(let F of[-1,1]){ge(Qe,_+F*.25,1.4,M,.51,.08,.65,F*.15);for(let Z=-2;Z<3;Z++)ge(qe,_+F*.25,1.45,M+Z*.1,.33,.013,.024,F*.15)}}else if(I==="V")se("l",8535082,_,1.58,M,.71,.91,.71),se("c",ve,_,2.06,M,.55,.13,.55),_e("s",9763053,_,2.37,M,.3,.5,.3);else{let F=[4857909,2503492,2432060,6494496,6895433,1458514,3347747,3687221,1907517,6965298][H];se("l",F,_,1.58,M,1.23,.9,1.2,Math.PI);for(let Z=0;Z<20;Z++){let de=Z*Math.PI/10;se("p",Z%4?F:ve,_+.48*Math.sin(de),1.57,M+.48*Math.cos(de),.18,.88,.18,Math.PI)}for(let Z of[1.32,1.78,1.9])se("c",ve,_,Z,M,Z===1.32?.94:1.28,.046,Z===1.32?.94:1.28);return}bt(_,1.97,M,me,2.3);return}if("123".includes(I)){let F=Number(I),Z=v+2.55,de=1.6-.23*F;Rt(_,v,M,3.8,4.7);for(let j=0;j<3;j++)se("c",j===1?ve:q[3],_,v+.17+j*.27,M,1.9-j*.24,.31,1.9-j*.24);se("c",ve,_,Z+.95,M,.07,2.1,.07),se("l",ve,_,Z,M,de,1.17,de);for(let j of[-.57,-.41,.4])se("c",Qe,_,Z+j,M,de*(j>0?.83:1.13),.082,de*(j>0?.83:1.13));_e("s",me,_,Z-.79,M,.34);for(let j=0;j<F;j++)_e("d",me,_+(j-(F-1)/2)*.34,Z+.03,M+de*.48,.18,.4,.18);bt(_,Z-.76,M,me,2.2);for(let j of[-1,1])G(_+j*1.6,v,M+.38);return}if(I==="X"){_e("o",me,_,4.1,M,3.1),bt(_,4,M,me,5);return}for(let F=0;F<3;F++)se("c",F===1?ve:q[3],_,v+[.09,.24,.68][F],M,[1.34,1.14,.91][F],[.18,.13,.8][F],[1.34,1.14,.91][F]);if(se("c",ve,_,v+1.1,M,1.15,.095,1.15),I==="P"){ge(6496791,_,1.27,M,.84,.16,.51,0,.33),ge(Qe,_,1.36,M,.78,.051,.47,0,.33);for(let F=0;F<4;F++)ge(3744028,_-.05,1.43-F*.024,M-.12+F*.077,.51-F*.04,.008,.021,0,.33);se("c",11933975,_+.24,1.39,M+.09,.15,.07,.15,0,.33),_e("d",16768147,_,1.81,M,.075,.29,.075),bt(_,1.61,M,16763750,1.46);return}if(ee.sites.P===void 0&&I==="A"){qt(_,2.29,M,0),_e("o",U,_,2,M+.5,1.6);return}if(!(I==="R"&&A===0)){if(I==="R"){if(A===1)xt(_,1.53,M,.68),se("p",ve,_,2.04,M,.52,.8,.55);else if(A===2)se("o",ve,_,1.94,M,1.55),_e("s",me,_,1.94,M,.5);else if(A===3){for(let F of[-1,1])se("l",7349299,_+F*.26,1.55,M,.31,1.1,.42,F*.38);se("c",3222057,_,2.1,M,.61,.47,.6)}else if(A===4)Oe(12002097,_,1.73,M,.89,1.08,.87),_e("s",me,_,1.73,M+.39,.51,.33,.2),Oe(qe,_,1.73,M+.5,.09,.26,.09);else if(A===5)xt(_,1.79,M,.76,8427512),_e("o",me,_,2.39,M,.84,.84,.84,0,1.57);else if(A===6)qt(_,1.89,M,0,2);else if(A===7){xt(_,1.79,M,.8,ve);for(let F=-2;F<=2;F++)se("p",ve,F*.15,2.22,M,.23,.69,.19,-F*.21)}else if(A===8){for(let F=0;F<3;F++)se("o",ve,_,1.92,M,1.6,1.6,1.6,0,F*.7,F*.45);_e("d",me,_,1.92,M,.62,1.08,.62)}else gt(_,1.62,M,.81,Qe);bt(_,1.86,M,me,2.1);return}if(I==="H"){_e("d",U,_,v+1.85,M,.44,1.31,.44),se("o",ve,_,v+1.9,M,1.6);for(let F=0;F<7;F++){let Z=F*.897;_e("b",16767910,_+.72*Math.cos(Z),.25,M+.72*Math.sin(Z),.078,.5,.078)}}else if(I==="L")ge(Qe,_,1.33,M,.8,.08,.56,0,.33),_e("o",U,_,1.92,M,.47);else if(I==="T")xt(_,1.7,M,.88),_e("o",U,_,2.32,M,1,1,1,0,1.57);else{if(I==="R")return;if(A===1||A===0&&I==="D")se("l",ve,_,1.83,M,1.12,.97,1.12),se("c",ve,_,1.38,M,1.29,.17,1.29),Oe(ve,_,1.23,M,.24),se("o",ve,_,2.39,M,.36);else if(A===6)qt(_,2.29,M,0),I==="A"&&_e("o",U,_,2,M+.5,1.6);else if(A===0)Ve(q[3],_,1.6,M,.82,1.22,.42),_e("b",me,_,1.74,M+.219,.05,.69,.03),_e("b",me,_,1.84,M+.22,.45,.05,.03);else if(A===4||A===7||A===5)xt(_,1.82,M,1.04,A===4?12269883:Qe);else{for(let F=0;F<3;F++)se("o",ve,_,1.96,M,1.72,1.72,1.72,0,F*.63,F*.24);_e("d",U,_,1.96,M,.54,.81,.54)}}bt(_,1.96,M,U,2.47)}}function b(w){if(!w)return null;let I=$=Ue(w.x,2.4,-w.y);se("o",ve,0,.1,-.28,1.95),se("o",me,0,.1,-.28,1.8);for(let v=0;v<12+H;v++){let A=v*2*Math.PI/(12+H);se("d",v%2?ve:Qe,1.03*Math.sin(A),.1+1.03*Math.cos(A),-.28,.095,v%2?.28:.59,.1,-A)}Oe(3154475,0,.08,-.05,1,1.2,.89);let _=$=Ue(0,0,0,I);xt(0,0,0,.86,H===5?8829385:H===9?ve:13609350);for(let v of[-1,1]){if(_e("d",me,v*.18,.002,.402,.047,.107,.04),ge(ve,v*.19,.112,.361,.422,.044,.08,v*.26),se("d",ve,v*.36,-.22,.25,.115,.59,.117,-v*.19),H%3===0)for(let A=0;A<4;A++)se("p",Qe,v*(.4+.12*A),.49+A*.061,0,.123,.64-A*.084,.13,-v*(.24+A*.22));H%3===1&&se("o",ve,v*.425,-.23,.16,.35)}for(let v=-2;v<=2;v++)se("d",v%2?ve:me,v*.15,.49,.21,.128,.75-Math.abs(v)*.19,.084,-v*.21);let M=$=Ue(0,-.27,.45,_);return ge(7345702,0,0,0,.51,.19,.04),_e("d",me,0,0,.03,.11,.21,.04),I.userData={face:_,seal:M},I}function Y(w,I){let _=$=Ue(),M=I?2694705:[1450794,7756119,3550027,6429220,7673636,2571121,4984870,6497078,1381418,6377797][w];if(!I&&w===2){for(let v=0;v<3;v++)se("o",ve,0,1.94,0,2.1+v*.41,2.1+v*.41,2.1+v*.41,0,v*.66,.45*v);Oe(qe,0,1.94,0,1.74),_e("o",me,0,1.94,.39,1.69);for(let v=0;v<24;v++){let A=v*Math.PI/12;se("p",v%2?ve:Qe,1.32*Math.sin(A),1.94+1.32*Math.cos(A),0,.1,v%2?.77:1.55,.14,-A)}for(let v=-1;v<2;v++)_e("d",me,v*.35,1.85,.89,.12,.32,.11)}else if(!I&&w===5){for(let v=0;v<9;v++){let A=v*2.399;xt(Math.sin(A)*1.12,1+v*.29,.49*Math.cos(A),.53,8558538);for(let U=0;U<4;U++)_e("b",U%2?3439238:4220087,Math.sin(A)*1.12+U*.06,.48+v*.145,.49*Math.cos(A),.016,1+v*.29,.017)}_e("o",me,0,1.96,-.55,3.54),xt(0,1.92,.1,1.15,Qe)}else if(!I&&w===8){Oe(qe,0,2,0,2.36),_e("o",8940252,0,2,.37,2.33);for(let v=0;v<46;v++){let A=v*2.4,U=.17+v*.021;_e("d",v%3?me:Qe,Math.cos(A)*U,2+Math.sin(A)*U,1.13-U*.23,.06,.12,.06)}for(let v=0;v<9;v++){let A=v*.698;for(let U=0;U<6;U++){let F=1.28+U*.135,Z=A+U*.14;se("l",U===5?ve:3351627,Math.sin(Z)*F,2+F*Math.cos(Z),-.22+U*.12,.34-U*.036,.43,.32-U*.034,-Z-.84)}}}else if(w===4&&!I){for(let v=0;v<18;v++){let A=v*.349;Oe(M,Math.sin(A),1.53+1.29*Math.cos(A),0,.62,.66,.55),se("p",Qe,.84*Math.sin(A),1.53+1.07*Math.cos(A),.22,.19,.63,.17,Math.PI-A)}_e("s",me,0,1.55,0,1.1,.63,.5),Oe(qe,0,1.54,.26,.23,.69,.16)}else{se("l",M,0,.78,0,1.14,1.64,.85);for(let v=-3;v<=3;v++)se("p",v%2?M:2235178,.122*v,.71,.29,.24,1.49,.21,v*.067);if(se("l",I?M:q[4],0,1.49,0,.85,.81,.59,Math.PI),Oe(qe,0,2.04,0,.68,.83,.68),(w===1||w===7||w===5)&&xt(0,2,.19,.54),w===6&&!I){for(let v of[-1,1]){ge(ve,v*1.13,1.85,-.54,.12,3.65,.18),ge(ve,0,1.85+1.79*v,-.54,2.38,.13,.18);for(let A=0;A<7;A++)se("d",Qe,v*1.13,.37+A*.5,-.4,.15,.22,.11)}for(let v=0;v<6;v++){let A=v*1.047;Oe(6701155,.43*Math.sin(A),2.33+.46*Math.cos(A),.03,.22,.63,.24,-A),_e("s",me,.43*Math.sin(A),2.33+.46*Math.cos(A),.16,.093,.062,.1)}}if(w===3&&!I){for(let v=0;v<6;v++)se("l",v%2?5326152:4539473,0,1.01+v*.123,0,.78+v*.037,.2,.77);ge(5460832,0,2.1,0,.6,.62,.55),ge(1050384,0,2.06,.31,.58,.13,.086),se("c",4657959,-.88,1.24,.32,1.17,.23,1.17,0,1.57),se("o",ve,-.88,1.24,.47,1.1),se("d",ve,-.88,1.24,.51,.37,.75,.19),se("d",11058893,.87,.55,.44,.17,1.38,.1)}w===0&&se("p",5327184,0,1.94,.53,.36,.83,.33,0,1.79);for(let v of[-1,1]){Oe(ve,v*.435,1.78,0,.47,.29,.54);let A=$=Ue(v*.435,1.78,0,_);se("l",M,0,-.26,0,.32,.6,.36);let U=$=Ue(0,-.52,0,A);se("l",q[4],0,-.19,0,.22,.46,.24),Oe(Qe,0,-.46,.03,.19,.32,.23);for(let F=-1;F<=1;F++)se("p",Qe,F*.06,-.66,.08,.05,.27,.055,Math.PI,-.3);(_.userData.arms??=[]).push({shoulder:A,elbow:U,side:v}),$=_,_e("s",I?16729139:me,v*.119,2.077,.329,.094,.049,.079),(w===7||w===5)&&xt(v*.68,2.43,.04,.47),(w===0||w===3||w===8)&&se("p",ve,v*.31,2.42,0,.23,.78,.22,-v*.43)}if(!I){_e("o",me,0,2.16,-.37,1.68),[0,2,9].includes(w)&&gt(0,1.77,-.27,1.14,w===9?Qe:2433323),(w===1||w===6)&&(se("c",ve,.81,1.47,.19,.05,2.94,.05),se("o",ve,.81,3.09,.19,.48));for(let v=-2;v<=2;v++)se("p",ve,v*.119,2.42,.12,.17,.42,.18,-v*.12)}}return hn(0,-.045,0,4),_.scale.setScalar(I?1:1.88),_}function pe(){let w=$=Ue();Oe(1451062,0,.32,0,.41,.53,.78,0,-.35),Oe(qe,0,.61,.29,.41),se("p",4603196,0,.59,.63,.183,.47,.17,0,1.64);for(let I of[-1,1]){_e("s",me,I*.17,.65,.38,.064),se("c",qe,I*.1,.14,0,.038,.29,.04);let _=$=Ue(I*.14,.45,0,w);for(let M=0;M<6;M++)se("l",M%2?1646905:725534,I*(.42-M*.022),-.028,-M*.12,.16,1-M*.049,.15,I*1.39,.12);_.name="wing",_.userData.s=I,$=w}for(let I=-2;I<=2;I++)se("l",qe,I*.044,.24,-.54,.1,.76,.13,0,1.67,I*.08);return w}function le(w){f&&(t?.shadow.dispose(),f.traverse(A=>{A.isInstancedMesh&&A.dispose(),!A.isSprite&&A.geometry&&!Object.values(o).includes(A.geometry)&&A.geometry.dispose(),A.material?.dispose()}),ue.dispose(),Re.dispose()),ee=_n(w),H=w.inside?8:w.i,q=yh[H],me=q[5],fe=7124+H,ne=[],f=new Ir,f.add(a),a.clear(),f.background=new We(q[0]),f.fog=new Rr(q[0],H===0?.033:.024),C=$d(H),C.renderOrder=99,f.add(C),f.add(new Kr(H===3?16757915:12770559,8540994,1.52)),t=new ta(H===0?13630207:16770753,2.23),t.position.set(6,10,-8),f.add(t),t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.1,far:90}),t.shadow.camera.updateProjectionMatrix(),t.shadow.normalBias=.06,f.add(t.target),s=new qs(me,12,10,1.45),f.add(s),i="",r=-1,N=new qs(16759672,14,9,1.6),f.add(N),re=new Map,Ee=new Map,E=null,ue=Mh("stone",oe),Re=Mh("halo",oe),l=new ls({map:Re,color:0,transparent:!0,opacity:.94,depthWrite:!1}),y=[],$=ce=Ue(),Ye(),Rt(0,1,-45,5.5,7.2);for(let A of[-1,1]){wt(A*3.35,1,-45,9+H%4,1.05,q[3]);for(let U=0;U<3;U++)Ve(q[3],A*(3.45+U*.45),4-U*.63,-45,.65,6-U*1.25,1.45)}let I=6+H;for(let A=0;A<I;A++){let U=A*Math.PI*2/I;_e("d",A%2?q[4]:me,Math.sin(U)*1.12,9.75+Math.cos(U)*1.12,-44.85,3.8/I,1.7,.19,-U)}for(let A of[1.05,3.94,4.27])se("o",ve,0,9.75,-45,A);_e("s",me,0,9.75,-45,.71);for(let A of Object.values(ee.sites))L(A);for(let{k:A,mat:U,items:F}of re.values()){let Z=new Or(o[A],U,F.length);if(F.forEach(([de,j],Q)=>{Z.setMatrixAt(Q,de),Z.setColorAt(Q,j)}),Z.receiveShadow=!0,Z.castShadow=A!=="grass"&&!U.isMeshBasicMaterial,ce.add(Z),F.length>36){o[A].computeBoundingSphere();let de=F.map(([j])=>o[A].boundingSphere.clone().applyMatrix4(j));Z.frustumCulled=!1,y.push({k:A,a:Z,bounds:de,items:F,previous:new Int32Array(F.length).fill(-1)})}}re.clear(),D=$=Ue(0,1,-45);for(let A=-6;A<=6;A++)se("c",ve,A*.35,2.2,0,.09,5.76,.09),se("p",ve,A*.35,-.61,0,.26,.53,.26,Math.PI);for(let A=0;A<3;A++)ge(q[4],0,A*1.56,0,4.86,.13,.19);R=$=Ue(0,0,-22.5),Ve(q[3],0,2,0,5,5,.18),u=$=Ue();for(let A=0;A<7;A++){let U=(A-3)*.07;se("p",1185306,U,.94,0,.19,1.9,.27,U*.36)}Oe(qe,0,1.87,0,.41,.59,.49);for(let A of[-.08,.08])_e("s",15268607,A,1.91,.225,.043);if(p=b(ee.sites.W),V=Y(H,!1),S=Y(H,!0),$=S,H===5||H===8)for(let A=0;A<3;A++)se("o",H===5?9026748:ve,0,2.16,-.28,1.3+A*.26,1.3+A*.26,1.3+A*.26,0,A*.57);if(H===4||H===9)for(let A of[-1,1])for(let U=0;U<5;U++)se("p",Qe,A*(.52+U*.095),1.67+U*.115,-.19,.12,.87,.15,-A*(.3+U*.17));d=pe(),z=$=Ue(),_e("d",16768906,0,0,0,.16,.41,.16),bt(0,0,0,16759891,1.1),O=$=Ue();for(let A=0;A<16;A++)_e("d",8585186,0,0,0,.085,.12,.15);$=a,h=_e("o",6744311,0,0,-.8,.4),W=$=Ue(0,0,0,a),se("l",4596011,0,-.1,0,.073,.28,.078),se("d",13753053,0,.27,0,.067,.69,.053),ge(ve,0,.006,0,.24,.022,.038),_e("d",6744311,0,.02,.031,.034,.051,.035);let _=new Float32Array(1500);for(let A=0;A<_.length;A+=3)_[A]=oe()*54-27,_[A+1]=oe()*15,_[A+2]=oe()*-75;let M=new nn;M.setAttribute("position",new un(_,3)),P=new Br(M,new Hs({color:me,size:.055,transparent:!0,opacity:.8})),f.add(P),c=Ue();let v=new os({map:Re,color:q[1],transparent:!0,depthWrite:!1});for(let A=0;A<14;A++){let U=new Gs(v);U.position.set(0,.27+si(A*5),-A*5),U.scale.set(14,1.9+A%3*.51,1),c.add(U)}}let xe="",ye=0;function ae(w,I,_,M,v,A,U){if(ee!==_n(w)&&(le(w),xe=""),r!==_.quality&&(r=_.quality,e.shadowMap.enabled=r>=3,t.castShadow=r>=3,f.traverse(je=>{je.material&&(je.material.needsUpdate=!0)}),i=""),r>=3){let je=Math.round(w.x/2.75)*2.75,pt=-Math.round(w.y/2.75)*2.75;t.shadow.autoUpdate=!1,(t.target.position.x!==je||t.target.position.z!==pt||!i)&&(t.shadow.needsUpdate=!0),t.position.set(je+12,27,pt-16),t.target.position.set(je,0,pt)}s.position.set(v.x,si(v.y)+2.55,-v.y+1),s.intensity=(_.markers?13:0)*(1+.12*Math.sin(I*3));let F=innerWidth,Z=innerHeight,de=Math.min(devicePixelRatio,[1,1,1,1.5,2][_.quality]),j=Math.min(F*de,[540,850,1280,1920,3e3][_.quality]),Q=F+" "+Z+" "+j+" "+_.fov;Q!==xe&&(e.setSize(j,j*Z/F,!1),a.aspect=F/Z,a.fov=_.fov,a.updateProjectionMatrix(),xe=Q);let Me=si(w.y),he=I===0?.033:Math.min(.1,Math.abs(I-ye));if(ye=I,a.position.set(w.x,Me+U.h,-w.y),a.rotation.set(w.pitch,-w.a,0,"YXZ"),C.position.copy(a.position),C.material.uniforms.t.value=_.still?0:I,E&&(E.position.y=-.88+.06*Math.sin(I*.9),E.rotation.z=.03*Math.sin(I*.24)),N.position.copy(a.position),N.position.y+=.21,N.color.set(w.eye?6487039:w.ink>60?16737877:16760967),N.intensity=13+_.effects*.01*Math.sin(I*5),f.fog.density=(H===0?.029:.022)+(w.eye?-.009:w.ink*64e-6),ne.forEach((je,pt)=>je.material.opacity=.58+Math.sin(pt+I*7)*.09*_.effects/100),D.position.y=fa.damp(D.position.y,w.open?9:1,7,he),R.visible=H===1&&w.stage===1,P.position.set(Math.sin(I*.32)*1.23,1.7*Math.sin(I*.45),0),P.visible=_.effects>10,P.geometry.setDrawRange(0,[60,125,225,370,500][r]),c.visible=r>0&&_.mist>0&&_.effects>0,c.visible&&(c.children[0].material.opacity=.21*_.mist*_.effects/1e4*(w.eye?.25:1),c.children.forEach((je,pt)=>{je.visible=Math.abs(je.position.z+w.y)<r*7+6,je.position.x=5*Math.sin(pt*4+(_.still?0:I*.13))})),p){let je=ee.sites.W,pt=w.houses[w.i];p.visible=Ht(w,je)<18,p.position.y=2.4+(pt===4?-.31:.05*Math.sin(I*1.7)),p.rotation.y=Math.atan2(w.x-je.x,je.y-w.y),p.userData.seal.visible=pt===5,p.userData.face.rotation.x=pt===4?.68:_.still?.18:.18+.047*Math.sin(I*1.9),p.userData.face.rotation.z=pt===4?.12:w.eye?-.23:0}if(U.fall&&!M){let je=U.fall;S.visible=!0,S.position.set(je.x,si(je.y)+.05,-je.y),S.scale.y=Math.max(.02,je.left/.75),S.rotation.z=(.75-je.left)*.32}V.position.set(0,2.13+.14*Math.sin(I*1.9),-55),V.rotation.y=Math.atan2(w.x,55-w.y),V.visible=w.votes.length<=w.i&&!w.inside&&(r>1||w.y>22),(!U.fall||M)&&(S.visible=!!M&&(!M.hidden||w.eye)&&(r>1||Ht(w,M)<(r?28:20))),M&&(S.position.set(M.x,si(M.y)+.11+.095*Math.sin(I*4),-M.y),S.rotation.y=Math.atan2(w.x-M.x,M.y-w.y),S.rotation.x=fa.damp(S.rotation.x,M.wind?.39:M.timer>.78?-.32:M.fear>0?.21:0,11,he));let ke=ee.sites.R,Ke=w.read&&Ht(w,ke)>3,Bt=Math.cos(w.a),ti=Math.sin(w.a),wn=d.userData.destination??=new X;wn.set(Ke?w.x+1.7*ti-1.08*Bt:ke.x+(w.i?1.16:0),Ke?Me+2.04+.21*Math.sin(I*2):H===0?1.18:1.47,Ke?-w.y-1.7*Bt-1.08*ti:-ke.y),u.visible=U.haunt>0&&_.effects>0,u.visible?(u.userData.locked||(u.position.set(w.x+ti*3+Bt*1.22,Me,-w.y-Bt*3+ti*1.22),u.rotation.y=-w.a,u.userData.locked=!0),u.scale.setScalar(Math.min(1,U.haunt))):u.userData.locked=!1,d.userData.ready||(d.position.copy(wn),d.userData.ready=!0),d.position.lerp(wn,1-Math.exp(-he*5)),d.rotation.z=Ke&&!_.still?Rn((d.position.x-wn.x)*Bt+(d.position.z-wn.z)*ti,-.35,.35):0,d.rotation.x=Ke?-.09:w.eye?.21:.07*Math.sin(I*2.5),d.rotation.y=Ke?-w.a+Math.PI:1.17+.28*Math.sin(I*1.2),d.children.forEach(je=>{je.name==="wing"&&(je.rotation.z=je.userData.s*(Ke?.71*Math.sin(I*9):-.34),je.rotation.y=je.userData.s*(Ke?.1:1.18))}),d.scale.setScalar(Ke?.48:1.17),d.visible=(w.i===0||Ke)&&w.y>-2.5,z.visible=_.markers,z.position.set(v.x,si(v.y)+(v.id==="R"&&w.i===6?4.21:2.96)+Math.sin(I*2)*.12,-v.y),O.visible=w.eye,w.eye&&O.children.forEach((je,pt)=>{let kt=A[Math.floor(pt/3)]||v,En=A[Math.floor(pt/3)+1]||v,An=pt%3/3;je.position.set(kt.x+(En.x-kt.x)*An,si(kt.y+(En.y-kt.y)*An)+.19+.04*Math.sin(I*3+pt),-kt.y-(En.y-kt.y)*An)}),h.visible=U.cast>0&&_.effects>0&&!_.flash,h.visible&&(h.material.color.set([6744311,11769327,14859902,8060324][w.spell]),h.scale.setScalar(_.still?.66:1.55-U.cast)),W.visible=U.attack>0||U.block||_.blade;let Li=U.attack*(_.still?.4:1);W.position.set(.32-Li*.31,-.34+Li*.17+(U.block?.16:0),-.54),W.rotation.set(-.71-Li*1.25,0,U.block?1.36:-.27+Li*1.32),W.children[1].scale.x=[.067,.095,.135,.049][w.weapon],W.children[1].material.color.set([13753053,15333887,12035071,12617283][w.weapon]),W.children[2].scale.x=w.weapon===3?.08:.24,W.children[3].position.y=w.weapon===3?.58:.02,W.children[3].scale.setScalar(w.weapon===3?.12:.04),W.scale.y=[1,.72,1.17,1.45][w.weapon],M&&(S.rotation.z=.065*Math.sin(I*(2+H*.3)),S.scale.y=1+.06*Math.sin(I*2.7+H));for(let je of[S,V]){if(je===S&&!M||!je.visible||!je.userData.arms)continue;let pt=je===S&&M.timer>.78,kt=je===S&&M.wind?-.62:pt?Math.sin((1.48-M.timer)*4.48):0,En=je===S?(M.hit||0)*2:0,An=je===S&&M.alert>0?.46:.09;for(let{shoulder:zn,elbow:Vn,side:pi}of je.userData.arms)zn.rotation.z=pi*(.35+En),zn.rotation.x=fa.damp(zn.rotation.x,pi*An*Math.sin(I*(An>.1?6:1.75))-kt*1.36+En,16,he),Vn.rotation.x=-.57+.22*Math.sin(I*2+pi)+kt*.38}V.rotation.z=.024*Math.sin(I+H),V.scale.y=1.88+.055*Math.sin(I*1.7);let sr=[w.x,w.y,w.a,w.pitch,U.h,Q].join(",");if(sr!==i){i=sr,a.updateMatrixWorld();let je=new hi().setFromProjectionMatrix(new ut().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));for(let{k:pt,a:kt,bounds:En,items:An,previous:zn}of y){let Vn=0,pi=!1;for(let pn=0;pn<En.length;pn++){let Gn=En[pn];if(r<3&&!je.intersectsSphere(Gn))continue;let ni=Gn.center.distanceToSquared(a.position);if(!(pt==="grass"&&ni>[64,121,256,400,625][r])&&!(r>=3&&ni>1600&&!je.intersectsSphere(Gn)&&Gn.radius<8)&&!(r<=1&&Gn.radius<.85&&ni>225)&&!(r===0&&ni>576&&Gn.radius<4)&&!(Gn.radius<.42&&ni>1050||Gn.radius<1.6&&ni>2200||Gn.radius<6.5&&ni>6300)){if(zn[Vn]===pn){Vn++;continue}zn[Vn]=pn,pi=!0,kt.setMatrixAt(Vn,An[pn][0]),kt.setColorAt(Vn++,An[pn][1])}}kt.count=Vn,pi&&(kt.instanceMatrix.needsUpdate=!0,kt.instanceColor.needsUpdate=!0)}}e.render(f,a)}return{frame:ae,web:e,invalidate(){r=-1,i=""}}}function ef(n){let e,t,i,s=-1,r,a,o,l,c;function h(){if(e)for(let[y,C]of[[a,n.music*.0045],[o,n.air*.002],[c,n.voices*.003],[l,n.fx*.003]])y.gain.setTargetAtTime(C,e.currentTime,.08)}function p(){if(!e){e=new AudioContext,[a,o,l,c]=[1,2,3,4].map(()=>{let m=e.createGain();return m.connect(e.destination),m}),t=e.createBuffer(1,e.sampleRate*5,e.sampleRate);let y=t.getChannelData(0);for(let m=0;m<y.length;m++)y[m]=Math.random()*2-1;let C=e.createBufferSource();C.buffer=t,C.loop=!0,r=e.createBiquadFilter(),r.type="lowpass",r.Q.value=2,C.connect(r).connect(o),C.start(),h()}e.state==="suspended"&&e.resume()}function u(y){if(!e||s===y)return;s=y;let C=e.currentTime;if(i){i.vol.gain.setTargetAtTime(0,C,.33);let D=i;setTimeout(()=>{D.el.pause(),D.el.removeAttribute("src"),D.src.disconnect(),D.vol.disconnect()},1700)}let m=new Audio(window.tleScore?.[y]??"./media/"+y+".mp3");m.loop=!0;let d=e.createMediaElementSource(m),S=e.createGain();d.connect(S).connect(a),S.gain.value=0,S.gain.setTargetAtTime(1,C,.63),m.play().catch(()=>{}),i={el:m,src:d,vol:S},r.frequency.setTargetAtTime([350,670,230,1100,770,185,550,300,480,220,780,150,310][y],C,.6)}function f(y,C=0){if(!e)return;let m={call0:[104,.62,.34,2],call1:[610,.52,.28,1],call2:[392,.76,.21,2],call3:[147,.44,.38,0],step:[92,.17,.27,1],soil:[370,.19,.33,1],blade:[1140,.28,.45,1],hurt:[57,.6,.54,0],click:[450,.15,.13,0],bell:[196,2.4,.33,0],high:[294,1.8,.31,0],low:[130,3,.43,0],eye:[659,1,.19,0],raven:[510,.51,.34,2],gate:[88,2.4,.51,1],ghost:[240,3,.23,2],heal:[392,1,.24,0]},[d,S,D,R]=m[y]||m.click,N=e.currentTime,P=e.createGain(),x=e.createStereoPanner();if(x.pan.value=Math.min(1,Math.max(-1,C)),P.connect(x).connect(y==="ghost"||y==="raven"?c:l),P.gain.setValueAtTime(1e-4,N),P.gain.linearRampToValueAtTime(D,N+.018),P.gain.exponentialRampToValueAtTime(1e-4,N+S),R===1){let E=e.createBiquadFilter(),z=e.createBufferSource();E.type="lowpass",E.frequency.value=d*2,E.Q.value=5,z.buffer=t,z.connect(E).connect(P),z.start(N,Math.random()),z.stop(N+S)}else for(let E of R===2?[.48,.53,1.05,1.17]:[1,1.5,2.008]){let z=e.createOscillator();z.type=R===2?"triangle":"sine",z.frequency.value=d*E,z.frequency.exponentialRampToValueAtTime(d*E*(R===2?.52:1.003),N+S),z.connect(P),z.start(),z.stop(N+S)}}return{unlock:p,play:u,sound:f,levels:h}}var cn=n=>document.getElementById(n),Bn=cn("screen"),Pl=cn("panel"),bh=cn("sheet"),af=cn("hud"),Un=new Set,ux={lang:0,music:56,air:54,fx:65,voices:60,mist:60,quality:2,bright:105,contrast:112,fov:69,sens:50,pad:50,invert:!1,still:!1,flash:!1,effects:80,font:100,markers:!0,compass:!0,tips:!0,mini:!1,difficulty:1,blade:!1,drag:!1,subs:!0},of={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",use:"KeyE",eye:"KeyQ",journal:"KeyJ",map:"KeyM",bag:"KeyI",heal:"KeyF",hint:"KeyH",spell:"KeyR",lure:"KeyT",dodge:"Space",run:"ShiftLeft",sneak:"KeyC",hit:"KeyZ",heavy:"KeyX",block:"KeyV",pause:"Escape"},lf=0,On=0,Ki=0,er="",Bl;try{Bl=localStorage}catch{}var ya=Qh(Bl),Be={...ux},jt={...of};try{let n=JSON.parse(Bl.getItem("tle-options"));for(let e in Be)typeof n[e]==typeof Be[e]&&(typeof Be[e]!="number"||Number.isFinite(n[e])&&n[e]>=0&&n[e]<=200)&&(Be[e]=n[e]);for(let e in jt)/^[A-Za-z0-9]{2,18}$/.test(n.bind[e])&&(jt[e]=n.bind[e])}catch{}Be.quality=Rn(Math.round(Be.quality),0,4);Be.lang=+!!Be.lang;Be.difficulty=Rn(Math.round(Be.difficulty),0,2);var $e=ef(Be),g=null,Ul,at=null,Sa="home",fn=!1;var Ma=null,Ch,kl=!1,Mt="",tf,ps=0,ba=0,nf=0,Ll=0,Dl=0,Sh=0,Nl=[],Ji=[0,0,0,0],cf=ql(),sf,zl=!1;var lt={h:1.62,attack:0,block:!1},ie=n=>{let e=String(n).split("|");return e[Be.lang]??e[0]},Tn=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][n],Pt=n=>ie(Xn[g.i][n]),Ie=(n,e,t=!1)=>[ie(n),e,t],ei=n=>jt[n].replace(/^Key/,"").replace("ShiftLeft","Shift"),Rh=["Avanzar|Forward","Retroceder|Back","Izquierda|Left","Derecha|Right","Interactuar|Interact","Ojo|Eye","Diario|Journal","Mapa|Map","Inventario|Inventory","Curar|Heal","Cuervo|Raven","Pulso|Pulse","Distracci\xF3n|Distract","Esquivar|Dodge","Correr|Sprint","Sigilo|Sneak","Ligero|Light","Fuerte|Heavy","Bloquear|Block","Pausa|Pause"],Fl=["El velador|Watcher","Monaguillo hueco|Hollow acolyte","Centinela solar|Solar sentinel","Desertor|Deserter","El nervio|The Nerve","Ahogado|Drowned","Mancha|Stain","Usurpador|Usurper","El vig\xEDa|Lookout","\xC1ngel ciego|Blind angel"],hf=["Pulso \xB7 +6 corrupci\xF3n|Pulse \xB7 +6 corruption","Velo \xB7 12 s de sigilo|Veil \xB7 12 s stealth","\xC9gida \xB7 10 s de protecci\xF3n|Aegis \xB7 10 s protection","Retorno \xB7 +30 PS, +8 corrupci\xF3n|Recall \xB7 +30 HP, +8 corruption"],uf=["Estoque de bronce|Bronze rapier","Daga de sal|Salt knife","Sable estelar|Star sabre","Vara del coro \xB7 ahuyenta|Choir staff \xB7 repels"],dx={K:"Copa|Cup",N:"Aguja|Needle",Z:"Aro|Hoop",U:"Registro|Record",V:"Testimonio sellado|Sealed testimony",W:"Juez de cera|Wax judge",P:"Carta|Letter",R:"El cuervo|The raven",H:"Santuario|Sanctuary",L:"Memoria|Memory",T:"Testigo|Witness",X:"Umbral|Threshold",G:"Reja|Grille"};function _t(n){return["1","2","3"].includes(n)?ie(Vh[+n-1]):n==="B"?Pt(1):"ACD".includes(n)?Pt(8+"ACD".indexOf(n)):n==="R"&&g.i?ie("Testimonio|Testimony"):ie(dx[n]||"")}function et(n,e=3300){clearTimeout(tf),cn("msg").textContent=ie(n),tf=setTimeout(()=>cn("msg").textContent="",e)}function Ih(n){Be.flash||!Be.effects||(clearTimeout(sf),cn("veil").style.backgroundColor=n,sf=setTimeout(()=>cn("veil").style.backgroundColor="",140))}function Pi(){er="";try{Bl.setItem("tle-options",JSON.stringify({...Be,bind:jt}))}catch{}document.documentElement.lang=Be.lang?"en":"es",document.documentElement.style.setProperty("--size",Be.font/100),document.body.classList.toggle("still",Be.still),$e.levels(),Bn.style.filter="brightness("+Be.bright+"%) contrast("+Be.contrast+"%)"+(g?.eye&&Be.effects>0?" hue-rotate(35deg) saturate(1.38)":"")}function yt(n=0){return g&&!ya.write(n,g)?(et("No se pudo guardar. Exporta una copia.|Save failed. Export a copy."),!1):!0}function Vl(){return[...bh.querySelectorAll("button:not(:disabled)")]}function Th(n){let e=Vl();e[(e.indexOf(document.activeElement)+n+e.length)%e.length]?.focus(),$e.sound("click")}function Dt(n,e,t,i,s,r="V H A L D R I S",a=0){Sa=n,Ch=s,fn=!1,Un.clear(),Ji.fill(0),zl=!1,document.exitPointerLock?.(),af.hidden=!0,Pl.hidden=!1,Pl.className=n==="home"?"home":"",et(""),bh.innerHTML=(e?"<small>"+ie(r)+"</small><h2>"+ie(e)+"</h2>":"")+t;for(let[o,l,c]of i){let h=document.createElement("button");h.textContent=o,h.setAttribute("aria-label",o),h.disabled=c,h.onclick=()=>{$e.unlock(),$e.sound("click"),l()},bh.append(h)}Pl.scrollTop=0,Vl()[a]?.focus({preventScroll:!0})}var mt=n=>Ie("Volver|Back",n);function kn(){g=null,at=null,$e.play(0),Bn.hidden=!0,Dt("home","",'<div class="minor">\u2727\u3000 4 0 4 \u3000\u2727</div><h1><span>THE LAST</span>ECLIPSE</h1><div class="subtitle">THE GODS BEYOND THE SUN</div><div class="sigil">\u263C</div><footer><span>ESTUDIO 404</span><span>\u03B2\u30000.8.0</span></footer>',[Ie("Nueva partida|New game",()=>ya.read(0)?Dt("new","Nueva partida|New game","<p>"+ie("Se sustituir\xE1 el autoguardado. Las ranuras manuales se conservan.|This replaces the autosave. Manual slots are kept.")+"</p>",[mt(kn),Ie("Comenzar|Begin",rf)],kn):rf()),Ie("Continuar|Continue",()=>nr(ya.read(0)),!ya.read(0)),Ie("Cargar partida|Load game",()=>tr(!1)),Ie("Opciones|Options",()=>Ta(0)),Ie("Controles|Controls",wa),Ie("Accesibilidad|Accessibility",()=>Ta(1)),Ie("Cr\xE9ditos|Credits",df),Ie(Be.lang?"ES \xB7 Espa\xF1ol":"EN \xB7 English",()=>{Be.lang^=1,Pi(),kn()})],null)}function df(){Dt("credits","The Last Eclipse","<p>I. Roig \xB7 Estudio 404<br>The Gods Beyond the Sun</p><p>"+ie("Dise\xF1o y producci\xF3n con asistencia de IA. M\xFAsica original por s\xEDntesis, ilustraci\xF3n generativa y modelos procedurales.|AI-assisted design and production. Original synthesized music, generative artwork and procedural models.")+"</p><p>Three.js \xB7 MIT<br>Cinzel & Alegreya \xB7 SIL OFL</p>",[mt(kn)],kn)}function rf(){Dt("intro","La Noche Inm\xF3vil|The Still Night","<p>"+ie("A\xF1o 317 sin amanecer. Los ni\xF1os de Vhaldris nacen sin sombra. Esta noche un cuervo ha golpeado el cristal de tu ventana con un anillo de boda.|Year 317 without dawn. The children of Vhaldris are born without shadows. Tonight a raven tapped your window with a wedding ring.")+"</p><p><b>"+ie("\xABAldren Voss. Has muerto nueve veces. Esta es la \xFAltima\xBB.|\u201CAldren Voss. You have died nine times. This is the last.\u201D")+"</b></p>",[Ie("Seguir al cuervo|Follow the raven",()=>nr(ar())),mt(kn)],kn,"I\u3000\xB7\u3000Vhaldris")}function nr(n){if(!or(n)){et("Partida ilegible|Unreadable save");return}if(!Ul)try{Ul=Qd(Bn)}catch{et("Necesitas WebGL 2. Activa la aceleraci\xF3n gr\xE1fica.|WebGL 2 required. Enable hardware acceleration.",7e3);return}g=n,On=Ki=0,er="",Mt="",Ll=0,Dl=0,cf=ql(),lt.h=1.62,lt.cast=0,lt.attack=0,lt.whisper=!1,lt.help="",lt.block=!1,lt.fall=null,lt.haunt=0,ps=0,ba=0,Ph(),Pi(),yt(),ot(),et(Tn(g.i)+"   \xB7   "+Pt(0),2200)}function ot(){if(er="",lf=performance.now()+240,Sa="play",Pl.hidden=!0,Bn.hidden=!1,fn=!0,af.hidden=!1,Un.clear(),Sh=performance.now(),$e.play(g.i+1),et(""),!kl&&!Be.drag)try{Bn.requestPointerLock()?.catch(()=>{})}catch{}}function ir(){g&&(yt(),Dt("pause",Pt(0),"",[Ie("Reanudar|Resume",ot),Ie("Diario|Journal",Qi),Ie("Mapa|Map",Aa),Ie("Inventario|Inventory",Ol),Ie("Guardar partida|Save game",()=>tr(!0)),Ie("Cargar partida|Load game",()=>tr(!1)),Ie("Opciones|Options",()=>Ta(0)),Ie("Controles|Controls",wa),Ie("Accesibilidad|Accessibility",()=>Ta(1)),Ie("Men\xFA principal|Main menu",kn)],ot,"Aldren Voss \xB7 "+Tn(g.i)))}var $i=()=>g?ir():kn();function tr(n){let e=[];for(let t=n?1:0;t<=3;t++){let i=ya.read(t),s=(t?ie("Ranura |Slot ")+t:"Auto")+"\u3000"+(i?Tn(i.i)+" \xB7 "+ie(Xn[i.i][0])+" \xB7 "+Math.floor(i.time/60)+" min":ie("Vac\xEDa|Empty")),r=()=>{yt(t)&&(ir(),et("Guardado|Saved"))};e.push(Ie(s,()=>n?i?Dt("replace","\xBFSobrescribir?|Overwrite?","",[mt(()=>tr(!0)),Ie("Confirmar|Confirm",r)],()=>tr(!0)):r():nr(i),!n&&!i))}g&&e.push(Ie("Exportar JSON|Export JSON",()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(g)],{type:"application/json"})),t.download="Vhaldris-"+Tn(g.i)+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)})),e.push(Ie("Importar JSON|Import JSON",()=>cn("file").click()),mt($i)),Dt("slots",n?"Guardar|Save":"Cargar|Load","",e,$i)}cn("file").onchange=async n=>{let e=n.target.files[0];if(n.target.value="",!!e)try{if(e.size>32768)throw Error();let t=JSON.parse(await e.text());if(!or(t))throw Error();Dt("import","\xBFUsar como autoguardado?|Use as autosave?","<p>"+ie(Xn[t.i][0])+"</p>",[mt($i),Ie("Importar|Import",()=>nr(t))],$i)}catch{et("Archivo inv\xE1lido. Sin cambios.|Invalid file. Nothing changed.")}};var fx=[[["quality","Gr\xE1ficos|Graphics",["Retro","Bajo|Low","Medio|Medium","Alto|High","Ultra"]],["fov","FOV",[55,62,69,75,82,90]],["sens","Rat\xF3n|Mouse",[20,35,50,70,95]],["pad","Mando|Gamepad",[20,35,50,70,95]],["invert","Invertir Y|Invert Y"],["drag","Girar arrastrando|Drag to look"],["blade","Arma visible|Show weapon"],["music","M\xFAsica|Music"],["air","Ambiente|Ambience"],["voices","Voces y susurros|Voices and whispers"],["mist","Niebla baja|Ground mist"],["fx","Efectos|Effects"],["lang","Idioma|Language",["ES","EN"]]],[["difficulty","Dificultad|Difficulty",["Exploraci\xF3n|Explore","Normal","Pesadilla|Nightmare"]],["font","Texto|Text",[85,100,115,130]],["bright","Brillo|Brightness",[85,95,105,115,130,145]],["contrast","Contraste|Contrast",[90,100,112,120,130]],["still","Reducir movimiento|Reduce motion"],["flash","Reducir destellos|Reduce flashes"],["effects","Intensidad visual|Visual effects"],["markers","Marcadores|Markers"],["compass","Br\xFAjula|Compass"],["tips","Ayudas|Hints"],["mini","HUD m\xEDnimo|Minimal HUD"],["subs","Subt\xEDtulos ambientales|Ambient captions"]]];function Ta(n,e=0){let t=fx[n].map(([i,s,r],a)=>{let o=typeof Be[i]=="boolean",l=typeof r?.[0]=="string";return r=r||[0,20,40,60,80,100],Ie(ie(s)+"\u3000\xB7\u3000"+(o?ie(Be[i]?"S\xED|On":"No|Off"):l?ie(r[Be[i]]):Be[i]),()=>{Be[i]=o?!Be[i]:l?(Be[i]+1)%r.length:r[(r.indexOf(Be[i])+1)%r.length],Pi(),Ta(n,a),Vl()[a].scrollIntoView({block:"nearest"})})});Dt("settings",n?"Accesibilidad|Accessibility":"Opciones|Options","",[...t,mt($i)],$i,"\u21B5\u3000\xB7\u3000"+ie("Cambiar|Cycle"))}function wa(){Dt("controls","Controles|Controls",'<div class="log"><p>'+ie("Rat\xF3n o flechas para mirar. Clic izquierdo ataca, derecho bloquea. Tambi\xE9n puedes arrastrar para girar.|Look with mouse or arrows. Left click attacks, right blocks. You may also drag to turn.")+"</p><p>"+Object.keys(jt).map((n,e)=>"<b>"+ei(n)+"</b> "+ie(Rh[e])).join("\u3000")+"</p><p>"+ie("Mando est\xE1ndar \xB7 Sticks mover/mirar. A interactuar, B esquiva/volver, X ataque, Y Ojo. LB bloqueo, RB correr, LT sigilo, RT fuerte. Cruceta \u2191 pista, \u2193 curar, \u2190 mapa, \u2192 diario. Start pausa, Select inventario, L3 distraer, R3 pulso.|Standard pad \xB7 Sticks move/look. A use, B dodge/back, X attack, Y Eye. LB block, RB sprint, LT sneak, RT heavy. D-pad \u2191 hint, \u2193 heal, \u2190 map, \u2192 journal. Start pause, Select inventory, L3 distract, R3 pulse.")+"</p></div>",[Ie("Reasignar teclas|Rebind keys",()=>ff()),Ie("Restablecer teclas|Reset keys",()=>{Object.assign(jt,of),Pi(),wa()}),mt($i)],$i)}function ff(n=0){Dt("rebind","Teclado|Keyboard","",[...Object.keys(jt).map((e,t)=>Ie(ie(Rh[t])+" \xB7 "+ei(e),()=>{Ma=[e,t],et("Pulsa una tecla \xB7 Esc cancela|Press a key \xB7 Esc cancels",1e4)})),mt(wa)],wa,"404",n),Vl()[n]?.scrollIntoView({block:"nearest"})}function px(){return g.mem.map(n=>"<h3>"+Tn(n)+" \xB7 "+ie(Xn[n][0])+"</h3><p>"+ie(Xn[n][4])+"</p>").join("")}function Ea(){return g.open?ie(Cn[g.i][0])+" \xB7 "+(g.songs.includes(g.i)?"\u2713":Cn[g.i][1].split("").join("  "))+"\u3000\u2726 "+g.songs.length+"/10":g.i===2||g.i===8?["A","C","D"].map((n,e)=>_t(n)+" "+g.dials[e]).join(" \xB7 "):g.i===7||g.i===4?g.dials.map((n,e)=>_t("ACD"[e])+(n?" \u2713":" \u25CB")).join(" \xB7 "):Math.min(3,g.stage)+" / 3"}function pf(){if(Mt)return Mt;if(!g.inside&&g.y<-2.5){if(g.houses[g.i]<4)return Ui(g);if(g.y<-27.5&&ii(g))return ii(g)[0]}return ms(g)}function xa(){let n=mn[g.i];return"<p><b>"+ie("Terraza sur|South terrace")+" \xB7 "+ie(n[0])+" \xB7 "+g.trials[g.i]+"/"+Hl(g).length+"</b><br>"+ie(g.houses[g.i]<4?"Primero dicta sentencia en W.|First give a verdict at W.":ii(g)?n[2]:n[3])+"</p>"}function mx(n){let e=g.i,t=mn[e];if(g.houses[e]<4)return Mt=Ui(g),ft(t[0],xa()+"\u25C7 "+_t(Mt));if(ii(g)){let s=Bh(g,n,lt);if($e.sound(s?["low","bell","high"]["KNZ".indexOf(n.id)]:"click"),!s)return ft(t[0],ie("La piedra sigue fr\xEDa. Pide una pista con |The stone stays cold. Ask for a hint with ")+ei("hint")+xa());if(lt.help="",Mt=ii(g)?.[0]||"",Mt||(g.eye=!1,Pi(),Fn(-8)),yt(),Mt)return ft(t[0],_t(n.id)+" \u2713"+xa())}return ft(t[0],xa(),[Ie("Bajar al santuario H|Descend to sanctuary H",()=>gf("H")),mt(ot)])}function wh(){let n=g.houses[g.i],e=Ni[g.i];return"<p><b>"+ie(e[0])+" \xB7 "+g.houses.filter(t=>t>=4).length+"/10</b><br>"+ie("Al sur de la entrada, contrasta U y V ante el juez W. M permite marcar la ruta.|South of the entrance, compare U and V before judge W. Track the route with M.")+(n>=4||n&1?"<br>U \xB7 "+ie(e[1]):"")+(n>=4||n&2?"<br>V \xB7 "+ie(e[2]):"")+(n>=4?"<br>\u2726 "+ie(n===4?"Voz liberada|Voice freed":"Pasadizo abierto|Passage open"):"")+"</p>"}function Qi(){let n='<div class="log"><b>'+ie("Objetivo|Objective")+" \xB7 "+_t(ms(g))+"</b><p>"+(g.read?Pt(2)+"<br>"+Pt(3):ie("Ac\xE9rcate a la se\xF1al de oro.|Approach the golden sign."))+"</p>"+Ea()+(g.inside?"":wh()+xa())+"<p>"+ie("Testigos ocultos en I, III, V, VII y IX. Recoge una memoria en cada regi\xF3n antes de cruzar el umbral.|Witnesses hide in I, III, V, VII and IX. Find one memory per region before crossing the threshold.")+"</p></div>";Dt("journal",Pt(0),n,[Ie("Archivo y decisiones|Archive and decisions",gx),Ie("Cartas de Iria|Iria\u2019s letters",_x),Ie("Bestiario|Bestiary",xx),Ie("Mapa|Map",Aa),mt(ot)],ot,"Aldren \xB7 "+Tn(g.i))}function gx(){Dt("archive","Archivo|Archive",'<div class="log">'+g.votes.map((n,e)=>"<p>"+Tn(e)+" \xB7 "+ie(Xn[e][1])+"<br><b>"+ie(Xn[e][6+n])+"</b></p>").join("")+px()+"</div>",[mt(Qi)],Qi,g.mem.length+" / 10")}function _x(){let n='<div class="log"><p>'+ie("Cada carta comienza en una regi\xF3n impar y tiene respuesta en la siguiente. Busca P en el mapa. Resolver el intercambio reduce la corrupci\xF3n o restaura la salud.|Every odd region has a letter with an answer in the next. Find P on the map. Finish an exchange to reduce corruption or restore health.")+"</p>";for(let e of g.letters){let t=g.debts[Math.floor(e/2)];n+="<h3>"+Tn(e)+" \xB7 "+ie(ns[e][0])+"</h3><p>"+ie(ns[e][1])+(e%2&&t?"<br><b>"+ie(ns[e][t+3])+"</b>":"")+"</p>"}Dt("letters","Cartas de Iria|Iria\u2019s letters",n+"</div>",[mt(Qi)],Qi,g.letters.length+" / 10")}function xx(){Dt("beasts","Bestiario|Bestiary",'<div class="log">'+g.seen.map(n=>"<p>"+Tn(n)+" \xB7 "+ie(Fl[n])+" \xB7 "+ie(_f[n%4])+(g.slain.includes(n)?" \u2020":"")+"</p>").join("")+g.votes.map((n,e)=>"<p>"+ie(Xn[e][1])+"</p>").join("")+"</div>",[mt(Qi)],Qi)}function mf(){let n=lr(g);Dt("routes","Senda del bronce|Bronze road","<p>"+ie("Viaja junto a un santuario H. \u2726 Hay un eco de Iria en el cuervo R. Busca memorias L en la regi\xF3n siguiente.|Travel beside a sanctuary H. \u2726 Iria\u2019s echo awaits at raven R. Seek memories L in the next region.")+"</p>",[...Xn.map((e,t)=>Ie(Tn(t)+" \xB7 "+(t>n?"\u2014":ie(e[0]))+(t===g.i?" \u25C9":Ia(g,t)?" \u2726":"")+(g.houses[t]>=4?" W "+g.trials[t]+"/"+mn[t][1].split(" ").length:""),()=>{Ca()?.id==="H"&&!g.inside&&nr(Yl(g,t))},t===g.i||t>n||Ca()?.id!=="H"||g.inside)),mt(Aa)],Aa)}function Aa(){let n=_n(g),e=pf(),t='<div class="map">';for(let r=n.rows.length-1;r>=0;r--)for(let a=0;a<9;a++){let o=a===Math.round(g.x/5)+4&&r===Math.round(g.y/5)+n.offset,l=n.rows[r][a];t+='<i class="'+(o?"here":l===e?"there":l==="."?"":"tile")+'">'+(o?"\u25CF":".+@".includes(l)?"":l)+"</i>"}t+="</div><p>\u25CF "+ie("T\xFA|You")+"\u3000"+Object.keys(n.sites).filter(r=>!"@G".includes(r)).map(r=>r+" "+_t(r)).join(" \xB7 ")+"</p>";let i=r=>{Mt=r,ot(),r==="P"&&et(ie("Carta \xB7 |Letter \xB7 ")+ie(ns[g.i][0]))},s=[Ie(ie("Principal|Main")+" \xB7 "+_t(ms(g)),()=>i(ms(g)))];g.open&&!g.songs.includes(g.i)&&s.push(Ie(ie(Cn[g.i][0])+" \xB7 "+(g.beat+1)+"/"+Cn[g.i][1].length,()=>i(Cn[g.i][1][g.beat]))),g.inside||s.push(Ie("\u2726 "+ie(Ni[g.i][0])+" \xB7 "+_t(g.houses[g.i]>=4?"W":Ui(g)),()=>i(g.houses[g.i]>=4?"W":Ui(g)))),!g.inside&&g.houses[g.i]>=4&&s.push(Ie(ie("Terraza|Terrace")+" \xB7 "+ie(mn[g.i][0])+(ii(g)?"":" \u2713"),()=>i(ii(g)?.[0]||"Z"))),g.inside||s.push(Ie("Senda del bronce \xB7 H|Bronze road \xB7 H",mf));for(let r of"HLTP")n.sites[r]&&s.push(Ie("\u25C7 "+_t(r),()=>i(r)));Dt("map",Pt(0),t,[...s,mt(ot)],ot,"\u2191 N\u3000\xB7\u3000"+ie("Fijar destino|Track destination"))}function Ol(){let n="<p>"+ie("Recuerdos|Memories")+" "+g.mem.length+"/10\u3000\xB7\u3000"+ie("Reliquias|Relics")+" "+g.seals.length+"/5<br>"+g.seals.map(e=>ie(Da[e/2])).join(" \xB7 ")+"</p><p>"+ie("Pulso del Ojo \xB7 Repele a cambio de corrupci\xF3n. La daga consume menos resistencia. El sable inflige m\xE1s da\xF1o.|Eye pulse \xB7 Repel at the cost of corruption. The knife uses less stamina. The sabre deals more damage.")+"</p>";Dt("bag","Inventario|Inventory",n,[Ie(ie("Hechizo|Spell")+" \xB7 "+ie(hf[g.spell]),()=>{let e=rr(g);g.spell=e[(e.indexOf(g.spell)+1)%e.length],yt(),Ol()},rr(g).length<2),Ie(ie("Beber b\xE1lsamo|Drink balm")+" \xD7 "+g.flask,()=>{ot(),xf()},!g.flask||g.hp>=100),...uf.map((e,t)=>Ie((g.weapon===t?"\u25C6 ":"")+ie(e),()=>{g.weapon=t,yt(),Ol()},t===1&&!g.mem.length||t===2&&g.seals.length<2||t===3&&!g.songs.length)),mt(ot)],ot,"Aldren Voss")}function Ca(){return Object.values(_n(g).sites).filter(n=>!"@G".includes(n.id)&&Ht(n,g)<(n.id==="B"?3.3:2.55)&&cr(g,g,n)).sort((n,e)=>Ht(g,n)-Ht(g,e))[0]}function ft(n,e,t=[Ie("Seguir|Proceed",ot)],i=ot){Dt("dialog",n,"<p>"+ie(e)+"</p>",t,i,Tn(g.i)+"\u3000\xB7\u3000"+Pt(0))}function Fn(n){g.ink=Rn(g.ink+n,0,100)}function Eh(){if(!g.inside&&g.houses[g.i]>=4&&(g.y<-2.5||Mt&&"KNZ".includes(Mt))){let n=ii(g);if(!n)return et("K \xB7 N \xB7 Z \u2192 H");let e=g.i+"-"+g.trials[g.i],t=lt.help===e;return lt.help=e,t&&(Mt=n[0]),et(t?_t(n[0])+" \xB7 "+ie(Fh[n.slice(1)]):ie(mn[g.i][2])+" \xB7 "+ei("hint")+" +",8500)}if(!g.inside&&g.houses[g.i]<4&&(g.y<-2.5||"UVW".includes(Mt)&&Mt))return Mt=Ui(g),et(ie(Ni[g.i][0])+" \xB7 "+_t(Mt)+" \xB7 "+ie("J para revisar las pruebas|J to review evidence"),5500);if(g.open&&!g.songs.includes(g.i)){et(Ea()+" \xB7 "+ie("Una marca por n\xFAmero. Sigue el orden.|One notch per number. Follow the sequence."),6e3);return}$e.sound("raven",-.52),et(g.read?g.open?ie("Sube las gradas del norte.|Climb the northern steps."):Pt(3)+"\u3000"+Ea():ie("Sigue el rombo dorado. Interact\xFAa de cerca.|Follow the golden diamond. Interact up close."),7500)}function gf(n){let e=_n(g).sites[n];for(let[t,i]of[[0,-1.7],[1.7,0],[-1.7,0],[0,1.7]])if(Wn(g,e.x+t,e.y+i)){g.x=e.x+t,g.y=e.y+i,g.a=Math.atan2(-t,-i),g.pitch=0,Mt=n,yt(),$e.sound("gate"),ot();return}ot()}function Ah(n){let e=g.i,t=Ni[e],i=g.houses[e];if(n!=="W")return Xl(g,n),Mt=i>=4?"W":Ui(g),$e.sound(n==="U"?"gate":"ghost",n==="U"?-.55:.55),yt(),ft(t[0],ie(t[n==="U"?1:2])+"<br>\u25C7 "+_t(Mt));if(i===4)return ft(t[0],"Escalera sur \u2192 terraza. El juez se ha quedado sin voz. La criatura ha dejado el camino.|South stairs \u2192 terrace. The judge has lost his voice. The creature has left the road.");if(i===5)return ft(t[0],"El pasadizo de cera lleva a la memoria L. Para subir a la terraza, vuelve al patio y sigue al sur.|The wax passage leads to memory L. To climb to the terrace, return to the court and head south.",[Ie("Cruzar hacia L|Cross to L",()=>gf("L")),mt(ot)]);if(i!==3)return Mt=Ui(g),ft(t[0],ie("\xABSolo declaro ante dos testigos. Trae el registro y la declaraci\xF3n sellada\xBB.|\u201CI need two witnesses. Bring the record and the sealed testimony.\u201D")+"<br>\u25C7 "+_t(Mt));function s(a){if(!kh(g,a))return ot();if(a===4&&(at=null),yt(),$e.sound("bell"),a===5)return Ah("W");ft(t[0],"El juez exhala. Una figura se deshace al otro lado de la puerta. \u221212 corrupci\xF3n. Sube al sur para leer la inscripci\xF3n de la terraza.|The judge exhales. Across the threshold a figure dissolves. \u221212 corruption. Climb south to read the terrace inscription.")}function r(a){if(Xl(g,"W",a)!=="solved")return ft(t[0],ie("\xABNo encaja. Lee ambas declaraciones\xBB.|\u201CThat does not fit. Read both statements.\u201D")+wh(),[Ie("Volver a declarar|Try again",()=>Ah("W")),mt(ot)]);ft(t[0],"\xABTendr\xE9 que usar la voz de alguien para abrirte el paso\xBB. La cera tibia conserva las huellas de Iria. Elige una vez.|\u201CI must use someone\u2019s voice to open your way.\u201D Warm wax bears Iria\u2019s fingerprints. Choose once.",[Ie("Liberar la voz \xB7 disipa al enemigo y \u221212 corrupci\xF3n|Free the voice \xB7 banish foe and \u221212 corruption",()=>s(4)),Ie("Sellar la voz \xB7 atajo a L y +1 b\xE1lsamo|Bind the voice \xB7 shortcut to L and +1 balm",()=>s(5)),mt(ot)])}Dt("dialog",t[0],wh()+"<b>"+ie(t[3])+"</b>",[...t[4].map((a,o)=>Ie(a,()=>r(o))),mt(ot)],ot)}function vx(){let n=Ca();if(!n){et("Ac\xE9rcate a la se\xF1al. Abre el mapa para trazar una ruta.|Move closer. Open the map to plot a route.");return}let{id:e}=n,t=g.i,i="ACD".indexOf(e);if(e===Mt&&(Mt=""),"KNZ".includes(e))return mx(n);if("UVW".includes(e))return Ah(e);if("123".includes(e)){let[r,a,o]=Cn[t],l=Gh(g,e);if($e.sound(["low","bell","high"][+e-1],(n.x-g.x)/3),yt(),l==="done"||l==="won")return ft(r,ie(o)+"<br>\u2726 "+g.songs.length+"/10"+(l==="won"?ie(" \xB7 +1 b\xE1lsamo \xB7 \u221210 corrupci\xF3n| \xB7 +1 balm \xB7 \u221210 corruption"):""));Mt=a[g.beat],et(ie(l==="miss"?"Se rompe el comp\xE1s|Rhythm broken":"Resuena|Resonance")+" \xB7 "+a.split("").join("  ")+" \xB7 "+g.beat+"/"+a.length,4500);return}if(e==="R"){if(t<lr(g)&&g.mem.includes(t+1)){let a=Ia(g,t);return a&&(g.atlas.echoes.push(t),Fn(-8),yt(),$e.sound("ghost")),ft("Los a\xF1os prestados|Borrowed years",ie(zh[t])+"<br>\u2726 "+g.atlas.echoes.length+"/9"+(a?ie(" \xB7 \u22128 corrupci\xF3n \xB7 Retorno en inventario| \xB7 \u22128 corruption \xB7 Recall in inventory"):""))}g.read=!0,$e.sound("raven"),yt();let r=t&&g.mem.includes(t-1)?"<p>"+ie("El cuervo recuerda|The raven remembers")+" \xB7 "+ie(Xn[t-1][6+g.votes[t-1]])+"</p>":"";ft(_t(e),Pt(2)+"<br><br><b>"+Pt(3)+"</b>"+r+(g.houses[t]>=4?"":"<br><br>\u2726 "+ie(Ni[t][0])+" \xB7 "+ie("Al sur de la entrada \xB7 M para marcar|South of the entrance \xB7 M to track")));return}if(e==="P"){let r=ns[t],a=Math.floor(t/2);if(g.letters.includes(t)||g.letters.push(t),yt(),t%2&&g.letters.includes(t-1)&&!g.debts[a]){let o=l=>{g.debts[a]=l,l===1?Fn(-12):(g.hp=100,g.flask=Math.min(g.flask+1,5)),yt(),$e.sound("heal"),ft(r[0],r[l+3])};ft(r[0],r[1],[Ie(ie(r[2])+" \xB7 \u221212 "+ie("corrupci\xF3n|corruption"),()=>o(1)),Ie(ie(r[3])+" \xB7 +\u271A",()=>o(2)),mt(ot)])}else ft(r[0],ie(r[1])+"<br><br><b>"+ie(t%2?g.debts[a]?r[g.debts[a]+3]:"Falta la carta anterior.|The previous letter is missing.":"Busca la respuesta en la siguiente regi\xF3n.|Find the reply in the next region.")+"</b>");return}if(e==="H"){let r=()=>{g.rest=!0,g.hp=g.st=100,g.flask=Math.max(g.flask,3),g.eye=!1,Fn(-18),Pi(),$e.sound("heal"),yt(),ot(),et("El bronce recuerda tu nombre.|The bronze remembers your name.")};ft(_t(e),"Descansar restablece la salud y tres b\xE1lsamos. Disipa 18 de corrupci\xF3n.|Rest restores health and three balms. Clears 18 corruption.",[Ie("Descansar|Rest",r),Ie("Guardar|Save",()=>tr(!0)),Ie("Senda del bronce|Bronze road",mf),mt(ot)]);return}if(e==="L"){g.mem.includes(t)||(g.mem.push(t),g.flask=Math.min(5,g.flask+1),$e.sound("eye"),yt()),ft(_t(e)+" \xB7 "+g.mem.length+"/10",Pt(4)+"<br><br><b>"+ie("B\xE1lsamo|Balm")+" +"+(48+g.mem.length*2)+(g.mem.length>=5?ie(" \xB7 Ojo sereno| \xB7 Calm Eye"):"")+(g.mem.length>=8?ie(" \xB7 Aura de temor| \xB7 Aura of fear"):"")+"</b>");return}if(e==="T"){if(g.seals.includes(t))return ft(_t(e),Da[t/2]);if(!g.eye)return et("Oyes una voz detr\xE1s de la piedra. Abre el Ojo.|A voice behind stone. Open the Eye.");let r=a=>{g.seals.push(t),a?Fn(16):g.hp=Math.max(1,g.hp-15),yt(),$e.sound("bell"),ft(_t(e),Da[t/2])};ft(_t(e),eu[t/2],[Ie("Compartir el dolor \xB7 \u221215 PS|Share the pain \xB7 \u221215 HP",()=>r(0)),Ie("Tomar su recuerdo \xB7 +16 corrupci\xF3n|Take their memory \xB7 +16 corruption",()=>r(1)),mt(ot)]);return}if(e==="X"){if(g.votes.length<=t)return et("Todav\xEDa te esperan en el trono.|You are still expected at the throne.");let r=(g.songs.includes(t)?"":ie(Cn[t][0])+" \xB7 ")+(g.mem.includes(t)?"":_t("L"))+(t%2===0&&!g.seals.includes(t)?"\u3000"+_t("T"):"");ft(_t(e),ie("Los santuarios te permiten regresar.|Sanctuaries allow you to return.")+(r?"<br>"+ie("Pendiente|Missing")+" \xB7 "+r:""),[Ie("Cruzar|Cross",()=>nr(Jh(g))),mt(ot)]);return}if(e==="B"){if(!g.open)return Eh();if(t===9)return yx();if(g.votes.length>t)return et(_t("X"));$e.play(11),ft(Pt(1),Pt(5)+(g.ink>=55?"<br><b>"+ie("El sol habla contigo a la vez.|The sun speaks in unison with you.")+"</b>":""),[0,1].map(r=>Ie(Pt(6+r)+(r?"\u3000\u25C6 +10":"\u3000\u25C7 \u22125"),()=>{g.votes.push(r),Fn(r?10:-5),g.hp=Math.min(100,g.hp+(r?20:8)),yt(),$e.sound("low"),ot(),et(ie(r?"Una voz se queda contigo.|A voice stays within you.":"El cuervo repite la voz liberada.|The raven repeats the freed voice.")+"\u3000\xB7\u3000"+_t("X"))})).concat([mt(ot)]));return}if(i<0||!g.read)return Eh();if(g.open)return et("La reja est\xE1 abierta.|The gate is open.");let s=(r=-1)=>{let a=g.inside,o=Kh(g,e,r);if(o==="accuse")return ft("\xBFQui\xE9n suplanta a un vivo?|Who impersonates the living?",Pt(3),Jl[2][0].map((l,c)=>Ie(l,()=>s(c))).concat([mt(ot)]));if(o==="eye")return et(ie("Abre el Ojo|Open the Eye")+" \xB7 "+ei("eye")+" / Y");if(o==="wrong"){Fn(3),yt(),ot(),$e.sound("hurt"),et(Pt(3),6200);return}g.inside!==a&&(Mt="",Ph(),Ih("#6bd0ff44")),t===1&&g.stage===1&&Math.abs(g.x)<2.6&&Math.abs(g.y-22.5)<.48&&(g.y=21.9),$e.sound(t===1?["high","bell","low"][i]:o==="open"?"gate":"bell"),yt(),ot(),t===0&&e==="A"?(lt.haunt=4,$e.sound("ghost",-.7),ft("La d\xE9cima tumba|The tenth grave","Bajo la l\xE1pida, una mano con tu anillo tira desde dentro de la tierra. En la palma se enciende una ra\xEDz.|Beneath the stone a hand wearing your ring pulls from inside the earth. A root lights up in its palm.")):et(o==="open"?"Gradas abiertas. Mapa \u2192 vigilia opcional junto al trono.|Stairs open. Map \u2192 optional vigil near the throne.":t===3&&i<2?ie(i?"El ciervo rojo certifica el paso.|The red stag certifies the pass.":"El paso lleva el sello del ciervo.|The pass bears the stag seal."):Ea(),3600)};if(t===4||t===3&&i===2)return ft(_t(e),t===4?Pt(3):"\xBFQu\xE9 ruta se\xF1alas?|Which route do you signal?",Jl[t===4?0:1][i].map((r,a)=>Ie(r,()=>s(a))).concat([mt(ot)]));if(t===7)return ft(_t(e),["Nac\xED el primer invierno. Mi madre dibujaba mi sombra con tiza.|I was born the first winter. Mother drew my shadow in chalk.","Ayer cumpl\xED treinta. Al alba mi sombra cay\xF3 sobre el vino.|I turned thirty yesterday. At dawn my shadow fell across the wine.","Tengo trescientos veinte a\xF1os. A\xFAn recuerdo c\xF3mo mi sombra pisaba la de mi padre.|I am three hundred and twenty. I remember my shadow stepping on my father\u2019s."][i],[Ie("Anotar|Record",()=>s())]);s()}function yx(){$e.play(12);let n=$h(g);ft(Pt(1),Pt(5)+"<br><br>"+ie("Voces compartidas|Voices shared")+" "+g.votes.filter(e=>!e).length+"/9\u3000\xB7\u3000"+ie("Recuerdos|Memories")+" "+g.mem.length+"/10\u3000\xB7\u3000"+ie("Testigos|Witnesses")+" "+g.seals.length+"/5",n.map(e=>Ie(La[e][0],()=>Mx(e))).concat([mt(ot)]))}function Mx(n){yt(),$e.sound("bell"),Dt("end",La[n][0],"<p>"+ie(La[n][1])+(g.trials.some((e,t)=>e===mn[t][1].split(" ").length)?"<br>"+ie("Iria conserva las inscripciones de las terrazas completas.|Iria keeps the inscriptions from the completed terraces.")+g.trials.map((e,t)=>e===mn[t][1].split(" ").length?"<br>\u2726 "+ie(mn[t][3]):"").join(""):"")+(g.houses.some(e=>e>=4)?"<br>"+ie(g.houses.filter(e=>e===4).length>g.houses.filter(e=>e===5).length?"Los liberados acuden al entierro. Cada uno pronuncia una s\xEDlaba de mi nombre.|The freed come to the burial. Each speaks a syllable of my name.":"Los jueces siguen hablando bajo tierra. Iria cierra la \xFAltima trampilla con el pie.|The judges still speak underground. Iria kicks the last trapdoor shut."):"")+(g.atlas.echoes.length===9?ie("<br>En la cocina, Iria apaga de un soplo las nueve velas. Me ofrece el trozo de tarta con la flor de az\xFAcar. Esta vez lo parto en dos.|<br>In the kitchen Iria blows out all nine candles. She offers me the slice with the sugar flower. This time I cut it in half."):"")+(g.songs.length===10?ie("<br>Las diez vigilias responden. Los ni\xF1os de Vhaldris cantan por primera vez sin que nadie les dicte la letra.|<br>Ten vigils answer. For the first time the children of Vhaldris sing words of their own."):"")+"</p><p><b>"+ie(g.votes[1]?"En la catedral, las voces siguen bajo las losas.|In the cathedral the voices remain under the stones.":"Los ni\xF1os de Enna abandonan la catedral de dos en dos.|Enna\u2019s children leave the cathedral in pairs.")+"</b></p>"+g.debts.map((e,t)=>e?"<p>"+ie(ns[t*2+1][e+3])+"</p>":"").join(""),[Ie("Cr\xE9ditos|Credits",()=>{g=null,df()}),Ie("Men\xFA principal|Main menu",kn)],kn,"\u2726\u3000"+Tn(n)+"\u3000\xB7\u3000"+ie("Ep\xEDlogo|Epilogue"))}var _f=["Vigila. Mant\xE9n la distancia.|Watches. Keep your distance.","Rastrea el ruido. Ag\xE1chate.|Follows noise. Crouch.","Teme al Ojo. \xDAsalo para ahuyentarle.|Fears the Eye. Drive it away.","Acecha. El Ojo lo descubre.|Stalks. The Eye reveals it."];function Ph(){let n=g.i,e=_n(g).sites.C;at=g.slain.includes(n)||g.houses[n]===4||g.inside?null:{x:e.x,y:e.y+1.48,hp:56+n*3,timer:0,alert:0,style:n%4,hidden:n%4===3,home:{x:e.x,y:e.y+1.48},lure:0,fear:0}}function bx(n,e,t){let i=at;if(!i||Be.difficulty===0||!g.read)return;if(Ki>0){i.wind=0,i.alert=0,i.lure=0,i.fear=.3;return}let s=Ht(g,i),r=s<12&&cr(g,i,g),a=s<(t?1.8:e?12:6);if(r&&!g.seen.includes(g.i)&&(g.seen.push(g.i),et(ie(Fl[g.i])+" \xB7 "+ie(_f[i.style]),3500)),g.i===3&&e&&a&&s>4&&i.lure<=0&&i.alert<=0&&(i.bait={x:g.x,y:g.y},i.lure=1.5),g.i===7&&t&&!g.eye&&s>2&&i.lure<=0&&Ht(i,i.home)<2){i.alert=0,i.hidden=!0,i.wind=0,i.timer=Math.max(.35,i.timer);return}g.i===4&&a&&!r&&i.alert<=0&&i.lure<=0&&(i.bait={x:g.x,y:g.y},i.lure=3),g.i===9&&g.eye&&r&&i.lure<=0&&(i.alert=4,i.last={x:g.x,y:g.y}),i.timer-=n,i.lure-=n,i.fear-=n,i.alert-=n;let o=r&&Math.cos(Math.atan2(i.x-g.x,i.y-g.y)-g.a)>.81;if(g.i===6&&o){i.hidden=!1,i.wind=0,i.timer=Math.max(.35,i.timer);return}g.i===5&&g.eye&&r&&(i.lure=1,i.bait=i.home),g.i===8&&g.ink>50&&r&&i.lure<=0&&(i.alert=5,i.last={x:g.x,y:g.y}),g.eye&&(i.style===2||g.mem.length>=8)&&(i.fear=2),(r&&s<(i.style===0?3.7:i.style===1?2:6)+g.ink*.035||a&&i.style===1)&&i.lure<=0&&(i.alert=3,i.last={x:g.x,y:g.y}),i.hidden=i.style===3&&i.alert<=0&&s>3;let l=i.alert>0&&r&&i.fear<=0&&i.lure<=0&&s<1.58&&i.timer<=0;if(!l&&i.wind&&(i.wind=0,i.timer=.55),l){if(!i.wind){i.wind=[.62,.52,.76,.44][i.style],$e.sound("call"+i.style,Math.sin(Math.atan2(i.x-g.x,i.y-g.y)-g.a)),et(ie(Fl[g.i])+" \xB7 "+ie("\xA1C\xFAbrete!|Guard!"),850);return}if(i.wind=Math.max(0,i.wind-n),i.wind)return;i.timer=1.48;let u=lt.block&&g.st>=10;if(g.hp-=On>0?0:u?3:Be.difficulty===2?26:14,u&&!On&&(g.st-=10),$e.sound(On||u?"bell":"hurt"),On||Ih(u?"#c9aa3922":"#b0201966"),g.hp<=0){let f=_n(g).sites.H;g.x=g.rest?f.x:0,g.y=g.rest?f.y-1.42:0,Wn(g,g.x,g.y)||(g.x=g.y=0),g.hp=85,g.flask=2,Fn(6),Ph(),yt(),ft("Otra vigilia|Another vigil","Despiertas con tierra entre los dientes. Conservas tus recuerdos.|You wake with dirt between your teeth. You keep your memories.");return}}let c=i.lure>0?i.bait:i.alert>0?i.last:i.home;if(i.alert<=0&&i.style===1&&i.lure<=0&&(c={x:i.home.x+Math.sin(g.time)*1.78,y:i.home.y}),!cr(g,i,c)){let u=[g.open,g.stage,...[i.x,i.y,c.x,c.y].map(f=>Math.round(f/5))].join(":");(i.route!==u||g.time>=i.until)&&(i.route=u,i.until=g.time+.45,i.node=Zl(g,i,c)[0]),c=i.node||i.home}let h=Math.atan2(c.x-i.x,c.y-i.y),p=n*(i.alert>0?g.i===3&&s>3?3.5:g.i===6?2.9:1.82:1.04)*(i.fear>0?-1:1);if(Ht(i,c)>(i.alert>0?1.1:.35)||i.fear>0){let u={x:i.x,y:i.y};Pa(g,i,Math.sin(h)*p,Math.cos(h)*p),Ht(u,i)<.004&&Pa(g,i,Math.cos(h)*p,-Math.sin(h)*p)}}function xf(){g.flask&&g.hp<100?(g.flask--,g.hp=Math.min(100,g.hp+48+g.mem.length*2),$e.sound("heal"),yt()):et("No puedes beber ahora.|Cannot drink now.")}function Sx(n){if(ps>0)return;if(n==="spell"&&g.spell!==0){if(g.st<28)return et("Falta resistencia|Low stamina");if(g.spell===1)Ki=12;else if(g.spell===3){if(g.hp>=100)return et("Salud completa|Full health");g.hp=Math.min(100,g.hp+30)}else On=10;lt.cast=1,g.st-=28,ps=1,Fn(8),$e.sound("eye"),Ih("#2d889846"),et(hf[g.spell]);return}let e=n==="spell",t=n==="heavy",i=e?14:(t?31:16)-[0,5,-2,-4][g.weapon];if(g.st<i||(g.st-=i,ps=t?.84:e?1.08:.46,lt.attack=1,e&&Fn(6),$e.sound(e?"eye":"blade"),!at))return;let s=Ht(g,at),r=Math.atan2(at.x-g.x,at.y-g.y)-g.a;cr(g,g,at)&&s<(e?8:t?3.3:2.65)&&(e||Math.cos(r)>.39)&&(at.hp-=e?22:(t?44:23)+[0,-4,9,-12][g.weapon]+g.seals.length,at.alert=3,at.last={x:g.x,y:g.y},(e||g.weapon===3)&&(at.fear=e?2.7:1.75),t&&at.wind&&(at.wind=0,at.timer=.75),at.hit=.32,$e.sound("hurt"),et(ie(Fl[g.i])+"\u3000"+Math.max(0,at.hp),800),at.hp<=0&&(g.slain.push(g.i),lt.fall={x:at.x,y:at.y,left:.75},at=null,yt(),$e.sound("low")))}function Lh(n){fn&&(n==="use"&&vx(),n==="journal"&&Qi(),n==="map"&&Aa(),n==="bag"&&Ol(),n==="pause"&&ir(),n==="hint"&&Eh(),n==="heal"&&xf(),n==="eye"&&(g.eye=!g.eye,g.eye&&Fn(1),Pi(),$e.sound("eye"),et(g.eye?"Ojo abierto \xB7 La corrupci\xF3n aumenta|Eye open \xB7 Corruption rises":"Ojo cerrado|Eye closed",1350)),n==="dodge"&&g.st>=20&&(g.st-=20,ba=.21,$e.sound("blade")),n==="lure"&&at&&(at.lure=6,at.bait={x:g.x+Math.sin(g.a)*6,y:g.y+Math.cos(g.a)*6},Wn(g,at.bait.x,at.bait.y,!1)||(at.bait=at.home),$e.sound("bell",.8),Be.subs&&et("Se\xF1uelo \xB7 6 s|Decoy \xB7 6 s",1300)),["hit","heavy","spell"].includes(n)&&Sx(n))}function Tx(n){On=Math.max(0,On-n),Ki=Math.max(0,Ki-n),g.time+=n,Ll+=n,Dl+=n,ps-=n,ba-=n,lt.fall&&(lt.fall.left-=n)<=0&&(lt.fall=null),at&&(at.hit=Math.max(0,(at.hit||0)-n)),lt.cast=Math.max(0,lt.cast-n*1.7),lt.attack=Math.max(0,lt.attack-n*3),lt.haunt=Math.max(0,lt.haunt-n);let e=u=>Un.has(jt[u]),t=u=>!!Nl[u],i=Number(Un.has("ArrowRight"))-Number(Un.has("ArrowLeft")),s=Number(Un.has("ArrowUp"))-Number(Un.has("ArrowDown"));g.a+=(i*1.95+Ji[2]*Be.pad*.045)*n,g.pitch=Rn(g.pitch+(s*1.34-Ji[3]*Be.pad*.033*(Be.invert?-1:1))*n,-1.34,1.34);let r=e("sneak")||t(6),a=(e("run")||t(5))&&!r&&g.st>3;lt.block=e("block")||t(4)||Un.has("Mouse2"),lt.h+=((r?1.04:1.62)-lt.h)*(1-Math.exp(-n*13));let o=Number(e("forward"))-Number(e("back"))-Ji[1],l=Number(e("right"))-Number(e("left"))+Ji[0];ba>0&&!o&&!l&&(o=-1);let c=Math.hypot(o,l),h=n*(ba>0?9:r?1.62:a?5.85:3.34)/Math.max(1,c);if(Pa(g,g,(Math.sin(g.a)*o+Math.cos(g.a)*l)*h,(Math.cos(g.a)*o-Math.sin(g.a)*l)*h),Wn(g,g.x,g.y)||(g.x=g.y=0,g.pitch=g.a=0),c&&Ll>nf&&(nf=Ll+(a?.33:r?.79:.51),$e.sound([0,3].includes(g.i)?"soil":"step")),g.st=Rn(g.st+n*(c&&a?-14:ps<=0?17:0),0,100),g.eye&&Fn(n*(g.mem.length>=5?.28:.48)),g.ink>=90&&Be.difficulty>0&&(g.hp=Math.max(Math.min(g.hp,15),g.hp-n*.42)),bx(n,a,r),!fn)return;Dl>8&&(yt(),Dl=0),g.y<-2.5&&g.houses[g.i]===3&&!lt.whisper&&Ht(g,_n(g).sites.W)<7&&(lt.whisper=!0,$e.sound("ghost",.42),Be.subs&&et("El juez susurra las \xFAltimas palabras de ambos testigos.|The judge whispers the last words of both witnesses.",3800));let p=cf(g,n,c,g.y<-2.5||at?.alert>0||at?.lure>0||ps>0||lt.haunt>0||!!Ca()||!g.open&&g.stage>0,a);if(p){let{kind:u,pan:f}=p;lt.haunt=u===2?0:u===1?5:3.6,$e.sound(u===2?"raven":u===1?"ghost":g.i===1?"low":"ghost",f),Be.subs&&et(u===0?wx[g.i]:u===1?"Una sombra imita tu respiraci\xF3n.|A shadow copies your breathing.":Ia(g,g.i)?"Iria llama desde el cuervo.|Iria calls from the raven.":"El cuervo grazna junto a una puerta.|A raven calls by a door.",4e3)}}var wx=["Tu propia voz te llama desde la tumba.|Your voice calls from the grave.","Una cuarta campana, bajo tus pies.|A fourth bell beneath your feet.","Cruje una cadena en el cielo.|A chain creaks in the sky.","Ruedas sobre grava. Luego, un caballo solo.|Wheels on gravel. Then a lone horse.","Cuatro golpes detr\xE1s del muro.|Four knocks behind the wall.","Tu madre pronuncia un nombre equivocado.|Mother calls you by the wrong name.","Se rasga un lienzo en una sala vac\xEDa.|A canvas tears in an empty room.","Los invitados brindan por tu viuda.|The guests raise a toast to your widow.","Las estrellas deletrean IRIA.|The stars spell IRIA.","Respiras. El cielo espera su turno.|You breathe. The sky waits its turn."];function Ex(){let n=Array.from(navigator.getGamepads?.()||[]).find(Boolean);if(!n){Nl=[],Ji.fill(0);return}Ji=Ji.map((t,i)=>Math.abs(n.axes[i]||0)>.19?n.axes[i]:0);let e=n.buttons.map(t=>t.pressed);e.forEach((t,i)=>{!t||Nl[i]||(kl=!0,$e.unlock(),fn?Lh(["use","dodge","hit","eye","block","run","sneak","heavy","bag","pause","lure","spell","hint","heal","map","journal"][i]):(i===0&&document.activeElement?.click(),(i===1||i===9)&&(Ma=null,Ch?.()),(i===12||i===14)&&Th(-1),(i===13||i===15)&&Th(1)))}),Nl=e}document.addEventListener("keydown",n=>{if(kl=!1,$e.unlock(),g||$e.play(0),Ma){let[e,t]=Ma;if(Ma=null,n.code!=="Escape"&&!n.code.startsWith("Arrow")&&/^[A-Za-z0-9]{2,18}$/.test(n.code)){let i=Object.keys(jt).find(s=>jt[s]===n.code);i&&(jt[i]=jt[e]),jt[e]=n.code,Pi()}ff(t),n.preventDefault();return}if(!fn){n.code==="Escape"&&(n.preventDefault(),Ch?.()),["ArrowDown","ArrowUp"].includes(n.code)&&(Th(n.code==="ArrowDown"?1:-1),n.preventDefault()),!n.repeat&&g&&["journal","bag","map"].includes(Sa)&&n.code===jt[Sa]&&ot();return}n.ctrlKey||n.metaKey||n.altKey||(n.preventDefault(),Un.add(n.code),n.repeat||Lh(Object.keys(jt).find(e=>jt[e]===n.code)))});document.addEventListener("keyup",n=>Un.delete(n.code));document.addEventListener("pointerdown",()=>{$e.unlock(),g||$e.play(0)});Bn.addEventListener("mousedown",n=>{if(fn)if(n.button===2)Un.add("Mouse2");else if(document.pointerLockElement===Bn)Lh("hit");else{if(zl=!0,Be.drag)return;try{Bn.requestPointerLock()?.catch(()=>{})}catch{}}});document.addEventListener("mouseup",()=>{zl=!1,Un.delete("Mouse2")});Bn.addEventListener("webglcontextlost",n=>{n.preventDefault(),fn&&(yt(),ir()),et("Contexto gr\xE1fico perdido|Graphics context lost")});Bn.addEventListener("webglcontextrestored",()=>{Ul?.invalidate(),er="",et("Gr\xE1ficos recuperados|Graphics restored")});Bn.oncontextmenu=n=>n.preventDefault();document.addEventListener("mousemove",n=>{performance.now()>lf&&Math.abs(n.movementX)<220&&Math.abs(n.movementY)<220&&fn&&(zl||document.pointerLockElement===Bn)&&(g.a+=n.movementX*Be.sens*45e-6,g.pitch=Rn(g.pitch-n.movementY*Be.sens*42e-6*(Be.invert?-1:1),-1.34,1.34))});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&fn&&!kl&&ir()});addEventListener("blur",()=>{fn&&ir()});addEventListener("pagehide",()=>{fn&&yt()});function va(){let n=_n(g),e=pf(),t=n.sites[e]||n.sites.R,i=Ca(),s=[g.i,g.inside,g.open,g.stage,e,Math.round(g.x/5),Math.round(g.y/5)].join(":");va.routeId!==s&&(va.routeId=s,va.points=Zl(g,g,t));let r=va.points,a=Ht(g,t)<3?t:r.find(u=>Ht(u,g)>1.65)||t,o=Math.atan2(a.x-g.x,a.y-g.y)-g.a,l=Math.atan2(Math.sin(o),Math.cos(o)),c=Math.round(Ht(g,t)),h=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(l*4/Math.PI)+8)%8],p=[e,i?.id,h,c,Math.round(g.a*180/Math.PI),g.stage,g.trials[g.i],g.y<-27.5,g.y<-2.5,Math.ceil(g.hp),Math.round(g.st),Math.floor(g.ink),g.open,g.flask,g.weapon,g.read,g.eye,g.dials.join(),Math.ceil(On),Math.ceil(Ki),Be.mini,Be.tips,Be.compass,Be.lang,ei("use"),Sa].join(",");if(er!==p){er=p,cn("north").textContent=Be.compass?Math.round((g.a*180/Math.PI%360+360)%360)+"\xB0\u3000"+h+"\u3000"+c+" m":"",cn("task").innerHTML=Be.mini?"":"<small>"+Tn(g.i)+" \xB7 "+(g.y<-27.5?ie(mn[g.i][0]):g.y<-2.5?ie(Ni[g.i][0]):Pt(0))+"</small><br>"+_t(e)+(jl(g,e)&&!g.eye?" \xB7 "+ie("Abre el Ojo|Open the Eye"):"")+("KNZ".includes(e)?"<br>"+ei("journal")+ie(" \xB7 Inscripci\xF3n| \xB7 Inscription")+" / "+ei("hint")+ie(" \xB7 Pista| \xB7 Hint"):"UVW".includes(e)?"<br>"+(g.houses[g.i]>=4?ie("Terraza al sur|Terrace to the south"):ie("Contrasta U y V|Compare U and V")+" \xB7 "+ei("journal")):g.read&&(!g.open||Mt&&"123".includes(Mt))?"<br>"+Ea():"");let u=(f,y)=>'<i><u style="width:'+f+"%;background:"+y+'"></u></i>';cn("meters").innerHTML=Be.mini?"":u(g.hp,"#e25b49")+u(g.st,"#80c9ab")+u(g.ink,"#c390eb")+ie("Vida |HP ")+Math.ceil(g.hp)+"\u3000"+ie("Corrupci\xF3n |Corruption ")+Math.floor(g.ink)+"<br>"+ie(uf[g.weapon])+" \xB7 \u271A "+g.flask+(On||Ki?"<br>"+ie(On?"\xC9gida|Aegis":"Velo|Veil")+" "+Math.ceil(On||Ki)+" s":""),cn("prompt").innerHTML=i?"<kbd>"+ei("use")+" / A</kbd>\u3000"+_t(i.id):"",cn("tips").textContent=Be.mini||!Be.tips?"":!g.read&&g.i===0?ie("WASD \xB7 Mover\u3000 Rat\xF3n / flechas \xB7 Mirar\u3000 E / A \xB7 Interactuar|WASD \xB7 Move\u3000 Mouse / arrows \xB7 Look\u3000 E / A \xB7 Interact"):["eye","hint","journal","map","bag","pause"].map(f=>ei(f)+" "+ie(Rh[Object.keys(jt).indexOf(f)])).join("\u3000")}Ul.frame(g,Be.still?0:g.time,Be,at,t,[g,...r],lt)}function vf(n){if(Ex(),fn){let e=Rn((n-Sh)/1e3,0,.1);Sh=n,Tx(e),fn&&va()}requestAnimationFrame(vf)}Pi();kn();requestAnimationFrame(vf);typeof PORTABLE>"u"&&"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("./sw.js").then(n=>{n.addEventListener("updatefound",()=>{let e=n.installing;e.onstatechange=()=>{e.state==="installed"&&navigator.serviceWorker.controller&&et("Actualizaci\xF3n lista. Cierra las pesta\xF1as del juego para aplicarla.|Update ready. Close all game tabs to apply.",6e3)}})}).catch(()=>et("Sin cach\xE9 offline|Offline cache unavailable"));})();
