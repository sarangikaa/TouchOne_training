{
/* =====================================================================
   DATA — mirrors the real TouchOne menu (app/seed.py)
   ===================================================================== */
const HOT = [["Babyccino",1.20],["Spiced Chai",3.40],["Matcha",3.50],["Americano",2.60],["Cappuccino",3.10],["Flat White",3.20],["Latte",3.10],["Single Espresso",2.20],["Double Espresso",2.80],["Cortado",2.90],["Single Macchiato",2.60],["Double Macchiato",3.00],["Hot Chocolate",3.30],["Cafe Mocha",3.40],["Cup of Tea",2.20],["Cup of Herbal Tea",2.40]];
const COLD = [["Peach Iced Tea",3.30],["Iced Latte",3.40],["Iced Americano",3.00]];
const FILLINGS = [["Beef Pastrami",4.60],["Brie and Bacon",4.30],["Cheese and Pickle",3.50],["Coronation Chicken",4.10],["Egg",3.20],["Grilled Chicken",4.20],["Ham and Cheese",3.90],["Prawn Marie",4.80],["Smoked Salmon",4.90],["Tuna",3.80]];
const BREAD = [["Brown",0],["Brown Baguette",0.60],["White",0],["White Baguette",0.60],["Wrap",0.30]];
const EXTRAS = [["As on the menu",0],["Butter",0],["Cheese",0.60],["Chilli Jam",0.40],["Cucumber",0.30],["Lettuce",0.20],["Mango Chutney",0.40],["No Butter",0],["No Sauce",0],["Rocket",0.30],["Tomato",0.30]];
const DOPTS = [["Whole Milk",0],["Extra Shot Coffee",0.60],["Skinny Milk",0],["Soy Milk",0.50],["Oat Milk",0.50],["Coconut Milk",0.50],["Decaf",0],["Chocolate",0.40]];
const MILKS = ["Whole Milk","Skinny Milk","Soy Milk","Oat Milk","Coconut Milk"];
const LOCS = ["Garden Room","Terrace Main","Terrace Side"];
const ALLERGENS = ["Celery","Dairy/Milk","Eggs","Fish","Gluten","Lupin","Mustard","Nuts","Peanuts","Sesame","Shellfish","Soya","Sulphites","Wheat"];
const SPOKEN_ALLERGENS = ["Dairy/Milk","Gluten","Nuts","Peanuts","Eggs","Soya","Sesame","Fish"];
const POINTS_PER_POUND = 1, POINT_VALUE = 0.10;
const BASE_MEMBERS = [
  {number:"#1001",name:"Demo Member",phone:"07700900001",points:50},
  {number:"#1002",name:"Ana Petrosyan",phone:"07700900002",points:120},
  {number:"#1003",name:"Omar Haddad",phone:"07700900003",points:260},
  {number:"#1004",name:"Chloé Martin",phone:"07700900004",points:300},
  {number:"#1005",name:"Diego Ruiz",phone:"07700900005",points:35},
];
const NEW_PEOPLE = [["Lucía","Gómez"],["Yusuf","Karim"],["Amélie","Laurent"],["Sam","Taylor"],["Layla","Nasser"],["Mateo","Silva"],["Grace","Okafor"],["Hugo","Bernard"],["Mariam","Aziz"],["Noah","Clarke"]];
const priceOf = (list,name)=>{const r=list.find(x=>x[0]===name);return r?r[1]:0};
const drinkPrice = n => priceOf(HOT,n) || priceOf(COLD,n);
const r2 = n => Math.round(n*100)/100;
const money = n => "£"+(Math.round(n*100)/100).toFixed(2);
const itemTotal = it => it.type==="drink"
  ? r2(drinkPrice(it.name) + it.options.reduce((s,o)=>s+priceOf(DOPTS,o),0))
  : r2(priceOf(FILLINGS,it.filling) + priceOf(BREAD,it.bread) + it.extras.reduce((s,e)=>s+priceOf(EXTRAS,e),0));
const pointsNeeded = total => Math.ceil(Math.round(total*100)/Math.round(POINT_VALUE*100) - 1e-9);
const pointsEarned = total => Math.floor(total*POINTS_PER_POUND + 1e-9);
const digits = s => String(s||"").replace(/\D/g,"");
const norm = s => String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").trim().toLowerCase().replace(/\s+/g," ");
const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtPhone = p => { const d=digits(p); return d.length===11 ? d.slice(0,5)+" "+d.slice(5) : d; };
const rnd = n => Math.floor(Math.random()*n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]} return a; };

/* =====================================================================
   TRANSLATIONS
   ===================================================================== */
