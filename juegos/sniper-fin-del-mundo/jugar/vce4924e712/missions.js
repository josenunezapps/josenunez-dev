// Misiones. Coordenadas en metros: [x, distancia al puesto].
// men: k modelo · t tipo (chaleco, radio, sniper, jefe) · at lugar · path ronda · y altura · fixed no se mueve · deck camina derecho en altura
const T1={y:6.5,at:[-46,184.2],fixed:1,sweep:1,dir:0}, T2={y:7,at:[58,190.2],fixed:1,sweep:1,dir:0};
const P1={y:6.5,at:[-48,186.2],fixed:1,sweep:1,dir:0}, P2={y:7,at:[50,188.2],fixed:1,sweep:1,dir:0};
export const PLACES={
 fabrica:{t:'La fábrica',load:'Volviendo a la fábrica…',exits:[[7,298.4],[-59,239]]},
 puerto:{t:'El puerto',load:'Viajando al puerto…',exits:[[60,213.5],[-66,227.5]]},
 nieve:{t:'Pueblo nevado',load:'Subiendo al pueblo nevado…',exits:[[59,279.5],[-68,292]]},
 ruta:{t:'La ruta',load:'Saliendo a la ruta…',exits:[[43,264],[72,278]]}};
export const EXTRA={ // hombres parados para la portada de cada lugar
 fabrica:[{k:'ga',at:[-13,256],path:[[-13,256],[1,257],[-7,270]]},{k:'gc',at:[24,212],path:[[24,212],[4,208]]}],
 puerto:[{k:'ga',at:[-8,206],path:[[-8,206],[14,200]]},{k:'gc',at:[14,246],path:[[14,246],[-14,250]]}],
 nieve:[{k:'gb',at:[0,222],path:[[0,222],[-4,240]]},{k:'gc',at:[24,238],path:[[24,238],[4,244]]}],
 ruta:[{k:'ga',at:[-24,231],path:[[-24,231],[-14,230]]},{k:'gc',at:[36,248],path:[[36,248],[46,246]]}]};
