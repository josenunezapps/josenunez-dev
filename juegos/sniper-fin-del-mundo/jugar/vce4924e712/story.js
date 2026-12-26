// Campaña: capítulos, voces por radio, objetivos de estrellas y puestos de tiro.
export const POSTS={ // [x, distancia, altura, nombre]
 fabrica:[[0,.25,23.32,'Techo'],[-56,34,26.5,'Tanque de agua'],[58,42,30,'Antena']],
 puerto:[[0,.25,23.32,'Aduana'],[-56,34,27,'Silo'],[58,42,31,'Faro']],
 nieve:[[0,.25,23.32,'Hotel'],[-56,34,26.5,'Mirador'],[58,42,30,'Telesilla']],
 ruta:[[0,.25,23.32,'Roca'],[-44,8,23.5,'Filo oeste'],[46,10,24.5,'Filo este']]};
// objetivos: al sin alarma · hd todo a la cabeza · b balas · t segundos · hp sin recibir daño · ex con explosión o carga
export const STARS={perimetro:['hp',['b',6]],traje:[['t',60],['b',1]],rehenes:['hp','hd'],niebla:[['b',9],'hd'],noche:['al',['b',10]],asalto:[['t',120],['b',16]],muelle:['ex',['t',100]],carga:['ex','al'],tormenta:['al','hd'],capitan:['al',['b',2]],nevada:['hd',['t',110]],capilla:['hp',['b',9]],toque:['al','hd'],duelo:[['t',75],'hp'],control:['ex','al'],convoy:[['b',14],['t',90]],cisterna:[['b',6],'hp'],coronel:['al',['b',1]],zorro:['al',['t',150]]};
export const starTxt=k=>Array.isArray(k)?k[0]==='b'?(k[1]>1?`Con ${k[1]} balas o menos`:'Con una sola bala'):`En menos de ${k[1]} segundos`:{al:'Sin que suene la alarma',hd:'Todas las bajas a la cabeza',hp:'Sin que te peguen',ex:'Bajar a alguien con una explosión o la carga'}[k];
const V='Vega', Z='El Zorro';
export const CAP=[
 {t:'Capítulo 1: La fábrica',ids:['perimetro','traje','rehenes','niebla','noche','asalto']},
 {t:'Capítulo 2: El puerto',ids:['muelle','carga','tormenta','capitan']},
 {t:'Capítulo 3: El pueblo',ids:['nevada','capilla','toque','duelo']},
 {t:'Capítulo 4: La ruta',ids:['control','convoy','cisterna','coronel']},
 {t:'Final',ids:['zorro']}];