const L = {
en:{appTitle:"TouchOne Academy",tagline:"Learn the till by serving customers in a pretend café. Every tap counts.",login:"Log in",newTrainee:"New trainee",whoTraining:"Who's training today?",pin:"4-digit PIN",startTraining:"Start training",createTitle:"Create your trainee profile",yourName:"Your name",choosePin:"Choose a 4-digit PIN",createBtn:"Create and start",noTrainees:"No trainees yet. Create a profile to begin.",errPick:"Tap your name first.",errName:"Enter your name.",errPin:"The PIN must be 4 digits.",errWrongPin:"That PIN doesn't match. Try again.",errTaken:"That name is already taken. Add a surname or initial.",storeShared:"Progress is saved online, so trainees can log in on any device that opens this page.",storeLocal:"Progress is saved on this device.",logout:"Log out",tutorial:"Tutorial",hello:"Hi, {name}!",shiftsTitle:"Your training shifts",mistakesWhere:"Where your mistakes happen",noMistakes:"No mistakes recorded yet. Play a shift to see where you slip up.",leaderboard:"Leaderboard",recent:"Recent shifts",noHistory:"Your finished shifts will show up here.",trainee:"Trainee",stars:"Stars",accuracy:"Accuracy",mistakes:"Mistakes",served:"Customers served",bestScore:"Best score",play:"Play",replay:"Play again",locked:"Finish the shift before to unlock",startNext:"Start shift {n}",allDone:"Play rush hour",rankLabel:"{rank}",rankNext:"{n} more stars to reach {rank}",rankMax:"Top rank reached. Brilliant!",
rank0:"New starter",rank1:"Trainee barista",rank2:"Barista",rank3:"Head barista",rank4:"Café pro",
cat_location:"Location",cat_table:"Table",cat_allergies:"Allergies",cat_member:"Member",cat_items:"Items",cat_payment:"Payment method",cat_pay:"Card / cash / points",
tagCard:"Card",tagCash:"Cash",tagSandwich:"Sandwich",tagAllergy:"Allergies",tagMember:"Member",tagNewMember:"New member",tagPoints:"Points",tagRush:"5 customers",
lv1:"First coffee",lv1d:"One drink, paid by card. A gentle start.",lv2:"Cash and change",lv2d:"Take cash and work out the right change.",lv3:"Sandwich maker",lv3d:"Build sandwiches and log allergies.",lv4:"Loyal regulars",lv4d:"Find members by number, name or phone.",lv5:"Welcome to the club",lv5d:"Sign up new members while taking the order.",lv6:"Points power",lv6d:"Members pay with their points.",lv7:"Not enough points",lv7d:"Spot when points don't cover the bill.",lv8:"Rush hour",lv8d:"Five customers in a row. Anything goes.",
hudCust:"Customer {i} of {n}",score:"Score",patience:"Patience",hint:"Hint",tips:"Tips on/off",sound:"Sound on/off",exit:"Back to shifts",customer:"Customer",
ok1:"Nice!",ok2:"Spot on!",ok3:"Great!",ok4:"Perfect!",
m_location:"Wrong location. The customer said {x}.",m_table:"Wrong table. They're at table {x}.",m_allergyYes:"Listen again: the customer mentioned allergies.",m_allergyNo:"The customer didn't mention any allergies.",m_allergens:"Check the allergies. The customer said: {x}.",m_memberNone:"This customer isn't a member. Tap Skip.",m_memberMissing:"This customer is a member. Search for them first.",m_memberWrong:"That's the wrong member. Look for {x}.",m_memberNew:"This customer wants to join. Tap + New Member.",m_newDetails:"Check the details. It should be {x}.",m_memberExisting:"They're already a member. Search for them instead of creating a new one.",m_notMemberCreate:"This customer didn't ask to become a member.",m_item:"The customer didn't order that.",m_itemsMissing:"Something is missing: {x}.",m_payment:"Wrong payment method. The customer wants to pay by {x}.",m_cash:"Type the cash the customer handed you: {x}.",
pay_Card:"card",pay_Cash:"cash","pay_Member Points":"member points",
h_location:"Tap {x}.",h_table:"Tap table {x}.",h_allergyNone:"No allergies: leave it on No and tap Continue.",h_allergy:"Tap Yes, tick {x}, then Continue.",h_memberNone:"Not a member: tap Skip.",h_memberExisting:"Search for {x} and tap the result, then Continue.",h_memberNew:"Tap + New Member and enter {x}.",h_items:"Still to add: {x}.",h_itemsDone:"Everything is in the basket. Tap Continue to Payment.",h_payment:"Choose {x}.",h_cash:"Type {x} in Amount Received, then Continue.",h_card:"Tap Simulate Payment, then Continue to Review.",h_points:"The points cover it. Tap Continue to Review.",h_review:"Check every line, then tap Place Order.",hintCost:"Hint used (−25 points)",
servedTitle:"Order served!",perfectTitle:"Perfect order!",shiftDone:"Shift complete!",shiftPerfect:"Flawless shift!",resMistakes:"Mistakes",resScore:"Score",resTime:"Time",resHints:"Hints",next:"Next shift",again:"Play again",toHub:"Back to shifts",newBest:"New best score!",
tourNext:"Next",tourBack:"Back",tourSkip:"Skip",tourDone:"Let's go!",
t1h:"Welcome to the café!",t1:"Customers walk up to the counter and tell you their order. Your job: put it into the TouchOne tablet exactly like you would at work.",
t2h:"Listen to the customer",t2:"Everything you need is in the speech bubble: where they sit, what they want, allergies, membership and how they'll pay.",
t3h:"This is the TouchOne app",t3:"It works just like the real one. Go through the 8 steps from Location to Review, then place the order.",
t4h:"Step progress",t4:"These bars show which of the 8 steps you're on. Back buttons let you fix anything.",
t5h:"The basket",t5:"Everything you add shows here with the running total, the table and the member.",
t6h:"Mistakes",t6:"A wrong tap counts as a mistake and the tablet shakes. Fewer mistakes means more stars.",
t7h:"Customer patience",t7:"Be quick! A fuller bar when you finish gives bonus points. Customers never leave, so take your time to get it right.",
t8h:"Need a hand?",t8:"Hint tells you what to do on the step you're on. It costs a few points but no mistake.",
t9h:"Step tips",t9:"This button turns on short notes inside the tablet explaining every button on the step.",
t10h:"Forgot something?",t10:"Tap Tutorial at any time to see this tour again. Have fun!",
tip0:"Location: tap the area where the customer is sitting. You go straight to the next step.",
tip1:"Table: tap the customer's table number (1 to 50).",
tip2:"Allergies: No is selected by default. If the customer has allergies, tap Yes, tick every one they mention, then Continue.",
tip3:"Member: Search finds a member by number, name or phone. + New Member signs up a new customer and gives them a member number. Skip if they're not a member.",
tip4:"Items: tap a drink, choose options like oat milk, then Add to Order. For food, tap Order a Sandwich and pick the filling, bread and extras. Remove takes an item out of the basket.",
tip5:"Payment method: Card, Cash or Member Points. Points only work when a member is selected and has enough points. Otherwise the tile is greyed out.",
tip6:"Pay: for card, tap Simulate Payment. For cash, type what the customer gave you and read the change. For points, check the balance.",
tip7:"Review: check every line. Edit jumps back to fix something. Place Order sends it to the kitchen.",
s_greet:["Hi there!","Hello!","Good morning!","Hey!"],s_seat:"We're at table {t} in the {loc}.",s_order:"Could I get {list}, please?",s_noAllergy:"No allergies.",s_allergy:"Just so you know, I'm allergic to {list}.",s_notMember:"I'm not a member.",s_memNumber:"My member number is {n}.",s_memName:"I'm a member. The name's {name}.",s_memPhone:"I'm a member, you can find me by my phone: {p}.",s_memNew:"I'd love to join your loyalty club! I'm {first} {last} and my phone is {p}.",s_payCard:"I'll pay by card.",s_payCash:"I'll pay cash. Here's {x}.",s_payCashExact:"I'll pay cash, I have exactly {x}.",s_payPoints:"Can I pay with my points?",s_ptsOrCard:"I'd like to use my points. If I don't have enough, I'll pay by card.",s_ptsOrCash:"I'd like to use my points. If I don't have enough, here's {x} in cash.",
and:" and ",drinkA:"{a} {n}",drinkWith:"{d} with {o}",sandwich:"a {f} sandwich on {b}",sandwichWith:"{s}, with {e}",
alg:{}},
es:{appTitle:"TouchOne Academy",tagline:"Aprende a usar la caja atendiendo clientes en un café de práctica. Cada toque cuenta.",login:"Entrar",newTrainee:"Nuevo aprendiz",whoTraining:"¿Quién entrena hoy?",pin:"PIN de 4 cifras",startTraining:"Empezar a entrenar",createTitle:"Crea tu perfil de aprendiz",yourName:"Tu nombre",choosePin:"Elige un PIN de 4 cifras",createBtn:"Crear y empezar",noTrainees:"Aún no hay aprendices. Crea un perfil para empezar.",errPick:"Primero toca tu nombre.",errName:"Escribe tu nombre.",errPin:"El PIN debe tener 4 cifras.",errWrongPin:"Ese PIN no coincide. Inténtalo de nuevo.",errTaken:"Ese nombre ya existe. Añade un apellido o inicial.",storeShared:"El progreso se guarda en línea: los aprendices pueden entrar desde cualquier dispositivo que abra esta página.",storeLocal:"El progreso se guarda en este dispositivo.",logout:"Salir",tutorial:"Tutorial",hello:"¡Hola, {name}!",shiftsTitle:"Tus turnos de práctica",mistakesWhere:"Dónde cometes errores",noMistakes:"Aún no hay errores. Juega un turno para ver dónde fallas.",leaderboard:"Clasificación",recent:"Turnos recientes",noHistory:"Tus turnos terminados aparecerán aquí.",trainee:"Aprendiz",stars:"Estrellas",accuracy:"Precisión",mistakes:"Errores",served:"Clientes atendidos",bestScore:"Mejor puntuación",play:"Jugar",replay:"Repetir",locked:"Termina el turno anterior para desbloquear",startNext:"Empezar turno {n}",allDone:"Jugar hora punta",rankLabel:"{rank}",rankNext:"Faltan {n} estrellas para {rank}",rankMax:"¡Has llegado al rango máximo!",
rank0:"Recién llegado",rank1:"Barista en prácticas",rank2:"Barista",rank3:"Jefe de barra",rank4:"Profesional del café",
cat_location:"Ubicación",cat_table:"Mesa",cat_allergies:"Alergias",cat_member:"Socio",cat_items:"Productos",cat_payment:"Forma de pago",cat_pay:"Tarjeta / efectivo / puntos",
tagCard:"Tarjeta",tagCash:"Efectivo",tagSandwich:"Sándwich",tagAllergy:"Alergias",tagMember:"Socio",tagNewMember:"Nuevo socio",tagPoints:"Puntos",tagRush:"5 clientes",
lv1:"Primer café",lv1d:"Una bebida, pago con tarjeta. Un comienzo suave.",lv2:"Efectivo y cambio",lv2d:"Cobra en efectivo y calcula el cambio correcto.",lv3:"Maestro del sándwich",lv3d:"Prepara sándwiches y registra alergias.",lv4:"Clientes fieles",lv4d:"Busca socios por número, nombre o teléfono.",lv5:"Bienvenido al club",lv5d:"Da de alta nuevos socios mientras tomas el pedido.",lv6:"El poder de los puntos",lv6d:"Los socios pagan con sus puntos.",lv7:"Puntos insuficientes",lv7d:"Detecta cuándo los puntos no alcanzan.",lv8:"Hora punta",lv8d:"Cinco clientes seguidos. De todo.",
hudCust:"Cliente {i} de {n}",score:"Puntos",patience:"Paciencia",hint:"Pista",tips:"Consejos sí/no",sound:"Sonido sí/no",exit:"Volver a los turnos",customer:"Cliente",
ok1:"¡Bien!",ok2:"¡Exacto!",ok3:"¡Genial!",ok4:"¡Perfecto!",
m_location:"Ubicación incorrecta. El cliente dijo {x}.",m_table:"Mesa incorrecta. Están en la mesa {x}.",m_allergyYes:"Vuelve a escuchar: el cliente mencionó alergias.",m_allergyNo:"El cliente no mencionó alergias.",m_allergens:"Revisa las alergias. El cliente dijo: {x}.",m_memberNone:"Este cliente no es socio. Toca Skip.",m_memberMissing:"Este cliente es socio. Búscalo primero.",m_memberWrong:"Socio equivocado. Busca a {x}.",m_memberNew:"Este cliente quiere hacerse socio. Toca + New Member.",m_newDetails:"Revisa los datos. Deberían ser {x}.",m_memberExisting:"Ya es socio. Búscalo en lugar de crear uno nuevo.",m_notMemberCreate:"Este cliente no pidió hacerse socio.",m_item:"El cliente no pidió eso.",m_itemsMissing:"Falta algo: {x}.",m_payment:"Forma de pago incorrecta. El cliente quiere pagar con {x}.",m_cash:"Escribe el efectivo que te dio el cliente: {x}.",
pay_Card:"tarjeta",pay_Cash:"efectivo","pay_Member Points":"puntos de socio",
h_location:"Toca {x}.",h_table:"Toca la mesa {x}.",h_allergyNone:"Sin alergias: deja No y toca Continue.",h_allergy:"Toca Yes, marca {x} y luego Continue.",h_memberNone:"No es socio: toca Skip.",h_memberExisting:"Busca {x}, toca el resultado y luego Continue.",h_memberNew:"Toca + New Member y escribe {x}.",h_items:"Falta añadir: {x}.",h_itemsDone:"Todo está en la cesta. Toca Continue to Payment.",h_payment:"Elige {x}.",h_cash:"Escribe {x} en Amount Received y toca Continue.",h_card:"Toca Simulate Payment y luego Continue to Review.",h_points:"Los puntos alcanzan. Toca Continue to Review.",h_review:"Revisa cada línea y toca Place Order.",hintCost:"Pista usada (−25 puntos)",
servedTitle:"¡Pedido servido!",perfectTitle:"¡Pedido perfecto!",shiftDone:"¡Turno completado!",shiftPerfect:"¡Turno impecable!",resMistakes:"Errores",resScore:"Puntos",resTime:"Tiempo",resHints:"Pistas",next:"Siguiente turno",again:"Repetir",toHub:"Volver a los turnos",newBest:"¡Nuevo récord!",
tourNext:"Siguiente",tourBack:"Atrás",tourSkip:"Saltar",tourDone:"¡Vamos!",
t1h:"¡Bienvenido al café!",t1:"Los clientes se acercan al mostrador y te dicen su pedido. Tu trabajo: introducirlo en la tablet TouchOne igual que en el trabajo.",
t2h:"Escucha al cliente",t2:"Todo lo que necesitas está en el bocadillo: dónde se sienta, qué quiere, alergias, si es socio y cómo pagará.",
t3h:"Esta es la app TouchOne",t3:"Funciona igual que la real. Sigue los 8 pasos de Location a Review y luego envía el pedido.",
t4h:"Progreso de los pasos",t4:"Estas barras muestran en cuál de los 8 pasos estás. Los botones Back te dejan corregir cualquier cosa.",
t5h:"La cesta",t5:"Todo lo que añades aparece aquí con el total, la mesa y el socio.",
t6h:"Errores",t6:"Un toque incorrecto cuenta como error y la tablet tiembla. Menos errores, más estrellas.",
t7h:"Paciencia del cliente",t7:"¡Sé rápido! Cuanto más llena esté la barra al terminar, más puntos extra. Los clientes nunca se van: tómate tu tiempo para hacerlo bien.",
t8h:"¿Necesitas ayuda?",t8:"Pista te dice qué hacer en el paso actual. Cuesta unos puntos, pero no cuenta como error.",
t9h:"Consejos de cada paso",t9:"Este botón activa notas cortas dentro de la tablet que explican cada botón del paso.",
t10h:"¿Se te olvidó algo?",t10:"Toca Tutorial cuando quieras para ver esta guía otra vez. ¡Diviértete!",
tip0:"Location (ubicación): toca la zona donde se sienta el cliente. Pasas directamente al siguiente paso.",
tip1:"Table (mesa): toca el número de mesa del cliente (1 a 50).",
tip2:"Allergies (alergias): No está marcado por defecto. Si el cliente tiene alergias, toca Yes, marca todas las que diga y luego Continue.",
tip3:"Member (socio): la búsqueda encuentra socios por número, nombre o teléfono. + New Member da de alta a un cliente nuevo y le asigna número. Toca Skip si no es socio.",
tip4:"Items (productos): toca una bebida, elige opciones como leche de avena y pulsa Add to Order. Para comida, toca Order a Sandwich y elige relleno, pan y extras. Remove quita un producto de la cesta.",
tip5:"Payment Method (forma de pago): Card (tarjeta), Cash (efectivo) o Member Points (puntos). Los puntos solo funcionan con un socio seleccionado que tenga suficientes; si no, el botón sale gris.",
tip6:"Pay (cobro): con tarjeta, toca Simulate Payment. En efectivo, escribe lo que te dio el cliente y mira el cambio. Con puntos, revisa el saldo.",
tip7:"Review (revisión): revisa cada línea. Edit vuelve atrás para corregir. Place Order envía el pedido a cocina.",
s_greet:["¡Hola!","¡Buenas!","¡Buenos días!"],s_seat:"Estamos en la mesa {t}, en {loc}.",s_order:"¿Me pones {list}, por favor?",s_noAllergy:"No tengo alergias.",s_allergy:"Para que lo sepas, tengo alergia a: {list}.",s_notMember:"No soy socio.",s_memNumber:"Mi número de socio es {n}.",s_memName:"Soy socio, me llamo {name}.",s_memPhone:"Soy socio, búscame por mi teléfono: {p}.",s_memNew:"¡Me gustaría hacerme socio! Soy {first} {last} y mi teléfono es {p}.",s_payCard:"Pago con tarjeta.",s_payCash:"Pago en efectivo. Aquí tienes {x}.",s_payCashExact:"Pago en efectivo, tengo justo {x}.",s_payPoints:"¿Puedo pagar con mis puntos?",s_ptsOrCard:"Quiero usar mis puntos. Si no tengo suficientes, pago con tarjeta.",s_ptsOrCash:"Quiero usar mis puntos. Si no tengo suficientes, aquí tienes {x} en efectivo.",
and:" y ",drinkA:"un {n}",drinkWith:"{d} con {o}",sandwich:"un sándwich de {f} con pan {b}",sandwichWith:"{s}, con {e}",
alg:{"Dairy/Milk":"lácteos","Gluten":"gluten","Nuts":"frutos secos","Peanuts":"cacahuetes","Eggs":"huevo","Soya":"soja","Sesame":"sésamo","Fish":"pescado"}},
ar:{appTitle:"أكاديمية TouchOne",tagline:"تعلّم استخدام نظام الطلبات بخدمة الزبائن في مقهى تدريبي. كل لمسة مهمة.",login:"تسجيل الدخول",newTrainee:"متدرب جديد",whoTraining:"من سيتدرب اليوم؟",pin:"رمز من 4 أرقام",startTraining:"ابدأ التدريب",createTitle:"أنشئ ملفك كمتدرب",yourName:"اسمك",choosePin:"اختر رمزاً من 4 أرقام",createBtn:"أنشئ وابدأ",noTrainees:"لا يوجد متدربون بعد. أنشئ ملفاً للبدء.",errPick:"اضغط على اسمك أولاً.",errName:"اكتب اسمك.",errPin:"يجب أن يتكون الرمز من 4 أرقام.",errWrongPin:"الرمز غير صحيح. حاول مرة أخرى.",errTaken:"هذا الاسم مستخدم. أضف اسم العائلة أو حرفاً.",storeShared:"يُحفظ التقدم على الإنترنت، فيمكن للمتدربين الدخول من أي جهاز يفتح هذه الصفحة.",storeLocal:"يُحفظ التقدم على هذا الجهاز.",logout:"خروج",tutorial:"الشرح",hello:"أهلاً، {name}!",shiftsTitle:"مناوبات التدريب",mistakesWhere:"أين تقع أخطاؤك",noMistakes:"لا توجد أخطاء بعد. العب مناوبة لترى أين تخطئ.",leaderboard:"لوحة المتصدرين",recent:"آخر المناوبات",noHistory:"ستظهر مناوباتك المكتملة هنا.",trainee:"المتدرب",stars:"النجوم",accuracy:"الدقة",mistakes:"الأخطاء",served:"زبائن تمت خدمتهم",bestScore:"أفضل نتيجة",play:"العب",replay:"العب مجدداً",locked:"أكمل المناوبة السابقة لفتحها",startNext:"ابدأ المناوبة {n}",allDone:"العب ساعة الذروة",rankLabel:"{rank}",rankNext:"تحتاج {n} نجوم أخرى لتصبح {rank}",rankMax:"وصلت إلى أعلى رتبة. رائع!",
rank0:"مبتدئ",rank1:"باريستا متدرب",rank2:"باريستا",rank3:"رئيس الباريستا",rank4:"محترف المقهى",
cat_location:"المكان",cat_table:"الطاولة",cat_allergies:"الحساسية",cat_member:"العضوية",cat_items:"الأصناف",cat_payment:"طريقة الدفع",cat_pay:"بطاقة / نقد / نقاط",
tagCard:"بطاقة",tagCash:"نقد",tagSandwich:"ساندويتش",tagAllergy:"حساسية",tagMember:"عضو",tagNewMember:"عضو جديد",tagPoints:"نقاط",tagRush:"5 زبائن",
lv1:"القهوة الأولى",lv1d:"مشروب واحد يُدفع بالبطاقة. بداية سهلة.",lv2:"النقد والباقي",lv2d:"استلم النقد واحسب الباقي الصحيح.",lv3:"صانع الساندويتشات",lv3d:"حضّر الساندويتشات وسجّل الحساسية.",lv4:"الزبائن الدائمون",lv4d:"ابحث عن الأعضاء بالرقم أو الاسم أو الهاتف.",lv5:"أهلاً بك في النادي",lv5d:"سجّل أعضاء جدداً أثناء أخذ الطلب.",lv6:"قوة النقاط",lv6d:"الأعضاء يدفعون بنقاطهم.",lv7:"نقاط غير كافية",lv7d:"انتبه عندما لا تكفي النقاط للفاتورة.",lv8:"ساعة الذروة",lv8d:"خمسة زبائن متتاليين. كل شيء ممكن.",
hudCust:"الزبون {i} من {n}",score:"النقاط",patience:"الصبر",hint:"تلميح",tips:"إظهار/إخفاء النصائح",sound:"تشغيل/إيقاف الصوت",exit:"العودة إلى المناوبات",customer:"الزبون",
ok1:"أحسنت!",ok2:"تماماً!",ok3:"رائع!",ok4:"ممتاز!",
m_location:"المكان خطأ. قال الزبون {x}.",m_table:"الطاولة خطأ. الزبون على الطاولة {x}.",m_allergyYes:"استمع مجدداً: ذكر الزبون حساسية.",m_allergyNo:"لم يذكر الزبون أي حساسية.",m_allergens:"راجع الحساسية. قال الزبون: {x}.",m_memberNone:"هذا الزبون ليس عضواً. اضغط Skip.",m_memberMissing:"هذا الزبون عضو. ابحث عنه أولاً.",m_memberWrong:"عضو خطأ. ابحث عن {x}.",m_memberNew:"هذا الزبون يريد الانضمام. اضغط + New Member.",m_newDetails:"راجع البيانات. يجب أن تكون {x}.",m_memberExisting:"هو عضو بالفعل. ابحث عنه بدلاً من إنشاء عضو جديد.",m_notMemberCreate:"لم يطلب هذا الزبون أن يصبح عضواً.",m_item:"الزبون لم يطلب هذا.",m_itemsMissing:"هناك شيء ناقص: {x}.",m_payment:"طريقة الدفع خطأ. يريد الزبون الدفع {x}.",m_cash:"اكتب المبلغ الذي أعطاك إياه الزبون: {x}.",
pay_Card:"بالبطاقة",pay_Cash:"نقداً","pay_Member Points":"بنقاط العضوية",
h_location:"اضغط {x}.",h_table:"اضغط الطاولة {x}.",h_allergyNone:"لا حساسية: اترك No واضغط Continue.",h_allergy:"اضغط Yes، واختر {x}، ثم Continue.",h_memberNone:"ليس عضواً: اضغط Skip.",h_memberExisting:"ابحث عن {x} واضغط النتيجة، ثم Continue.",h_memberNew:"اضغط + New Member واكتب {x}.",h_items:"ما زال ينقص: {x}.",h_itemsDone:"كل شيء في السلة. اضغط Continue to Payment.",h_payment:"اختر {x}.",h_cash:"اكتب {x} في Amount Received ثم Continue.",h_card:"اضغط Simulate Payment ثم Continue to Review.",h_points:"النقاط تكفي. اضغط Continue to Review.",h_review:"راجع كل سطر ثم اضغط Place Order.",hintCost:"تم استخدام تلميح (−25 نقطة)",
servedTitle:"تم تقديم الطلب!",perfectTitle:"طلب مثالي!",shiftDone:"انتهت المناوبة!",shiftPerfect:"مناوبة بلا أخطاء!",resMistakes:"الأخطاء",resScore:"النقاط",resTime:"الوقت",resHints:"التلميحات",next:"المناوبة التالية",again:"العب مجدداً",toHub:"العودة إلى المناوبات",newBest:"رقم قياسي جديد!",
tourNext:"التالي",tourBack:"السابق",tourSkip:"تخطَّ",tourDone:"لنبدأ!",
t1h:"أهلاً بك في المقهى!",t1:"يأتي الزبائن إلى الكاونتر ويخبرونك بطلبهم. مهمتك: إدخاله في جهاز TouchOne تماماً كما في العمل.",
t2h:"استمع إلى الزبون",t2:"كل ما تحتاجه في فقاعة الكلام: أين يجلس، ماذا يريد، الحساسية، العضوية وطريقة الدفع.",
t3h:"هذا تطبيق TouchOne",t3:"يعمل مثل التطبيق الحقيقي تماماً. اتبع الخطوات الثماني من Location إلى Review ثم أرسل الطلب.",
t4h:"تقدّم الخطوات",t4:"تُظهر هذه الأشرطة في أي خطوة من الثماني أنت. أزرار Back تتيح لك تصحيح أي شيء.",
t5h:"السلة",t5:"يظهر هنا كل ما تضيفه مع المجموع والطاولة والعضو.",
t6h:"الأخطاء",t6:"اللمسة الخاطئة تُحسب خطأً ويهتز الجهاز. أخطاء أقل تعني نجوماً أكثر.",
t7h:"صبر الزبون",t7:"كن سريعاً! كلما كان الشريط ممتلئاً عند الانتهاء حصلت على نقاط إضافية. الزبائن لا يغادرون، فخذ وقتك لتتقن العمل.",
t8h:"تحتاج مساعدة؟",t8:"التلميح يخبرك ماذا تفعل في الخطوة الحالية. يكلّف بعض النقاط لكنه لا يُحسب خطأً.",
t9h:"نصائح الخطوات",t9:"هذا الزر يُظهر ملاحظات قصيرة داخل الجهاز تشرح كل زر في الخطوة.",
t10h:"نسيت شيئاً؟",t10:"اضغط الشرح في أي وقت لرؤية هذه الجولة مجدداً. استمتع!",
tip0:"Location (المكان): اضغط على المنطقة التي يجلس فيها الزبون. ستنتقل مباشرة إلى الخطوة التالية.",
tip1:"Table (الطاولة): اضغط رقم طاولة الزبون (من 1 إلى 50).",
tip2:"Allergies (الحساسية): الخيار No محدد تلقائياً. إذا كان لدى الزبون حساسية اضغط Yes واختر كل ما يذكره ثم Continue.",
tip3:"Member (العضوية): البحث يجد العضو بالرقم أو الاسم أو الهاتف. + New Member يسجّل زبوناً جديداً ويعطيه رقم عضوية. اضغط Skip إن لم يكن عضواً.",
tip4:"Items (الأصناف): اضغط مشروباً، واختر إضافات مثل حليب الشوفان، ثم Add to Order. للطعام اضغط Order a Sandwich واختر الحشوة والخبز والإضافات. Remove يحذف صنفاً من السلة.",
tip5:"Payment Method (طريقة الدفع): Card (بطاقة) أو Cash (نقد) أو Member Points (نقاط). النقاط تعمل فقط مع عضو محدد لديه نقاط كافية، وإلا يظهر الزر باهتاً.",
tip6:"Pay (الدفع): للبطاقة اضغط Simulate Payment. للنقد اكتب المبلغ الذي أعطاك إياه الزبون واقرأ الباقي. للنقاط راجع الرصيد.",
tip7:"Review (المراجعة): راجع كل سطر. Edit يعيدك لتصحيح شيء. Place Order يرسل الطلب إلى المطبخ.",
s_greet:["مرحباً!","السلام عليكم!","صباح الخير!"],s_seat:"نحن على الطاولة {t} في {loc}.",s_order:"أريد {list} من فضلك.",s_noAllergy:"لا توجد لدي حساسية.",s_allergy:"للعلم، لدي حساسية من: {list}.",s_notMember:"لست عضواً.",s_memNumber:"رقم عضويتي {n}.",s_memName:"أنا عضو، اسمي {name}.",s_memPhone:"أنا عضو، ابحث عني برقم هاتفي: {p}.",s_memNew:"أود الانضمام إلى نادي الولاء! اسمي {first} {last} ورقم هاتفي {p}.",s_payCard:"سأدفع بالبطاقة.",s_payCash:"سأدفع نقداً، تفضل {x}.",s_payCashExact:"سأدفع نقداً، معي {x} بالضبط.",s_payPoints:"هل يمكنني الدفع بنقاطي؟",s_ptsOrCard:"أريد استخدام نقاطي، وإذا لم تكفِ سأدفع بالبطاقة.",s_ptsOrCash:"أريد استخدام نقاطي، وإذا لم تكفِ تفضل {x} نقداً.",
and:" و",drinkA:"{n}",drinkWith:"{d} مع {o}",sandwich:"ساندويتش {f} بخبز {b}",sandwichWith:"{s}، مع {e}",
alg:{"Dairy/Milk":"الحليب ومشتقاته","Gluten":"الغلوتين","Nuts":"المكسرات","Peanuts":"الفول السوداني","Eggs":"البيض","Soya":"الصويا","Sesame":"السمسم","Fish":"السمك"}},
fr:{appTitle:"TouchOne Academy",tagline:"Apprenez la caisse en servant des clients dans un café d'entraînement. Chaque geste compte.",login:"Connexion",newTrainee:"Nouveau stagiaire",whoTraining:"Qui s'entraîne aujourd'hui ?",pin:"Code à 4 chiffres",startTraining:"Commencer l'entraînement",createTitle:"Créez votre profil de stagiaire",yourName:"Votre prénom",choosePin:"Choisissez un code à 4 chiffres",createBtn:"Créer et commencer",noTrainees:"Aucun stagiaire pour l'instant. Créez un profil pour commencer.",errPick:"Touchez d'abord votre nom.",errName:"Entrez votre prénom.",errPin:"Le code doit comporter 4 chiffres.",errWrongPin:"Ce code ne correspond pas. Réessayez.",errTaken:"Ce nom est déjà pris. Ajoutez un nom ou une initiale.",storeShared:"La progression est enregistrée en ligne : les stagiaires peuvent se connecter depuis n'importe quel appareil qui ouvre cette page.",storeLocal:"La progression est enregistrée sur cet appareil.",logout:"Déconnexion",tutorial:"Tutoriel",hello:"Bonjour, {name} !",shiftsTitle:"Vos services d'entraînement",mistakesWhere:"Où vous faites des erreurs",noMistakes:"Aucune erreur pour l'instant. Jouez un service pour voir où vous coincez.",leaderboard:"Classement",recent:"Services récents",noHistory:"Vos services terminés apparaîtront ici.",trainee:"Stagiaire",stars:"Étoiles",accuracy:"Précision",mistakes:"Erreurs",served:"Clients servis",bestScore:"Meilleur score",play:"Jouer",replay:"Rejouer",locked:"Terminez le service précédent pour débloquer",startNext:"Commencer le service {n}",allDone:"Jouer le coup de feu",rankLabel:"{rank}",rankNext:"Encore {n} étoiles pour devenir {rank}",rankMax:"Rang maximum atteint. Bravo !",
rank0:"Débutant",rank1:"Barista stagiaire",rank2:"Barista",rank3:"Chef barista",rank4:"Pro du café",
cat_location:"Emplacement",cat_table:"Table",cat_allergies:"Allergies",cat_member:"Membre",cat_items:"Articles",cat_payment:"Mode de paiement",cat_pay:"Carte / espèces / points",
tagCard:"Carte",tagCash:"Espèces",tagSandwich:"Sandwich",tagAllergy:"Allergies",tagMember:"Membre",tagNewMember:"Nouveau membre",tagPoints:"Points",tagRush:"5 clients",
lv1:"Premier café",lv1d:"Une boisson, payée par carte. Un début en douceur.",lv2:"Espèces et monnaie",lv2d:"Encaissez en espèces et rendez la bonne monnaie.",lv3:"Roi du sandwich",lv3d:"Composez des sandwichs et notez les allergies.",lv4:"Habitués fidèles",lv4d:"Trouvez les membres par numéro, nom ou téléphone.",lv5:"Bienvenue au club",lv5d:"Inscrivez de nouveaux membres pendant la commande.",lv6:"Le pouvoir des points",lv6d:"Les membres paient avec leurs points.",lv7:"Pas assez de points",lv7d:"Repérez quand les points ne suffisent pas.",lv8:"Coup de feu",lv8d:"Cinq clients d'affilée. Tout peut arriver.",
hudCust:"Client {i} sur {n}",score:"Score",patience:"Patience",hint:"Indice",tips:"Conseils oui/non",sound:"Son oui/non",exit:"Retour aux services",customer:"Client",
ok1:"Bien !",ok2:"Exact !",ok3:"Super !",ok4:"Parfait !",
m_location:"Mauvais emplacement. Le client a dit {x}.",m_table:"Mauvaise table. Ils sont à la table {x}.",m_allergyYes:"Réécoutez : le client a parlé d'allergies.",m_allergyNo:"Le client n'a mentionné aucune allergie.",m_allergens:"Vérifiez les allergies. Le client a dit : {x}.",m_memberNone:"Ce client n'est pas membre. Touchez Skip.",m_memberMissing:"Ce client est membre. Cherchez-le d'abord.",m_memberWrong:"Mauvais membre. Cherchez {x}.",m_memberNew:"Ce client veut s'inscrire. Touchez + New Member.",m_newDetails:"Vérifiez les informations. Il faut {x}.",m_memberExisting:"Il est déjà membre. Cherchez-le au lieu d'en créer un nouveau.",m_notMemberCreate:"Ce client n'a pas demandé à devenir membre.",m_item:"Le client n'a pas commandé ça.",m_itemsMissing:"Il manque quelque chose : {x}.",m_payment:"Mauvais mode de paiement. Le client veut payer {x}.",m_cash:"Saisissez l'argent que le client vous a donné : {x}.",
pay_Card:"par carte",pay_Cash:"en espèces","pay_Member Points":"avec ses points",
h_location:"Touchez {x}.",h_table:"Touchez la table {x}.",h_allergyNone:"Pas d'allergie : laissez No et touchez Continue.",h_allergy:"Touchez Yes, cochez {x}, puis Continue.",h_memberNone:"Pas membre : touchez Skip.",h_memberExisting:"Cherchez {x}, touchez le résultat, puis Continue.",h_memberNew:"Touchez + New Member et saisissez {x}.",h_items:"Reste à ajouter : {x}.",h_itemsDone:"Tout est dans le panier. Touchez Continue to Payment.",h_payment:"Choisissez {x}.",h_cash:"Saisissez {x} dans Amount Received, puis Continue.",h_card:"Touchez Simulate Payment, puis Continue to Review.",h_points:"Les points suffisent. Touchez Continue to Review.",h_review:"Vérifiez chaque ligne, puis touchez Place Order.",hintCost:"Indice utilisé (−25 points)",
servedTitle:"Commande servie !",perfectTitle:"Commande parfaite !",shiftDone:"Service terminé !",shiftPerfect:"Service sans faute !",resMistakes:"Erreurs",resScore:"Score",resTime:"Temps",resHints:"Indices",next:"Service suivant",again:"Rejouer",toHub:"Retour aux services",newBest:"Nouveau record !",
tourNext:"Suivant",tourBack:"Retour",tourSkip:"Passer",tourDone:"C'est parti !",
t1h:"Bienvenue au café !",t1:"Les clients viennent au comptoir et vous donnent leur commande. Votre mission : la saisir sur la tablette TouchOne comme au travail.",
t2h:"Écoutez le client",t2:"Tout est dans la bulle : où il est assis, ce qu'il veut, ses allergies, s'il est membre et comment il paie.",
t3h:"Voici l'application TouchOne",t3:"Elle fonctionne comme la vraie. Suivez les 8 étapes de Location à Review, puis validez la commande.",
t4h:"Progression",t4:"Ces barres indiquent à quelle étape vous êtes sur 8. Les boutons Back permettent de corriger.",
t5h:"Le panier",t5:"Tout ce que vous ajoutez apparaît ici avec le total, la table et le membre.",
t6h:"Erreurs",t6:"Un mauvais geste compte comme une erreur et la tablette tremble. Moins d'erreurs, plus d'étoiles.",
t7h:"Patience du client",t7:"Soyez rapide ! Plus la barre est pleine à la fin, plus vous gagnez de bonus. Les clients ne partent jamais : prenez le temps de bien faire.",
t8h:"Besoin d'aide ?",t8:"Indice vous dit quoi faire à l'étape en cours. Il coûte quelques points mais ne compte pas comme une erreur.",
t9h:"Conseils d'étape",t9:"Ce bouton affiche de courtes notes dans la tablette qui expliquent chaque bouton de l'étape.",
t10h:"Un oubli ?",t10:"Touchez Tutoriel à tout moment pour revoir cette visite. Amusez-vous bien !",
tip0:"Location (emplacement) : touchez la zone où le client est assis. Vous passez directement à l'étape suivante.",
tip1:"Table : touchez le numéro de table du client (1 à 50).",
tip2:"Allergies : No est sélectionné par défaut. Si le client a des allergies, touchez Yes, cochez toutes celles qu'il cite, puis Continue.",
tip3:"Member (membre) : la recherche trouve un membre par numéro, nom ou téléphone. + New Member inscrit un nouveau client et lui donne un numéro. Skip s'il n'est pas membre.",
tip4:"Items (articles) : touchez une boisson, choisissez des options comme le lait d'avoine, puis Add to Order. Pour manger, touchez Order a Sandwich et choisissez garniture, pain et extras. Remove retire un article du panier.",
tip5:"Payment Method (paiement) : Card (carte), Cash (espèces) ou Member Points (points). Les points ne marchent qu'avec un membre sélectionné qui en a assez ; sinon le bouton est grisé.",
tip6:"Pay (encaissement) : par carte, touchez Simulate Payment. En espèces, saisissez ce que le client vous a donné et lisez la monnaie. En points, vérifiez le solde.",
tip7:"Review (vérification) : vérifiez chaque ligne. Edit revient en arrière pour corriger. Place Order envoie la commande en cuisine.",
s_greet:["Bonjour !","Salut !","Bonjour à vous !"],s_seat:"Nous sommes à la table {t}, {loc}.",s_order:"Je voudrais {list}, s'il vous plaît.",s_noAllergy:"Pas d'allergies.",s_allergy:"Attention, je suis allergique : {list}.",s_notMember:"Je ne suis pas membre.",s_memNumber:"Mon numéro de membre est {n}.",s_memName:"Je suis membre, je m'appelle {name}.",s_memPhone:"Je suis membre, cherchez mon téléphone : {p}.",s_memNew:"J'aimerais rejoindre le club fidélité ! Je suis {first} {last} et mon téléphone est le {p}.",s_payCard:"Je paie par carte.",s_payCash:"Je paie en espèces. Voici {x}.",s_payCashExact:"Je paie en espèces, j'ai exactement {x}.",s_payPoints:"Je peux payer avec mes points ?",s_ptsOrCard:"J'aimerais utiliser mes points. S'il n'y en a pas assez, je paierai par carte.",s_ptsOrCash:"J'aimerais utiliser mes points. S'il n'y en a pas assez, voici {x} en espèces.",
and:" et ",drinkA:"un {n}",drinkWith:"{d} avec {o}",sandwich:"un sandwich {f} sur {b}",sandwichWith:"{s}, avec {e}",
alg:{"Dairy/Milk":"lait","Gluten":"gluten","Nuts":"fruits à coque","Peanuts":"arachides","Eggs":"œufs","Soya":"soja","Sesame":"sésame","Fish":"poisson"}}
};
const LANGS = [["en","English"],["es","Español"],["ar","العربية"],["fr","Français"]];
const RANKS = [0,4,10,16,22];