export default [
 {id:'perimetro',p:'fabrica',t:'Perímetro',mood:'day',wind:[1,2],ammo:12,brief:'Cuatro guardias armados cuidan la vieja fábrica. Eliminalos a todos antes de que ubiquen tu posición.',tip:'La mira está ajustada a 250 m. Más cerca, la bala pega alto; más lejos, cae.',
  men:[{k:'gb',...T1},{k:'gc',at:[2,206],path:[[2,206],[-8,212],[8,220]]},{k:'ga',at:[-18,243],path:[[-18,246],[2,252],[14,247]]},{k:'gc',at:[20,276],path:[[20,276],[-10,285]]}]},
 {id:'traje',p:'fabrica',t:'El hombre del traje',mood:'dusk',wind:[2,4],ammo:10,brief:'El jefe de la banda llega a cerrar un trato. Es el único de traje. Si se escapa por la puerta de la fábrica, la misión falla.',tip:'Solo hace falta el objetivo. Esperá el momento justo: un error y sale corriendo.',
  men:[{k:'hv',role:'target',must:1,at:[-10,258],path:[[-10,258],[4,254],[-4,268]],exit:[7,298.6]},{k:'ga',at:[-13,256],path:[[-13,256],[1,257],[-7,270]]},{k:'gb',at:[6,262],path:[[6,262],[-14,265]]},{k:'gc',at:[24,212],path:[[24,212],[4,208]]},{k:'gc',...T2}],need:'must'},
 {id:'rehenes',p:'fabrica',t:'Rehenes',mood:'day',wind:[2,5],ammo:12,brief:'Tienen a una enfermera y a un obrero en el patio. Eliminá a los guardias sin herir a los rehenes.',tip:'No dispares si un rehén está en la línea: la bala atraviesa.',
  men:[{k:'md',role:'civil',at:[-31,246],dir:.4},{k:'cw',role:'civil',at:[-28.6,247],dir:-.2},{k:'ga',at:[-33.5,248],dir:.9,anim:'look'},{k:'gb',at:[-26,250],path:[[-26,250],[-38,250]]},{k:'gc',at:[-12,232],path:[[-12,232],[-30,228]]},{k:'gb',at:[56,236.7],y:9,fixed:1,sweep:1,dir:0},{k:'gc',...T1}]},
 {id:'niebla',p:'fabrica',t:'Niebla',mood:'fog',wind:[0,2],ammo:16,brief:'Baja la niebla y hay seis hombres moviéndose por el predio. Vas a verlos tarde: buscá las siluetas.',tip:'La niebla también te esconde a vos: tardan más en ubicarte.',
  men:[{k:'gb',...T1},{k:'gb',...T2},{k:'ga',at:[0,214],path:[[0,214],[22,216],[4,232]]},{k:'gc',at:[-24,225],path:[[-24,225],[-34,240],[-14,240]]},{k:'ga',at:[34,240],path:[[34,240],[34,220]]},{k:'gc',at:[10,258],path:[[10,258],[-12,250]]}]},
 {id:'noche',p:'fabrica',t:'Turno noche',mood:'night',wind:[1,3],ammo:16,brief:'De noche solo se ve lo que alumbran los faroles. Siete guardias, dos en las torres.',tip:'Podés apagar un farol de un tiro: en la oscuridad no ven los cuerpos.',
  men:[{k:'gb',...T1},{k:'gb',...T2},{k:'ga',at:[-10,195],path:[[-10,195],[10,203]]},{k:'gc',at:[12,209],path:[[12,209],[14,262],[-12,259]]},{k:'gc',at:[-46,238],path:[[-46,238],[-54,222],[-48,256]]},{k:'ga',at:[42,225],path:[[42,225],[52,229]]},{k:'gb',at:[-28,294],path:[[-28,294],[0,295],[28,295]]}]},
 {id:'asalto',p:'fabrica',t:'Última defensa',mood:'dusk',wind:[3,6],ammo:26,brief:'Te descubrieron. Diez hombres salen a buscarte y ya saben dónde estás. Aguantá.',tip:'Agachate para recargar: detrás del parapeto no te alcanzan.',hot:1,
  men:[{k:'gb',...T1},{k:'gb',...T2},{k:'ga',at:[-8,297]},{k:'gc',at:[5,297.5]},{k:'gb',at:[22,297]},{k:'ga',at:[-56,240]},{k:'gc',at:[-56,228]},{k:'ga',at:[50,246]},{k:'gb',at:[57,231]},{k:'gc',at:[70,236.7],y:9,fixed:1,sweep:1,dir:0}]},
 // ---------------- puerto
 {id:'muelle',p:'puerto',t:'Muelle cuatro',mood:'day',wind:[2,4],ammo:14,brief:'Contrabandistas descargan armas a plena luz. Cinco guardias entre los contenedores.',tip:'Los tambores rojos explotan. Fijate quién está parado al lado.',
  men:[{k:'gb',...P1},{k:'gc',at:[-1,207],path:[[-1,207],[13,201],[-5,203]]},{k:'ga',at:[-42,250],path:[[-42,250],[-36,238],[-44,232]]},{k:'gc',at:[25,230],path:[[25,230],[20,222]]},{k:'ga',at:[-15,271],path:[[-15,271],[6,270]]}]},
 {id:'carga',p:'puerto',t:'Carga pesada',mood:'dusk',wind:[2,5],ammo:12,need:'must',brief:'El capataz de la banda lleva chaleco y controla la descarga debajo de la grúa. Es el objetivo.',tip:'Con chaleco, apuntá a la cabeza. O dispará al gancho rojo cuando pase debajo de la carga.',
  men:[{k:'ga',t:'jefe',role:'target',must:1,at:[-1,289],path:[[-1,289],[-2,284],[-14,286],[-1,288.4]],exit:[-40,268]},{k:'gc',at:[-16,287],path:[[-16,287],[-14,280]]},{k:'gb',at:[20,287],path:[[20,287],[30,284]]},{k:'ga',t:'chaleco',at:[-6,252],path:[[-6,252],[-4,240]]},{k:'gc',...P2}]},
 {id:'tormenta',p:'puerto',t:'Tormenta en el puerto',mood:'storm',wind:[5,8],ammo:14,sigilo:1,brief:'Hay que limpiar el muelle sin que suene la alarma. Tu fusil se escucha en todo el puerto, salvo cuando truena.',tip:'Esperá el relámpago: el trueno llega un segundo después y tapa el disparo.',
  men:[{k:'gb',at:[-8,203],path:[[-8,203],[-16,201]]},{k:'gc',at:[14,206],path:[[14,204],[28,200]]},{k:'ga',t:'chaleco',at:[-8,250],path:[[-8,250],[-4,238]]},{k:'gc',at:[46,248],path:[[46,248],[40,236]]},{k:'ga',t:'radio',at:[-44,278],path:[[-44,278],[-46,288]]},{k:'gb',at:[20,283],path:[[20,283],[34,281]]}]},
 {id:'capitan',p:'puerto',t:'El capitán',mood:'night',wind:[2,4],ammo:14,need:'must',horn:1,sigilo:1,brief:'El capitán del carguero es el que mueve todo. Está en el puente, arriba de todo. Si zafa, se encierra en el barco.',tip:'La bocina del barco tapa el disparo. Hay un francotirador cuidándolo: buscá el destello.',
  men:[{k:'hv',role:'target',must:1,t:'jefe',armor:0,y:16.1,deck:1,at:[-42.6,306],path:[[-42.6,304.5],[-42.6,322]],exit:[-42.6,325]},{k:'ga',t:'chaleco',y:4.8,deck:1,at:[-20,303.9],path:[[-20,303.9],[8,303.9]]},{k:'gb',y:4.8,deck:1,at:[20,303.9],path:[[20,303.9],[38,303.9]]},{k:'gc',at:[-16,287],path:[[-16,287],[-14,280]]},{k:'gc',at:[46,250],path:[[46,250],[42,238]]},{k:'gb',t:'sniper',...P2}]},
 // ---------------- pueblo nevado
 {id:'nevada',p:'nieve',t:'Primera nevada',mood:'snowday',wind:[1,3],ammo:14,brief:'Una patrulla tomó el pueblo durante la noche. Son seis y están repartidos entre las casas.',tip:'Cuando pasa el tren no se escucha nada más. Aprovechalo.',
  men:[{k:'gb',at:[-4,226],path:[[-4,226],[2,206],[-2,238]]},{k:'gc',at:[20,226],path:[[20,226],[26,238]]},{k:'ga',at:[-42,240],path:[[-42,240],[-40,252]]},{k:'gc',at:[2,276],path:[[2,276],[6,292],[-6,290]]},{k:'gb',at:[52,234],path:[[52,234],[72,228]]},{k:'ga',t:'chaleco',at:[-46,258],path:[[-46,258],[-40,250]]}]},
 {id:'capilla',p:'nieve',t:'La capilla',mood:'snowfall',wind:[2,5],ammo:14,brief:'Tienen a la médica del pueblo frente a la capilla. Eliminá a los captores sin tocarla.',tip:'El de la radio puede pedir refuerzos. Si suena la alarma, bajalo primero.',
  men:[{k:'md',role:'civil',at:[-3.4,296],dir:.2},{k:'ga',t:'chaleco',at:[5.6,296.4],dir:-.3,anim:'look'},{k:'gb',at:[-9,292],path:[[-9,292],[-3,286]]},{k:'ga',t:'radio',at:[14,274],path:[[14,276],[24,280]]},{k:'gc',at:[0,232],path:[[0,238],[2,222]]},{k:'gc',at:[30,234],path:[[30,234],[14,240]]},{k:'gb',at:[-36,246],path:[[-36,250],[-28,240]]}]},
 {id:'toque',p:'nieve',t:'Toque de queda',mood:'snownight',wind:[0,3],ammo:16,sigilo:1,brief:'Siete hombres patrullan las calles de noche. Si nadie da la alarma, cobrás el doble del extra por sigilo.',tip:'Rompé los faroles y esperá el tren.',x2:1,
  men:[{k:'gb',at:[-10,223],path:[[-10,223],[6,224],[14,220]]},{k:'gc',at:[16,215],path:[[16,214],[20,224]]},{k:'ga',at:[-42,240],path:[[-42,240],[-40,252]]},{k:'ga',t:'chaleco',at:[52,236],path:[[52,236],[70,230]]},{k:'gc',at:[-6,262],path:[[-6,262],[8,268]]},{k:'gb',t:'radio',at:[12,287],path:[[12,287],[2,280]]},{k:'gc',at:[44,297],path:[[44,297],[32,294]]}]},
 {id:'duelo',p:'nieve',t:'Duelo en la nieve',mood:'snowfall',wind:[3,6],ammo:16,hot:1,brief:'Dos francotiradores te están esperando. No vas a ver más que el reflejo de sus miras.',tip:'Cuando el destello crece, está por tirar: agachate o tirá primero.',
  men:[{k:'gb',t:'sniper',at:[14,331],y:.9,fixed:1},{k:'gc',t:'sniper',at:[-38,289],fixed:1},{k:'ga',t:'chaleco',at:[-6,262]},{k:'gc',at:[52,238]},{k:'gb',at:[-34,232]}]},
 // ---------------- ruta
 {id:'control',p:'ruta',t:'Control de ruta',mood:'late',wind:[2,4],ammo:14,brief:'Montaron un control sobre la ruta y nadie pasa sin pagar. Seis hombres y una radio.',tip:'Hay tambores al lado de la garita.',
  men:[{k:'ga',t:'radio',at:[-24,222],path:[[-24,222],[-30,219]]},{k:'gc',at:[-25,232],path:[[-25,232],[-14,231]]},{k:'gb',at:[-34,234],path:[[-34,234],[-42,238]]},{k:'gc',at:[36,248],path:[[36,248],[28,258]]},{k:'ga',t:'chaleco',at:[46,250],path:[[46,250],[54,246]]},{k:'gb',at:[-52,262],path:[[-52,264],[-44,258]]}]},
 {id:'convoy',p:'ruta',t:'El convoy',mood:'day',wind:[2,5],ammo:24,need:'veh',brief:'Tres vehículos cruzan el valle. Que ninguno llegue al otro lado: frenalos y no dejes a nadie en pie.',tip:'Dos tiros al motor, uno a una rueda o bajar al chofer. Si para el primero, paran los de atrás.',
  veh:[{k:'jeep',s:-150,must:1,v:7.5},{k:'carga',s:-168,must:1,follow:0,v:7.5,troop:2},{k:'carga',s:-188,must:1,follow:1,v:7.5,troop:2}],
  men:[{k:'gb',ride:[0]},{k:'gc',ride:[1]},{k:'gb',ride:[2]}]},
 {id:'cisterna',p:'ruta',t:'La cisterna',mood:'storm',wind:[4,7],ammo:14,need:'veh',brief:'Un camión cisterna con combustible robado cruza bajo la tormenta, con un jeep de escolta. Hacelo volar.',tip:'Al tanque rojo le alcanza con un tiro.',
  veh:[{k:'jeep',s:150,dir:-1,must:0,v:8.5},{k:'tanque',s:170,dir:-1,must:1,burn:1,follow:0,v:8.5}],
  men:[{k:'gb',ride:[0]},{k:'gc',ride:[1]},{k:'ga',at:[-26,228],path:[[-26,229],[-18,230]]},{k:'gc',at:[38,250],path:[[38,250],[46,248]]}]},
 {id:'coronel',p:'ruta',t:'El coronel',mood:'dusk',wind:[2,5],ammo:16,need:'must',brief:'El coronel que manejaba todo va a parar en la estación de servicio. Es tu única chance antes de que entre.',tip:'Baja del jeep y camina hasta la puerta. En las rocas hay alguien cuidándolo.',
  veh:[{k:'jeep',s:-150,v:9,stop:33,must:0},{k:'carga',s:-168,v:9,follow:0,troop:2}],
  men:[{k:'hv',role:'target',must:1,ride:[0,[-.55,.42,-.36]],side:-1,walk:[[36,244],[42,254],[43.4,263.6]],exit:[43.4,264.2]},{k:'gb',ride:[0]},{k:'gc',ride:[1]},{k:'ga',t:'chaleco',at:[38,248],path:[[38,248],[46,247]]},{k:'gb',at:[52,253],path:[[52,253],[54,246]]},{k:'gc',t:'sniper',at:[-12,287],fixed:1}]},
 // ---------------- final
 {id:'zorro',p:'fabrica',t:'Donde empezó todo',mood:'nightrain',wind:[4,7],ammo:16,need:'must',sigilo:1,brief:'El Zorro volvió a la fábrica con lo que le queda. Tiene chaleco, dos tiradores y ningún lugar a dónde ir.',tip:'Con chaleco, a la cabeza. El trueno tapa tu disparo.',
  men:[{k:'hv',t:'jefe',role:'target',must:1,armor:2,at:[-10,258],path:[[-10,258],[12,262],[2,250],[-12,246]],exit:[7,298.6]},{k:'gb',t:'sniper',...T1},{k:'gc',t:'sniper',...T2},{k:'ga',t:'chaleco',at:[2,206],path:[[2,206],[-8,212],[12,208]]},{k:'gc',at:[34,240],path:[[34,240],[34,220]]},{k:'ga',t:'radio',at:[-46,238],path:[[-46,238],[-54,222]]},{k:'gb',at:[-28,294],path:[[-28,294],[0,295]]}]}
];