export const ORDER=CAP.flatMap(c=>c.ids);
export const TALK={ // a: al empezar · f: al terminar bien
 perimetro:{h:'10:20',a:[[V,'Soy Vega. Yo miro el mapa, vos mirás por la mira.'],[V,'Esa fábrica está cerrada hace diez años, y tiene guardia armada. Empezamos por ahí.']],f:[[V,'Limpio. En la oficina hay papeles con un nombre: Salvatierra.']]},
 traje:{h:'19:05',a:[[V,'Salvatierra es el contador. Va de traje, los demás no.'],[V,'Si llega a la puerta, lo perdemos por meses.']],f:[[V,'Tenía una agenda. Le paga a alguien que firma "el Zorro".']]},
 rehenes:{h:'11:40',a:[[V,'Se enteraron. Agarraron a una enfermera y a un obrero para que hablemos.'],[V,'Están en el patio, a la izquierda. Despacio con ellos.']],f:[[V,'Los dos están bien. La enfermera escuchó una fecha: hoy a la noche.']]},
 niebla:{h:'07:15',a:[[V,'No veo nada desde el satélite. Hoy sos mis ojos.']],f:[[V,'Seis. Estaban cuidando cajas vacías. Se están llevando todo.']]},
 noche:{h:'23:50',a:[[V,'Último turno antes de la mudanza. Los faroles son tu problema, y también tu ayuda.']],f:[[Z,'Buenos tiros. No sé quién sos, pero ya sé dónde estás.'],[V,'Esa voz... Salí de ahí.']]},
 asalto:{h:'18:30',a:[[V,'Van por vos. Diez hombres. No tengo a nadie para mandarte.'],[Z,'Tráiganme el fusil. El resto no me importa.']],f:[[V,'Seguís vivo. Bien. Las cajas fueron al puerto, muelle cuatro.']]},
 muelle:{h:'12:00',a:[[V,'Muelle cuatro. Descargan armas de día porque nadie los para.'],[V,'Los tambores rojos son combustible. Vos sabrás.']],f:[[V,'El que manda acá es un capataz. Le dicen Bruno.']]},
 carga:{h:'19:20',a:[[V,'Bruno lleva chaleco y no se aleja de la grúa.'],[V,'Si algo pesado se cayera justo ahí, parecería un accidente.']],f:[[V,'Sin Bruno, el barco no puede zarpar esta noche.']]},
 tormenta:{h:'16:45',a:[[V,'Hay que despejar el muelle sin que el barco se entere.'],[V,'Tirá con el trueno. Yo te cuento los relámpagos.']],f:[[V,'Ni se enteraron. Ahora el capitán.']]},
 capitan:{h:'22:10',a:[[V,'Lund. Capitán del carguero. Sabe a dónde va la carga.'],[Z,'Le puse un tirador amigo. A ver si lo encontrás antes.']],f:[[V,'En la bitácora hay coordenadas. Un pueblo en la montaña.']]},
 nevada:{h:'09:30',a:[[V,'Un pueblo entero y ningún vecino en la calle. Los tienen adentro.'],[V,'El tren pasa seguido. Hace mucho ruido.']],f:[[V,'La gente empieza a abrir las ventanas. Falta la capilla.']]},
 capilla:{h:'15:10',a:[[V,'La médica del pueblo curó a un herido y lo reconoció. Por eso la tienen.']],f:[[V,'Dice que el herido se llama Moreira. Yo trabajé con un Moreira.']]},
 toque:{h:'01:20',a:[[V,'Moreira era mi compañero. Lo dimos por muerto hace seis años.'],[V,'Si es él, conoce todos nuestros trucos. Que no suene ninguna alarma.']],f:[[V,'Encontré su cama tibia. Se fue hace una hora.']]},
 duelo:{h:'14:00',a:[[Z,'Hola, Vega. Te dejé dos alumnos míos. Son buenos.'],[V,'Es él. Agachate cuando crezca el destello.']],f:[[Z,'Eran buenos. Vos sos mejor.'],[V,'Va a cruzar por la ruta del valle con todo lo que tiene.']]},
 control:{h:'17:40',a:[[V,'Este control le cuida el paso. Sin el control, la ruta es nuestra.']],f:[[V,'Paso libre. Ahora esperamos el convoy.']]},
 convoy:{h:'11:15',a:[[V,'Tres vehículos. Si uno llega al otro lado, se terminó.']],f:[[V,'Armas, plata y documentos. Moreira no estaba. Le queda el combustible.']]},
 cisterna:{h:'18:00',a:[[V,'Sin combustible no puede sacar nada del valle. Es un tanque rojo, no hay forma de errarle.']],f:[[V,'Eso se vio desde acá. Le queda un solo amigo: el coronel.']]},
 coronel:{h:'19:50',a:[[V,'El coronel Ibarra le abre las fronteras. Para cinco minutos a cargar nafta.']],f:[[V,'Tenía un mensaje sin leer: "Donde empezó todo. Esta noche".']]},
 zorro:{h:'02:30',a:[[V,'La fábrica. Volvió a la fábrica.'],[Z,'Vega me enseñó a esperar el trueno. ¿A vos también te lo enseñó?'],[V,'No le contestes. Tiene chaleco y dos tiradores. Terminalo.']],f:[[V,'Se acabó. Seis años.'],[V,'Buen trabajo. Apagá la radio y andá a dormir.']]}};