/* =====================================================================
   STATE + STORAGE
   ===================================================================== */
const LSK = "touchone-academy-v1";
let local = {profiles:{},lang:"en",sound:true,lastId:null};
try { const raw = localStorage.getItem(LSK); if (raw) local = Object.assign(local, JSON.parse(raw)); } catch(e) {}
const saveLocal = () => { try { localStorage.setItem(LSK, JSON.stringify(local)); } catch(e) {} };
const S = { lang: local.lang||"en", sound: local.sound!==false, me:null, db:null, selectedLoginId:null, game:null, tour:null };
const t = (k, v) => { let s = (L[S.lang] && L[S.lang][k]); if (s==null) s = L.en[k]; if (s==null) return k; if (typeof s!=="string") return s; return v ? s.replace(/\{(\w+)\}/g,(m,x)=> v[x]!=null ? v[x] : m) : s; };
const profiles = () => local.profiles;

function blankProfile(name, pinHash){
  return {id:"tr-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7), name, pinHash, created:Date.now(), updated:Date.now(),
    tutorialDone:false, tipsOn:true, levels:{}, stats:{served:0,mistakes:0,correct:0,hints:0,shifts:0,best:0},
    cats:{location:0,table:0,allergies:0,member:0,items:0,payment:0,pay:0}, history:[]};
}
async function hashPin(pin){
  try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("touchone:"+pin)); return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,"0")).join(""); }
  catch(e){ let h=0; for (const c of "touchone:"+pin) h=(h*31+c.charCodeAt(0))|0; return "x"+h; }
}
function cleanProfile(p){
  if (!p || typeof p!=="object" || typeof p.name!=="string" || typeof p.id!=="string") return null;
  const b = blankProfile(p.name, p.pinHash);
  return Object.assign(b, p, {stats:Object.assign(b.stats,p.stats||{}), cats:Object.assign(b.cats,p.cats||{}), levels:p.levels||{}, history:Array.isArray(p.history)?p.history.slice(0,15):[]});
}
async function saveProfile(p){
  p.updated = Date.now();
  local.profiles[p.id] = p; saveLocal();
  if (S.db) { try { await S.db.collection("trainees").doc(p.id).set(JSON.parse(JSON.stringify(p))); } catch(e) {} }
}
async function connectDb(){
  try {
    if (!window.claude || typeof window.claude.use!=="function") return;
    const db = await window.claude.use("db");
    if (!db) return;
    const snap = await db.collection("trainees").get();
    S.db = db;
    snap.docs.forEach(d => { const p = cleanProfile(d.data()); if (!p) return; const mine = local.profiles[p.id]; if (!mine || (p.updated||0) > (mine.updated||0)) local.profiles[p.id] = p; });
    // push profiles that only exist locally
    for (const p of Object.values(local.profiles)) { if (!snap.docs.some(d=>d.id===p.id)) { try { await db.collection("trainees").doc(p.id).set(JSON.parse(JSON.stringify(p))); } catch(e){} } }
    saveLocal();
    if (!$("#scrLogin").classList.contains("hidden")) renderLogin();
    else if (!$("#scrHub").classList.contains("hidden") && S.me) { S.me = local.profiles[S.me.id] || S.me; renderHub(); }
  } catch(e) {}
  renderStorageNote();
}

