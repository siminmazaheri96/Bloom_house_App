/* Bloom House: menu data shared by the web app (index.html, mobile.html) and the website (sito.html).
   Change dishes, prices, photos and descriptions here. */
'use strict';
/* Option groups. type one = pick one, many = pick any, remove = "senza ..." */
const GROUPS = {
  size:{name:'Formato', type:'one', options:[['Normale',0],['Grande',0.8]]},
  milk:{name:'Latte', type:'one', options:[['Intero',0],['Scremato',0],['Senza lattosio',0.2],['Avena',0.3],['Soia',0.3],['Mandorla',0.4]]},
  coffeeExtra:{name:'Aggiungi', type:'many', options:[['Shot extra',0.5],['Decaffeinato',0],['Sciroppo vaniglia',0.5],['Sciroppo caramello',0.5],['Cannella',0],['Cacao',0]]},
  temp:{name:'Temperatura', type:'one', options:[['Normale',0],['Bollente',0],['Tiepido',0],['Freddo',0]]},
  dessert:{name:'Opzioni', type:'many', options:[['Panna',0.5],['Pallina di gelato',1.5],['Scaldato',0],['Da portare via',0]]},
  /* Studio: the customer builds a drink step by step. Price = 1,30 € (espresso) + the extras chosen. */
  stBase:{name:'Caffè', type:'one', options:[['Espresso',0],['Doppio espresso',0.9],['Ristretto',0],['Lungo',0.1],['Americano',0.7],['Decaffeinato',0.1],['Cold brew',2.5],['Orzo',0.2],['Ginseng',0.5]]},
  stMilk:{name:'Latte', type:'one', options:[['Niente latte',0],['Latte schiumato',0.4],['Latte caldo',0.4],['Latte freddo',0.3],['Avena',0.7],['Soia',0.7],['Mandorla',0.8],['Senza lattosio',0.6]]},
  stPanna:{name:'Panna', type:'one', options:[['Niente panna',0],['Panna montata',0.5],['Doppia panna',0.9],['Panna vegetale',0.6]]},
  stAlcol:{name:'Amaro e alcol', type:'one', options:[['Niente alcol',0],['Amaro',1.5],['Sambuca',1.5],['Grappa',2],['Baileys',2],['Amaretto',2],['Rum',2],['Whisky',2.5],['Vov',1.5]]},
  stTazza:{name:'Tazza', type:'one', options:[['Tazzina',0],['Tazza grande',0.3],['Bicchiere di vetro',0.2],['Calice da Irish',0.5],['Da portare via',0.2]]},
  /* Bevande: options added per drink (6th column of MENU) */
  teaOpt:{name:'Aggiungi', type:'many', options:[['Limone',0],['Latte',0.2],['Miele',0.3],['Zucchero di canna',0]]},
  ice:{name:'Ghiaccio', type:'one', options:[['Con ghiaccio',0],['Senza ghiaccio',0]]},
  chocOpt:{name:'Sopra', type:'many', options:[['Panna montata',0.5],['Marshmallow',0.5],['Cannella',0],['Peperoncino',0]]},
  milkB:{name:'Latte', type:'one', options:[['Intero',0],['Avena',0.3],['Soia',0.3],['Senza lattosio',0.2]]},
  waterOpt:{name:'Acqua', type:'one', options:[['Naturale',0],['Frizzante',0]]},
  /* Lab, bevande: the customer builds a tea, a juice, a smoothie or a cocktail. Price = 2,50 € + the extras chosen. */
  lbBase:{name:'Base', type:'one', options:[['Tè nero',0],['Tè verde',0],['Tisana ai frutti rossi',0],['Cioccolata calda',1],['Limonata',0.5],['Tè freddo',0.5],['Succo d’arancia',1],['Smoothie alla banana',1.5],['Acqua tonica',0.5],['Prosecco',2.5]]},
  lbFruit:{name:'Frutta ed erbe', type:'many', options:[['Limone',0],['Lime',0.3],['Arancia',0.3],['Fragole',0.6],['Frutti di bosco',0.8],['Pesca',0.5],['Menta',0.3],['Zenzero',0.3],['Basilico',0.3]]},
  lbSweet:{name:'Dolcezza', type:'one', options:[['Senza zucchero',0],['Zucchero di canna',0],['Miele',0.3],['Sciroppo d’agave',0.4],['Sciroppo di vaniglia',0.5]]},
  lbTop:{name:'Latte e panna', type:'one', options:[['Niente',0],['Latte',0.3],['Latte di avena',0.5],['Panna montata',0.5],['Marshmallow',0.5]]},
  lbAlc:{name:'Alcol', type:'one', options:[['Analcolico',0],['Rum',2.5],['Gin',2.5],['Vodka',2.5],['Aperol',2],['Liquore all’arancia',2]]},
  lbTemp:{name:'Temperatura', type:'one', options:[['Caldo',0],['Freddo con ghiaccio',0],['Frozen',0.8]]},
  lbGlass:{name:'Bicchiere', type:'one', options:[['Tazza',0],['Bicchiere alto',0],['Calice',0.3],['Barattolo',0.3],['Da portare via',0.2]]},
  /* Lab, dolci: the customer builds a dessert. Price = 4,00 € + the extras chosen. */
  ldBase:{name:'Dolce', type:'one', options:[['Torta al cioccolato',0],['Cheesecake',0.5],['Pan di Spagna',0],['Brownie',0],['Panna cotta',0],['Crêpe',0],['Waffle',0.5],['Coppa di gelato',0.5]]},
  ldTop:{name:'Sopra', type:'many', options:[['Panna montata',0.5],['Miele',0.5],['Cioccolato fuso',0.8],['Caramello',0.6],['Frutti di bosco',1],['Fragole',0.8],['Granella di nocciole',0.5],['Pistacchio',0.8],['Zucchero a velo',0],['Pallina di gelato',1.5]]},
  ldSauce:{name:'Salsa nel piatto', type:'one', options:[['Niente salsa',0],['Frutti rossi',0.5],['Cioccolato',0.5],['Crema inglese',0.6],['Caramello salato',0.6]]},
  ldServe:{name:'Servizio', type:'one', options:[['Piattino',0],['Da dividere, due cucchiaini',0],['Da portare via',0.2]]},
  /* Lab, primi: the customer builds a pasta dish. Price = 8,00 € + the extras chosen. */
  lpShape:{name:'Pasta', type:'one', options:[['Spaghetti',0],['Penne',0],['Fusilli',0],['Rigatoni',0],['Farfalle',0],['Tagliatelle',1],['Ravioli',2],['Gnocchi',1]]},
  lpSauce:{name:'Sugo', type:'one', options:[['Pomodoro',0],['Pesto',1],['Ragù',2],['Carbonara',2],['Panna e funghi',1.5],['Aglio, olio e peperoncino',0],['Burro e salvia',0.5],['Quattro formaggi',1.5]]},
  lpAdd:{name:'Aggiungi', type:'many', options:[['Parmigiano',0.5],['Basilico',0],['Pomodorini',0.8],['Funghi',1],['Guanciale',1.5],['Gamberi',3],['Zucchine',0.8],['Olive',0.6],['Peperoncino',0]]},
  lpServe:{name:'Servizio', type:'one', options:[['Piatto fondo',0],['Porzione abbondante',2.5],['Da portare via',0.2]]},
  /* Lab, pizze: the customer builds a pizza. Price = 6,00 € + the extras chosen. */
  lzDough:{name:'Impasto', type:'one', options:[['Classico',0],['Integrale',1],['Ai cereali',1.5],['Senza glutine',2.5]]},
  lzBase:{name:'Base', type:'one', options:[['Rossa, pomodoro',0],['Bianca',0],['Pesto',1]]},
  lzCheese:{name:'Formaggio', type:'one', options:[['Fior di latte',0],['Mozzarella di bufala',2],['Formaggio vegano',1.5],['Senza formaggio',0]]},
  lzTop:{name:'Sopra', type:'many', options:[['Salame piccante',1.5],['Prosciutto cotto',1.5],['Prosciutto crudo',2.5],['Funghi',1],['Olive',1],['Peperoni',1],['Cipolla',0.5],['Pomodorini',1],['Carciofi',1.2],['Acciughe',1.5],['Rucola',1],['Basilico',0]]},
  lzCut:{name:'Come la vuoi', type:'one', options:[['Intera',0],['Tagliata a spicchi',0],['Da portare via',0.5]]},
  /* Primi */
  pasta:{name:'Pasta', type:'one', options:[['Normale',0],['Senza glutine',1.5],['Integrale',1]]},
  primiExtra:{name:'Aggiungi', type:'many', options:[['Parmigiano extra',1],['Peperoncino',0],['Porzione abbondante',2.5],['Pane',1]]},
  primiRemove:{name:'Togli', type:'remove', options:['Formaggio','Aglio','Cipolla','Peperoncino','Basilico']},
  /* Pizze */
  impasto:{name:'Impasto', type:'one', options:[['Classico',0],['Integrale',1],['Senza glutine',2.5],['Ai cereali',1.5]]},
  pizzaAdd:{name:'Aggiungi', type:'many', options:[['Mozzarella di bufala',2],['Doppia mozzarella',1.5],['Prosciutto crudo',2.5],['Salame piccante',1.5],['Funghi',1],['Olive',1],['Rucola',1],['Burrata',3]]},
  pizzaRemove:{name:'Togli', type:'remove', options:['Mozzarella','Pomodoro','Basilico','Origano','Aglio','Cipolla']},
  stExtra:{name:'Tocco finale', type:'many', options:[['Cacao',0],['Cannella',0],['Zucchero di canna',0],['Ghiaccio',0],['Sciroppo vaniglia',0.5],['Caramello',0.5],['Scaglie di cioccolato',0.5]]}
};
/* Categories. station = where the order is sent: bar, cucina or pizzeria */
const CATS = [
  {id:'caffe', name:'Caffè', station:'bar', groups:['size','milk','coffeeExtra','temp'], course:'Subito'},
  {id:'bevande', name:'Bevande', station:'bar', groups:[], course:'Subito'},
  {id:'primi', name:'Primi', station:'cucina', groups:['pasta','primiExtra','primiRemove'], course:'1ª uscita'},
  {id:'pizze', name:'Pizze', station:'pizzeria', groups:['impasto','pizzaAdd','pizzaRemove'], course:'1ª uscita'},
  {id:'dolci', name:'Dolci', station:'cucina', groups:['dessert'], course:'Dolce'},
  /* custom:true = "Lab": not a list of dishes, the customer builds a drink or a dessert (app only, not on the website).
     hidden:true = no own tab: the dessert lab lives inside the Lab tab. */
  {id:'labbev', name:'Lab bevande', station:'bar', groups:['lbBase','lbFruit','lbSweet','lbTop','lbAlc','lbTemp','lbGlass'], course:'Subito', custom:true, hidden:true},
  {id:'labdolci', name:'Lab dolci', station:'cucina', groups:['ldBase','ldTop','ldSauce','ldServe'], course:'Dolce', custom:true, hidden:true},
  {id:'labprimi', name:'Lab primi', station:'cucina', groups:['lpShape','lpSauce','lpAdd','lpServe'], course:'1ª uscita', custom:true, hidden:true},
  {id:'labpizza', name:'Lab pizza', station:'pizzeria', groups:['lzDough','lzBase','lzCheese','lzTop','lzCut'], course:'1ª uscita', custom:true, hidden:true},
  {id:'studio', name:'Lab', station:'bar', groups:['stBase','stMilk','stPanna','stAlcol','stTazza','stExtra'], course:'Subito', custom:true}
];
/* The menu: [category, name, price, photo file in images/menu/, description, extra option groups (optional)] */
const MENU = [
  ['caffe','Espresso',1.3,'espresso','Miscela della casa, corpo pieno e crema nocciola.'],
  ['caffe','Doppio espresso',2.2,'doppio-espresso','Due shot della nostra miscela, per chi ha bisogno di una spinta.'],
  ['caffe','Macchiato',1.5,'macchiato','Espresso con una nuvola di latte montato.'],
  ['caffe','Cappuccino',1.8,'cappuccino','Espresso e latte montato a crema, con un velo di cacao a richiesta.'],
  ['caffe','Latte macchiato',2.2,'latte-macchiato','Latte caldo e schiumoso macchiato con un espresso.'],
  ['caffe','Flat white',3,'flat-white','Doppio ristretto e latte vellutato, poca schiuma.'],
  ['caffe','Americano',2,'americano','Espresso allungato con acqua calda, morbido e lungo.'],
  ['caffe','Pour over',4,'pour-over','Caffè filtro monorigine preparato a mano al momento.'],
  ['caffe','Cold brew',3.8,'cold-brew','Infuso a freddo per 18 ore, servito con ghiaccio.'],
  ['caffe','Latte freddo',3.5,'latte-freddo','Espresso versato su latte freddo e ghiaccio.'],
  ['dolci','Tiramisù',5,'tiramisu','La ricetta della casa con mascarpone e caffè.'],
  ['dolci','Cheesecake ai mirtilli',5,'cheesecake','Base croccante, crema al formaggio e mirtilli.'],
  ['dolci','Panna cotta',4.5,'panna-cotta','Con coulis di fragole fresche.'],
  ['dolci','Torta al cioccolato',5,'torta-cioccolato','Cioccolato fondente al 70% e ganache.'],
  ['dolci','Brownie con gelato',5.5,'brownie-gelato','Brownie tiepido, gelato alla vaniglia e salsa al cioccolato.'],
  ['dolci','Gelato artigianale',4,'gelato','Tre gusti a scelta in coppetta o cono.'],
  ['dolci','Torta ai lamponi',5,'torta-lamponi','Pan di Spagna, crema leggera e lamponi.'],
  ['dolci','Torta caprese',4.5,'caprese','Cioccolato e mandorle, senza farina.'],
  ['dolci','Coppa al cioccolato',5,'coppa-cioccolato','Mousse al cioccolato, panna e biscotto croccante.'],
  ['dolci','Crostatine alla frutta',3.5,'crostatine','Pasta frolla, crema pasticcera e frutta di stagione.'],
  ['bevande','Tè nero',2.5,'te-nero','English breakfast in foglia, servito con la teiera.',['teaOpt']],
  ['bevande','Tè verde',2.8,'te-verde','Sencha giapponese delicato, in teiera di ceramica.',['teaOpt']],
  ['bevande','Tisana ai frutti rossi',2.8,'tisana','Ibisco, mora e lampone, senza teina.',['teaOpt']],
  ['bevande','Chai latte',3.8,'chai-latte','Tè nero speziato con cannella e cardamomo e latte montato.',['milkB']],
  ['bevande','Cioccolata calda',3.5,'cioccolata','Cioccolato fondente fuso nel latte, densa e cremosa.',['chocOpt','milkB']],
  ['bevande','Spremuta d’arancia',4,'spremuta','Arance siciliane spremute al momento.',['size','ice']],
  ['bevande','Smoothie al mango',5,'smoothie-mango','Mango, banana e yogurt, frullati con ghiaccio.',['size']],
  ['bevande','Smoothie ai frutti rossi',5,'smoothie-rossi','Fragole, mirtilli, lamponi e latte di avena.',['size']],
  ['bevande','Limonata della casa',3.5,'limonata','Limoni, menta fresca e un filo di zucchero di canna.',['ice']],
  ['bevande','Tè freddo alla pesca',3.5,'te-freddo','Tè nero infuso a freddo con pesca e lime.',['ice']],
  ['bevande','Aranciata artigianale',3,'aranciata','Bibita gassata con succo di arance e fragole.',['ice']],
  ['bevande','Acqua minerale',1.5,'acqua','Bottiglia da 50 cl.',['waterOpt']],
  ['bevande','Spritz',6,'spritz','Aperitivo con prosecco, bitter e una fetta d’arancia.',['ice']],
  ['bevande','Gin tonic',8,'gin-tonic','Gin, acqua tonica, lime e menta.',['ice']],
  ['bevande','Cocktail della casa',8,'cocktail','Rum ambrato, sciroppo d’acero e bitter all’arancia.'],
  ['bevande','Birra artigianale',5,'birra','Bionda alla spina, 0,4 l.'],
  ['bevande','Calice di vino rosso',5.5,'vino-rosso','Rosso toscano della casa.'],
  ['bevande','Calice di vino bianco',5.5,'vino-bianco','Bianco fresco dell’Alto Adige.'],
  /* Pizze: go to the Pizzeria (added at the end so the ids of the other products do not change) */
  ['pizze','Margherita',7,'margherita','Pomodoro, fior di latte e basilico.'],
  ['pizze','Bufalina',10,'bufalina','Pomodoro, mozzarella di bufala campana DOP e basilico.'],
  ['pizze','Diavola',9,'diavola','Pomodoro, fior di latte e salame piccante.'],
  ['pizze','Quattro formaggi',10,'quattro-formaggi','Fior di latte, gorgonzola, fontina e parmigiano.'],
  ['pizze','Crudo e rucola',12,'crudo-rucola','Pomodoro, fior di latte, prosciutto crudo e rucola a crudo.'],
  ['pizze','Capricciosa',11,'capricciosa','Pomodoro, fior di latte, prosciutto cotto, funghi, carciofi e olive.'],
  ['pizze','Ortolana',10,'ortolana','Pomodoro, fior di latte, peperoni, pomodorini e olive.'],
  ['pizze','Spinaci e ricotta',10,'spinaci-ricotta','Fior di latte, spinaci saltati e ricotta fresca.'],
  ['pizze','Napoli',9,'napoli','Pomodoro, fior di latte, acciughe, capperi e olive.'],
  ['pizze','Funghi e cipolla',9,'funghi-cipolla','Pomodoro, fior di latte, funghi champignon e cipolla rossa.'],
  /* Primi: go to the Cucina */
  ['primi','Spaghetti al pomodoro',9,'spaghetti-pomodoro','Pomodoro San Marzano, basilico fresco e olio extravergine.'],
  ['primi','Spaghetti alla carbonara',12,'carbonara','Guanciale croccante, tuorlo d’uovo, pecorino romano e pepe nero.'],
  ['primi','Penne all’arrabbiata',10,'arrabbiata','Pomodoro, aglio e peperoncino calabrese. Piccante.'],
  ['primi','Lasagne alla bolognese',13,'lasagne','Sfoglia all’uovo, ragù di manzo, besciamella e parmigiano.'],
  ['primi','Tagliatelle al ragù',12,'tagliatelle-ragu','Tagliatelle fatte a mano con ragù cotto sei ore.'],
  ['primi','Spaghetti allo scoglio',16,'scoglio','Gamberi, cozze, vongole e pomodorini.'],
  ['primi','Fettuccine ai funghi porcini',14,'fettuccine-funghi','Porcini, prezzemolo e una noce di burro.'],
  ['primi','Ravioli burro e salvia',12,'ravioli','Ravioli di ricotta e spinaci, burro nocciola e salvia.'],
  ['primi','Farfalle al pesto',10,'farfalle-pesto','Pesto genovese, pomodorini e pinoli tostati.'],
  ['primi','Spaghetti all’amatriciana',11,'amatriciana','Guanciale, pomodoro e pecorino.']
];
const PRODUCTS = MENU.map((p, i) => ({id:'p' + i, cat:p[0], name:p[1], price:p[2], photo:'images/menu/' + p[3] + '.jpg', desc:p[4], extra:p[5] || [], available:true}));
PRODUCTS.push({id:'studio', cat:'studio', name:'Caffè su misura', price:1.3, photo:null, desc:'Creato da te nel Lab: caffè, latte, panna, amaro e tazza a scelta.', extra:[], available:true});
PRODUCTS.push({id:'labbev', cat:'labbev', name:'Bevanda su misura', price:2.5, photo:null, desc:'Creata da te nel Lab: tè, succhi, smoothie o cocktail.', extra:[], available:true});
PRODUCTS.push({id:'labprimo', cat:'labprimi', name:'Primo su misura', price:8, photo:null, desc:'Creato da te nel Lab: pasta, sugo e ingredienti a scelta.', extra:[], available:true});
PRODUCTS.push({id:'labpizza', cat:'labpizza', name:'Pizza su misura', price:6, photo:null, desc:'Creata da te nel Lab: impasto, base, formaggio e farcitura a scelta.', extra:[], available:true});
PRODUCTS.push({id:'labdolce', cat:'labdolci', name:'Dolce su misura', price:4, photo:null, desc:'Creato da te nel Lab: dolce, panna, miele, cioccolato e frutta sopra.', extra:[], available:true});
PRODUCTS.forEach(p => { p.vat = 10; });
/* alcohol is taxed at 22% in Italy */
PRODUCTS.forEach(p => { if (/Spritz|Gin tonic|Cocktail|Birra|vino/.test(p.name)) p.vat = 22; });
/* Demo password hash for customer accounts. NOT secure: a real site checks passwords on a server. */
const hashPw = pw => { let h = 5381; for (const c of String(pw)) h = (h * 33 + c.charCodeAt(0)) >>> 0; return 'h' + h.toString(16); };
