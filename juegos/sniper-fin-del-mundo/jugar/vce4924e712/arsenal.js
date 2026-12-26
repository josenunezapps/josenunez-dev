// Armería: fusiles, munición y mejoras. Todo se compra una sola vez con la plata de las misiones.
export const GUNS={
 base:{n:'Cordillera 7,62',d:'Cerrojo clásico. Equilibrado y confiable.',price:0,v0:830,kd:.00062,mag:5,rec:1,sway:1,snd:'shot',spd:1,skin:null},
 semi:{n:'Ñandú semiautomático',d:'Diez balas y tira sin cerrojo. Pega más de cerca que de lejos.',price:3000,v0:790,kd:.00070,mag:10,rec:.75,sway:1.12,snd:'shotsemi',semi:.36,spd:1,skin:[.032,.034,.036]},
 mag:{n:'Austral .338',d:'Vuela más recto y atraviesa chalecos. Recarga más lento.',price:5500,v0:905,kd:.00040,mag:5,rec:1.5,sway:1,snd:'shotmag',spd:.86,pierce:1,long:.10,skin:[.15,.125,.075]},
 cal50:{n:'Cóndor .50',d:'Atraviesa chalecos, contenedores y motores. Patea como pocos.',price:9500,v0:870,kd:.00030,mag:4,rec:2.3,sway:1.2,snd:'shotmag',rate:.85,spd:.72,pierce:1,pen:1,long:.17,fat:1,skin:[.050,.062,.036]}};
export const AMMO={
 std:{n:'Común',d:'La de siempre.',price:0},
 match:{n:'De competición',d:'El viento la mueve la mitad y cae menos.',price:1500,wf:.5,kd:.86},
 ap:{n:'Perforante',d:'Atraviesa chalecos y chapa fina.',price:2600,pierce:1,pen:1}};
export const EXTRAS={
 sil:{n:'Silenciador',d:'Nadie escucha el tiro. Pierde un poco de velocidad.',price:2200,tog:1},
 mira:{n:'Mira larga 32×',d:'Aumento de hasta 32×, para los tiros más lejanos.',price:1800},
 bipode:{n:'Bípode firme',d:'La mira se mueve casi la mitad.',price:1200},
 carga:{n:'Cargador rápido',d:'Recargás en la mitad de tiempo.',price:1000},
 chaleco:{n:'Chaleco propio',d:'Cada tiro que recibís te saca un tercio menos.',price:1500}};