/* =====================================================================
   HELPERS: DOM, sound, icons, feedback
   ===================================================================== */
const $ = s => document.querySelector(s);
const show = id => ["#scrLogin","#scrHub","#scrGame"].forEach(x => $(x).classList.toggle("hidden", x!==id));
const ICON = {
  cup:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3c0 1.5 1.5 1.5 1.5 3M12 3c0 1.5 1.5 1.5 1.5 3"/></svg>',
  star:(on)=>`<svg viewBox="0 0 24 24" class="${on?'on':''}"><path d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.3l-5.8 3.1 1.2-6.5L2.6 9.4l6.5-.8z" fill="${on?'#ffbd2e':'none'}" stroke="${on?'#e09a00':'currentColor'}" stroke-width="1.6" stroke-linejoin="round" opacity="${on?1:.35}"/></svg>`,
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#ffbd2e" stroke="#e09a00" stroke-width="2"/><path d="M12 7v10M9.5 9.5h4a1.8 1.8 0 0 1 0 3.5h-3a1.8 1.8 0 0 0 0 3.5h4" fill="none" stroke="#7a4b00" stroke-width="1.6" stroke-linecap="round"/></svg>',
  bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/></svg>',
  sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
};
let AC = null;
function beep(seq){
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext||window.webkitAudioContext)();
    let tt = AC.currentTime;
    for (const [f,d,type] of seq){ const o=AC.createOscillator(), g=AC.createGain(); o.type=type||"sine"; o.frequency.value=f; g.gain.setValueAtTime(.0001,tt); g.gain.exponentialRampToValueAtTime(.18,tt+.01); g.gain.exponentialRampToValueAtTime(.0001,tt+d); o.connect(g); g.connect(AC.destination); o.start(tt); o.stop(tt+d+.02); tt+=d*.8; }
  } catch(e){}
}
const SFX = { ok:()=>beep([[880,.09],[1320,.12]]), bad:()=>beep([[220,.16,"square"],[160,.2,"square"]]), coin:()=>beep([[988,.07],[1319,.07],[1760,.16]]), cheer:()=>beep([[523,.1],[659,.1],[784,.1],[1047,.25]]), pop:()=>beep([[600,.05]]), door:()=>beep([[1568,.18,"triangle"],[1175,.3,"triangle"]]) };

function toast(msg, kind){
  const host = $("#toastHost"); host.innerHTML = "";
  const d = document.createElement("div"); d.className = "toast "+(kind||"info"); d.setAttribute("role","status");
  d.innerHTML = (kind==="bad"?ICON.x:kind==="good"?ICON.check:ICON.bulb) + "<span></span>";
  d.querySelector("span").textContent = msg; host.appendChild(d);
  clearTimeout(toast._t); toast._t = setTimeout(()=>{ d.remove(); }, kind==="bad"?3800:2600);
}
function sparkle(text, x, y, bad){
  const s = document.createElement("div"); s.className = "sparkle"+(bad?" bad":""); s.textContent = text;
  s.style.left = x+"px"; s.style.top = y+"px"; document.body.appendChild(s); setTimeout(()=>s.remove(), 950);
}
function confetti(){
  const c = document.createElement("div"); c.className = "confetti";
  const cols = ["#ffbd2e","#0a7a84","#e5484d","#3cc0c9","#ff8a5c","#ffffff"];
  let h=""; for (let i=0;i<90;i++){ h += `<i style="left:${rnd(100)}%;background:${pick(cols)};--x:${rnd(200)-100}px;--r:${rnd(900)}deg;--d:${1.6+Math.random()*1.6}s;animation-delay:${Math.random()*.4}s"></i>`; }
  c.innerHTML = h; document.body.appendChild(c); setTimeout(()=>c.remove(), 3800);
}
const avatarColor = name => ["#0a7a84","#e5484d","#ff8a5c","#7a5af8","#d9480f","#2f9e44","#c2255c","#1971c2"][[...name].reduce((s,c)=>s+c.charCodeAt(0),0)%8];
const initials = name => name.trim().split(/\s+/).map(w=>[...w][0]||"").join("").slice(0,2).toUpperCase();

/* =====================================================================
   ILLUSTRATION: café scene + customers
   ===================================================================== */
function sceneBgSVG(){
  return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sky1"/><stop offset="1" class="sky2"/></linearGradient>
  <radialGradient id="lampg" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#fff3b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>
  <rect class="wall" width="400" height="430"/>
  <rect class="wall2" y="0" width="400" height="34"/>
  <g>${Array.from({length:9},(_,i)=>`<path d="M${i*46-10} 34 h46 v18 a23 23 0 0 1 -46 0z" fill="${i%2?'#ffffff':'#0a7a84'}"/>`).join("")}</g>
  <rect x="216" y="70" width="160" height="150" rx="14" fill="url(#sky)" stroke="#fff" stroke-width="8"/>
  <path d="M296 70v150M216 145h160" stroke="#fff" stroke-width="6"/>
  <g opacity=".95"><ellipse cx="250" cy="105" rx="20" ry="8" fill="#fff"/><ellipse cx="264" cy="99" rx="14" ry="9" fill="#fff"/><ellipse cx="335" cy="175" rx="22" ry="8" fill="#fff" opacity=".8"/></g>
  <circle cx="350" cy="98" r="14" fill="#ffd54a"/>
  <path d="M226 220h140l-8 14H234z" class="wood2"/>
  <g transform="translate(232 196)"><path d="M0 24h20l-3-14H3z" fill="#e5484d"/><path d="M10 10c-8-10-2-20 0-20s8 10 0 20z" fill="#3a9d5d"/><path d="M10 12c-10-4-12-14-10-15s10 6 10 15z" fill="#2e8a4f"/></g>
  <g transform="translate(336 202)"><rect width="18" height="18" rx="4" fill="#ffbd2e"/><path d="M9 0c-4-8 6-14 2-18" stroke="#2e8a4f" stroke-width="3" fill="none"/></g>
  <rect x="24" y="70" width="160" height="104" rx="10" fill="#2b2b33" stroke="#8e4d28" stroke-width="8"/>
  <text x="104" y="96" text-anchor="middle" fill="#fff" font-family="Baloo 2, sans-serif" font-size="17" font-weight="800">TouchOne Café</text>
  <g font-family="Baloo 2, sans-serif" font-size="11" fill="#f5f0e6" font-weight="600">
   <text x="40" y="117">Flat White</text><text x="168" y="117" text-anchor="end">3.20</text>
   <text x="40" y="133">Cappuccino</text><text x="168" y="133" text-anchor="end">3.10</text>
   <text x="40" y="149">Tuna Sandwich</text><text x="168" y="149" text-anchor="end">3.80</text>
   <text x="40" y="165" fill="#ffbd2e">Ask about points!</text></g>
  <rect x="24" y="196" width="160" height="10" rx="3" class="wood"/>
  <g>${[34,64,94,124,154].map((x,i)=>`<g transform="translate(${x} 176)"><rect width="22" height="20" rx="5" fill="${['#ffd2bd','#c7f0f2','#ffe7a3','#ffd2bd','#c7f0f2'][i]}" stroke="#fff" stroke-width="2"/><rect x="3" y="9" width="16" height="9" rx="2" fill="${['#8e4d28','#3a2a1e','#c47a2c','#5b3a22','#8e4d28'][i]}"/></g>`).join("")}</g>
  <g><path d="M120 0v40" stroke="#3c2a1e" stroke-width="2"/><path d="M104 40h32l-6 14h-20z" fill="#0a7a84"/><ellipse cx="120" cy="58" rx="40" ry="34" fill="url(#lampg)" class="lamp"/></g>
  <g><path d="M300 0v40" stroke="#3c2a1e" stroke-width="2"/><path d="M284 40h32l-6 14h-20z" fill="#ffbd2e"/><ellipse cx="300" cy="58" rx="40" ry="34" fill="url(#lampg)"/></g>
  <rect y="300" width="400" height="130" class="wood"/>
  <g opacity=".25">${Array.from({length:10},(_,i)=>`<path d="M${i*44} 300 v130" stroke="#5a2e16" stroke-width="2"/>`).join("")}</g>`;
}
function sceneFgSVG(){
  return `<rect x="0" y="318" width="400" height="112" class="ctr"/>
  <rect x="0" y="310" width="400" height="16" rx="4" fill="#f5f0e6"/>
  <rect x="0" y="324" width="400" height="6" fill="#000" opacity=".12"/>
  <g opacity=".18">${Array.from({length:12},(_,i)=>`<rect x="${i*36+8}" y="340" width="22" height="80" rx="6" fill="#fff"/>`).join("")}</g>
  <g transform="translate(296 232)"><rect width="92" height="80" rx="10" fill="#c9ced6"/><rect x="6" y="8" width="80" height="22" rx="6" fill="#8b929c"/><circle cx="24" cy="19" r="6" fill="#e5484d"/><circle cx="46" cy="19" r="6" fill="#ffbd2e"/><rect x="16" y="38" width="10" height="16" rx="2" fill="#3a3f47"/><rect x="62" y="38" width="10" height="16" rx="2" fill="#3a3f47"/><rect x="0" y="72" width="92" height="8" rx="3" fill="#8b929c"/></g>
  <g transform="translate(14 262)"><rect width="62" height="44" rx="8" fill="#231a15"/><rect x="5" y="5" width="52" height="32" rx="4" fill="#f5f0e6"/><rect x="10" y="10" width="20" height="5" rx="2" fill="#5c7a5e"/><rect x="10" y="19" width="40" height="4" rx="2" fill="#e2d7c3"/><rect x="10" y="26" width="30" height="4" rx="2" fill="#e2d7c3"/><rect x="26" y="44" width="10" height="6" fill="#231a15"/></g>
  <g transform="translate(96 288)"><path d="M0 22h34l-4-22H4z" fill="#ffd2bd"/><path d="M4 0c4-6 10 0 14-6s10 0 12 6" fill="#e9e0cd"/></g>`;
}
function loginArtSVG(){
  // big hero scene for the login screen
  return `<defs><linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sky1"/><stop offset="1" class="sky2"/></linearGradient></defs>
  <rect class="wall" width="800" height="700"/>
  <rect x="470" y="200" width="270" height="260" rx="20" fill="url(#lsky)" stroke="#fff" stroke-width="12"/>
  <path d="M605 200v260M470 330h270" stroke="#fff" stroke-width="9"/>
  <circle cx="690" cy="250" r="22" fill="#ffd54a"/><ellipse cx="530" cy="250" rx="30" ry="12" fill="#fff"/><ellipse cx="552" cy="242" rx="22" ry="13" fill="#fff"/>
  <g>${Array.from({length:12},(_,i)=>`<path d="M${i*70-20} 0 h70 v34 a35 35 0 0 1 -70 0z" fill="${i%2?'#ffffff':'#0a7a84'}"/>`).join("")}</g>
  <rect y="540" width="800" height="160" class="ctr"/><rect y="528" width="800" height="22" rx="6" fill="#f5f0e6"/>
  <g transform="translate(560 410)"><rect width="150" height="120" rx="14" fill="#c9ced6"/><rect x="10" y="12" width="130" height="34" rx="8" fill="#8b929c"/><circle cx="38" cy="29" r="9" fill="#e5484d"/><circle cx="70" cy="29" r="9" fill="#ffbd2e"/><rect x="26" y="58" width="14" height="24" rx="3" fill="#3a3f47"/><rect x="104" y="58" width="14" height="24" rx="3" fill="#3a3f47"/></g>
  <g transform="translate(300 300)"><g class="body">${charSVGInner({skin:"#c68642",hair:"#2b1b14",style:2,shirt:"#ffbd2e",acc:"apron"},"happy")}</g></g>
  <g transform="translate(110 330) scale(.85)"><g class="body" style="animation:bob 3s ease-in-out infinite">${charSVGInner({skin:"#f1c27d",hair:"#e5484d",style:1,shirt:"#0a7a84",acc:"none"},"talk")}</g></g>
  <g transform="translate(470 470)"><path d="M0 50h56l-6-46H6z" fill="#fff"/><path d="M56 16h8a12 12 0 0 1 0 24h-8" fill="none" stroke="#fff" stroke-width="7"/><path d="M14 0c0-10 10-10 10-20M32 0c0-10 10-10 10-20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
}
const SKINS = ["#f6d1b1","#f1c27d","#e0ac69","#c68642","#8d5524","#5c3a21"];
const HAIRS = ["#2b1b14","#6b3e26","#d9a441","#e5484d","#1f1f1f","#b0b0b0","#7a5af8"];
const SHIRTS = ["#e5484d","#7a5af8","#ff8a5c","#1971c2","#2f9e44","#c2255c","#f08c00","#0b7285","#495057"];
const ACCS = ["none","glasses","hat","none","scarf","glasses","none","beanie"];
function randomLook(){ return {skin:pick(SKINS),hair:pick(HAIRS),style:rnd(4),shirt:pick(SHIRTS),acc:pick(ACCS)}; }
function charSVGInner(k, mood){
  const mouth = mood==="happy" ? '<path d="M86 104q14 14 28 0" stroke="#3a1f12" stroke-width="4" fill="#fff" stroke-linecap="round"/>'
    : mood==="upset" ? '<path d="M88 110q12-9 24 0" stroke="#3a1f12" stroke-width="4" fill="none" stroke-linecap="round"/>'
    : '<ellipse cx="100" cy="106" rx="7" ry="5" fill="#3a1f12"/>';
  const brows = mood==="upset" ? '<path d="M74 72l14 5M126 72l-14 5" stroke="#3a1f12" stroke-width="4" stroke-linecap="round"/>' : '<path d="M74 72q8-5 15 0M111 72q8-5 15 0" stroke="#3a1f12" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  const hair = [
    `<path d="M52 78q-4-50 48-52q52 2 48 52q-6-24-22-30q-18 10-52 6q-14 8-22 24z" fill="${k.hair}"/>`,
    `<path d="M50 84q-8-58 50-60q58 2 50 60l-4 50q-6-30-8-58q-30-14-76 0q-2 28-8 58z" fill="${k.hair}"/>`,
    `<path d="M56 70q0-44 44-46q44 2 44 46q-20-18-44-16q-24-2-44 16z" fill="${k.hair}"/><circle cx="100" cy="26" r="14" fill="${k.hair}"/>`,
    `<path d="M54 74q-2-48 46-50q48 2 46 50q-10-16-46-20q-36 4-46 20z" fill="${k.hair}"/><path d="M60 60q10-30 40-36" stroke="${k.hair}" stroke-width="10" stroke-linecap="round"/>`
  ][k.style%4];
  const acc = k.acc==="glasses" ? '<g fill="none" stroke="#1f1f1f" stroke-width="3.5"><circle cx="82" cy="86" r="11"/><circle cx="118" cy="86" r="11"/><path d="M93 86h14"/></g>'
    : k.acc==="hat" ? `<path d="M50 54h100l-14-34H64z" fill="#3a2a1e"/><rect x="40" y="50" width="120" height="10" rx="5" fill="#3a2a1e"/><rect x="64" y="40" width="72" height="8" fill="#e5484d"/>`
    : k.acc==="beanie" ? `<path d="M54 64q0-44 46-44t46 44z" fill="#e5484d"/><rect x="52" y="56" width="96" height="14" rx="7" fill="#c92a2a"/><circle cx="100" cy="18" r="9" fill="#fff"/>` : "";
  const scarf = k.acc==="scarf" ? '<path d="M66 140h68v16H66z" fill="#ffbd2e"/><path d="M118 150h14l4 40h-14z" fill="#ffbd2e"/>' : "";
  const apron = k.acc==="apron" ? '<path d="M74 152h52v110H74z" fill="#0a7a84"/><path d="M74 152l-6-12M126 152l6-12" stroke="#0a7a84" stroke-width="5"/>' : "";
  return `<path d="M40 280q0-130 60-130t60 130z" fill="${k.shirt}"/>
   <path d="M40 280q0-130 60-130t60 130z" fill="#000" opacity=".08" transform="translate(6 0)"/>
   ${apron}
   <path d="M88 128h24v26H88z" fill="${k.skin}"/>
   <ellipse cx="100" cy="86" rx="46" ry="52" fill="${k.skin}"/>
   <ellipse cx="54" cy="90" rx="8" ry="11" fill="${k.skin}"/><ellipse cx="146" cy="90" rx="8" ry="11" fill="${k.skin}"/>
   ${hair}
   <ellipse cx="74" cy="100" rx="8" ry="5" fill="#ff8a8a" opacity=".45"/><ellipse cx="126" cy="100" rx="8" ry="5" fill="#ff8a8a" opacity=".45"/>
   <ellipse class="eye" cx="82" cy="86" rx="5" ry="6.5" fill="#2b1711"/><ellipse class="eye" cx="118" cy="86" rx="5" ry="6.5" fill="#2b1711"/>
   <circle cx="84" cy="84" r="1.8" fill="#fff"/><circle cx="120" cy="84" r="1.8" fill="#fff"/>
   ${brows}${mouth}${acc}${scarf}`;
}
function charSVG(k, mood){ return `<svg viewBox="30 0 140 280"><g class="body">${charSVGInner(k,mood)}</g></svg>`; }
function bigCupSVG(){ return `<path d="M40 70h110l-12 100a14 14 0 0 1-14 12H66a14 14 0 0 1-14-12z" fill="#fff"/><path d="M150 92h14a22 22 0 0 1 0 44h-18" fill="none" stroke="#fff" stroke-width="12"/><rect x="34" y="60" width="122" height="16" rx="8" fill="#ffbd2e"/><path d="M78 44c0-14 14-14 14-28M106 44c0-14 14-14 14-28" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/><path d="M78 118q17 -14 34 0q-17 14 -34 0z" fill="#0a7a84"/>`; }
const cupSVG = '<svg viewBox="0 0 40 46"><path d="M4 12h28l-3 30a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4z" fill="#fff" stroke="#3c2a1e" stroke-width="2"/><rect x="2" y="8" width="32" height="6" rx="3" fill="#0a7a84"/><path d="M14 4c0-3 3-3 3-6M22 4c0-3 3-3 3-6" stroke="#fff" stroke-width="2" fill="none"/></svg>';

/* =====================================================================
   SCENARIOS
   ===================================================================== */
const LEVELS = [
  {n:1, type:"card",       count:3, tags:["tagCard"]},
  {n:2, type:"cash",       count:3, tags:["tagCash"]},
  {n:3, type:"sandwich",   count:3, tags:["tagSandwich","tagAllergy"]},
  {n:4, type:"member",     count:3, tags:["tagMember","tagCard","tagCash"]},
  {n:5, type:"newmember",  count:3, tags:["tagNewMember"]},
  {n:6, type:"points",     count:3, tags:["tagPoints"]},
  {n:7, type:"pointsShort",count:3, tags:["tagPoints","tagCard","tagCash"]},
  {n:8, type:"rush",       count:5, tags:["tagRush"]},
];
// Hand-made first customer for each shift, so the first go is always the same teaching example
const FIRST = {
  card:{loc:"Garden Room",table:4,allergens:[],member:{kind:"none",say:false},items:[{type:"drink",name:"Americano",options:[]}],pay:{method:"Card"}},
  cash:{loc:"Terrace Main",table:12,allergens:[],member:{kind:"none",say:true},items:[{type:"drink",name:"Cappuccino",options:["Oat Milk"]},{type:"drink",name:"Latte",options:[]}],pay:{method:"Cash",given:10}},
  sandwich:{loc:"Terrace Side",table:7,allergens:["Dairy/Milk"],member:{kind:"none",say:false},items:[{type:"sandwich",filling:"Tuna",bread:"White Baguette",extras:["Lettuce","Tomato"]},{type:"drink",name:"Iced Americano",options:[]}],pay:{method:"Card"}},
  member:{loc:"Garden Room",table:21,allergens:[],member:{kind:"existing",number:"#1004",by:"number"},items:[{type:"drink",name:"Flat White",options:["Extra Shot Coffee"]}],pay:{method:"Cash",given:5}},
  newmember:{loc:"Terrace Main",table:3,allergens:["Nuts"],member:{kind:"new",first:"Lucía",last:"Gómez",phone:"07700900123"},items:[{type:"drink",name:"Hot Chocolate",options:[]},{type:"sandwich",filling:"Ham and Cheese",bread:"Brown",extras:["Cheese"]}],pay:{method:"Card"}},
  points:{loc:"Garden Room",table:15,allergens:[],member:{kind:"existing",number:"#1003",by:"name"},items:[{type:"drink",name:"Matcha",options:[]},{type:"sandwich",filling:"Egg",bread:"Wrap",extras:[]}],pay:{method:"Member Points"}},
  pointsShort:{loc:"Terrace Side",table:30,allergens:["Eggs"],member:{kind:"existing",number:"#1005",by:"phone"},items:[{type:"drink",name:"Spiced Chai",options:[]},{type:"sandwich",filling:"Coronation Chicken",bread:"Brown Baguette",extras:[]}],pay:{method:"Cash",given:20,wantedPoints:true}},
};
function randDrink(withOpts){
  const all = HOT.concat(COLD).filter(d=>d[0]!=="Babyccino");
  const name = pick(all)[0]; const options = [];
  if (withOpts && Math.random()<.6){ if (Math.random()<.6) options.push(pick(MILKS)); if (Math.random()<.4) options.push(pick(["Extra Shot Coffee","Decaf","Chocolate"])); }
  return {type:"drink",name,options};
}
function randSandwich(){
  const extras = shuffle(["Cheese","Chilli Jam","Cucumber","Lettuce","Mango Chutney","Rocket","Tomato"]).slice(0,rnd(3));
  return {type:"sandwich",filling:pick(FILLINGS)[0],bread:pick(BREAD)[0],extras};
}
const orderTotal = items => r2(items.reduce((s,i)=>s+itemTotal(i),0));
function cashGiven(total){ if (Math.random()<.2) return total; const notes=[5,10,20,50]; const i=notes.findIndex(n=>n>=total); return notes[Math.min(notes.length-1, i + (Math.random()<.3?1:0))]; }
function genSpec(type, members, used){
  const s = {loc:pick(LOCS), table:1+rnd(50), allergens:[], member:{kind:"none",say:Math.random()<.5}, items:[], pay:{method:"Card"}};
  if (type==="rush") type = pick(["card","cash","sandwich","member","newmember","points","pointsShort"]);
  const nItems = type==="card" ? 1 : 1+rnd(2);
  if (type==="sandwich"){ s.items.push(randSandwich()); if (Math.random()<.6) s.items.push(randDrink(true)); s.allergens = shuffle(SPOKEN_ALLERGENS).slice(0,1+rnd(2)); }
  else { for (let i=0;i<nItems;i++) s.items.push(Math.random()<.25 && type!=="card" ? randSandwich() : randDrink(type!=="card")); if (type!=="card" && Math.random()<.3) s.allergens = shuffle(SPOKEN_ALLERGENS).slice(0,1); }
  const total = orderTotal(s.items);
  const by = pick(["number","name","phone"]);
  if (type==="cash") s.pay = {method:"Cash",given:cashGiven(total)};
  if (type==="sandwich") s.pay = Math.random()<.5 ? {method:"Card"} : {method:"Cash",given:cashGiven(total)};
  if (type==="member"){ const m = pick(members.filter(x=>!used.has(x.number))) || pick(members); s.member={kind:"existing",number:m.number,by}; s.pay = Math.random()<.5?{method:"Card"}:{method:"Cash",given:cashGiven(total)}; }
  if (type==="newmember"){ const [f,l]=pick(NEW_PEOPLE); s.member={kind:"new",first:f,last:l,phone:"07700"+String(910000+rnd(89999))}; s.pay = Math.random()<.5?{method:"Card"}:{method:"Cash",given:cashGiven(total)}; }
  if (type==="points"){
    let need = pointsNeeded(total); let rich = members.filter(m=>m.points>=need);
    while (!rich.length && s.items.length>1){ s.items.pop(); need = pointsNeeded(orderTotal(s.items)); rich = members.filter(m=>m.points>=need); }
    if (!rich.length){ s.items=[{type:"drink",name:"Americano",options:[]}]; rich = members.filter(m=>m.points>=26); }
    const m = pick(rich); s.member={kind:"existing",number:m.number,by}; s.pay={method:"Member Points"};
  }
  if (type==="pointsShort"){
    let poor = members.filter(m=>m.points < pointsNeeded(orderTotal(s.items)));
    if (!poor.length){ s.items.push(randSandwich()); poor = members.filter(m=>m.points < pointsNeeded(orderTotal(s.items))); }
    if (!poor.length){ s.pay={method:"Card"}; }
    else { const m = pick(poor); s.member={kind:"existing",number:m.number,by}; const t2=orderTotal(s.items); s.pay = Math.random()<.5?{method:"Card",wantedPoints:true}:{method:"Cash",given:cashGiven(t2),wantedPoints:true}; }
  }
  if (s.member.kind==="existing") used.add(s.member.number);
  return s;
}

/* customer speech, built in the current language */
function itemPhrase(it){
  if (it.type==="drink"){
    const art = S.lang==="en" ? (/^[AEIOU]/.test(it.name)?"an":"a") : "";
    let d = t("drinkA",{a:art,n:it.name}).trim();
    if (it.options.length) d = t("drinkWith",{d, o:it.options.join(t("and"))});
    return d;
  }
  let s = t("sandwich",{f:it.filling,b:it.bread});
  if (it.extras.length) s = t("sandwichWith",{s, e:it.extras.join(t("and"))});
  return s;
}
const joinList = arr => arr.length<2 ? (arr[0]||"") : arr.slice(0,-1).join(", ")+t("and")+arr[arr.length-1];
function allergenSpoken(a){ const tr = (L[S.lang].alg||{})[a]; return tr ? `${tr} (${a})` : a; }
function speech(c){
  const s = c.spec; const parts = [];
  const greets = t("s_greet"); parts.push(greets[c.greetIdx % greets.length]);
  parts.push(t("s_seat",{t:`<mark>${s.table}</mark>`,loc:`<mark>${esc(s.loc)}</mark>`}));
  parts.push(t("s_order",{list:joinList(s.items.map(i=>`<mark>${esc(itemPhrase(i))}</mark>`))}));
  if (s.allergens.length) parts.push(t("s_allergy",{list:`<mark>${esc(joinList(s.allergens.map(allergenSpoken)))}</mark>`}));
  else if (c.greetIdx%2===0) parts.push(t("s_noAllergy"));
  const m = s.member;
  if (m.kind==="none" && m.say) parts.push(t("s_notMember"));
  if (m.kind==="existing"){ const mem = c.members.find(x=>x.number===m.number);
    if (m.by==="number") parts.push(t("s_memNumber",{n:`<mark>${esc(m.number)}</mark>`}));
    else if (m.by==="name") parts.push(t("s_memName",{name:`<mark>${esc(mem.name)}</mark>`}));
    else parts.push(t("s_memPhone",{p:`<mark>${esc(fmtPhone(mem.phone))}</mark>`})); }
  if (m.kind==="new") parts.push(t("s_memNew",{first:`<mark>${esc(m.first)}</mark>`,last:`<mark>${esc(m.last)}</mark>`,p:`<mark>${esc(fmtPhone(m.phone))}</mark>`}));
  const p = s.pay, x = `<mark>${money(p.given||0)}</mark>`;
  if (p.wantedPoints) parts.push(p.method==="Card" ? t("s_ptsOrCard") : t("s_ptsOrCash",{x}));
  else if (p.method==="Card") parts.push(t("s_payCard"));
  else if (p.method==="Cash") parts.push(r2(p.given)===c.total ? t("s_payCashExact",{x}) : t("s_payCash",{x}));
  else parts.push(t("s_payPoints"));
  return parts.join(" ");
}

/* =====================================================================
   LOGIN
   ===================================================================== */
function renderLangs(){
  const h = LANGS.map(([c,n])=>`<button type="button" data-lang="${c}" aria-pressed="${S.lang===c}" lang="${c}">${n}</button>`).join("");
  $("#langsLogin").innerHTML = h; $("#langsHub").innerHTML = h;
}
function applyLang(){
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang==="ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i]").forEach(el => el.textContent = t(el.dataset.i));
  renderLangs(); renderStorageNote();
}
function renderStorageNote(){ $("#storageNote").textContent = S.db ? t("storeShared") : t("storeLocal"); }
function setLang(c){
  S.lang = c; local.lang = c; saveLocal(); applyLang();
  if (!$("#scrLogin").classList.contains("hidden")) renderLogin();
  if (!$("#scrHub").classList.contains("hidden")) renderHub();
  if (!$("#scrGame").classList.contains("hidden")) { renderHud(); renderBubble(false); renderTablet(); if (S.tour) renderTour(); }
}
function renderLogin(){
  const list = Object.values(profiles()).sort((a,b)=>(b.updated||0)-(a.updated||0));
  if (!S.selectedLoginId && local.lastId && profiles()[local.lastId]) S.selectedLoginId = local.lastId;
  $("#traineeGrid").innerHTML = list.length ? list.map(p=>{ const stars=Object.values(p.levels).reduce((s,l)=>s+(l.stars||0),0);
    return `<button type="button" class="trainee-chip" data-pid="${esc(p.id)}" aria-pressed="${S.selectedLoginId===p.id}"><span class="avatar" style="background:${avatarColor(p.name)}">${esc(initials(p.name))}</span><span>${esc(p.name)}</span><small>★ ${stars}</small></button>`; }).join("")
    : `<p class="empty">${esc(t("noTrainees"))}</p>`;
  if (!list.length) setLoginTab(false);
}
function setLoginTab(isLogin){
  $("#tabLogin").setAttribute("aria-selected", isLogin); $("#tabNew").setAttribute("aria-selected", !isLogin);
  $("#formLogin").classList.toggle("hidden", !isLogin); $("#formNew").classList.toggle("hidden", isLogin);
  $("#loginErr").textContent=""; $("#newErr").textContent="";
}
async function doLogin(e){
  e.preventDefault();
  const p = profiles()[S.selectedLoginId]; const pin = $("#loginPin").value.trim();
  if (!p) { $("#loginErr").textContent = t("errPick"); return; }
  if (!/^\d{4}$/.test(pin)) { $("#loginErr").textContent = t("errPin"); return; }
  if (await hashPin(pin) !== p.pinHash) { $("#loginErr").textContent = t("errWrongPin"); SFX.bad(); return; }
  $("#loginPin").value = ""; enterHub(p);
}
async function doCreate(e){
  e.preventDefault();
  const name = $("#newName").value.trim().replace(/\s+/g," "), pin = $("#newPin").value.trim();
  if (!name) { $("#newErr").textContent = t("errName"); return; }
  if (!/^\d{4}$/.test(pin)) { $("#newErr").textContent = t("errPin"); return; }
  if (Object.values(profiles()).some(p=>norm(p.name)===norm(name))) { $("#newErr").textContent = t("errTaken"); return; }
  const p = blankProfile(name, await hashPin(pin));
  await saveProfile(p); $("#newName").value=""; $("#newPin").value="";
  enterHub(p);
}
function enterHub(p){ S.me = p; local.lastId = p.id; saveLocal(); SFX.door(); renderHub(); show("#scrHub"); window.scrollTo(0,0); }

/* =====================================================================
   HUB
   ===================================================================== */
const totalStars = p => Object.values(p.levels).reduce((s,l)=>s+(l.stars||0),0);
function rankOf(st){ let r=0; RANKS.forEach((v,i)=>{ if (st>=v) r=i; }); return r; }
function unlocked(p, n){ return n===1 || !!(p.levels[n-1] && p.levels[n-1].stars>0); }
function renderHub(){
  const p = S.me; if (!p) return;
  const st = totalStars(p), r = rankOf(st);
  $("#heroRank").textContent = "★ " + t("rank"+r);
  $("#heroHello").textContent = t("hello",{name:p.name});
  const nextAt = RANKS[r+1];
  $("#rankFill").style.width = nextAt ? Math.round((st-RANKS[r])/(nextAt-RANKS[r])*100)+"%" : "100%";
  $("#rankNext").textContent = nextAt ? t("rankNext",{n:nextAt-st,rank:t("rank"+(r+1))}) : t("rankMax");
  const nextLv = LEVELS.find(l=>!(p.levels[l.n] && p.levels[l.n].stars>0)) ;
  $("#btnNext").textContent = nextLv ? t("startNext",{n:nextLv.n}) : t("allDone");
  $("#btnNext").dataset.level = nextLv ? nextLv.n : 8;
  $("#heroCup").innerHTML = bigCupSVG();
  const acc = p.stats.correct+p.stats.mistakes ? Math.round(p.stats.correct/(p.stats.correct+p.stats.mistakes)*100) : null;
  $("#stats").innerHTML = [
    [st+" / 24", t("stars")],[acc==null?"–":acc+"%", t("accuracy")],[p.stats.mistakes, t("mistakes")],[p.stats.served, t("served")],[p.stats.best, t("bestScore"), "wide"]
  ].map(([v,l,c])=>`<div class="stat ${c||""}"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
  $("#levels").innerHTML = LEVELS.map(l=>{
    const rec = p.levels[l.n]||{}, open = unlocked(p,l.n), stars = rec.stars||0;
    return `<div class="level ${open?"":"locked"} ${stars?"done":""}">
      <div class="lv-top"><div class="num">${open?l.n:ICON.lock.replace('<svg','<svg width="22" height="22"')}</div><div><h3>${esc(t("lv"+l.n))}</h3><div class="stars">${[1,2,3].map(i=>ICON.star(i<=stars)).join("")}</div></div></div>
      <p>${esc(t("lv"+l.n+"d"))}</p>
      <div class="tags">${l.tags.map(g=>`<span class="tag">${esc(t(g))}</span>`).join("")}</div>
      ${open ? `<button class="btn small ${stars?"":"primary"} play" data-level="${l.n}">${esc(stars?t("replay"):t("play"))}</button>` : `<p style="font-size:14px">${esc(t("locked"))}</p>`}
    </div>`; }).join("");
  const cats = Object.entries(p.cats); const max = Math.max(1,...cats.map(c=>c[1]));
  $("#mistakeBars").innerHTML = p.stats.mistakes ? cats.map(([k,v])=>`<div class="bar-row"><span>${esc(t("cat_"+k))}</span><div class="track"><i style="width:${v/max*100}%"></i></div><span class="n">${v}</span></div>`).join("") : `<p class="empty">${esc(t("noMistakes"))}</p>`;
  const lb = Object.values(profiles()).map(x=>({x,st:totalStars(x),acc:x.stats.correct+x.stats.mistakes?Math.round(x.stats.correct/(x.stats.correct+x.stats.mistakes)*100):0})).sort((a,b)=>b.st-a.st||b.acc-a.acc||b.x.stats.best-a.x.stats.best).slice(0,10);
  $("#leader").innerHTML = `<thead><tr><th>#</th><th>${esc(t("trainee"))}</th><th class="num">★</th><th class="num">${esc(t("accuracy"))}</th><th class="num">${esc(t("mistakes"))}</th></tr></thead><tbody>`+
    lb.map((r,i)=>`<tr class="${r.x.id===p.id?"me":""}"><td>${i+1}</td><td>${esc(r.x.name)}</td><td class="num">${r.st}</td><td class="num">${r.acc}%</td><td class="num">${r.x.stats.mistakes}</td></tr>`).join("")+"</tbody>";
  $("#history").innerHTML = p.history.length ? p.history.map(h=>`<li><span>${esc(t("lv"+h.level))} · ${"★".repeat(h.stars)}${"☆".repeat(3-h.stars)}</span><span>${h.score} · ${h.mistakes} ${esc(t("mistakes").toLowerCase())} · ${new Date(h.date).toLocaleDateString(S.lang)}</span></li>`).join("") : `<li class="empty">${esc(t("noHistory"))}</li>`;
}

/* =====================================================================
   GAME
   ===================================================================== */
function startLevel(n){
  const lv = LEVELS.find(l=>l.n===n);
  const members = BASE_MEMBERS.map(m=>Object.assign({},m));
  const used = new Set();
  const specs = [];
  for (let i=0;i<lv.count;i++){
    if (i===0 && FIRST[lv.type]) { specs.push(JSON.parse(JSON.stringify(FIRST[lv.type]))); if (FIRST[lv.type].member.number) used.add(FIRST[lv.type].member.number); }
    else specs.push(genSpec(lv.type, members, used));
  }
  S.game = {level:n, lv, specs, idx:0, members, nextNo:1006, score:0, mistakes:0, hints:0, correct:0, cats:{location:0,table:0,allergies:0,member:0,items:0,payment:0,pay:0},
    tips: S.me.tipsOn!==false, start:Date.now(), paused:false, timer:null, busy:false};
  show("#scrGame"); window.scrollTo(0,0);
  $("#sceneBg").innerHTML = sceneBgSVG(); $("#sceneFg").innerHTML = sceneFgSVG(); $("#cup").innerHTML = cupSVG;
  nextCustomer();
  clearInterval(S.game.timer);
  S.game.timer = setInterval(tick, 250);
}
function nextCustomer(){
  const g = S.game, spec = g.specs[g.idx];
  g.cust = {spec, total:orderTotal(spec.items), look:randomLook(), greetIdx:rnd(6), members:g.members, mistakes:0, hints:0, start:Date.now(),
    remaining: spec.items.map((it,i)=>i), patienceMax: 70 + spec.items.length*30 + (spec.member.kind==="new"?40:0) + (spec.allergens.length?15:0)};
  g.cust.patience = g.cust.patienceMax;
  g.w = {step:0, location:null, table:null, allergyStatus:false, allergens:[], member:null, basket:[], payment:null, cash:"", cardOk:false, builder:null, newForm:false, created:null, search:"", results:[]};
  g.busy = false;
  const c = $("#cust"); c.className = "cust"; c.innerHTML = charSVG(g.cust.look, "talk"); void c.offsetWidth; c.classList.add("enter");
  $("#bubble").classList.add("hidden"); $("#served").classList.add("hidden"); $("#cup").className = "cup";
  SFX.door();
  setTimeout(()=>{ if (S.game!==g) return; renderBubble(true); if (!S.me.tutorialDone && g.idx===0 && !S.tour) startTour(); }, 1300);
  renderHud(); renderTablet();
}
function tick(){
  const g = S.game; if (!g || g.paused || g.busy || S.tour || !g.cust) return;
  g.cust.patience = Math.max(0, g.cust.patience - .25);
  const pct = g.cust.patience/g.cust.patienceMax;
  const f = $("#patFill"); f.style.width = (pct*100)+"%"; f.style.background = pct>.5?"var(--teal)":pct>.2?"var(--sun)":"var(--coral)";
}
function renderHud(){
  const g = S.game; if (!g) return;
  $("#hudLevel").textContent = g.lv.n + ". " + t("lv"+g.lv.n);
  $("#hudCust").textContent = t("hudCust",{i:g.idx+1,n:g.specs.length});
  $("#hudScore").innerHTML = ICON.coin + `<span>${g.score}</span>`; $("#hudScore").title = t("score");
  $("#hudMistakes").innerHTML = ICON.x + `<span>${g.mistakes}</span>`; $("#hudMistakes").classList.toggle("bad", g.mistakes>0); $("#hudMistakes").title = t("mistakes");
  $("#patLabel").textContent = t("patience");
  $("#btnHint").innerHTML = ICON.bulb + `<span>${esc(t("hint"))}</span>`;
  $("#btnTips").innerHTML = ICON.info; $("#btnTips").setAttribute("aria-pressed", g.tips); $("#btnTips").title = t("tips"); $("#btnTips").setAttribute("aria-label", t("tips"));
  $("#btnTour").innerHTML = ICON.book + `<span>${esc(t("tutorial"))}</span>`;
  $("#btnSound").innerHTML = S.sound?ICON.sound:ICON.mute; $("#btnSound").setAttribute("aria-pressed", S.sound); $("#btnSound").title = t("sound"); $("#btnSound").setAttribute("aria-label", t("sound"));
  $("#btnExit").innerHTML = ICON.home; $("#btnExit").title = t("exit"); $("#btnExit").setAttribute("aria-label", t("exit"));
}
function renderBubble(animate){
  const g = S.game; if (!g || !g.cust) return;
  const b = $("#bubble"); b.classList.remove("hidden");
  b.innerHTML = `<span class="who">${esc(t("customer"))}</span>${speech(g.cust)}`;
  b.dir = S.lang==="ar" ? "rtl" : "ltr";
  if (animate){ b.classList.remove("show"); void b.offsetWidth; b.classList.add("show"); SFX.pop(); }
}
function setMood(m){ const g=S.game; if (!g||!g.cust) return; $("#cust").innerHTML = charSVG(g.cust.look, m); }

function good(ev){
  const g = S.game; g.correct++; SFX.ok();
  const r = (ev && ev.target && ev.target.getBoundingClientRect) ? ev.target.getBoundingClientRect() : null;
  if (r) sparkle(t("ok"+(1+rnd(4))), r.left+r.width/2, r.top);
}
function mistake(cat, msg, ev){
  const g = S.game; g.mistakes++; g.cust.mistakes++; g.cats[cat]++; g.cust.patience = Math.max(0, g.cust.patience - 8);
  SFX.bad(); toast(msg, "bad");
  const tab = $("#tablet"); tab.classList.remove("shake"); void tab.offsetWidth; tab.classList.add("shake");
  const c = $("#cust"); setMood("upset"); c.classList.add("upset"); setTimeout(()=>{ c.classList.remove("upset"); if (S.game===g && !g.busy) setMood("talk"); }, 1300);
  const r = (ev && ev.target && ev.target.getBoundingClientRect) ? ev.target.getBoundingClientRect() : null;
  if (r) sparkle("✗", r.left+r.width/2, r.top, true);
  renderHud();
}

/* ---- expected-answer helpers ---- */
const sameSet = (a,b) => a.length===b.length && a.slice().sort().join("|")===b.slice().sort().join("|");
const itemMatches = (exp, got) => exp.type===got.type && (exp.type==="drink" ? exp.name===got.name && sameSet(exp.options,got.options) : exp.filling===got.filling && exp.bread===got.bread && sameSet(exp.extras,got.extras));
function expectedMember(){ const m = S.game.cust.spec.member; return m.kind==="existing" ? S.game.members.find(x=>x.number===m.number) : null; }
function itemLabel(it){ return it.type==="drink" ? it.name + (it.options.length?" ("+it.options.join(", ")+")":"") : it.filling+" Sandwich ("+[it.bread].concat(it.extras).join(", ")+")"; }

/* ---- tablet: replica of the TouchOne order wizard ---- */
const STEP_LABELS = 8;
function renderTablet(){
  const g = S.game; if (!g) return; const w = g.w;
  const sc = $("#screen");
  if (w.step===8){ sc.innerHTML = `<div class="done-screen"><div style="font-size:48px">✅</div><h2>Order Placed</h2><p class="tmuted">Order <b class="mono">#${10040+g.idx}</b> has been sent to the kitchen.</p></div>`; return; }
  const dots = Array.from({length:STEP_LABELS},(_,i)=>`<i class="${i<w.step?"done":i===w.step?"cur":""}"></i>`).join("");
  const tipKey = w.step===4 ? "tip4" : "tip"+w.step;
  const tip = g.tips ? `<div class="tip" dir="${S.lang==="ar"?"rtl":"ltr"}" lang="${S.lang}">${ICON.info}<span>${esc(t(tipKey))}</span></div>` : "";
  sc.innerHTML = `<div class="app-top"><div><div class="eyebrow">New Order</div><div class="app-title">Take an Order</div></div></div>
    <div class="dots" id="tabProgress">${dots}</div>${tip}
    <div class="app-grid"><div class="stepcard" id="stepCard">${stepHTML()}</div><div class="basket" id="tabBasket">${basketHTML()}</div></div>`;
  const inp = $("#memberSearch"); if (inp && w.focusSearch){ inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); w.focusSearch=false; }
}
function basketHTML(){
  const w = S.game.w, total = w.basket.reduce((s,i)=>s+i.total,0);
  return `<h3>Your Order So Far</h3>
   ${w.location?`<div class="meta">📍 ${esc(w.location)}${w.table?" · Table "+w.table:""}</div>`:""}
   ${w.member?`<div class="meta">👤 ${esc(w.member.number)} — ${esc(w.member.name)} · ${w.member.points} pts</div>`:""}
   ${w.allergyStatus&&w.allergens.length?`<div class="meta">⚠ ${esc(w.allergens.join(", "))}</div>`:""}
   <div class="bitems">${w.basket.length ? w.basket.map((it,i)=>`<div class="bitem"><div class="r"><span><b>${esc(it.label)}</b>${it.opts?`<div class="o">${esc(it.opts)}</div>`:""}</span><span class="mono">${money(it.total)}</span></div><button data-act="remove" data-v="${i}">Remove</button></div>`).join("") : `<div class="bempty">No items added yet</div>`}</div>
   <div class="btotal"><span>Total</span><b>${money(total)}</b></div>`;
}
const basketTotal = () => r2(S.game.w.basket.reduce((s,i)=>s+i.total,0));
function stepHTML(){
  const g = S.game, w = g.w, total = basketTotal();
  const head = (n,title,sub) => `<div class="step-label">Step ${n} of 8</div><h2>${title}</h2>${sub?`<p class="tmuted">${sub}</p>`:""}`;
  switch (w.step){
    case 0: return head(1,"1. Location","Choose where the customer is seated.") + `<div class="pick-grid">${LOCS.map(l=>`<button class="pick ${w.location===l?"sel":""}" data-act="loc" data-v="${esc(l)}">${esc(l)}</button>`).join("")}</div>`;
    case 1: return head(2,"2. Table Number",esc(w.location)) + `<div class="table-grid">${Array.from({length:50},(_,i)=>`<button class="tcell ${w.table===i+1?"pick sel":""}" data-act="table" data-v="${i+1}">${i+1}</button>`).join("")}</div><div class="abtns"><button class="abtn outline" data-act="go" data-v="0">← Back</button></div>`;
    case 2: return head(3,"3. Any allergies?") + `<div class="pick-grid" style="grid-template-columns:repeat(2,minmax(0,140px))"><button class="pick ${!w.allergyStatus?"sel":""}" data-act="allergy" data-v="no">No</button><button class="pick ${w.allergyStatus?"sel":""}" data-act="allergy" data-v="yes">Yes</button></div>`
      + (w.allergyStatus ? `<p class="tmuted">Select all that apply:</p><div class="chips">${ALLERGENS.map(a=>`<button class="chip ${w.allergens.includes(a)?"sel":""}" data-act="allergen" data-v="${esc(a)}">${w.allergens.includes(a)?"✓ ":""}${esc(a)}</button>`).join("")}</div>` : `<p style="font-weight:600;margin:6px 0 0">No allergies declared</p>`)
      + `<div class="abtns"><button class="abtn outline" data-act="go" data-v="1">← Back</button><button class="abtn primary" data-act="allergyContinue" ${w.allergyStatus&&!w.allergens.length?"disabled":""}>Continue →</button></div>`;
    case 3: {
      let h = head(4,"4. Member (optional)","Search by member number, name or phone, create a new member, or skip.");
      h += `<div style="display:flex;gap:8px;flex-wrap:wrap"><input class="tinput" style="flex:1;min-width:160px" id="memberSearch" placeholder="e.g. #1001, name or phone" value="${esc(w.search)}" autocomplete="off"><button class="abtn accent" data-act="newToggle">+ New Member</button></div>`;
      if (w.newForm) h += `<div class="newcard"><h3 style="font-size:15px;margin:0 0 8px">New Member</h3><div class="trow"><div><label class="tlabel" for="nmFirst">Name</label><input class="tinput" id="nmFirst" autocomplete="off"></div><div><label class="tlabel" for="nmLast">Surname</label><input class="tinput" id="nmLast" autocomplete="off"></div></div><label class="tlabel" for="nmPhone">Phone Number</label><input class="tinput" id="nmPhone" inputmode="tel" autocomplete="off"><div class="abtns"><button class="abtn outline" data-act="newToggle">Cancel</button><button class="abtn accent" data-act="createMember">Create Member</button></div></div>`;
      if (w.created) h += `<div class="bignum"><div class="tmuted" style="margin:0">New member number</div><b>${esc(w.created.number)}</b><div>${esc(w.created.name)} · ${esc(fmtPhone(w.created.phone))}</div></div>`;
      if (w.search && !w.newForm) h += w.results.length ? `<div style="margin-top:10px">${w.results.map(m=>`<button class="result" data-act="selMember" data-v="${esc(m.number)}"><b>${esc(m.number)}</b> — ${esc(m.name)} <span class="tmuted">· ${esc(fmtPhone(m.phone))} · ${m.points} pts</span></button>`).join("")}</div>` : `<p class="tmuted" style="margin-top:8px">No members found. Use + New Member to sign them up.</p>`;
      if (w.member) h += `<div class="selchip">Selected: <b>${esc(w.member.number)}</b> — ${esc(w.member.name)} · ${w.member.points} points <button data-act="clearMember" aria-label="Clear member">✕</button></div>`;
      return h + `<div class="abtns"><button class="abtn outline" data-act="go" data-v="2">← Back</button><button class="abtn outline" data-act="memberSkip">Skip</button><button class="abtn primary" data-act="memberContinue">Continue →</button></div>`;
    }
    case 4: {
      const b = w.builder;
      if (b && b.mode==="drink"){
        const unit = drinkPrice(b.name) + b.options.reduce((s,o)=>s+priceOf(DOPTS,o),0);
        return `<div class="step-label">Step 5 of 8</div><h2>${esc(b.name)}</h2><p class="tmuted">Choose any options (optional).</p><div class="optgrid">${DOPTS.map(([o,p])=>`<button class="opt ${b.options.includes(o)?"sel":""}" data-act="dopt" data-v="${esc(o)}"><span>${esc(o)}</span><span class="adj">+${money(p)}</span></button>`).join("")}</div><div class="line" style="font-weight:700"><span>Price</span><span class="mono">${money(unit)}</span></div><div class="abtns"><button class="abtn outline" data-act="cancelBuilder">← Back</button><button class="abtn accent" data-act="addDrink">Add to Order</button></div>`;
      }
      if (b && b.mode==="sandwich"){
        const unit = priceOf(FILLINGS,b.filling)+priceOf(BREAD,b.bread)+b.extras.reduce((s,e)=>s+priceOf(EXTRAS,e),0);
        return `<div class="step-label">Step 5 of 8</div><h2>Build a Sandwich</h2><h3 style="font-size:15px;margin:10px 0 0">Filling</h3><div class="pick-grid">${FILLINGS.map(([f,p])=>`<button class="pick ${b.filling===f?"sel":""}" data-act="filling" data-v="${esc(f)}">${esc(f)}<span class="price">${money(p)}</span></button>`).join("")}</div>
          <h3 style="font-size:15px;margin:10px 0 0">Bread</h3><div class="pick-grid">${BREAD.map(([f,p])=>`<button class="pick ${b.bread===f?"sel":""}" data-act="bread" data-v="${esc(f)}">${esc(f)}<span class="price">${money(p)}</span></button>`).join("")}</div>
          <h3 style="font-size:15px;margin:10px 0 0">Extras</h3><div class="optgrid">${EXTRAS.map(([e,p])=>`<button class="opt ${b.extras.includes(e)?"sel":""}" data-act="extra" data-v="${esc(e)}"><span>${esc(e)}</span><span class="adj">+${money(p)}</span></button>`).join("")}</div>
          <div class="line" style="font-weight:700"><span>Price</span><span class="mono">${money(unit)}</span></div><div class="abtns"><button class="abtn outline" data-act="cancelBuilder">← Back</button><button class="abtn accent" data-act="addSandwich" ${!b.filling||!b.bread?"disabled":""}>Add to Order</button></div>`;
      }
      return `<div class="step-label">Step 5 of 8</div><h2>5. Add a Drink</h2><div class="pick-grid">${HOT.concat(COLD).map(([n,p])=>`<button class="pick" data-act="drink" data-v="${esc(n)}">${esc(n)}<span class="price">${money(p)}</span></button>`).join("")}</div>
        <div class="abtns" style="margin-top:4px"><button class="abtn outline" data-act="sandwich">🥪 Order a Sandwich Instead</button></div>
        <div class="abtns"><button class="abtn outline" data-act="go" data-v="3">← Back</button><button class="abtn primary" data-act="toPayment" ${w.basket.length?"":"disabled"}>Continue to Payment →</button></div>`;
    }
    case 5: {
      const m = w.member, need = pointsNeeded(total), can = m && m.points>=need;
      const note = !m ? "Select a member in step 4 to use points" : !can ? `Needs ${need} pts · member has ${m.points}` : `${need} of ${m.points} pts`;
      return head(6,"Payment Method") + `<div class="paytiles"><button class="paytile ${w.payment==="Card"?"pick sel":""}" data-act="pay" data-v="Card">💳 Card</button><button class="paytile ${w.payment==="Cash"?"pick sel":""}" data-act="pay" data-v="Cash">💵 Cash</button><button class="paytile" data-act="pay" data-v="Member Points" ${can?"":"disabled"}>⭐ Member Points<small>${esc(note)}</small></button></div>`
        + (m && w.payment!=="Member Points" ? `<p class="tmuted">Paying by card or cash earns ${esc(m.name)} <b>${pointsEarned(total)} points</b>.</p>` : "")
        + `<div class="abtns"><button class="abtn outline" data-act="go" data-v="4">← Back</button></div>`;
    }
    case 6: {
      if (w.payment==="Member Points"){ const m = w.member, need = pointsNeeded(total);
        return head(7,"Pay with Member Points") + `<div class="line"><span class="k">Member</span><span>${esc(m.number)} — ${esc(m.name)}</span></div><div class="line"><span class="k">Order total</span><span class="mono">${money(total)}</span></div><div class="line"><span class="k">Points to use</span><span class="mono">${need}</span></div><div class="line"><span class="k">Current balance</span><span class="mono">${m.points}</span></div><div class="line" style="font-weight:700"><span>Balance after</span><span class="mono">${m.points-need}</span></div><p class="tmuted" style="margin-top:8px">1 point = ${money(POINT_VALUE)}. Orders paid with points do not earn new points.</p><div class="abtns"><button class="abtn outline" data-act="go" data-v="5">← Back</button><button class="abtn primary" data-act="payContinue">Continue to Review →</button></div>`; }
      if (w.payment==="Card") return head(7,"Card Payment") + `<p class="tmuted">Order total: <b>${money(total)}</b></p><div class="newcard"><p style="margin:0 0 8px">Present the contactless terminal or QR code to the customer to take payment.</p><button class="abtn accent" style="width:100%" data-act="cardSim">${w.cardOk?"✓ Payment Confirmed (Simulated)":"Simulate Payment — Demo Mode"}</button></div><div class="abtns"><button class="abtn outline" data-act="go" data-v="5">← Back</button><button class="abtn primary" data-act="payContinue" ${w.cardOk?"":"disabled"}>Continue to Review →</button></div>`;
      const rec = parseFloat(w.cash||"0")||0, ch = rec-total;
      return head(7,"Cash Payment") + `<div class="line"><span class="k">Order total</span><span class="mono">${money(total)}</span></div><div style="max-width:220px;margin-top:10px"><label class="tlabel" for="cashIn">Amount Received</label><input class="tinput" id="cashIn" type="number" step="0.01" min="0" inputmode="decimal" placeholder="0.00" value="${esc(w.cash)}"></div><div class="change"><div class="tmuted" style="margin:0">Change Due</div><b id="chg">${money(Math.abs(ch))}</b><p class="tmuted" id="chgWarn" style="margin:4px 0 0;display:${ch<0?"block":"none"}">Amount received is less than the total.</p></div><div class="abtns"><button class="abtn outline" data-act="go" data-v="5">← Back</button><button class="abtn primary" id="cashGo" data-act="payContinue" ${rec<total?"disabled":""}>Continue to Review →</button></div>`;
    }
    case 7: {
      const ed = n => `<a data-act="go" data-v="${n}">Edit</a>`;
      return head(8,"Order Summary") + `<div class="line"><span class="k">Location</span><span>${esc(w.location)} ${ed(0)}</span></div><div class="line"><span class="k">Table</span><span>${w.table} ${ed(1)}</span></div><div class="line"><span class="k">Allergies</span><span>${w.allergyStatus?esc(w.allergens.join(", ")):"None declared"} ${ed(2)}</span></div><div class="line"><span class="k">Member</span><span>${w.member?esc(w.member.number+" — "+w.member.name):"—"} ${ed(3)}</span></div>
        <h3 style="font-size:15px;margin:12px 0 4px">Items <a data-act="go" data-v="4" style="font:12px 'Work Sans';text-decoration:underline;cursor:pointer">Edit Items</a></h3>${w.basket.map(it=>`<div class="line"><span>${esc(it.label)}${it.opts?" — "+esc(it.opts):""}</span><span class="mono">${money(it.total)}</span></div>`).join("")}
        <div class="line"><span class="k">Payment Method</span><span>${esc(w.payment)} ${ed(5)}</span></div>
        ${w.payment==="Cash"?`<div class="line"><span class="k">Change Due</span><span class="mono">${money((parseFloat(w.cash)||0)-total)}</span></div>`:""}
        ${w.payment==="Member Points"?`<div class="line"><span class="k">Points Used</span><span class="mono">${pointsNeeded(total)}</span></div>`:""}
        ${w.member&&w.payment!=="Member Points"?`<div class="line"><span class="k">Points Earned</span><span class="mono">+${pointsEarned(total)}</span></div>`:""}
        <div class="line" style="font-weight:700;border-top:2px solid var(--border);margin-top:6px"><span>Total Price</span><span class="mono">${money(total)}</span></div>
        <div class="abtns"><button class="abtn outline" data-act="go" data-v="6">← Back</button><button class="abtn accent" data-act="place">Place Order</button></div>`;
    }
  }
  return "";
}
function searchMembers(q){
  const w = S.game.w; w.search = q; const d = digits(q), nq = norm(q);
  w.results = q.trim() ? S.game.members.filter(m => norm(m.number).includes(nq) || norm(m.name).includes(nq) || (d.length>=3 && digits(m.phone).includes(d))).slice(0,8) : [];
  w.focusSearch = true; renderTablet();
}
function onTabletInput(e){
  const g = S.game; if (!g) return; const w = g.w;
  if (e.target.id==="memberSearch") searchMembers(e.target.value);
  if (e.target.id==="cashIn"){
    w.cash = e.target.value; const total = basketTotal(), rec = parseFloat(w.cash||"0")||0, ch = rec-total;
    $("#chg").textContent = money(Math.abs(ch)); $("#chgWarn").style.display = ch<0?"block":"none"; $("#cashGo").disabled = rec<total;
  }
}
function onTablet(ev){
  const el = ev.target.closest("[data-act]"); if (!el || el.disabled) return;
  const g = S.game; if (!g || g.busy) return;
  const w = g.w, sp = g.cust.spec, act = el.dataset.act, v = el.dataset.v;
  const go = n => { w.step = n; renderTablet(); const top = $("#tablet").getBoundingClientRect().top; if (top < 0) $("#tablet").scrollIntoView({behavior:"smooth",block:"start"}); };
  switch (act){
    case "go": go(+v); return;
    case "loc":
      if (v!==sp.loc) return mistake("location", t("m_location",{x:sp.loc}), ev);
      w.location = v; good(ev); return go(1);
    case "table":
      if (+v!==sp.table) return mistake("table", t("m_table",{x:sp.table}), ev);
      w.table = +v; good(ev); return go(2);
    case "allergy":
      w.allergyStatus = v==="yes"; if (!w.allergyStatus) w.allergens = []; renderTablet(); return;
    case "allergen":
      w.allergens = w.allergens.includes(v) ? w.allergens.filter(a=>a!==v) : w.allergens.concat(v); renderTablet(); return;
    case "allergyContinue":
      if (sp.allergens.length && !w.allergyStatus) return mistake("allergies", t("m_allergyYes"), ev);
      if (!sp.allergens.length && w.allergyStatus) return mistake("allergies", t("m_allergyNo"), ev);
      if (sp.allergens.length && !sameSet(sp.allergens, w.allergens)) return mistake("allergies", t("m_allergens",{x:sp.allergens.join(", ")}), ev);
      good(ev); return go(3);
    case "newToggle": w.newForm = !w.newForm; renderTablet(); if (w.newForm) { const f=$("#nmFirst"); if (f) f.focus(); } return;
    case "createMember": {
      const first = ($("#nmFirst").value||"").trim(), last = ($("#nmLast").value||"").trim(), phone = digits($("#nmPhone").value);
      if (!first || !last || phone.length<6) { toast("Please fill in name, surname and phone number.","info"); return; }
      if (sp.member.kind==="existing") return mistake("member", t("m_memberExisting"), ev);
      if (sp.member.kind==="none") return mistake("member", t("m_notMemberCreate"), ev);
      const m = sp.member;
      if (norm(first)!==norm(m.first) || norm(last)!==norm(m.last) || phone!==digits(m.phone)) return mistake("member", t("m_newDetails",{x:`${m.first} ${m.last}, ${fmtPhone(m.phone)}`}), ev);
      const nm = {number:"#"+(g.nextNo++), name:first+" "+last, phone, points:0};
      g.members.push(nm); w.member = nm; w.created = nm; w.newForm = false; w.search = ""; w.results = [];
      good(ev); SFX.coin(); renderTablet(); return;
    }
    case "selMember": { const m = g.members.find(x=>x.number===v); w.member = m; w.search=""; w.results=[]; renderTablet(); return; }
    case "clearMember": w.member = null; w.created = null; if (w.payment==="Member Points") w.payment=null; renderTablet(); return;
    case "memberSkip": case "memberContinue": {
      const k = sp.member.kind;
      if (act==="memberSkip" && k!=="none") return mistake("member", k==="new"?t("m_memberNew"):t("m_memberMissing"), ev);
      if (k==="none" && w.member) return mistake("member", t("m_memberNone"), ev);
      if (k==="existing"){ const exp = expectedMember(); if (!w.member) return mistake("member", t("m_memberMissing"), ev); if (w.member.number!==exp.number) return mistake("member", t("m_memberWrong",{x:exp.name}), ev); }
      if (k==="new" && (!w.member || !w.created)) return mistake("member", t("m_memberNew"), ev);
      if (act==="memberSkip") w.member = null;
      good(ev); return go(4);
    }
    case "drink": w.builder = {mode:"drink", name:v, options:[]}; renderTablet(); return;
    case "dopt": { const b = w.builder; b.options = b.options.includes(v) ? b.options.filter(o=>o!==v) : b.options.concat(v); renderTablet(); return; }
    case "sandwich": w.builder = {mode:"sandwich", filling:null, bread:null, extras:[]}; renderTablet(); return;
    case "filling": w.builder.filling = v; renderTablet(); return;
    case "bread": w.builder.bread = v; renderTablet(); return;
    case "extra": { const b = w.builder; b.extras = b.extras.includes(v) ? b.extras.filter(o=>o!==v) : b.extras.concat(v); renderTablet(); return; }
    case "cancelBuilder": w.builder = null; renderTablet(); return;
    case "addDrink": case "addSandwich": {
      const b = w.builder;
      const got = act==="addDrink" ? {type:"drink",name:b.name,options:b.options.slice()} : {type:"sandwich",filling:b.filling,bread:b.bread,extras:b.extras.slice()};
      const idx = g.cust.remaining.find(i => itemMatches(sp.items[i], got));
      if (idx===undefined) return mistake("items", t("m_item"), ev);
      g.cust.remaining = g.cust.remaining.filter(i=>i!==idx);
      w.basket.push({ref:idx, label: got.type==="drink"?got.name:got.filling+" Sandwich", opts: got.type==="drink"?got.options.join(", "):[got.bread].concat(got.extras).join(", "), total:itemTotal(got)});
      w.builder = null; good(ev); renderTablet(); return;
    }
    case "remove": { const it = w.basket[+v]; if (!it) return; g.cust.remaining.push(it.ref); w.basket.splice(+v,1); renderTablet(); return; }
    case "toPayment":
      if (g.cust.remaining.length) return mistake("items", t("m_itemsMissing",{x:g.cust.remaining.map(i=>itemLabel(sp.items[i])).join(", ")}), ev);
      good(ev); return go(5);
    case "pay":
      if (v!==sp.pay.method) return mistake("payment", t("m_payment",{x:t("pay_"+sp.pay.method)}), ev);
      w.payment = v; w.cardOk = false; w.cash = ""; good(ev); return go(6);
    case "cardSim": w.cardOk = true; SFX.coin(); renderTablet(); return;
    case "payContinue":
      if (w.payment==="Cash" && r2(parseFloat(w.cash)||0)!==r2(sp.pay.given)) return mistake("pay", t("m_cash",{x:money(sp.pay.given)}), ev);
      good(ev); return go(7);
    case "place": return finishCustomer(ev);
  }
}
function useHint(){
  const g = S.game; if (!g || g.busy || !g.cust) return; const w = g.w, sp = g.cust.spec;
  let msg = "";
  switch (w.step){
    case 0: msg = t("h_location",{x:sp.loc}); break;
    case 1: msg = t("h_table",{x:sp.table}); break;
    case 2: msg = sp.allergens.length ? t("h_allergy",{x:sp.allergens.join(", ")}) : t("h_allergyNone"); break;
    case 3: { const m = sp.member; msg = m.kind==="none" ? t("h_memberNone") : m.kind==="new" ? t("h_memberNew",{x:`${m.first} / ${m.last} / ${fmtPhone(m.phone)}`}) : t("h_memberExisting",{x:expectedMember().number}); break; }
    case 4: msg = g.cust.remaining.length ? t("h_items",{x:g.cust.remaining.map(i=>itemLabel(sp.items[i])).join("; ")}) : t("h_itemsDone"); break;
    case 5: msg = t("h_payment",{x:sp.pay.method}); break;
    case 6: msg = w.payment==="Cash" ? t("h_cash",{x:(sp.pay.given||0).toFixed(2)}) : w.payment==="Card" ? t("h_card") : t("h_points"); break;
    default: msg = t("h_review");
  }
  g.hints++; g.cust.hints++; g.score = Math.max(0, g.score-25); renderHud();
  toast(msg + "  ·  " + t("hintCost"), "info");
}
function finishCustomer(ev){
  const g = S.game, c = g.cust; g.busy = true; good(ev);
  const bonus = Math.round(200 * c.patience / c.patienceMax);
  const pts = Math.max(50, 500 - 60*c.mistakes - 25*c.hints + bonus);
  g.score += pts;
  // apply points like the real app
  const w = g.w, total = basketTotal();
  if (w.member){ w.member.points += (w.payment==="Member Points" ? -pointsNeeded(total) : pointsEarned(total)); }
  w.step = 8; renderTablet(); renderHud();
  setMood("happy"); $("#bubble").classList.add("hidden");
  const cup = $("#cup"); cup.className = "cup"; void cup.offsetWidth; cup.classList.add("serve");
  SFX.coin();
  const sv = $("#served"); sv.classList.remove("hidden");
  sv.innerHTML = `<div>${esc(c.mistakes?t("servedTitle"):t("perfectTitle"))}<small>+${pts}</small></div>`;
  if (!c.mistakes) confetti();
  setTimeout(()=>{ if (S.game!==g) return; cup.className="cup"; sv.classList.add("hidden"); const cu=$("#cust"); cu.classList.remove("enter"); cu.classList.add("leave"); }, 1700);
  setTimeout(()=>{ if (S.game!==g) return; g.idx++; if (g.idx < g.specs.length) nextCustomer(); else finishShift(); }, 2800);
}
async function finishShift(){
  const g = S.game, p = S.me; clearInterval(g.timer);
  const limit = g.lv.type==="rush" ? [0,5] : [0,3];
  const stars = g.mistakes===limit[0] ? 3 : g.mistakes<=limit[1] ? 2 : 1;
  const rec = p.levels[g.level] || {stars:0,best:0};
  const newBest = g.score > (rec.best||0);
  p.levels[g.level] = {stars:Math.max(rec.stars||0,stars), best:Math.max(rec.best||0,g.score)};
  p.stats.served += g.specs.length; p.stats.mistakes += g.mistakes; p.stats.correct += g.correct; p.stats.hints += g.hints; p.stats.shifts++;
  p.stats.best = Math.max(p.stats.best, g.score);
  Object.keys(g.cats).forEach(k=> p.cats[k] = (p.cats[k]||0) + g.cats[k]);
  p.history.unshift({date:Date.now(), level:g.level, score:g.score, mistakes:g.mistakes, stars}); p.history = p.history.slice(0,15);
  if (!p.tutorialDone) p.tutorialDone = true;
  if (p.stats.shifts===1) p.tipsOn = false; // tips were on for the very first shift
  await saveProfile(p);
  const secs = Math.round((Date.now()-g.start)/1000), time = Math.floor(secs/60)+":"+String(secs%60).padStart(2,"0");
  const nextOpen = g.level<8;
  SFX.cheer(); confetti();
  const m = $("#modal"); m.classList.remove("hidden");
  m.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="resT">
    <svg viewBox="0 0 200 200" width="110" height="110" aria-hidden="true">${bigCupSVG().replace(/#fff/g,"#0a7a84")}</svg>
    <h2 id="resT">${esc(g.mistakes?t("shiftDone"):t("shiftPerfect"))}</h2>
    <div class="stars">${[1,2,3].map(i=>ICON.star(i<=stars).replace('class="on"',`class="on" style="animation-delay:${i*.2}s"`)).join("")}</div>
    ${newBest?`<p style="font-weight:800;color:var(--teal);margin:0">${esc(t("newBest"))}</p>`:""}
    <div class="res-grid"><div><b>${g.score}</b><span>${esc(t("resScore"))}</span></div><div><b style="color:${g.mistakes?"var(--coral)":"inherit"}">${g.mistakes}</b><span>${esc(t("resMistakes"))}</span></div><div><b>${time}</b><span>${esc(t("resTime"))}</span></div></div>
    <div class="row">${nextOpen?`<button class="btn primary" data-modal="next">${esc(t("next"))}</button>`:""}<button class="btn" data-modal="again">${esc(t("again"))}</button><button class="btn ghost" data-modal="hub">${esc(t("toHub"))}</button></div></div>`;
  const first = m.querySelector("button"); if (first) first.focus();
}
function exitGame(){ const g = S.game; if (g) clearInterval(g.timer); S.game = null; closeTour(); $("#modal").classList.add("hidden"); renderHub(); show("#scrHub"); window.scrollTo(0,0); }

/* =====================================================================
   TUTORIAL TOUR
   ===================================================================== */
const TOUR = [[null,"t1"],["#bubble","t2"],["#tablet","t3"],["#tabProgress","t4"],["#tabBasket","t5"],["#hudMistakes","t6"],["#hudPatience","t7"],["#btnHint","t8"],["#btnTips","t9"],["#btnTour","t10"]];
function startTour(){ S.tour = {i:0}; if (S.game) { S.game.w.builder = null; } $("#tour").classList.remove("hidden"); renderTour(); }
function closeTour(){ S.tour = null; $("#tour").classList.add("hidden"); }
async function endTour(){ closeTour(); if (S.me && !S.me.tutorialDone){ S.me.tutorialDone = true; await saveProfile(S.me); } }
function renderTour(){
  if (!S.tour) return; const [sel,key] = TOUR[S.tour.i]; const ring = $("#tourRing"), box = $("#tourBox");
  const el = sel ? $(sel) : null;
  if (el && !el.classList.contains("hidden")) el.scrollIntoView({block:"nearest",behavior:"instant"});
  const r = el && !el.classList.contains("hidden") ? el.getBoundingClientRect() : null;
  if (r && r.width){ const pad=8; Object.assign(ring.style,{left:(r.left-pad)+"px",top:(r.top-pad)+"px",width:(r.width+pad*2)+"px",height:(r.height+pad*2)+"px",opacity:1}); }
  else Object.assign(ring.style,{left:"50%",top:"50%",width:"0px",height:"0px",opacity:1});
  const last = S.tour.i===TOUR.length-1;
  box.innerHTML = `<h3>${esc(t(key+"h"))}</h3><p>${esc(t(key))}</p><div class="row"><span class="count">${S.tour.i+1} / ${TOUR.length}</span><div style="display:flex;gap:8px">${S.tour.i?`<button class="btn small ghost" data-tour="back">${esc(t("tourBack"))}</button>`:`<button class="btn small ghost" data-tour="skip">${esc(t("tourSkip"))}</button>`}<button class="btn small primary" data-tour="next">${esc(last?t("tourDone"):t("tourNext"))}</button></div></div>`;
  box.dir = S.lang==="ar"?"rtl":"ltr";
  const bw = box.offsetWidth, bh = box.offsetHeight, vw = innerWidth, vh = innerHeight;
  let left, top;
  if (!r || !r.width){ left = (vw-bw)/2; top = (vh-bh)/2; }
  else {
    const below = r.bottom + 16, above = r.top - bh - 16, side = r.right + 16;
    if (below + bh < vh) { top = below; left = r.left; }
    else if (above > 0) { top = above; left = r.left; }
    else if (side + bw < vw) { top = Math.max(12, r.top); left = side; }
    else { top = Math.max(12, vh - bh - 12); left = r.left; }
  }
  box.style.left = Math.max(12, Math.min(vw-bw-12, left))+"px"; box.style.top = Math.max(12, Math.min(vh-bh-12, top))+"px";
  const nb = box.querySelector('[data-tour="next"]'); if (nb) nb.focus({preventScroll:true});
}

/* =====================================================================
   EVENTS
   ===================================================================== */
document.addEventListener("click", e => {
  const lang = e.target.closest("[data-lang]"); if (lang) { setLang(lang.dataset.lang); return; }
  const chip = e.target.closest(".trainee-chip"); if (chip) { S.selectedLoginId = chip.dataset.pid; renderLogin(); $("#loginErr").textContent=""; $("#loginPin").focus(); return; }
  const lvl = e.target.closest("[data-level]"); if (lvl && !$("#scrHub").classList.contains("hidden")) { startLevel(+lvl.dataset.level); return; }
  const md = e.target.closest("[data-modal]"); if (md) { const g = S.game, a = md.dataset.modal; $("#modal").classList.add("hidden"); if (a==="hub") exitGame(); else startLevel(a==="next" ? Math.min(8,g.level+1) : g.level); return; }
  const tr = e.target.closest("[data-tour]"); if (tr) { const a = tr.dataset.tour; if (a==="skip") endTour(); else if (a==="back") { S.tour.i--; renderTour(); } else if (S.tour.i>=TOUR.length-1) endTour(); else { S.tour.i++; renderTour(); } return; }
});
$("#tabLogin").addEventListener("click", ()=>setLoginTab(true));
$("#tabNew").addEventListener("click", ()=>setLoginTab(false));
$("#formLogin").addEventListener("submit", doLogin);
$("#formNew").addEventListener("submit", doCreate);
$("#btnLogout").addEventListener("click", ()=>{ S.me = null; S.selectedLoginId = null; renderLogin(); setLoginTab(true); show("#scrLogin"); });
$("#btnHubTour").addEventListener("click", async ()=>{ if (S.me){ S.me.tutorialDone=false; await saveProfile(S.me); } startLevel(1); });
$("#screen").addEventListener("click", onTablet);
$("#screen").addEventListener("input", onTabletInput);
$("#screen").addEventListener("keydown", e=>{ if (e.key==="Enter" && e.target.id==="cashIn" && !$("#cashGo").disabled) $("#cashGo").click(); });
$("#btnHint").addEventListener("click", useHint);
$("#btnTips").addEventListener("click", async ()=>{ const g=S.game; if (!g) return; g.tips=!g.tips; S.me.tipsOn=g.tips; renderHud(); renderTablet(); await saveProfile(S.me); });
$("#btnTour").addEventListener("click", startTour);
$("#btnSound").addEventListener("click", ()=>{ S.sound=!S.sound; local.sound=S.sound; saveLocal(); renderHud(); });
$("#btnExit").addEventListener("click", exitGame);
addEventListener("resize", ()=>{ if (S.tour) renderTour(); });
addEventListener("keydown", e=>{ if (e.key==="Escape" && S.tour) endTour(); });

/* =====================================================================
   BOOT
   ===================================================================== */
$("#logoA").innerHTML = ICON.cup; $("#logoB").innerHTML = ICON.cup;
$("#loginArt").innerHTML = loginArtSVG();
applyLang(); renderLogin();
if (Object.keys(profiles()).length) setLoginTab(true);
connectDb();
// test hook (harmless in production)
window.__academy = { S, startLevel, L, genSpec, BASE_MEMBERS, speech };
}
