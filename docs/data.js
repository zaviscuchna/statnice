// Státnice z ekonomie: přepis ručně psaných zápisků (30 listů, fotky 18. 12. 2026); mikro 1 a opravy 21. 12. podle zpracovaných okruhů (PDF)
// Pole: id, o (obor), c (číslo), n (název), img (fotky), j (jak začít odpověď),
// b (bloky [nadpis, [body]]), v (vzorce), g (grafy k nakreslení), p (pozor, opravy),
// d (doplnit), q (otázky na sebezkoušení [otázka, odpověď]), s (souvisí), tab (tabulka)
// **text** = tučně

const TOPICS = [
{
  id: 'm1', o: 'mikro', c: 1, n: "Základní pojmy, trh, nabídka a poptávka", img: [],
  j: "Ekonomie je společenská věda o tom, jak lidé využívají vzácné zdroje k výrobě statků a jak je rozdělují a směňují. Kvůli vzácnosti musí každá společnost řešit, co, jak a pro koho vyrábět; v tržní ekonomice to koordinuje trh přes ceny. Cena vzniká střetem nabídky a poptávky v bodě tržní rovnováhy E, kde se poptávané množství rovná nabízenému.",
  b: [
    ["Ekonomie a vzácnost", ["**Ekonomie** = společenská věda o tom, jak lidé využívají vzácné zdroje k výrobě statků a služeb a jak je rozdělují a směňují. **Ekonomika** = skutečné hospodářství.", "**Vzácnost**: zdrojů je méně, než lidé chtějí. Víc jednoho statku = méně jiného (náklady obětované příležitosti).", "Tři otázky: **co** a kolik vyrábět, **jak** vyrábět, **pro koho** vyrábět.", "**Pozitivní** ekonomie popisuje, jaké to je; **normativní** říká, jaké by to mělo být.", "**Racionální** člověk volí nejlepší prostředky k cíli: maximalizuje užitek, minimalizuje náklady."]],
    ["Hranice produkčních možností", ["**HPM** = všechny kombinace dvou statků, které lze vyrobit při plném využití daných zdrojů a technologie.", "Na křivce = efektivní, uvnitř = neefektivní (nevyužité zdroje), vně = nedosažitelné.", "Pohyb po křivce = náklady obětované příležitosti. Víc zdrojů nebo lepší technologie posunou HPM ven."]],
    ["Dělba práce a vznik trhu", ["**Dělba práce** = rozčlenění výroby na činnosti, lidé se specializují → vyšší produktivita.", "Přirozená (pohlaví, věk, síla) × společenská (zemědělci a pastevci, řemesla, obchod, služby).", "Specializace → směna → trh. **Trh** = jakýkoli systém koupě a prodeje, fyzický i virtuální.", "Domácnosti a firmy se potkávají na trhu výrobků a služeb a na trhu výrobních faktorů (půda, práce, kapitál).", "**Neviditelná ruka trhu** (A. Smith, 1776): každý sleduje vlastní zisk, a ceny ho přitom vedou k tomu, co chtějí ostatní."]],
    ["Funkce ceny", ["**Informační**: cena signalizuje, čeho je nedostatek a čeho přebytek.", "**Alokační**: vysoká cena přitahuje výrobní faktory do odvětví, nízká je odvádí jinam.", "**Motivační**: odměňuje toho, kdo pružně reaguje, trestá toho, kdo nereaguje.", "**Diferenciační** (distribuční): změna ceny přinese jedněm zisk, jiným ztrátu."]],
    ["Nabídka a poptávka", ["**Poptávka D** = kolik kupující chtějí a mohou koupit při různých cenách; křivka klesá.", "**Nabídka S** = kolik prodávající nabízejí při různých cenách; křivka roste (zákon nabídky).", "Změna ceny = pohyb po křivce (mění se poptávané či nabízené množství). Změna jiného faktoru = posun křivky (mění se poptávka či nabídka).", "D posouvají: důchod, ceny substitutů a komplementů, preference, počet kupujících, očekávání.", "S posouvají: ceny vstupů, technologie, ceny výrobních substitutů a komplementů, počet firem, očekávání."]],
    ["Tržní rovnováha", ["**Rovnovážná cena P_E**: poptávané množství = nabízené množství; bod E = průsečík S a D.", "Cena nad P_E → převis nabídky (přebytek) → cena klesá. Cena pod P_E → převis poptávky (nedostatek) → cena roste.", "D doprava → P i Q rostou. S doleva → P roste, Q klesá. Opačné posuny působí opačně."]],
    ["Konkurence", ["**Konkurence** = střetávání protikladných zájmů subjektů na trhu.", "Tržní: cenová (nižší náklady → nižší cena) a necenová (kvalita, reklama).", "Mimotržní: lobbing, ale i korupce a průmyslová špionáž. Potenciální: hrozba vstupu nových firem.", "Dokonalá × nedokonalá konkurence (monopolistická konkurence, oligopol, monopol) → m5–m8."]]
  ],
  v: ["Rovnováha: Q_D(P_E) = Q_S(P_E)", "Převis nabídky = Q_S − Q_D (při P > P_E), převis poptávky = Q_D − Q_S (při P < P_E)", "Příklad: Q_D = 80 − 2P, Q_S = 2P → 80 − 2P = 2P → P_E = 20, Q_E = 40", "Náklady obětované příležitosti 1 jednotky X = ubrané Y / přidané X (|ΔY| / ΔX)"],
  g: ["Hranice produkčních možností: body na křivce, uvnitř (neefektivní) a vně (nedosažitelný)", "Schéma: domácnosti a firmy na trhu výrobků a služeb a na trhu výrobních faktorů", "Nabídka S, poptávka D a rovnováha E (P_E, Q_E)", "Převis nabídky nad P_E a převis poptávky pod P_E", "Posun po křivce (A → B) × posun křivky (A → C)", "Posun D nebo S a nová rovnováha E_1, případně obě změny zároveň"],
  p: ["Neplést posun po křivce s posunem křivky. Změna ceny samotného statku křivku D ani S neposune, mění jen poptávané nebo nabízené množství.", "Substitut působí u poptávky a u nabídky opačně: dražší substitut poptávku po statku zvýší, dražší výrobní substitut nabídku statku sníží.", "Převis nabídky (přebytek) je při ceně NAD rovnováhou, převis poptávky (nedostatek) při ceně POD ní."],
  d: [],
  q: [["Čím se liší ekonomie a ekonomika a čím pozitivní a normativní ekonomie?", "Ekonomie je věda, ekonomika je skutečné hospodářství, které ekonomie zkoumá. Pozitivní ekonomie popisuje, jak věci jsou (ověřitelná fakta), normativní hodnotí, jak by měly být."], ["Co ukazuje hranice produkčních možností?", "Všechny kombinace dvou statků, které lze vyrobit s danými zdroji a technologií. Body na ní jsou efektivní, uvnitř neefektivní, vně nedosažitelné; pohyb po ní ukazuje náklady obětované příležitosti."], ["Jak souvisí dělba práce se vznikem trhu?", "Dělba práce vede ke specializaci a vyšší produktivitě. Kdo se specializuje, nevyrobí si všechno sám a musí směňovat; ze směny vzniká trh, který koordinují ceny."], ["Jaké funkce plní tržní cena?", "Informační (signalizuje nedostatek a přebytek), alokační (přesouvá výrobní faktory mezi odvětvími), motivační (odměňuje pružné, trestá nepružné) a diferenciační neboli distribuční (jedněm přináší zisk, jiným ztrátu)."], ["Jaký je rozdíl mezi změnou poptávky a změnou poptávaného množství?", "Změna ceny samotného statku vyvolá pohyb po křivce D, tedy změnu poptávaného množství. Změna jiného faktoru (důchod, ceny substitutů a komplementů, preference) posune celou křivku, tedy změní poptávku."], ["Co se stane, když je cena nad rovnovážnou, a co když je pod ní?", "Nad P_E vznikne převis nabídky (přebytek), firmy nemají odbyt a cenu snižují. Pod P_E vznikne převis poptávky (nedostatek) a cena roste. V obou případech se trh vrací do rovnováhy E."]],
  s: ["m2", "m3", "m5", "ma5", "ma15"]
},
{
  id: 'm2', o: 'mikro', c: 2, n: 'Chování spotřebitele a poptávka', img: ['IMG_4900.jpg'],
  j: 'Spotřebitel nakupuje statky a služby, aby uspokojil své potřeby, a s omezeným důchodem chce co nejvyšší užitek. Užitek vykládají dvě teorie (kardinalistická a ordinalistická). Optimum spotřebitele je bod, kde se linie rozpočtu dotýká nejvyšší dosažitelné indiferenční křivky, a z optim při různých cenách se odvodí poptávka.',
  b: [
    ['Užitek', [
      '**Celkový užitek TU** = užitek ze všech spotřebovaných jednotek.',
      '**Mezní užitek MU** = o kolik vzroste užitek z další jednotky.',
      '**Zákon klesajícího mezního užitku**: první sklenice vody má největší užitek, poslední minimální. MU klesá, TU roste stále pomaleji až do bodu nasycení, kde MU = 0.'
    ]],
    ['Dvě teorie užitku', [
      '**Kardinalistická**: užitek je měřitelný v jednotkách užitku (graf TU s bodem nasycení).',
      '**Ordinalistická**: užitek měřit nejde, spotřebitel kombinace jen seřadí podle preferencí (B < E, C > E, C > B, E = A).'
    ]],
    ['Indiferenční křivky a linie rozpočtu', [
      '**Indiferenční křivka** = všechny kombinace statků X a Y se stejným užitkem. Soustava křivek = indiferenční mapa; vzdálenější křivka = vyšší užitek.',
      'Křivka klesá: když přidám X, musím ubrat Y, aby užitek zůstal stejný.',
      '**Linie rozpočtu** = kombinace, které si spotřebitel může dovolit při daném důchodu. Její sklon = poměr cen X a Y (podle toho, který statek je levnější, je plošší nebo strmější).'
    ]],
    ['Optimum spotřebitele', [
      'Spotřebitel chce maximalizovat užitek při daném důchodu.',
      'Spojení indiferenčních křivek a linie rozpočtu: optimum E je bod dotyku linie rozpočtu s nejvyšší dosažitelnou indiferenční křivkou = nejlepší dosažitelná kombinace.'
    ]],
    ['Poptávka', [
      'Ukazuje, jak se mění poptávané množství Q v závislosti na ceně P, za podmínky neměnného důchodu a cen ostatních statků (substitutů).',
      'Odvodí se z optim spotřebitele při různých cenách (na listu ceny 40 / 20 / 10 → množství 2 / 4 / 5). V kardinalistickém pojetí kopíruje křivku MU.',
      '**Tržní poptávka** = součet individuálních poptávek.'
    ]]
  ],
  v: ['Rozpočtové omezení: I = P_X · X + P_Y · Y', 'Optimum: MU_X / P_X = MU_Y / P_Y', 'MRS = MU_X / MU_Y; v optimu MRS = P_X / P_Y'],
  g: ['TU s bodem nasycení a pod ním klesající MU', 'Indiferenční mapa + linie rozpočtu + optimum E', 'Odvození poptávky: tři optima při třech cenách → tři body na křivce D'],
  p: [],
  d: ['Podmínku optima vzorcem (MU_X/P_X = MU_Y/P_Y) a mezní míru substituce MRS.', 'Substituční a důchodový efekt změny ceny.', 'Druhy statků: normální, méněcenné (inferiorní), Giffenovy; substituty a komplementy.', 'Cenovou elasticitu poptávky E_D = %ΔQ / %ΔP (nad 1 elastická, pod 1 neelastická).', 'Co posouvá poptávku: důchod, ceny jiných statků, preference, očekávání, počet kupujících.'],
  q: [
    ['Jaký je rozdíl mezi kardinalistickou a ordinalistickou teorií užitku?', 'Kardinalistická: užitek jde změřit v jednotkách. Ordinalistická: měřit nejde, spotřebitel kombinace jen seřadí podle preferencí (indiferenční křivky).'],
    ['Co říká zákon klesajícího mezního užitku?', 'Každá další jednotka přináší menší přírůstek užitku než předchozí. TU roste stále pomaleji, v bodě nasycení je MU = 0.'],
    ['Proč má indiferenční křivka záporný sklon?', 'Aby užitek zůstal stejný, musí spotřebitel za každou jednotku X navíc obětovat část Y.'],
    ['Kde leží optimum spotřebitele?', 'V bodě dotyku linie rozpočtu s nejvyšší dosažitelnou indiferenční křivkou: MRS = poměr cen, tedy MU_X/P_X = MU_Y/P_Y.'],
    ['Jak se z optima spotřebitele odvodí poptávka?', 'Měním cenu jednoho statku, linie rozpočtu se otáčí, najdu nová optima a dvojice cena–množství vynesu do grafu P–Q. Tržní poptávka je součet individuálních.'],
    ['Co určuje sklon a polohu linie rozpočtu?', 'Sklon = poměr cen obou statků. Rovnoběžný posun způsobí změna důchodu.']
  ],
  s: ['m4', 'm5', 'm13']
},
{
  id: 'm3', o: 'mikro', c: 3, n: 'Chování firmy a nabídka', img: ['IMG_4901.jpg'],
  j: 'Firma nakupuje výrobní faktory, v produkčním procesu z nich vyrábí a výstupy prodává. Východiskem mikroekonomie je, že maximalizuje zisk: vyrábí tolik, aby platilo MR = MC. Nabídka firmy je rostoucí část křivky mezních nákladů.',
  b: [
    ['Firma', [
      'Nákup výrobních faktorů → produkční proces → prodej výstupů → nabídka S.',
      'Cíl: **maximalizace zisku** = východisko mikroekonomie (neziskové organizace mají i jiné cíle).'
    ]],
    ['Náklady', [
      '**Fixní FC** nezávisí na rozsahu činnosti (budovy, stroje, sklady). **Variabilní VC** se mění s rozsahem (energie, suroviny, práce). TC = FC + VC.',
      '**Explicitní** = platím je jiným (suroviny, práce). **Implicitní** = nejsou vidět, to, co obětuji (např. potenciální nájem, který bych z vlastní budovy mohl mít).',
      '**Náklady obětované příležitosti** = spotřebou faktoru už nemůžu vyrobit něco jiného.'
    ]],
    ['Krátké a dlouhé období', [
      'V krátkém období se fixní náklady nemění, mění se jen variabilní.',
      'V dlouhém období firma může měnit všechny vstupy, nic není konstantní.'
    ]],
    ['Produkt firmy', [
      'Vstupy → transformace → výstupy (produkt).',
      '**TP** celkový produkt (produkce za období), **AP** = TP / F (produkce na 1 výrobní faktor), **MP** = ΔTP / ΔF (přírůstek TP zapojením dalšího faktoru).',
      'MP nejdřív roste, pak klesá; když je MP záporný, TP klesá (zaměstnanců je příliš).'
    ]],
    ['Optimum a zisk', [
      '**MR = MC** = optimum produkce; vyrábět navíc se vyplatí, dokud MC < MR.',
      'Zisk = TR − TC (celkové příjmy minus celkové náklady).'
    ]],
    ['Nabídka a její elasticita', [
      'Nabídka firmy je totožná s rostoucí částí MC (nad minimem AVC). **Tržní nabídka** = součet nabídek firem.',
      'Je rostoucí: vyšší produkce = vyšší poptávka po faktorech, faktory jsou omezené a vzácné, tak zdražují → vyšší produkce = vyšší náklady.',
      '**Elasticita nabídky** = jak se změní nabízené množství, když se změní cena. Neelastická: Q se skoro nemění (strmá S). Elastická: Q výrazně reaguje (plochá S).'
    ]]
  ],
  v: ['TC = FC + VC', 'AC = TC / Q, AVC = VC / Q, AFC = FC / Q', 'MC = ΔTC / ΔQ', 'AP = TP / F, MP = ΔTP / ΔF', 'Zisk = TR − TC', 'E_S = %ΔQ / %ΔP'],
  g: ['TC, VC a FC v krátkém období (FC vodorovně, TC = VC posunutá nahoru o FC)', 'MC protínající AVC a AC v jejich minimech', 'Optimum MR = MC', 'Elasticita nabídky: strmá a plochá S'],
  p: ['Na listu chybí křivky AC a AVC. Bez nich nevysvětlíš bod zvratu a bod uzavření firmy, na které se u zkoušky často ptají.', 'Nabídka není celá křivka MC, jen její rostoucí část nad minimem AVC.'],
  d: ['Bod zvratu: P = min AC (zisk nulový). Bod uzavření firmy: P = min AVC (pod ním firma v krátkém období přestane vyrábět).', 'Úspory z rozsahu v dlouhém období (dlouhodobá AC ve tvaru U).', 'Co posouvá nabídku: ceny vstupů, technologie, daně a dotace, počet firem, očekávání.'],
  q: [
    ['Jaký je rozdíl mezi fixními a variabilními náklady? Dej příklady.', 'FC nezávisí na objemu výroby (nájem, stroje, budovy), VC rostou s výrobou (suroviny, energie, mzdy dělníků).'],
    ['Co jsou implicitní náklady?', 'Náklady, které firma nikomu neplatí, ale obětuje je: nájem, který by dostala za vlastní budovu, mzda, kterou by majitel měl jinde. Patří k nákladům obětované příležitosti.'],
    ['Čím se liší krátké a dlouhé období?', 'V krátkém je aspoň jeden faktor fixní (FC se nemění), v dlouhém lze měnit všechny vstupy.'],
    ['Proč firma vyrábí tam, kde MR = MC?', 'Dokud další jednotka přinese víc (MR), než stojí (MC), zisk roste. Kde se vyrovnají, je zisk největší; každá další jednotka by ho snižovala.'],
    ['Proč je křivka nabídky rostoucí?', 'Vyšší výroba znamená vyšší mezní náklady (klesající výnosy, dražší vzácné faktory). Firma vyrobí víc jen za vyšší cenu. Nabídka firmy = rostoucí část MC.'],
    ['Co je elasticita nabídky?', 'Citlivost nabízeného množství na změnu ceny: E_S = %ΔQ / %ΔP. Nad 1 elastická, pod 1 neelastická.']
  ],
  s: ['m4', 'm5', 'm9']
},
{
  id: 'm4', o: 'mikro', c: 4, n: 'Produkční funkce a izokvanty', img: ['IMG_4902.jpg'],
  j: 'Produkce je přeměna vstupů (výrobních faktorů) na výstupy. Produkční funkce Q = f(L, K) ukazuje, kolik se vyrobí z daného množství práce a kapitálu. V krátkém období platí zákon klesajících výnosů z variabilního faktoru, v dlouhém období se kombinace faktorů zobrazují izokvantami.',
  b: [
    ['Produkce', [
      'Produkce = výroba statků a služeb (výstupy). Vyžaduje výrobní faktory (vstupy) a transformační proces (technologie, know-how).',
      'Záleží na kombinaci faktorů a hrají roli ceny výrobních faktorů.'
    ]],
    ['Produkční funkce', [
      'Vztah mezi výrobními faktory a celkovým produktem TP; ukazuje závislost produkce na množství faktorů.',
      '**Q = f(L, K)**: Q objem produkce, L práce, K kapitál.'
    ]],
    ['Krátké období: zákon klesajících výnosů', [
      'Stroje jsou fixní (FC), noví lidé jsou variabilní (VC).',
      'TP roste nejdřív zrychleně (zpočátku to jde pomalu, člověk je na všechno sám → pak synergie, dělba práce), od bodu A zpomaleně (tam je MP nejvyšší), v bodě B je nejvyšší AP, v bodě C je maximum TP a dál klesá (lidé si překážejí, nezbývají stroje).',
      '**AP_L** = TP / L = Q / L (průměrný produkt práce). **MP_L** = ΔQ / ΔL (mezní produkt, derivace TP).',
      'MP protíná AP v maximu AP; MP = 0 tam, kde je TP maximální (C). ARP a MRP = průměrný a mezní výnosový produkt (produkt × cena).'
    ]],
    ['Izokvanta', [
      'Ukazuje všechny kombinace dvou vstupů (stroje × lidé), které vedou ke stejnému objemu Q. Čím dál od počátku, tím vyšší Q.',
      '**Pohyb po izokvantě** = změna poměru strojů a lidí při stejné produkci. **Přechod na jinou izokvantu** = změna objemu produkce.',
      'Čára „rozpočet firmy“ v grafu = **izokosta**.'
    ]],
    ['Tvary', [
      '**Dokonalé substituty**: izokvanta je přímka, faktory se dají plně nahradit (příklad ze spotřeby: pepsi × cola).',
      '**Dokonalé komplementy**: tvar L, faktory jen v pevném poměru (konzole + hry: když zdraží konzole, klesne poptávka i po hrách).'
    ]]
  ],
  v: ['Q = f(L, K)', 'AP_L = Q / L, MP_L = ΔQ / ΔL', 'MRTS = −ΔK / ΔL = MP_L / MP_K', 'Optimum výrobce: MP_L / w = MP_K / r'],
  g: ['TP s body A, B, C', 'AP a MP pod sebou (MP protíná AP v jeho maximu, MP = 0 pod maximem TP)', 'Izokvantová mapa + izokosta + bod optima', 'Substituty (přímka) a komplementy (L)'],
  p: ['Pepsi × cola a konzole × hry jsou příklady ze spotřeby. U izokvant mluv o faktorech: dokonale zastupitelné faktory → přímka, faktory v pevném poměru (jeden řidič + jeden autobus) → tvar L.', 'Čáru „rozpočet firmy“ u zkoušky pojmenuj správně: izokosta.', 'V zápiscích TP zpomaluje až od bodu B. Správně zpomaluje už od bodu A, kde je MP nejvyšší (inflexní bod TP); v bodě B je nejvyšší AP a MP ho tam protíná.'],
  d: ['Izokosta = kombinace faktorů za stejné celkové náklady; optimum výrobce = dotyk izokvanty s izokostou.', 'Mezní míra technické substituce MRTS.', 'Výnosy z rozsahu v dlouhém období: rostoucí, konstantní, klesající (zdvojnásobím všechny vstupy → produkce víc / přesně / méně než dvakrát).', 'Tři fáze produkce: racionální je fáze II (od maxima AP do maxima TP).'],
  q: [
    ['Co vyjadřuje produkční funkce?', 'Vztah mezi množstvím výrobních faktorů a objemem produkce: Q = f(L, K).'],
    ['Co říká zákon klesajících výnosů z variabilního faktoru?', 'Když k fixnímu faktoru přidávám další jednotky variabilního, přírůstek produkce (MP) od určitého bodu klesá, až může být záporný.'],
    ['Jak spolu souvisí MP a AP?', 'Když MP > AP, AP roste; když MP < AP, AP klesá. MP protíná AP v jeho maximu. Kde MP = 0, je TP maximální.'],
    ['Co je izokvanta a co znamená pohyb po ní?', 'Množina kombinací dvou vstupů se stejnou produkcí. Pohyb po ní = jiný poměr strojů a lidí, stejný objem.'],
    ['Jak vypadá izokvanta u dokonalých substitutů a komplementů?', 'Substituty: přímka. Komplementy: tvar L.'],
    ['Kde je optimum výrobce?', 'Kde se izokosta dotýká nejvyšší dosažitelné izokvanty: MP_L / w = MP_K / r.']
  ],
  s: ['m3', 'm10', 'm14']
},
{
  id: 'm5', o: 'mikro', c: 5, n: 'Dokonalá konkurence', img: ['IMG_4904.jpg'],
  j: 'Dokonalá konkurence je abstraktní model trhu s mnoha malými firmami, homogenním produktem, úplnými informacemi a bez bariér vstupu. Firma je příjemcem ceny: poptávka po její produkci je vodorovná, P = MR = AR, a objem výroby určí zlaté pravidlo MR = MC.',
  b: [
    ['Předpoklady dokonalého trhu', [
      'Poptávka po produkci firmy je dokonale elastická.',
      'Úplná informovanost kupujících i prodávajících; nulové náklady na změnu dodavatele.',
      'Homogenní produkt; velký počet firem i domácností.',
      'Nikdo neovlivní cenu; žádné bariéry vstupu na trh.'
    ]],
    ['Model, ne realita', [
      'Jen abstraktní pojem, který se realitě někdy blíží (zemědělské komodity, akcie na burze).',
      'Žádný subjekt nemůže ovlivnit cenu → poptávka po produkci jedné firmy je vodorovná.'
    ]],
    ['Firma × odvětví', [
      '**Tržní poptávka** je klesající (platí zákon klesající poptávky), protože se mění cena.',
      '**Jedna firma** prodá za danou cenu, kolik chce: D = AR = MR = P.',
      'Průměrný příjem AR = cena statku. Mezní příjem MR = o kolik vzroste TR prodejem další jednotky.'
    ]],
    ['Určení optimální produkce', [
      'Zlaté pravidlo **MR = MC**; protože MR = P, vyrábí firma tam, kde P = MC.',
      'Když je daná cena P, její průsečík s MC určí objem produkce Q_E = kolik má firma vyrábět.',
      '**Tržní nabídka** = součet MC firem (S = MC); tržní cena vzniká v průsečíku tržní S a D (bod E).'
    ]]
  ],
  v: ['P = AR = MR', 'Optimum: P = MC', 'TR = P · Q'],
  g: ['Tržní S a D → rovnovážná cena', 'Vodorovná poptávka firmy D = AR = MR', 'P = MC a Q_E', 'Dlouhodobá rovnováha: P = min AC'],
  p: [],
  d: ['Krátké období: firma může mít ekonomický zisk (P > AC) i ztrátu; vyrábí, dokud P ≥ min AVC (bod uzavření).', 'Dlouhé období: zisk přiláká nové firmy (bez bariér) → nabídka roste, cena klesá až na P = min AC → nulový ekonomický zisk (jen normální zisk).', 'Efektivnost DK: alokační (P = MC) a výrobní (P = min AC).'],
  q: [
    ['Vyjmenuj předpoklady dokonalé konkurence.', 'Mnoho malých firem i kupujících, homogenní produkt, úplné informace, volný vstup a výstup, nikdo neovlivní cenu, nulové náklady na změnu dodavatele.'],
    ['Proč je poptávka po produkci jedné firmy vodorovná?', 'Firma je tak malá, že cenu neovlivní: za tržní cenu prodá libovolné množství, za vyšší nic. Proto D = AR = MR = P.'],
    ['Jak firma v DK určí objem výroby?', 'Podle MR = MC, a protože MR = P, vyrábí tam, kde P = MC.'],
    ['Jaký zisk má firma v DK v dlouhém období a proč?', 'Nulový ekonomický zisk (jen normální). Zisk přiláká nové firmy, nabídka vzroste a cena klesne na minimum AC.'],
    ['Kde v realitě najdeš trh blízký DK?', 'Zemědělské komodity, burza akcií, devizový trh: mnoho účastníků a stejný produkt.']
  ],
  s: ['m3', 'm6', 'm9']
},
{
  id: 'm6', o: 'mikro', c: 6, n: 'Nedokonalá konkurence a monopolistická konkurence', img: ['IMG_4903.jpg'],
  j: 'Na nedokonalém trhu mohou výrobci ovlivnit cenu a prodávají nad mezními náklady. Patří sem monopolistická konkurence, oligopol a monopol. Monopolistická konkurence má mnoho firem a volný vstup jako dokonalá konkurence, ale diferencovaný produkt, takže každá firma má svůj malý trh.',
  b: [
    ['Nedokonalý trh', [
      'Výrobci ovlivňují cenu; prodávají za cenu vyšší než MC.',
      'Nikdo není úplně informován; produkt je diferencovaný a specifický.',
      'Stále zbývají mezery a prostor pro nové podnikání.',
      'Pro srovnání dokonalý trh = velký počet malých firem bez vlivu na cenu.'
    ]],
    ['Formy nedokonalé konkurence', [
      'Monopolistická konkurence, oligopol, monopol.'
    ]],
    ['Monopolistická konkurence', [
      'Působí velký počet firem, které uspokojují stejnou potřebu → nutná **diferenciace** (reklama, marketing) = nástroj konkurenceschopnosti.',
      'Odlišením se firma snaží o svůj „malý trh“, odtud název; na něm je cenovým tvůrcem.',
      'Zároveň volný vstup, bez bariér.',
      'Příklady: cestovní kanceláře, kosmetika, kadeřnictví.',
      'Podobá se DK (hodně firem), ale kvůli diferencovanému produktu je to nedokonalá konkurence.'
    ]],
    ['Zisk netrvá dlouho', [
      'Krátkodobě má firma díky odlišení ekonomický zisk (cena P₁ nad AC v množství Q₁, kde MR = MC).',
      'Ostatní firmy zisk vidí, napodobují a vstupují na trh (bez bariér) → na každou firmu připadá menší část trhu → její poptávka klesá, až se dotkne dlouhodobých průměrných nákladů AC.',
      'Pak TR = TC (nulový ekonomický zisk); kdo má TR < TC, má ztrátu a odchází z trhu. Firmy následují změnu ceny.'
    ]]
  ],
  tab: {
    h: ['Struktura', 'Firem', 'Produkt', 'Bariéry vstupu', 'Vliv na cenu', 'Příklad'],
    r: [
      ['Dokonalá konkurence', 'velmi mnoho', 'homogenní', 'žádné', 'žádný', 'obilí, akcie'],
      ['Monopolistická konkurence', 'mnoho', 'diferencovaný', 'žádné, volný vstup', 'malý', 'kadeřnictví'],
      ['Oligopol', 'několik', 'homogenní i diferencovaný', 'velké', 'značný, závislý na ostatních', 'auta, mobilní operátoři'],
      ['Monopol', 'jedna', 'bez blízkých substitutů', 'velmi vysoké', 'cenový tvůrce', 'železniční síť']
    ]
  },
  v: ['Optimum: MR = MC', 'Dlouhodobě: P = AC (poptávka se dotýká AC)'],
  g: ['Monopolistická konkurence krátkodobě (zisk)', 'Monopolistická konkurence dlouhodobě: poptávka d tečnou k AC, MR = MC pod bodem dotyku'],
  p: [],
  d: ['Nevyužitá kapacita: v dlouhodobé rovnováze se poptávka dotýká AC vlevo od jejího minima, firma vyrábí méně, než by bylo nejlevnější, a P > MC.', 'Necenová konkurence: kvalita, design, služby, poloha, reklama.', 'Srovnávací tabulka čtyř tržních struktur (výše) se hodí ke každé otázce 5–8.'],
  q: [
    ['Čím se nedokonalý trh liší od dokonalého?', 'Výrobci ovlivňují cenu, prodávají nad MC, produkt je diferencovaný, informace nejsou úplné; často existují bariéry vstupu.'],
    ['Jaké formy nedokonalé konkurence znáš?', 'Monopolistická konkurence, oligopol, monopol (na straně poptávky monopson).'],
    ['Co má monopolistická konkurence společného s DK a čím se liší?', 'Společné: mnoho firem, volný vstup. Rozdíl: diferencovaný produkt, firma má vlastní klesající poptávku a cenu ovlivní.'],
    ['Proč firma v monopolistické konkurenci nemá dlouhodobě zisk?', 'Zisk přiláká napodobitele, kteří volně vstoupí; poptávka každé firmy klesá, až se dotkne AC a zisk je nulový.'],
    ['Dej tři příklady monopolistické konkurence.', 'Kadeřnictví, restaurace, cestovní kanceláře, kosmetika, oblečení.']
  ],
  s: ['m5', 'm7', 'm8', 'm15']
},
{
  id: 'm7', o: 'mikro', c: 7, n: 'Nedokonalá konkurence a oligopol', img: ['IMG_4905.jpg'],
  j: 'Oligopol je trh několika velkých, vzájemně závislých firem s velkým podílem na trhu. Každá firma musí počítat s reakcí ostatních, což vysvětluje zalomená poptávka. Firmy se mohou domluvit (kartel, u nás nelegální) nebo následovat vůdce (cenové vůdcovství).',
  b: [
    ['Znaky oligopolu', [
      'Malý počet firem, které si konkurují; velký podíl na trhu.',
      'Zpravidla velké firmy (v malém městě stačí tři menší).',
      'Vysoká vzájemná závislost: změna u jedné firmy hned ovlivní ostatní, protože je jich málo.'
    ]],
    ['Druhy', [
      '**Homogenní**: víceméně stejný produkt (ocel), i tak tu jsou preference.',
      '**Diferencovaný**: odvětví uspokojuje stejnou potřebu, ale s trochu jiným produktem (auta, cigarety).'
    ]],
    ['Zalomená poptávka', [
      'Když firma jde s cenou nahoru, ostatní ji nenásledují: nad zlomem je poptávka plochá (elastická), firma ztratí zakázky.',
      'Když jde konkurence s cenou dolů, ostatní ji následují: pod zlomem je poptávka strmá (neelastická), zákazníky nezíská.',
      'Proto jsou ceny v oligopolu stabilní.'
    ]],
    ['Smluvní oligopol = kartel', [
      'Koordinace cenové a výrobní politiky (ceny, rozdělování trhu). Nejznámější je cenový kartel, chová se podobně jako monopol.',
      'Omezuje volnou soutěž. U nás nelegální, dohlíží **ÚOHS** (Úřad pro ochranu hospodářské soutěže, Brno).',
      'Těžko se odhaluje, důkazy nebývají písemné. U nás šetření u mléka, vajec, masa a másla: kartel neprokázán, oligopol ano.',
      'Mezinárodní kartel, který nikdo nestíhá: OPEC.'
    ]],
    ['Oligopol s dominantní firmou', [
      'Méně zjevná forma než kartel = **cenové vůdcovství**.',
      'Malé firmy se musí přizpůsobit velké, jinak krach.'
    ]]
  ],
  v: [],
  g: ['Zalomená poptávka (plochá nad zlomem, strmá pod ním; MR má v místě zlomu mezeru)'],
  p: [],
  d: ['Mezera v MR pod zlomem: MC se může posunout, a cena se přesto nezmění.', 'Teorie her a vězňovo dilema: proč kartely bývají nestabilní (každý člen má motivaci podvádět).', 'Modely Cournot (soutěž v množství) a Bertrand (soutěž v cenách), pokud je máš v sylabu.', 'Míra koncentrace trhu (podíl největších firem, Herfindahlův index).'],
  q: [
    ['Jaké jsou znaky oligopolu?', 'Několik velkých firem, velký podíl na trhu, bariéry vstupu, silná vzájemná závislost.'],
    ['Vysvětli zalomenou poptávku.', 'Zdražení konkurence nenásleduje (plochá část, firma ztrácí zákazníky), zlevnění následuje (strmá část, zákazníky nezíská). Ceny proto zůstávají stabilní.'],
    ['Co je kartel a kdo u nás dohlíží na hospodářskou soutěž?', 'Dohoda firem o cenách, množství nebo rozdělení trhu; chová se jako monopol. V ČR zakázaný, dohlíží ÚOHS v Brně.'],
    ['Rozdíl mezi homogenním a diferencovaným oligopolem?', 'Homogenní: stejný produkt (ocel, cement). Diferencovaný: odlišné produkty na stejnou potřebu (auta, cigarety).'],
    ['Co je cenové vůdcovství?', 'Dominantní firma stanoví cenu a menší firmy ji bez formální dohody následují.']
  ],
  s: ['m6', 'm8', 'm15']
},
{
  id: 'm8', o: 'mikro', c: 8, n: 'Nedokonalá konkurence a monopol', img: ['IMG_4906.jpg'],
  j: 'Monopol je jediná firma na trhu bez blízkých substitutů, chráněná bariérami vstupu. Je cenovým tvůrcem: poptávka po jeho produkci je celá tržní poptávka, takže si volí cenu, nebo množství (ne obojí). Vyrábí podle MR = MC a cenu odečte z poptávky nad tímto množstvím.',
  b: [
    ['Znaky monopolu', [
      '1 firma na celém trhu, bez konkurence, nikdo nemá stejný produkt.',
      'Riziko substitutů: čím vzdálenější substituty, tím menší riziko.',
      'Cenu si určuje sám = **cenový tvůrce**, ale je vázán poptávkou: čím vyšší cena, tím méně prodá.',
      '**Bariéry** vstupu do odvětví, nikdo jiný se nedostane.'
    ]],
    ['Poptávka a příjmy', [
      'Firma je celé odvětví: poptávka po její produkci = tržní poptávka, AR = P.',
      'Nižší produkce = vyšší cena, vyšší produkce = nižší cena; poptávka je dána ochotou spotřebitelů platit.',
      'TR má tvar obráceného U, maximum tam, kde MR = 0.'
    ]],
    ['Optimum monopolu', [
      'Zlaté pravidlo **MC = MR** → množství Q; cenu P monopol odečte z poptávky nad tímto Q.',
      'Zisk monopolu = (P − AC) × Q (obdélník v grafu).',
      'Může rozhodnout o ceně, nebo o množství.'
    ]],
    ['Vznik monopolu', [
      '**Zákonný monopol**: licence, patent (Česká pošta).',
      '**Přirozený monopol**: ekonomicky výhodné, aby byla jen 1 firma, protože vstup další by zvýšil průměrné náklady i cenu. Typicky vysoké fixní náklady: železnice (Správa železnic).'
    ]],
    ['Bariéry vstupu', [
      'a) administrativní = patenty, licence',
      'b) přírodní = vlastnictví zdroje',
      'c) ekonomické = silná značka, úspory z rozsahu',
      'd) právní = daná zákonem (dřív Česká pošta)'
    ]]
  ],
  v: ['Optimum: MR = MC', 'Zisk = (P − AC) · Q', 'TR je maximální při MR = 0'],
  g: ['Monopol: D = AR, MR pod ní (u přímkové D dvakrát strmější), MC a AC, Q z MR = MC, P z poptávky, obdélník zisku', 'TR jako obrácené U'],
  p: ['Na listu stojí „nabídka firmy = tržní nabídka“. Přesněji: monopol nemá klasickou křivku nabídky, protože si cenu volí sám; firma je celé odvětví.'],
  d: ['Ztráta mrtvé váhy: monopol vyrábí méně a dráž než DK (P > MC), společnost přichází o část přebytku.', 'Cenová diskriminace (různé ceny pro různé skupiny: studentské slevy, jízdné).', 'Regulace monopolu: cenová regulace (ERÚ u energií), antimonopolní zákon, ÚOHS.', 'Monopson = jediný kupující (viz mikro 12).'],
  q: [
    ['Jaké jsou znaky monopolu?', 'Jediná firma, žádné blízké substituty, bariéry vstupu, cenový tvůrce.'],
    ['Jak monopol určí cenu a množství?', 'Množství tam, kde MR = MC; cenu odečte z poptávkové křivky nad tímto množstvím. Platí P > MC.'],
    ['Proč nemůže monopol určit cenu i množství zároveň?', 'Je vázán poptávkou: když zvolí cenu, poptávka určí množství, a naopak.'],
    ['Co je přirozený monopol? Příklad.', 'Odvětví s tak vysokými fixními náklady, že je nejlevnější, když trh obsluhuje jedna firma (železniční síť, rozvod vody, elektrické sítě).'],
    ['Vyjmenuj bariéry vstupu.', 'Administrativní (patent, licence), přírodní (vlastnictví zdroje), ekonomické (značka, úspory z rozsahu), právní (zákon).'],
    ['Proč je monopol pro společnost horší než DK?', 'Vyrábí méně za vyšší cenu (P > MC), vzniká ztráta mrtvé váhy a spotřebitelé přicházejí o přebytek.']
  ],
  s: ['m6', 'm7', 'm15']
},
{
  id: 'm9', o: 'mikro', c: 9, n: 'Zisk a alternativní cíle firmy', img: ['IMG_4907.jpg'],
  j: 'Zisk je rozdíl celkových příjmů a celkových nákladů. Ekonom do nákladů počítá i implicitní náklady, proto rozlišuje účetní, normální a ekonomický zisk. Maximalizace zisku (MR = MC) je základní cíl firmy, ale firmy sledují i jiné cíle: obrat, růst, stabilitu, pověst.',
  b: [
    ['Druhy zisku', [
      '**Zisk = TR − TC.**',
      '**Normální zisk** = běžná míra zisku, tedy kolik by vložené prostředky vynesly v nejlepším jiném užití. Ekonomie ho počítá do nákladů (implicitní náklady), proto je při něm ekonomický zisk nulový.',
      '**Ekonomický zisk** = přesahuje běžnou míru normálního zisku.',
      '**Účetní zisk** = TR − explicitní náklady.',
      'Celkové (ekonomické) náklady = explicitní (peněžní výdaje: mzdy, suroviny) + implicitní (nejsou vidět: vlastní prostory, potenciální obětované příležitosti).'
    ]],
    ['Příjmy firmy', [
      'Cílem je prodej S+S: firmu neživí výroba, ale peněžní prodej. Velikost příjmů ovlivňuje zisk.',
      '**TR** = celkový příjem = celková peněžní částka = P · Q.',
      '**AR** = průměrný příjem = peníze z prodané jednotky (Kč / kus) = TR / Q.',
      '**MR** = mezní příjem = jak se změní příjem prodejem 1 kusu navíc = ΔTR / ΔQ.'
    ]],
    ['Grafy příjmů a nákladů', [
      '**Dokonalá konkurence**: TR je přímka, mezi dvěma body zvratu je zisk, mimo ně ztráta; MR = AR = P.',
      '**Nedokonalá konkurence**: TR má tvar obráceného U, AR klesá, MR leží pod AR.',
      'Kolik vyrábět: tam, kde MC = MR.'
    ]],
    ['Cíle firmy', [
      'Hlavní: **maximalizace zisku**.',
      'Dále: vyšší platy, vyšší obrat (ty zisk zpravidla podporují), technologické vůdcovství, stabilita podniku, dobrá image a pověst (dobrý zaměstnavatel, podpora sportu).'
    ]]
  ],
  v: ['Zisk = TR − TC', 'Účetní zisk = TR − explicitní náklady', 'Ekonomický zisk = TR − (explicitní + implicitní náklady)', 'TR = P · Q, AR = TR / Q, MR = ΔTR / ΔQ'],
  g: ['TR a TC v DK (TR přímka, dva body zvratu)', 'TR a TC v NK (TR obrácené U)', 'MR = MC v obou případech'],
  p: ['V rámečku máš „ZISK = PŘÍJMY − NÁKLADY = TR − MC“. Správně TR − TC. Mezní náklady MC se se ziskem srovnávají jen při hledání optima (MR = MC).'],
  d: ['Alternativní teorie cílů firmy: **Baumol** – maximalizace obratu (tržeb) při minimálním přijatelném zisku; **Williamson** – manažeři maximalizují vlastní užitek (platy, prestiž, počet podřízených); **Marris** – maximalizace růstu firmy; **behaviorální teorie** (Simon, Cyert a March) – firma hledá uspokojivý, ne maximální výsledek.', 'Problém principál–agent: vlastníci chtějí zisk, manažeři své cíle.'],
  q: [
    ['Rozdíl mezi účetním a ekonomickým ziskem?', 'Účetní = TR − explicitní náklady. Ekonomický = TR − explicitní − implicitní náklady, proto je menší.'],
    ['Co je normální zisk?', 'Běžná míra zisku v odvětví, která právě stačí, aby podnikatel v odvětví zůstal. Při normálním zisku je ekonomický zisk nulový.'],
    ['Definuj TR, AR a MR.', 'TR = P · Q (celkový příjem), AR = TR / Q (příjem na kus, v DK = cena), MR = ΔTR / ΔQ (příjem z prodeje kusu navíc).'],
    ['Jaké alternativní cíle firmy znáš?', 'Maximalizace obratu (Baumol), užitek manažerů (Williamson), růst (Marris), uspokojivý výsledek (behaviorální teorie), stabilita, technologické vůdcovství, image.'],
    ['Jak vypadá TR v DK a v NK?', 'V DK přímka z počátku (cena je stálá). V NK obrácené U, protože pro prodej většího množství musí firma snížit cenu.']
  ],
  s: ['m3', 'm5', 'm8']
},
{
  id: 'm10', o: 'mikro', c: 10, n: 'Trh výrobních faktorů', img: ['IMG_4908.jpg'],
  j: 'Na trhu výrobních faktorů domácnosti nabízejí práci, půdu a kapitál a firmy (a stát) je poptávají. Cenou práce je mzdová sazba, půdy pozemková renta a kapitálu úroková sazba. Poptávka po faktorech je odvozená od poptávky po statcích, které se z nich vyrábějí.',
  b: [
    ['Dva propojené trhy', [
      'Trh výrobních faktorů a trh statků a služeb, mezi nimi koloběh domácnosti ↔ firmy.'
    ]],
    ['Výrobní faktory', [
      'Aby se uspokojila potřeba, je nutná produkce; aby byla produkce, jsou nutné výrobní faktory = vstupy. Jsou do jisté míry nahraditelné = **substituce**.',
      '**Práce** → lékař, učitel, dělník… → cena = **mzdová sazba**.',
      '**Půda** → pozemek, orná půda… → cena = **pozemková renta**.',
      '**Kapitál** → stroje, budovy, peníze → cena = **úroková sazba**.',
      'Cenu určují tržní nabídka a poptávka.'
    ]],
    ['Vzácnost výrobních faktorů', [
      'Faktory jsou omezené, potřeby nejsou.',
      'Aby bylo něco vzácné: nejde to získat neomezeně a musí o to být zájem.'
    ]],
    ['Nabídka faktorů', [
      'Nabízejí domácnosti.',
      '**Transferová platba** = minimum, za které je vlastník ochoten faktor nabídnout.',
      '**Ekonomická renta** = to, co dostane nad požadované minimum.',
      'Tvary: práce rostoucí (krátkodobě strmější, reaguje pomalu); půda svislá; kapitál krátkodobě svislý, dlouhodobě rostoucí.'
    ]],
    ['Poptávka po faktorech', [
      'Odvozená od produkční funkce (předpokládá efektivitu, ukazuje závislost produktu na faktoru) a od poptávky po S+S.',
      'Firma porovnává cenu faktoru s jeho mezním produktem: najímá, dokud MRP ≥ cena faktoru.',
      'Ovlivňuje ji technologie, změna ceny produktu, trendy. Poptávají firmy a stát.'
    ]]
  ],
  v: ['MRP = MP × MR (v DK MP × P)', 'Firma najímá do MRP = cena faktoru (u práce MRP = w)'],
  g: ['Nabídka a poptávka práce (krátké a dlouhé období)', 'Trh půdy se svislou nabídkou', 'Trh kapitálu krátkodobě a dlouhodobě', 'Transferová platba a ekonomická renta pod a nad křivkou nabídky'],
  p: ['Pod poptávkou máš „nabízí FIRMY/STÁT“. Faktory firmy a stát poptávají; nabízejí je domácnosti.'],
  d: ['Někdy se uvádí čtvrtý faktor: podnikavost (podnikatelské schopnosti), odměnou je zisk.', 'Příklad odvozené poptávky: klesne poptávka po autech → klesne i poptávka po automechanicích.', 'Pravidlo nejnižších nákladů: MP_L / w = MP_K / r.'],
  q: [
    ['Jaké jsou výrobní faktory a jejich ceny?', 'Práce – mzdová sazba, půda – pozemková renta, kapitál – úroková sazba (případně podnikavost – zisk).'],
    ['Proč je poptávka po faktorech odvozená?', 'Firmy faktory nechtějí pro ně samé, ale pro statky, které z nich vyrobí. Klesne-li poptávka po výrobku, klesne i po faktorech.'],
    ['Co je transferová platba a ekonomická renta?', 'Transferová platba = minimální odměna, za kterou vlastník faktor nabídne. Ekonomická renta = příjem nad touto hranicí.'],
    ['Kolik pracovníků firma najme?', 'Dokud je mezní příjmový produkt práce (MRP) vyšší nebo roven mzdové sazbě: MRP = w.'],
    ['Proč jsou výrobní faktory vzácné?', 'Jsou omezené, kdežto potřeby jsou neomezené.']
  ],
  s: ['m11', 'm12', 'm4']
},
{
  id: 'm11', o: 'mikro', c: 11, n: 'Trh půdy a trh kapitálu', img: ['IMG_4909.jpg'],
  j: 'Půdy je dané množství, její nabídka je dokonale neelastická, takže renta je určena jen poptávkou. Kapitál je vyrobený výrobní faktor; jeho cenou je úroková sazba, poptávají ho firmy (investice) a nabízejí domácnosti (úspory).',
  b: [
    ['Trh půdy', [
      'Omezené množství dané přírodou, nelze zvýšit.',
      'Celková nabídka půdy je pevná → transferový výdělek (alternativní výdělek při jiném užití) je nulový. Pro jedno konkrétní užití (pole × stavební parcela) ho ale půda má.',
      'Nabídka dokonale neelastická → celý výnos z vlastnictví je **renta** (ekonomická renta).',
      '**Renta** (cena za užívání půdy) je dána poptávkou = **poptávkově determinovaná**: záleží, jaký je o půdu zájem. Roste-li poptávka, renta roste; klesá-li, klesá. Platí pro krátké i dlouhé období.',
      'Majitel prodá půdu za cenu, která by mu po uložení vynesla stejný úrok jako renta.'
    ]],
    ['Trh kapitálu', [
      'Kapitál = statek, který byl vyroben, aby umožnil vyrobit něco dalšího (k další produkci S+S); je vstupem i výstupem.',
      '**Hmotný**: stroje, budovy, suroviny → opotřebení = amortizace (odpisy).',
      '**Nehmotný**: software, know-how.',
      '**Finanční**: peníze, akcie.',
      'Cena = **úroková sazba**. Peníze mají největší likviditu, ale potenciálně nejnižší výnos.',
      'Poptávají firmy (investice, chtějí nižší úrok), nabízejí domácnosti (úspory, chtějí vyšší úrok).',
      'Krátké období: nabídka svislá (nejsme schopni hned vytvořit víc kapitálu). Dlouhé období: nabídka rostoucí.'
    ]]
  ],
  v: ['Cena půdy = roční renta / úroková míra', 'Současná hodnota: PV = FV / (1 + i)^n'],
  g: ['Trh půdy: svislá S, posun D mění rentu R', 'Trh kapitálu krátkodobě (svislá S) a dlouhodobě (rostoucí S)'],
  p: ['Renta a cena půdy jsou dvě různé ceny. Renta se platí za užívání půdy a určuje ji poptávka; cena půdy se platí za její koupi. U ceny půdy máš otazník. Platí: cena půdy = roční renta / úroková míra. Při rentě 10 000 Kč a úroku 5 % stojí půda 200 000 Kč, protože tolik uložených peněz vynese ročně stejně.'],
  d: ['Diskontování a současná hodnota budoucích výnosů (PV), čistá současná hodnota investice (NPV) při rozhodování o investici.', 'Reálná a nominální úroková míra (reálná ≈ nominální − inflace).', 'Diferenciální renta podle úrodnosti a polohy (Ricardo).'],
  q: [
    ['Proč je nabídka půdy dokonale neelastická?', 'Množství půdy je dané přírodou a nedá se zvýšit; za vyšší rentu jí nevznikne víc.'],
    ['Co určuje výši pozemkové renty?', 'Jen poptávka (poptávkově determinovaná cena).'],
    ['Jak se vypočítá cena půdy?', 'Cena = roční renta / úroková míra (kapitalizovaná renta).'],
    ['Jaké druhy kapitálu rozlišuješ?', 'Hmotný (stroje, budovy), nehmotný (software, know-how), finanční (peníze, akcie).'],
    ['Kdo na trhu kapitálu nabízí a kdo poptává?', 'Nabízejí domácnosti (úspory), poptávají firmy (investice). Cenou je úroková sazba.'],
    ['Proč je nabídka kapitálu krátkodobě svislá?', 'Nový kapitál se nedá vytvořit okamžitě; dlouhodobě ano, proto je dlouhodobá nabídka rostoucí.']
  ],
  s: ['m10', 'ma9']
},
{
  id: 'm12', o: 'mikro', c: 12, n: 'Trh práce', img: ['IMG_4910.jpg'],
  j: 'Práci nabízejí domácnosti, které se rozhodují mezi mzdou a volným časem, a poptávají firmy, které najímají, dokud MRP = w. Cenou práce je mzdová sazba. V dokonalé konkurenci mzdu nikdo neovlivní, v nedokonalé ji ovlivňují monopson, odbory a minimální mzda.',
  b: [
    ['Práce', [
      'Důležitý výrobní činitel, bez ní by nic nevzniklo. Cena práce = **mzdová sazba**, odměna za práci = **mzda**.',
      'Nositelem práce je člověk, a ten je proměnný: každý jsme jiný (psychika, fyzická zdatnost, věk, kvalifikace).',
      'Domácnosti nabízejí pracovní sílu × poptávají práci jako zdroj důchodu. Firmy poptávají pracovní sílu × nabízejí pracovní místa.'
    ]],
    ['Rozhodování', [
      '**Domácnosti** se rozhodují mezi mzdou a volným časem.',
      '**Substituční efekt**: když roste mzda, volný čas zdražuje (víc ztratím, když nepracuji) → raději půjdu pracovat.',
      '**Důchodový efekt**: když roste mzda, mám víc peněz i za méně hodin → raději volný čas.',
      '**Firmy** se řídí cenou práce a produktivitou: najímají, dokud MRP = w.'
    ]],
    ['Dokonalá konkurence na trhu práce', [
      'Velký počet nabízejících i poptávajících; všichni pracovníci jsou stejní a stejně dobří.',
      'Bez odborů a velkých firem; dokonalá informovanost.',
      'Nikdo neovlivní mzdovou sazbu → každému se platí stejná mzda. Pro firmu je nabídka práce vodorovná: MC práce = w, MR = P.'
    ]],
    ['Nedokonalá konkurence', [
      '**Monopson** = jediný poptávající (1 firma ve městě) → nižší mzda i zaměstnanost.',
      '**Odbory** = kolektivní vyjednávání může ovlivnit mzdy.',
      '**Minimální mzda** ovlivňuje nezaměstnanost: je-li nad rovnováhou, S > D, přebytek lidí = nezaměstnaní.',
      '**Ekonomická renta** na trhu práce = plocha mezi mzdou a křivkou nabídky.'
    ]]
  ],
  v: ['MRP_L = MP_L × MR (v DK × P)', 'Firma najímá do MRP = w'],
  g: ['Trh práce S a D (rovnováha, ekonomická renta)', 'Minimální mzda nad rovnováhou → přebytek lidí', 'Trh práce v DK: vodorovná nabídka pro firmu', 'Zpětně zakřivená nabídka práce'],
  p: ['Substituční efekt máš popsaný přes „↑P“. Jde o mzdu: s vyšší mzdou je volný čas dražší.'],
  d: ['Zpětně zakřivená křivka nabídky práce (od určité mzdy převáží důchodový efekt).', 'Monopson graficky: mezní náklady práce leží nad křivkou nabídky, firma platí méně, než je MRP.', 'Rozdíly ve mzdách: kvalifikace, kompenzační rozdíly za nebezpečnou práci, diskriminace.', 'Propojení s makro 8 (nezaměstnanost).'],
  q: [
    ['Kdo na trhu práce nabízí a kdo poptává?', 'Nabízejí domácnosti (pracovní sílu), poptávají firmy (a stát).'],
    ['Vysvětli substituční a důchodový efekt růstu mzdy.', 'Substituční: volný čas zdraží, lidé pracují víc. Důchodový: jsou bohatší, chtějí víc volna a pracují méně. Výsledek záleží na tom, který převáží.'],
    ['Kolik pracovníků firma najme?', 'Dokud je MRP práce ≥ mzdová sazba, optimum MRP = w.'],
    ['Co je monopson a jaký má dopad?', 'Jediný zaměstnavatel na trhu; platí nižší mzdu a zaměstná méně lidí než při konkurenci.'],
    ['Jak minimální mzda ovlivní trh práce?', 'Je-li nad rovnovážnou mzdou, firmy chtějí méně pracovníků a víc lidí chce pracovat → nezaměstnanost.'],
    ['Jaké předpoklady má dokonale konkurenční trh práce?', 'Mnoho firem i pracovníků, stejní pracovníci, žádné odbory ani dominantní firmy, úplné informace, mzdu nikdo neovlivní.']
  ],
  s: ['m10', 'ma8']
},
{
  id: 'm13', o: 'mikro', c: 13, n: 'Rozdělování bohatství', img: ['IMG_4911.jpg'],
  j: 'Důchod je toková veličina (příjem za období), bohatství stavová (čistá hodnota aktiv k okamžiku). Obojí je rozděleno nerovnoměrně. Nerovnost se měří Lorenzovou křivkou, Giniho koeficientem a kvintilovým poměrem; stát ji zmírňuje progresivními daněmi a transfery.',
  b: [
    ['Důchod a bohatství', [
      '**Příjmy = důchod** = objem příjmů za období → **toková veličina**.',
      'Celkový důchod = pracovní příjmy (většina: mzdy, platy) + vlastnické příjmy (renty, úroky) + transferové platby. Transfery nejsou odměnou za výrobní faktor, jen přerozdělují už vytvořený důchod.',
      '**Bohatství** = **stavová veličina** = čistá hodnota aktiv jednotlivce nebo domácnosti.',
      'Bohatství je většinou rozděleno nerovnoměrně. Průměrná mzda (na listu 46 924 Kč) nic neřekne o tom, kdo kolik drží.'
    ]],
    ['Proč jsou příjmy nerovné', [
      'Různá kvalifikace a vzdělání.',
      'Kompenzace (práce v hluku, psychická újma).',
      'Diskriminace, rizikovost projektů, výjimečnost.'
    ]],
    ['Lorenzova křivka', [
      'Z průměru mezd nezjistím, kdo kolik bohatství drží (jestli jeden vše a ostatní nic).',
      'Krabicový diagram: osa % domácností (od nejchudších po bohaté) a osa % důchodu.',
      'Diagonála = **linie rovnoměrného rozdělení** (ideál: 50 % domácností má 50 % důchodu). Čím blíž je LK diagonále, tím rovnoměrnější rozdělení.'
    ]],
    ['Giniho koeficient', [
      'Hodnota 0 až 1: **0 = rovnost**, **1 = nerovnost** (jeden má vše).',
      'G = A / (A + B), kde A je plocha mezi diagonálou a LK a B plocha pod LK. Protože A + B = 0,5, platí G = 2A.'
    ]],
    ['Míra nerovnosti (kvintilový poměr)', [
      'Seřadím důchody domácností, rozdělím je do 5 skupin a zjistím % podíl každé na celkovém důchodu.',
      'Pak porovnám podíl nejvyšší a nejnižší skupiny.'
    ]],
    ['Stát', [
      'Daně, transferové platby, příspěvky v nezaměstnanosti.',
      'Progresivní daň, daň pro bohaté × paušální daň nerovnost jen prohlubuje.'
    ]]
  ],
  v: ['G = A / (A + B) = 2A'],
  g: ['Lorenzova křivka v krabicovém diagramu: diagonála, plocha A, plocha B'],
  p: ['Čísla pro ČR (na listu Gini 0,31 a u míry nerovnosti 0,28 z roku 2016) si ověř. Eurostat uvádí Giniho koeficient disponibilních důchodů ČR kolem 0,24–0,25, jeden z nejnižších v EU.', 'Průměrnou mzdu před zkouškou aktualizuj podle ČSÚ (poslední čtvrtletí).'],
  d: ['Decilový poměr (90/10) jako alternativa ke kvintilovému.', 'Spravedlnost × efektivnost: přerozdělování snižuje nerovnost, ale může oslabit motivaci (Okunův „děravý kbelík“).', 'Chudoba absolutní × relativní (hranice 60 % mediánu příjmu).'],
  q: [
    ['Rozdíl mezi důchodem a bohatstvím?', 'Důchod je tok za období (mzda za měsíc), bohatství je stav k okamžiku (čistá hodnota majetku).'],
    ['Z čeho se skládá celkový důchod domácnosti?', 'Z pracovních příjmů (mzdy), vlastnických příjmů (renty, úroky, zisky) a transferových plateb.'],
    ['Co ukazuje Lorenzova křivka?', 'Jaký podíl důchodu připadá na jaký podíl domácností seřazených od nejchudších. Čím víc se prohýbá od diagonály, tím větší nerovnost.'],
    ['Jak se počítá Giniho koeficient a jaké nabývá hodnoty?', 'G = A / (A + B) = 2A, od 0 (rovnost) do 1 (jeden má vše).'],
    ['Proč jsou příjmy nerovné?', 'Kvalifikace a vzdělání, kompenzační rozdíly, talent, riziko, diskriminace, vlastnictví majetku.'],
    ['Jak stát zmírňuje nerovnost?', 'Progresivní daně, transferové platby a dávky, veřejné služby (vzdělání, zdravotnictví).']
  ],
  s: ['ma12', 'm15']
},
{
  id: 'm14', o: 'mikro', c: 14, n: 'Všeobecná rovnováha', img: ['IMG_4912.jpg'],
  j: 'Teorie všeobecné rovnováhy zkoumá všechny trhy najednou a jejich vzájemné propojení, na rozdíl od částečné rovnováhy na jednom trhu. Ukazuje, že se ekonomika při dokonalé konkurenci sama dostane do rovnováhy, ve které jsou faktory rozděleny efektivně a nic se neplýtvá.',
  b: [
    ['Všeobecná × částečná rovnováha', [
      '**Všeobecná** = analyzuje vzájemné propojení všech trhů. **Částečná** = rovnováha jen na 1 trhu.',
      'Ukazuje, jak spolu různé trhy komunikují a že se ekonomika sama uvede do rovnovážného stavu.'
    ]],
    ['Předpoklady modelu', [
      '2 statky (pivo X, boty Y) a 2 firmy, které je vyrábějí.',
      'Dokonalá konkurence.',
      'Spotřebitel maximalizuje užitek, firmy zisk.',
      'Uzavřená ekonomika, neexistuje zahraniční obchod.'
    ]],
    ['6 trhů', [
      '1) trh práce pro statek X (pivo), 2) trh práce pro statek Y (boty),',
      '3) trh kapitálu pro X, 4) trh kapitálu pro Y,',
      '5) trh statku X, 6) trh statku Y.'
    ]],
    ['Krabicový diagram', [
      'Firma A (pivo) a firma B (boty) mají každá svou mapu izokvant (dál od počátku = vyšší produkce).',
      'Krabicový diagram = rozdělování výrobních faktorů (K a L) mezi dvě alternativy; každá firma má počátek v jiném rohu.',
      'Nejefektivnější jsou body, kde se izokvanty obou firem dotýkají → žádné plýtvání.',
      'V bodě mimo dotyk jde přesunem práce nebo kapitálu vyrobit víc jednoho statku, aniž by ubylo druhého.'
    ]]
  ],
  v: ['Efektivnost ve výrobě: MRTS_A = MRTS_B', 'Efektivnost ve směně: MRS_1 = MRS_2', 'Souhrnná efektivnost: MRS = MRT'],
  g: ['Izokvanty firmy A a firmy B', 'Krabicový diagram s body dotyku (kontraktní křivka)'],
  p: ['U předpokladů máš přeškrtnuté „2 spotřebitelé“. Patří tam: model 2 × 2 × 2 počítá se dvěma spotřebiteli, dvěma statky a dvěma faktory. Bez dvou spotřebitelů nejde vysvětlit efektivnost ve směně (MRS_1 = MRS_2) ani podmínku MRS = MRT.', 'Popis bodů v krabicovém diagramu na listu je zamotaný. Drž se jednoduše: v efektivním bodě se izokvanty dotýkají; mimo něj lze přesunem faktorů vyrobit víc jednoho statku bez ztráty druhého.'],
  d: ['Paretova efektivnost (optimum): nikomu nelze přilepšit, aniž by se jinému přihoršilo.', 'Kontraktní křivka = spojnice všech efektivních bodů v krabicovém diagramu.', 'Hranice produkčních možností odvozená z kontraktní křivky.', 'L. Walras jako první formuloval všeobecnou rovnováhu.'],
  q: [
    ['Jaký je rozdíl mezi částečnou a všeobecnou rovnováhou?', 'Částečná sleduje jeden trh při neměnných ostatních, všeobecná všechny trhy najednou včetně vazeb mezi nimi.'],
    ['Jaké má model všeobecné rovnováhy předpoklady?', 'Dokonalá konkurence, 2 statky, 2 faktory (2 firmy, případně 2 spotřebitelé), maximalizace užitku a zisku, uzavřená ekonomika.'],
    ['Kolik trhů je v modelu a které?', 'Šest: trhy práce a kapitálu pro každý ze dvou statků a dva trhy statků.'],
    ['Co ukazuje krabicový diagram?', 'Všechna možná rozdělení dané práce a kapitálu mezi dvě výroby. Efektivní jsou body dotyku izokvant (kontraktní křivka).'],
    ['Co je Paretovo optimum?', 'Stav, kdy nelze nikomu přilepšit, aniž by se někomu jinému přihoršilo.']
  ],
  s: ['m4', 'm5', 'm15']
},
{
  id: 'm15', o: 'mikro', c: 15, n: 'Politika státu a tržní selhání', img: ['IMG_4913.jpg'],
  j: 'Trh někdy sám nevede k efektivnímu výsledku, mluvíme o tržním selhání. Hlavní čtyři: nedokonalá konkurence, externality, veřejné statky a asymetrické informace. Stát je napravuje mikroekonomickou politikou: zákony, daněmi a dotacemi, antimonopolní politikou a regulací.',
  b: [
    ['A Nedokonalá konkurence', [
      'Monopolní síla, oligopol, monopson.',
      'Někdo má příliš velkou tržní sílu ⇒ snižuje Q, aby zvýšil P.',
      'Řešení: podpora vstupu do odvětví, regulace cen.'
    ]],
    ['B Externality', [
      'Dopad činnosti na třetí osoby, který se neprojeví v ceně.',
      '**Negativní** (zvyšují škody: znečištění ovzduší, cigarety) → daně z emisí, povinné limity.',
      '**Pozitivní** (hezká zahrada, čistý pozemek, vzdělání) → podpora vzdělání, zdarma, slevy.'
    ]],
    ['C Veřejné statky', [
      'Financované z daní; trh je sám nevyrobí, není v nich zisk.',
      'Např. pouliční osvětlení, armáda.'
    ]],
    ['D Asymetrické informace', [
      'Někdo má víc informací než druhý (prodávám bourané auto, ale kupující to neví).',
      'Řešení: povinná transparentnost, ochrana spotřebitele.'
    ]],
    ['Mikroekonomická politika státu', [
      'Ovlivňování ekonomických subjektů.',
      'Opatření: efektivní alokace výrobních faktorů (jsou vzácné), rovnoměrný přístup k informacím, oprava tržních selhání, spravedlivé příjmy a bohatství, příležitosti pro všechny (práce), podpora slabších regionů.',
      'Nástroje: zákony (zákoník práce, životní prostředí), daně a dotace (daň z emisí, podpora EU), antimonopolní úřad ÚOHS, sociální politika (podpory, dávky), podpora inovací (granty).',
      '**Antimonopolní politika**: brání zvýhodněným cenám pro někoho = ochrana spotřebitele (všichni stejná cena); proti kartelům, monopolům a nekalé soutěži.',
      'Cíle: fungování trhu, vyšší efektivnost, spravedlnost, stabilita trhu.'
    ]]
  ],
  v: [],
  g: ['Negativní externalita: soukromé a společenské náklady (trh vyrábí víc, než je společensky optimální)'],
  p: ['Externalitu na listu definuješ jako „čerpání užitku, za který neplatí“. To sedí jen na pozitivní externalitu. Obecně: dopad na třetí osobu, který se neodrazí v ceně.'],
  d: ['Veřejný statek má dvě vlastnosti: nerivalitní spotřeba (spotřebou neberu ostatním) a nevylučitelnost (nikomu nelze zabránit) → problém černého pasažéra (free rider).', 'Pigouova daň (zdanění negativní externality) a Coaseho teorém (vyjednávání při jasných vlastnických právech).', 'Asymetrické informace: nepříznivý výběr (trh ojetin) a morální hazard (pojištění).', 'Selhání vlády: i zásah státu může výsledek zhoršit (byrokracie, lobbing).'],
  q: [
    ['Vyjmenuj čtyři druhy tržního selhání.', 'Nedokonalá konkurence, externality, veřejné statky, asymetrické informace.'],
    ['Co je externalita? Dej příklad pozitivní a negativní.', 'Dopad na třetí strany, který se neprojeví v ceně. Negativní: znečištění z továrny. Pozitivní: vzdělání, očkování, opravená fasáda.'],
    ['Jaké vlastnosti má veřejný statek?', 'Nerivalitní a nevylučitelná spotřeba (pouliční osvětlení, obrana). Trh ho nevyrobí kvůli černým pasažérům.'],
    ['Co jsou asymetrické informace a jak je stát řeší?', 'Jedna strana ví víc (prodejce ojetiny). Řešení: povinné informace, záruky, ochrana spotřebitele.'],
    ['Jaké nástroje má stát v mikroekonomické politice?', 'Zákony a regulace, daně a dotace, antimonopolní politika (ÚOHS), sociální politika, podpora inovací.']
  ],
  s: ['m6', 'm7', 'm8', 'ma14']
},

// ---------------- MAKROEKONOMIE ----------------
{
  id: 'ma1', o: 'makro', c: 1, n: 'Měření ekonomiky, produkt a důchod', img: ['IMG_4914.jpg'],
  j: 'Výkonnost ekonomiky se měří výstupem za období, nejčastěji hrubým domácím produktem: hodnotou všech finálních statků a služeb vyrobených na území státu za rok. Počítá se třemi metodami (produkční, výdajová, důchodová) a rozlišuje se hrubý a čistý, domácí a národní, nominální a reálný, skutečný a potenciální produkt.',
  b: [
    ['Proč a co měříme', [
      'Makroekonomie = využívání výrobních faktorů k tvorbě S+S; měření je podklad pro hospodářskou politiku (kolik vybrat na daních, srovnání HDP).',
      'Mám uzavřené období a zkoumám **výstup za období** = vše, co se vyrobí.',
      '**Výstup ekonomiky** = toková veličina (od–do), převedená z vyrobených kusů na peníze: Q · P = hodnota S+S.',
      '**Produkt** = hodnota všech S+S za období na daném území.',
      'Měření z pohledu **produktu** (tok výstupů) a **důchodu** (tok příjmů): co se vyrobí, to se někomu vyplatí.'
    ]],
    ['Tři metody měření', [
      'A) **produkční** = součet přidaných hodnot: Y = produkce − mezispotřeba (výstup − vstup u všech firem).',
      'B) **výdajová** = kdo nakoupil S+S: Y = C + I + G + NX (domácnosti, firmy, stát, čistý export).',
      'C) **důchodová** = součet důchodů: mzdy + renty + zisky + úroky + příjmy ze samozaměstnání = národní důchod; k HDP se přičtou nepřímé daně − dotace a odpisy a odečtou čisté důchody ze zahraničí.'
    ]],
    ['Druhy produktu', [
      '**Hrubý** (nezkoumá, co se s S+S děje, vše) × **čistý** (očištěný o amortizaci, tedy o obnovovací investice).',
      '**Domácí** (na daném území, ČR) × **národní** (S+S vyrobené českými lidmi a firmami kdekoli).',
      '**Nominální** (v běžných cenách, zkreslený inflací) × **reálný** (ve stálých cenách).',
      '**Skutečný** (vyprodukovaný) × **potenciální Y*** (nejvyšší možný udržitelný).'
    ]],
    ['Co z HDP vyčteme a co ne', [
      'Meziroční změna produktu → zda země bohatne, nebo chudne (porovnává roky).',
      'HDP na obyvatele ⇒ životní úroveň lidí (na listu ČR kolem 800 000 Kč na obyvatele).',
      'Nezohledňuje: práci v domácnosti (neprošla trhem), společenskou hodnotu, kvalitu S+S, vliv na životní prostředí.'
    ]]
  ],
  v: ['Y = C + I + G + NX, NX = Ex − Im', 'HDP = produkce − mezispotřeba (součet přidaných hodnot)', 'ČDP = HDP − odpisy', 'HNP = HDP + důchody ze zahraničí − důchody vyplacené do zahraničí', 'Reálný HDP = nominální HDP / deflátor × 100'],
  g: ['Nominální a reálný HDP v čase (nominální roste rychleji kvůli inflaci)', 'Koloběh důchodu a produktu (domácnosti ↔ firmy)'],
  p: ['HDP na obyvatele ber jako řád; přesné číslo si před zkouškou vezmi z ČSÚ.', 'U důchodové metody máš mzdy + renty + zisky + úroky + odpisy. Součet důchodů za výrobní faktory (i s příjmy ze samozaměstnání) je národní důchod. K HDP se dostaneš, když přičteš nepřímé daně minus dotace a odpisy (amortizaci) a odečteš čisté důchody ze zahraničí.'],
  d: ['Do HDP patří jen finální statky, jinak by se mezispotřeba započetla dvakrát; přidaná hodnota to řeší.', 'HDP × HND v ČR: zisky zahraničních vlastníků odtékají, proto je národní důchod nižší než HDP.', 'Alternativní ukazatele blahobytu: HDI, čistý ekonomický blahobyt.', 'HDP v paritě kupní síly pro srovnání zemí.'],
  q: [
    ['Definuj HDP.', 'Tržní hodnota všech finálních statků a služeb vyrobených na území státu za určité období (rok).'],
    ['Jaké jsou tři metody měření HDP?', 'Produkční (součet přidaných hodnot), výdajová (C + I + G + NX), důchodová (součet mezd, rent, úroků, zisků a odpisů).'],
    ['Rozdíl mezi HDP a HNP?', 'HDP = vyrobeno na území státu (kýmkoli). HNP = vyrobeno faktory občanů státu (kdekoli).'],
    ['Rozdíl mezi nominálním a reálným HDP?', 'Nominální je v běžných cenách, reálný ve stálých cenách základního roku, očištěný o inflaci.'],
    ['Co HDP nezachycuje?', 'Práci v domácnosti, černou ekonomiku, kvalitu, volný čas, dopady na životní prostředí, rozdělení důchodů.'],
    ['Co je potenciální produkt?', 'Nejvyšší produkt, který ekonomika vyrobí dlouhodobě udržitelně při plném využití zdrojů.']
  ],
  s: ['ma5', 'ma7']
},
{
  id: 'ma2', o: 'makro', c: 2, n: 'Agregátní nabídka', img: ['IMG_4915.jpg'],
  j: 'Agregátní nabídka AS je souhrnná nabídka všech statků a služeb v ekonomice: vztah mezi cenovou hladinou P a reálným produktem Y, který jsou firmy ochotny vyrobit. V dlouhém období je svislá na úrovni potenciálního produktu Y*, v krátkém období je rostoucí.',
  b: [
    ['Tržní × agregátní nabídka', [
      '**Tržní S**: 1 statek, vztah P a Q.',
      '**Agregátní S**: všechny S+S dohromady = ochota firem vyrábět při dané cenové hladině; vztah cenové hladiny P (vážený průměr cen) a reálného produktu Y (Y = C + I + G + NX).'
    ]],
    ['Dlouhé období (LRAS)', [
      'AS je svislá a rovná potenciálnímu produktu Y*.',
      'Plné využití všech výrobních faktorů, víc v ekonomice nejde dlouhodobě udržitelně vyrobit (krátce se produkt nad Y* dostat může).',
      'Doprava ji posunou jen nové technologie, vyšší produktivita a víc zdrojů (Y* → Y*₁).'
    ]],
    ['Krátké období (SRAS)', [
      'Čím vyšší P, tím víc Y firmy nabízejí.',
      'V krátkém období firmy neovlivní fixní náklady, jen míru využití (produkce).',
      'Ceny vstupů dolů → firmy chtějí vyrobit víc → SRAS doprava (a).',
      'Ceny vstupů nahoru → chtějí vyrobit méně → SRAS doleva (b).'
    ]],
    ['Faktory ovlivňující SRAS', [
      'Růst mezd = zdražování vstupů.',
      'Růst cen surovin = dražší vstupy.',
      'Vyšší kurz CZK/€ (slabší koruna) = dovážené vstupy jsou po přepočtu dražší.'
    ]]
  ],
  v: [],
  g: ['LRAS svislá v Y* a její posun při růstu potenciálu', 'SRAS rostoucí', 'Posun SRAS doleva a doprava při změně cen vstupů'],
  p: ['V rámečku „↓P chtějí vyrobit víc, ↑P chtějí vyrobit míň“ jde o ceny VSTUPŮ (posun křivky), ne o cenovou hladinu. Při vyšší cenové hladině firmy nabízejí víc (pohyb po SRAS).'],
  d: ['Pohyb po křivce (změna P) × posun křivky (změna nákladů, technologie).', 'Proč je SRAS rostoucí: mzdy a smlouvy se přizpůsobují se zpožděním. Klasici: AS je svislá vždy.', 'Keynesiánský tvar AS: vodorovná část (volné kapacity), rostoucí část, svislá část.'],
  q: [
    ['Co vyjadřuje agregátní nabídka?', 'Vztah mezi cenovou hladinou a objemem reálného produktu, který jsou firmy ochotny vyrobit.'],
    ['Proč je dlouhodobá AS svislá?', 'V dlouhém období se přizpůsobí mzdy i ceny vstupů, produkt je dán jen zdroji a technologií = potenciálním produktem Y*.'],
    ['Proč je krátkodobá AS rostoucí?', 'Mzdy a ceny vstupů reagují se zpožděním; když vzroste cenová hladina, výroba se firmám vyplatí víc a nabízejí víc.'],
    ['Co posune SRAS doleva?', 'Růst mezd, zdražení surovin a energií, oslabení koruny (dražší dovoz vstupů), přírodní katastrofy.'],
    ['Co posune LRAS doprava?', 'Nové technologie, vyšší produktivita, víc kapitálu a pracovníků, lepší vzdělání.']
  ],
  s: ['ma3', 'ma4', 'ma5']
},
{
  id: 'ma3', o: 'makro', c: 3, n: 'Agregátní poptávka', img: ['IMG_4916.jpg'],
  j: 'Agregátní poptávka AD je souhrnná poptávka po všech statcích a službách: vztah mezi cenovou hladinou a reálným produktem, který chtějí subjekty koupit, Y = C + I + G + NX. Klesá kvůli třem efektům (Pigouův, Keynesův, efekt mezinárodní substituce) a posouvá ji monetární a fiskální politika, očekávání a zahraničí.',
  b: [
    ['Tržní × agregátní poptávka', [
      '**Tržní D**: 1 výrobek nebo služba, vztah P a Q.',
      '**Agregátní D** = ochota lidí platit, chtít: všechny S+S dohromady, vztah cenové hladiny P (vážený průměr cen) a reálného produktu Y = C + I + G + NX.'
    ]],
    ['Proč AD klesá: tři efekty', [
      '**1. Pigouův efekt** (efekt bohatství): když klesne P, reálná hodnota peněz roste, domácnosti nakoupí víc → ↑C → ↑Y.',
      '**2. Keynesův efekt** (úrokový): ↓P → stačí méně peněz → úroky klesnou → ↑C a ↑I → ↑Y (spořit se při nízkých úrocích nevyplatí).',
      '**3. Efekt mezinárodní substituce** (na listu „Fisherův“): ↓P → domácí zboží je levnější → cizinci víc nakupují u nás a my méně v zahraničí → ↑Ex, ↓Im → ↑Y.'
    ]],
    ['Pohyb × posun', [
      'Cenová hladina P určuje jen pohyb po křivce.',
      'Posun křivky = změna C, I, G nebo NX z jiných důvodů (chuť utrácet): pokles → AD doleva (a), růst → AD doprava (b).'
    ]],
    ['Faktory ovlivňující AD', [
      'a) **monetární politika**: vliv na úrokovou sazbu i (monetární restrikce / expanze).',
      'b) **fiskální politika**: vliv na G a daně (fiskální restrikce / expanze).',
      'c) očekávání, zahraničí, kurz, bohatství.'
    ]]
  ],
  v: ['Y = C + I + G + NX'],
  g: ['Klesající AD', 'Posun AD doleva (a) a doprava (b)'],
  p: ['Třetí efekt se v učebnicích jmenuje efekt mezinárodní substituce (někdy Mundellův-Flemingův). Fisherův efekt je něco jiného: vztah inflace a nominální úrokové sazby. Pokud ho vyučující nazval „Fisherův“, drž se jeho názvu, ale znej oba.'],
  d: ['Multiplikátor: zvýšení G zvýší Y víc než o samotné G (1 / (1 − MPC)).', 'Vytěsňovací efekt: vládní výdaje zvednou úrok a sníží soukromé investice.'],
  q: [
    ['Co vyjadřuje agregátní poptávka?', 'Vztah mezi cenovou hladinou a reálným produktem, který chtějí koupit domácnosti, firmy, stát a zahraničí: Y = C + I + G + NX.'],
    ['Proč má AD záporný sklon? Vyjmenuj efekty.', 'Pigouův (reálné bohatství), Keynesův (úroková míra), efekt mezinárodní substituce (čistý export).'],
    ['Vysvětli Keynesův efekt.', 'Nižší cenová hladina → nižší poptávka po penězích → nižší úrok → vyšší investice a spotřeba → vyšší Y.'],
    ['Co posune AD doprava?', 'Monetární expanze (nižší úroky), fiskální expanze (vyšší G, nižší daně), optimismus, vyšší zahraniční poptávka, oslabení koruny.'],
    ['Rozdíl mezi pohybem po AD a posunem AD?', 'Pohyb vyvolá jen změna cenové hladiny, posun změna některé složky C, I, G, NX z jiného důvodu.']
  ],
  s: ['ma2', 'ma4', 'ma11', 'ma12']
},
{
  id: 'ma4', o: 'makro', c: 4, n: 'Modely rovnováhy a poruchy', img: ['IMG_4917.jpg'],
  j: 'Makroekonomická rovnováha je průsečík AD a AS: určuje rovnovážný produkt Y_E a cenovou hladinu P_E. Ideál je rovnováha na úrovni potenciálu Y*. Poruchy vyvolávají poptávkové šoky (posun AD) a nabídkové šoky (posun SRAS); v dlouhém období se ekonomika vrací k Y*.',
  b: [
    ['Rovnováha', [
      'Produkt Y_E a cenová hladina P_E jsou odvozeny od průsečíku AD a AS.',
      'Ideál = dosažení potenciálu a rovnováhy: AD, SRAS a LRAS se protínají v Y*.'
    ]],
    ['A Pozitivní poptávkový šok', [
      'Příčina: ↑C, ↑I, ↑NX, podpora vlády, lidé ochotní víc utrácet.',
      'AD doprava → krátkodobě ↑P a ↑Y nad Y* (cena roste víc než Y).',
      'Nad potenciálem to dlouhodobě nejde: firmy nemůžou najmout víc lidí, musely by platit víc zaměstnancům → mzdy rostou, SRAS₀ → SRAS₁ doleva.',
      'Křivky se přirozeně „dohoní“ na Y*: rovnováha při vyšší cenové hladině (zbyde jen inflace).'
    ]],
    ['B Negativní poptávkový šok', [
      'Příčina: ↓C, ↓I, ↓NX, ztráta důvěry, recese.',
      'AD doleva → ↓P, ↓Y, klesá poptávka.',
      'Dlouhodobě levnější vstupy → firmy chtějí vyrábět víc → SRAS doprava → rovnováha při nižší cenové hladině.'
    ]],
    ['C Negativní nabídkový šok', [
      'Příčina: ↑ ceny ropy a materiálu = ↑P vstupů.',
      'SRAS doleva → ↑P, ↓Y (omezení výroby, protože vstupy jsou drahé).',
      'AD se sama nemění, ale stát může zasáhnout, nebo lidé začnou méně utrácet.'
    ]],
    ['D Pozitivní nabídkový šok', [
      'Příčina: technologický pokrok (AI, digitalizace, robotizace), ↓P vstupů.',
      'SRAS doprava → ↓P, ↑Y (pokles cen vstupů = navýšení výroby).',
      'Trvalé zlepšení vytvoří nový potenciál (LRAS doprava).'
    ]]
  ],
  v: [],
  g: ['Rovnováha AD–SRAS–LRAS v Y*', 'Všechny čtyři šoky (krátké období a návrat v dlouhém)'],
  p: [],
  d: ['Stagflace = inflace a pokles produktu zároveň (70. léta, ropné šoky).', 'Mezera produktu: inflační (Y > Y*) a recesní (Y < Y*).', 'Reakce státu: na poptávkové šoky stabilizační politikou; nabídkový šok je dilema (bojovat s inflací, nebo s poklesem).'],
  q: [
    ['Jak vzniká makroekonomická rovnováha?', 'V průsečíku AD a AS; určuje rovnovážný produkt a cenovou hladinu. Dlouhodobá rovnováha je na úrovni Y*.'],
    ['Co se stane při pozitivním poptávkovém šoku krátkodobě a dlouhodobě?', 'Krátkodobě roste P i Y nad Y*. Dlouhodobě rostou mzdy, SRAS jde doleva a ekonomika se vrátí na Y* s vyšší cenovou hladinou.'],
    ['Co je negativní nabídkový šok a jaké má důsledky?', 'Zdražení vstupů (ropa, energie) posune SRAS doleva: roste P a klesá Y = stagflace.'],
    ['Dej příklad pozitivního nabídkového šoku.', 'Technologický pokrok (AI, robotizace), zlevnění ropy; P klesá, Y roste.'],
    ['Proč nelze dlouhodobě udržet produkt nad potenciálem?', 'Přetížené zdroje tlačí na mzdy a ceny vstupů, SRAS se posouvá doleva, až se produkt vrátí na Y*.']
  ],
  s: ['ma2', 'ma3', 'ma6', 'ma7']
},
{
  id: 'ma5', o: 'makro', c: 5, n: 'Ekonomický růst', img: ['IMG_4918.jpg'],
  j: 'Ekonomický růst je dlouhodobé zvyšování produkčních možností země, tedy růst potenciálního produktu Y*. Může být extenzivní (víc zdrojů) nebo intenzivní (vyšší produktivita) a měří se tempem růstu. Růst Y* ale nemusí znamenat růst skutečného HDP.',
  b: [
    ['Růst Y* × růst HDP', [
      '**Ekonomický růst** = dlouhodobé zvyšování produkčních možností = ↑ potenciálního produktu Y*.',
      '**Y*** = úroveň produkce, kterou ekonomika dokáže potenciálně udržet; odráží kapacitu.',
      '**HDP** = reálně dosažená produkce za období; odráží výkonnost ekonomiky (AD).',
      'Když je slabá AD (recese), HDP neroste, i když Y* roste: firmy mají nové stroje, ale málo zakázek.',
      'Naopak: firmy přetěžují zaměstnance, ale déle to nevydrží (boom).'
    ]],
    ['Druhy růstu', [
      '**Extenzivní** = kvantitativní (↑ populace, ↑ investice).',
      '**Intenzivní** = kvalitativní (↑ produktivita).'
    ]],
    ['Měření', [
      '**Tempo růstu** = o kolik procent se změnil skutečný reálný HDP oproti loňsku.',
      '**Koeficient růstu** = jakou úroveň dosáhl Y* oproti loňsku (110 = růst o 10 %).'
    ]],
    ['Faktory růstu', [
      'Lidské zdroje: úroveň vzdělání, pracovní síla, zdraví.',
      'Přírodní zdroje: dostatek a cena ropy, zemního plynu.',
      'Kapitál: investice do strojů, budov, silnic.',
      'Technologie: digitalizace, robotizace, automatizace.',
      'Stát, vláda, ČNB: fiskální a monetární politika.',
      'Globalizace: otevřený trh, čistý export.'
    ]],
    ['Co růst brzdí', [
      'Válka, přírodní katastrofy (erupce), špatné školství, špatné zdravotnictví (a další body z listu).'
    ]]
  ],
  v: ['Tempo růstu g = (Y_t − Y_t−1) / Y_t−1 × 100 %', 'Koeficient růstu = Y_t / Y_t−1 × 100 %'],
  g: ['Posun LRAS (nebo hranice produkčních možností) doprava', 'Trend HDP v čase'],
  p: [],
  d: ['Solowův model: dlouhodobě o růstu na obyvatele rozhoduje technologický pokrok.', 'Růst celkový × na obyvatele.', 'Udržitelný růst a jeho limity (životní prostředí, zdroje).'],
  q: [
    ['Co je ekonomický růst?', 'Dlouhodobé zvyšování produkčních možností ekonomiky, tj. růst potenciálního produktu Y*.'],
    ['Rozdíl mezi extenzivním a intenzivním růstem?', 'Extenzivní = víc vstupů (lidí, kapitálu). Intenzivní = efektivnější využití vstupů (produktivita, technologie).'],
    ['Jak se vypočítá tempo růstu? Příklad.', 'g = (Y_t − Y_t−1) / Y_t−1 × 100 %. Z 100 na 103 mld. Kč = 3 %.'],
    ['Proč růst Y* nemusí znamenat růst HDP?', 'Y* je kapacita, HDP skutečná výroba. Při slabé poptávce (recesi) zůstanou kapacity nevyužité.'],
    ['Vyjmenuj faktory ekonomického růstu.', 'Lidské zdroje, přírodní zdroje, kapitál, technologie, stát a instituce, otevřenost (globalizace).']
  ],
  s: ['ma1', 'ma2', 'ma6']
},
{
  id: 'ma6', o: 'makro', c: 6, n: 'Hospodářské cykly', img: ['IMG_4919.jpg'],
  j: 'Hospodářský cyklus je kolísání reálného produktu kolem potenciálu Y*, tedy kolem dlouhodobého trendu. Má fáze kontrakce, dno, expanze a vrchol. Kontrakci způsobují negativní poptávkové nebo nabídkové šoky; recese je pokles HDP aspoň dvě čtvrtletí po sobě.',
  b: [
    ['Cyklus', [
      '**Hospodářský cyklus** = kolísání reálného produktu kolem potenciálu Y*.',
      'V reálu se sleduje spíš vývoj reálného HDP než jeho vychýlení od Y*.',
      'Fáze: kontrakce → dno → expanze → vrchol. Na dně je vysoká nezaměstnanost, na vrcholu vysoká inflace.'
    ]],
    ['Kontrakce', [
      '**Recese** = pokles reálného HDP aspoň 2 čtvrtletí po sobě.',
      '**Deprese** = hluboká a dlouhá recese (roky, pokles Y o 10 % a víc).',
      'Způsobí ji **negativní poptávkový šok** (↓P, ↓Y; ↓C, ↓I, ↓G, ↓NX) nebo **negativní nabídkový šok** (↑P, ↓Y; zdražení vstupů).'
    ]],
    ['Velká hospodářská krize 1929–1933', [
      'Krach na newyorské burze; HDP klesl o 30 % a nezaměstnanost vzrostla na 25 %.',
      'Zasáhla i další země.'
    ]],
    ['Expanze', [
      'Reálný produkt roste, i nad svůj potenciál.',
      '↓ nezaměstnanost, ↑ produkce, ↑ investice, ↑ příjmy domácností, tedy ↑C.'
    ]],
    ['Cíl politiky', [
      'Nenechat ekonomiku dlouho propadat × nepřehřát ji na vrcholu.'
    ]]
  ],
  v: [],
  g: ['Cyklus kolem trendu: kontrakce, dno, expanze, vrchol', 'AD–AS při negativním poptávkovém a nabídkovém šoku'],
  p: ['Deprese nemá pevnou definici: „+3 roky“ a „pokles o 10 %“ z listu ber jako orientační.'],
  d: ['Druhy cyklů podle délky: Kitchinovy (3–5 let), Juglarovy (7–11 let), Kuzněcovy (15–25 let), Kondratěvovy vlny (45–60 let).', 'Teorie příčin: poptávkové (Keynes), monetární (Friedman), reálné cykly (technologické šoky).', 'Ukazatele: předstihové (indexy důvěry, zakázky), souběžné (HDP, výroba), zpožděné (nezaměstnanost).', 'Novější příklady: finanční krize 2008, covid 2020.'],
  q: [
    ['Definuj hospodářský cyklus a jeho fáze.', 'Kolísání reálného produktu kolem potenciálu. Fáze: expanze, vrchol, kontrakce, dno.'],
    ['Rozdíl mezi recesí a depresí?', 'Recese = pokles reálného HDP aspoň 2 čtvrtletí po sobě. Deprese = hluboká a dlouhá recese (např. Velká hospodářská krize).'],
    ['Co může způsobit kontrakci?', 'Negativní poptávkový šok (pokles C, I, G, NX) nebo negativní nabídkový šok (zdražení vstupů).'],
    ['Co se děje v expanzi?', 'Roste produkce, investice, zaměstnanost a příjmy; postupně roste inflace.'],
    ['Uveď příklad historické krize.', 'Velká hospodářská krize 1929–1933 (HDP −30 %, nezaměstnanost 25 %), finanční krize 2008.']
  ],
  s: ['ma4', 'ma5', 'ma8']
},
{
  id: 'ma7', o: 'makro', c: 7, n: 'Inflace a cenové indexy', img: ['IMG_4920.jpg'],
  j: 'Inflace je růst cenové hladiny, a tedy pokles kupní síly peněz. Měří se cenovými indexy (CPI, PPI, deflátor HDP). Podle příčiny je poptávková (AD doprava) nebo nabídková (SRAS doleva). ČNB cílí inflaci 2 %.',
  b: [
    ['Inflace', [
      'Růst cenové hladiny (↑P) = snižování kupní síly peněz: za stejnou sumu koupím méně.',
      'Zjišťuje se i pro různé segmenty zvlášť.',
      '**Deflace** = pokles cenové hladiny (pod 0 %).'
    ]],
    ['Výpočet', [
      '**Index** I = P_t / P_t−1 × 100 %: na kolik se ceny změnily (200 % = dvojnásobné ceny, hodnota peněz na polovinu).',
      '**Míra inflace** π = (P_t − P_t−1) / P_t−1 × 100 %: o kolik se změnily oproti loňsku. Kladná = inflace, záporná = deflace.',
      '**CPI** = index spotřebitelských cen (průměrné ceny S+S). **PPI** = index cen výrobců (průměrné ceny surovin).',
      '**Deflátor HDP** = nominální HDP / reálný HDP × 100; nezahrnuje dovoz.'
    ]],
    ['Druhy podle tempa', [
      'Mírná 0–9,9 %, pádivá 10–99 %, hyperinflace 100 % a víc.'
    ]],
    ['Nabídková × poptávková inflace', [
      '**Nabídková**: SRAS doleva → ↑P, ↓Y; negativní nabídkový šok, zdražení vstupů.',
      '**Poptávková**: AD doprava → ↑P, ↑Y; pozitivní poptávkový šok, ↑C, ↑I, ↑G, ↑NX.',
      'Inflace může oslabit korunu (cizinec bude chtít prodávat jen za vyšší cenu); dražší domácí zboží se v zahraničí hůř prodává (↓Ex).'
    ]],
    ['Dopady', [
      '**Spotřebitel**: nechce spořit, raději utrácí (je draho), pokles reálných mezd, nejistota → nákupy do zásob.',
      '**Firmy**: vyšší náklady, tlak na zvyšování mezd, méně investic.',
      '**Stát**: valorizace důchodů a platů, nespokojenost; zásah ČNB (vyšší úrokové sazby → méně peněz v oběhu, lidé si méně půjčují, ↓I).'
    ]]
  ],
  v: ['Index = P_t / P_t−1 × 100', 'Míra inflace π = (P_t − P_t−1) / P_t−1 × 100 %', 'Deflátor HDP = nominální HDP / reálný HDP × 100', 'Reálná úroková sazba ≈ nominální − inflace'],
  g: ['Nabídková inflace: SRAS doleva', 'Poptávková inflace: AD doprava'],
  p: ['Inflační cíl ČNB je 2 % s tolerančním pásmem ± 1 procentní bod (tedy 1–3 %), ne „2–3 %“.', 'Cenový index se značí I, ne π. Písmeno π patří míře inflace.', 'Inflace je všeobecný a trvalejší růst cenové hladiny, ne zdražení jednoho zboží.'],
  d: ['Kdo na inflaci tratí a kdo vydělá: tratí věřitelé, střadatelé a lidé s pevnými příjmy; vydělávají dlužníci.', 'Kvantitativní rovnice peněz M · V = P · Y (navazuje na Huma, makro 15).', 'Spotřební koš a jeho slabiny (změna kvality, nahrazování dražšího zboží levnějším).', 'Aktuální míru inflace v ČR si zjisti u ČSÚ před zkouškou.'],
  q: [
    ['Definuj inflaci a deflaci.', 'Inflace = růst všeobecné cenové hladiny (pokles kupní síly peněz). Deflace = pokles cenové hladiny.'],
    ['Jak se počítá míra inflace?', '(P_t − P_t−1) / P_t−1 × 100 %. Index 105 znamená inflaci 5 %.'],
    ['Jaký je rozdíl mezi CPI a deflátorem HDP?', 'CPI měří ceny spotřebního koše (včetně dováženého zboží), deflátor všech statků v HDP (jen domácí výroba, bez dovozu).'],
    ['Rozdíl mezi poptávkovou a nabídkovou inflací?', 'Poptávková: AD doprava, roste P i Y. Nabídková: SRAS doleva, roste P a klesá Y.'],
    ['Jaký inflační cíl má ČNB a jak s inflací bojuje?', '2 % ± 1 p. b. Zvyšuje úrokové sazby (monetární restrikce).'],
    ['Komu inflace škodí?', 'Střadatelům, věřitelům, lidem s pevnými příjmy; pomáhá dlužníkům.']
  ],
  s: ['ma4', 'ma11', 'ma15']
},
{
  id: 'ma8', o: 'makro', c: 8, n: 'Nezaměstnanost a trh práce', img: ['IMG_4921.jpg'],
  j: 'Nezaměstnanost znamená, že lidé chtějí pracovat, ale práci nemají. Míra nezaměstnanosti u = U / (L + U), kde L + U je pracovní síla. Rozlišujeme frikční, strukturální, sezónní a cyklickou; přirozenou nezaměstnanost tvoří frikční a strukturální. Souvisí s hospodářským cyklem (Okunův zákon) i s minimální mzdou.',
  b: [
    ['Nezaměstnanost a její míra', [
      'Lidé chtějí pracovat, ale nemají práci (málo míst).',
      'Míra nezaměstnanosti u = U / (L + U) = U / L* = počet nezaměstnaných / ekonomicky aktivní.',
      '**Pracovní síla L*** = zaměstnaní + nezaměstnaní = ekonomicky aktivní (potenciál ČR zhruba 5 mil. lidí).',
      '**Nedobrovolná** = chtějí, není místo. **Dobrovolná** = nechtějí za danou mzdu pracovat (přirozená).',
      '**Obecná** míra = ČSÚ (výběrové šetření). **Registrovaná** = úřady práce (zkreslená, např. zneužívání sociálních dávek).'
    ]],
    ['Druhy', [
      '**Cyklická** = daná hospodářským cyklem (↑HDP → ↓u, ↓HDP → ↑u).',
      '**Frikční** = než si člověk najde novou práci.',
      '**Strukturální** = rozdílná nabídka a poptávka, člověk se na místo nehodí.',
      '**Sezónní** = v určitou dobu roku (zima, léto).',
      'Frikční + strukturální (+ sezónní) = **přirozená nezaměstnanost u***, ekonomika ji neodstraní.'
    ]],
    ['Důsledky a nástroje', [
      '**Domácnosti**: ↓ příjmy → ↓C, chudoba, stres, nižší životní úroveň, závislost na státu.',
      '**Firmy**: ↓ poptávka kvůli ↓C; vyšší výdaje, málo lidí → ↑P, ↓Q.',
      '**Stát**: ↑ výdaje na podpory, ↓ daně, ↓ HDP.',
      'Nástroje: ↑G, aby se ekonomika nastartovala; ↓ úrokové sazby, aby lidé půjčovali, ↑C, ↑I.'
    ]],
    ['Trh práce', [
      'Nabídka práce S_L = domácnosti, poptávka D_L = firmy, cena práce = mzdová sazba w, důchod = mzda.',
      '**Rovnovážná mzdová sazba** w_E: všichni, kdo za ni chtějí pracovat, pracují.',
      'A: nižší mzda w₁ → firmy chtějí víc lidí (levná pracovní síla). B: vyšší mzda w₂ → firmy chtějí méně (drahá pracovní síla).',
      'Mezi nabídkou práce a celkovou pracovní silou L* jsou dobrovolně nezaměstnaní.'
    ]],
    ['Vliv minimální mzdy', [
      'Minimální mzda nad w_E: zdražení práce ⇒ ↓ pracovních míst (A), a zároveň víc lidí chce pracovat (B).',
      'Nabízí se méně míst, než je lidí → nezaměstnanost (na listu 4,9 − 4,7 = 0,2 mil.).'
    ]]
  ],
  v: ['u = U / (L + U) × 100 %', 'Okunův zákon: nezaměstnanost o 1 p. b. nad přirozenou mírou ≈ HDP o 2 % pod potenciálem'],
  g: ['Trh práce: rovnováha, dobrovolně nezaměstnaní, ekonomická renta', 'Minimální mzda nad w_E'],
  p: [],
  d: ['Okunův zákon a Phillipsovu křivku máš na listu 15, patří ale i sem.', 'Aktivní politika zaměstnanosti (rekvalifikace, veřejně prospěšné práce) × pasivní (podpora v nezaměstnanosti).', 'Aktuální míru nezaměstnanosti ČR (ČSÚ, MPSV) si zjisti před zkouškou.'],
  q: [
    ['Jak se počítá míra nezaměstnanosti?', 'u = U / (L + U) × 100 %: nezaměstnaní děleno pracovní silou (zaměstnaní + nezaměstnaní).'],
    ['Vyjmenuj druhy nezaměstnanosti.', 'Frikční, strukturální, sezónní, cyklická. Přirozená = frikční + strukturální.'],
    ['Rozdíl mezi obecnou a registrovanou nezaměstnaností?', 'Obecná je z výběrového šetření ČSÚ, registrovaná podle evidence úřadů práce.'],
    ['Jak minimální mzda ovlivní nezaměstnanost?', 'Pokud je nad rovnovážnou mzdou, nabídka práce převýší poptávku a vznikne nezaměstnanost.'],
    ['Co říká Okunův zákon?', 'Když nezaměstnanost vzroste o 1 p. b. nad přirozenou míru, HDP klesne zhruba o 2 % pod potenciál.'],
    ['Jaké jsou důsledky nezaměstnanosti?', 'Pokles příjmů a spotřeby, chudoba, ztráta kvalifikace, vyšší výdaje státu na dávky, nižší daňové příjmy, ztracený produkt.']
  ],
  s: ['m12', 'ma6', 'ma15']
},
{
  id: 'ma9', o: 'makro', c: 9, n: 'Peníze, trh peněz a mezinárodní trh peněz', img: ['IMG_4922.jpg'],
  j: 'Peníze slouží jako prostředek směny, uchovatel hodnoty a zúčtovací jednotka. Nabídku peněz určuje centrální banka, poptávka po penězích klesá s úrokovou sazbou; jejich průsečík určuje úrok. Na mezinárodním trhu peněz je cenou měnový kurz: oslabení koruny podporuje export, posílení import.',
  b: [
    ['Peníze', [
      'Funkce: **prostředek směny**, **uchovatel hodnoty**, **zúčtovací jednotka** (vše lze převést na cenu).',
      'Historicky: směnný obchod → komodity → kovy → mince → bezhotovostní peníze.',
      '**Hotovostní** peníze (bankovky, mince) emituje ČNB. **Bezhotovostní** emitují komerční banky.',
      'Měření: **měnové agregáty**. M1 = hotovostní oběživo + vklady na běžných účtech. M2 = M1 + termínované a ostatní vklady.'
    ]],
    ['Trh peněz', [
      '**Nabídka MS** je daná centrální bankou = zásoba peněz (svislá).',
      'Expanze: ČNB dá do oběhu víc peněz = ↓i → ↑C, ↑I, ↑Y. Restrikce: méně peněz, ↑i.',
      '**Poptávka MD** klesá s úrokovou sazbou. Při růstu cenové hladiny potřebují lidé víc peněz, MD jde doprava a úrok roste.',
      'Vyšší úrok tlumí inflaci: ČNB proto při inflaci zvyšuje sazby.'
    ]],
    ['Mezinárodní trh peněz', [
      'Obchodují se dvě měny: jedna je zbožím, druhá cenou.',
      'Cena = **měnový kurz**: plovoucí (oslabení × posílení) nebo pevný (pevně daný).',
      'Propojuje trh bank, centrální bank, fondů, firem a domácností → směna měny, půjčky mezi zeměmi, převody peněz přes hranice.'
    ]],
    ['Kurz a obchod', [
      '**↑ CZK/€** (za 1 € víc korun) = koruna oslabuje: dovoz dražší (↓Im), vývoz výhodnější (↑Ex, za 1 € dostanu víc Kč).',
      '**↓ CZK/€** = koruna posiluje: dovoz levnější (↑Im), vývoz dražší (↓Ex, za prodanou věc dostanu v přepočtu méně).',
      'Kurz určují nabídka eur S€ a poptávka po eurech D€: víc nabídky eur → koruna posiluje; víc poptávky po eurech → koruna oslabuje.'
    ]]
  ],
  v: ['M1 = oběživo + vklady na běžných účtech', 'M2 = M1 + termínované a ostatní vklady', 'Kurz CZK/€ = kolik korun stojí 1 €'],
  g: ['Trh peněz: svislá MS, klesající MD, rovnovážný úrok i', 'Expanze a restrikce (posun MS)', 'Devizový trh: S€, D€ a kurz CZK/€'],
  p: ['Devalvace a revalvace jsou úřední změny pevného kurzu. U plovoucího kurzu se říká depreciace (oslabení) a apreciace (posílení).'],
  d: ['Parita kupní síly a úroková parita, pokud jsou v sylabu.', 'Kurzový režim ČR: řízený plovoucí kurz; kurzový závazek ČNB 2013–2017 (koruna držena nad 27 Kč/€).'],
  q: [
    ['Jaké jsou funkce peněz?', 'Prostředek směny, uchovatel hodnoty, zúčtovací jednotka.'],
    ['Co jsou měnové agregáty?', 'Míry množství peněz podle likvidity: M1 = oběživo + běžné vklady, M2 = M1 + termínované a ostatní vklady atd.'],
    ['Jak vzniká rovnováha na trhu peněz?', 'V průsečíku nabídky peněz (určuje ČNB, svislá) a poptávky po penězích (klesá s úrokem); výsledkem je rovnovážná úroková sazba.'],
    ['Co se stane s exportem a importem, když koruna oslabí?', 'Export roste (české zboží je pro cizince levnější), import klesá (dovoz je dražší).'],
    ['Rozdíl mezi plovoucím a pevným kurzem?', 'Plovoucí určuje trh (nabídka a poptávka po měně), pevný stanoví centrální banka a brání ho intervencemi.'],
    ['Kdo v ČR vytváří peníze?', 'Hotovost emituje ČNB, bezhotovostní peníze vznikají u komerčních bank při poskytování úvěrů (multiplikace).']
  ],
  s: ['ma11', 'ma13', 'm11']
},
{
  id: 'ma10', o: 'makro', c: 10, n: 'Hospodářská politika', img: ['IMG_4923.jpg'],
  j: 'Hospodářská politika je přístup státu a jeho institucí k ekonomice. Jejím cílem je stabilní vývoj: růst HDP, nízká nezaměstnanost, nízká inflace a vnější rovnováha, což shrnuje magický čtyřúhelník. Nástroji jsou monetární, fiskální, kurzová, obchodní a důchodová politika a kontrolní orgány.',
  b: [
    ['Kdo ji dělá', [
      'Hospodářská politika = přístup státu a jeho institucí k ekonomice.',
      'Státní instituce: vláda, ministerstva (daně, rozpočet), ČNB, soudy, ÚOHS, Parlament (schvaluje zákony).',
      'Nestátní: odbory, Hospodářská komora ČR, komerční banky.'
    ]],
    ['Cíle', [
      'Stabilní vývoj ekonomiky ⇒ blahobyt, jistota, spravedlnost, demokracie.',
      '↑ HDP; ↓ nezaměstnanost (kolem 5 %); ↓ inflace (2–3 %); Ex ≥ Im.'
    ]],
    ['Nástroje', [
      'Monetární politika; fiskální politika (daně, transfery, G); kurzová politika.',
      'Zahraniční obchod (cla, kvóty); důchodová politika (regulace mezd); kontrolní orgány (ÚOHS, NKÚ).'
    ]],
    ['Mikro × makro', [
      '**Mikroekonomie**: zaměřená na alokaci faktorů a efektivnost.',
      '**Makroekonomie**: cíle představuje magický čtyřúhelník a model AS–AD.'
    ]],
    ['Magický čtyřúhelník', [
      'Osy: meziroční tempo růstu HDP (ideál kolem 3 %), průměrná roční míra nezaměstnanosti (kolem 5 %), průměrná roční míra inflace (2–3 %), saldo platební bilance (0 %).',
      'Čím větší plocha, tím lepší výsledek. Všech cílů naráz dosáhnout nejde.'
    ]],
    ['Dva proudy a historie', [
      '**Anglo-americký**: krátkodobý pohled, důraz na AD (Keynes).',
      '**Kontinentální**: dlouhodobý pohled, hospodářská politika jako systém (Eucken, Erhard).',
      'Keynes „zakladatel“ → odstraňování tržních selhání.',
      'Klasický přístup → důraz na soukromé vlastnictví, co nejméně zásahů do trhu, trh se srovná.',
      'Liberální přístup → navazuje na klasiky, neviditelná ruka trhu (A. Smith), připouští některé zásahy.',
      'Intervencionistický → nutná regulace státem (merkantilisté).'
    ]]
  ],
  v: [],
  g: ['Magický čtyřúhelník se čtyřmi osami a ideálními hodnotami'],
  p: ['Cíl inflace: ČNB cílí 2 % ± 1 p. b. (viz makro 7).', 'Saldo v magickém čtyřúhelníku je obvykle saldo běžného účtu platební bilance v % HDP.'],
  d: ['Konflikty cílů: inflace × nezaměstnanost (Phillipsova křivka), růst × vnější rovnováha.', 'Nezávislost ČNB (Ústava, zákon o ČNB).', 'Stabilizační (krátkodobá) × strukturální (dlouhodobá) politika.', 'Ordoliberalismus a sociálně tržní hospodářství (Eucken, Erhard v poválečném Německu).'],
  q: [
    ['Co je hospodářská politika a kdo ji dělá?', 'Cílené působení státu na ekonomiku. Vláda, ministerstva, Parlament, ČNB, ÚOHS, ale i odbory a komory.'],
    ['Jaké jsou hlavní cíle (magický čtyřúhelník)?', 'Růst HDP, nízká nezaměstnanost, nízká a stabilní inflace, vyrovnaná platební bilance.'],
    ['Jaké nástroje hospodářské politiky znáš?', 'Monetární, fiskální, kurzová, obchodní (cla, kvóty), důchodová (regulace mezd), kontrola (ÚOHS, NKÚ).'],
    ['Čím se liší anglo-americký a kontinentální přístup?', 'Anglo-americký: krátkodobě řídí poptávku (Keynes). Kontinentální: dlouhodobý řád a pravidla (Eucken, Erhard).'],
    ['Proč nelze naplnit všechny cíle zároveň?', 'Cíle si odporují: snižování nezaměstnanosti například zvyšuje inflaci (Phillipsova křivka).']
  ],
  s: ['ma11', 'ma12', 'ma14', 'ma15']
},
{
  id: 'ma11', o: 'makro', c: 11, n: 'Monetární politika', img: ['IMG_4924.jpg'],
  j: 'Monetární politiku dělá centrální banka (ČNB), která přes úrokové sazby a množství peněz ovlivňuje cenovou hladinu. Hlavním cílem ČNB je cenová stabilita (inflace 2 %). Při vysoké inflaci volí restrikci (vyšší sazby), při nízké expanzi (nižší sazby). Bankovní systém je dvoustupňový: centrální banka a komerční banky.',
  b: [
    ['Dvoustupňový bankovní systém', [
      '**1) Centrální banka = ČNB**: jediná centrální, tisk hotovosti, stanovení úrokových sazeb, nezávislá na vládě.',
      'Funkce makro: zajištění stabilního měnového vývoje → emise hotovosti, monetární politika, devizová činnost (cenné papíry).',
      'Funkce mikro: bezpečnost a spolehlivost bankovního systému → dohled, banka bank, banka státu.',
      '**2) Komerční banky**: emise bezhotovostních peněz, úvěry. **Multiplikace peněz** = půjčí několikrát vložené peníze. Musí držet povinné minimální rezervy.'
    ]],
    ['Nástroje monetární politiky', [
      '**Přímé**: pravidla likvidity (KB musí mít nějaké minimum), úvěrové kontingenty (kolik KB můžou půjčit), úrokové limity a stropy, povinné vklady.',
      '**Nepřímé (častější)**: diskontní nástroje (repo sazba, diskontní sazba, lombardní sazba; ČNB tak mění úroky KB), povinné minimální rezervy, operace na volném trhu (nákup a prodej cenných papírů, peníze mezi lidi).',
      '**Peněžní multiplikátor** = 1 / r (na listu 1 / 0,03 ≈ 33, ze 100 Kč až 3 300 Kč).'
    ]],
    ['Monetární expanze (peníze do oběhu)', [
      'Když je nízká inflace → ↓ úrokové sazby → lidé a firmy budou mít víc peněz a půjček → ↑C, ↑I.',
      'Pomocí: ↓i, ↓ povinných min. rezerv (víc lidé půjčují), ↑ nákupu cenných papírů.',
      'Důsledek: ↑ inflace.'
    ]],
    ['Monetární restrikce (stahování peněz)', [
      'Když je vysoká inflace → ↑ úrokových sazeb → lidé a firmy si méně půjčují od KB → zbrzdí se multiplikace peněz → ↓I, ↓C.',
      'Pomocí: ↑i, ↑ povinných min. rezerv, ↑ prodeje cenných papírů.',
      'Důsledek: ↓ inflace.'
    ]]
  ],
  v: ['Peněžní multiplikátor m = 1 / r (r = sazba povinných rezerv)'],
  g: ['Trh peněz: expanze (MS doprava, ↓i) a restrikce (MS doleva, ↑i)'],
  p: ['Povinné minimální rezervy v ČR jsou 2 % (od roku 2008), ne 3 %. Multiplikátor pak vychází 1 / 0,02 = 50.', 'U expanze máš „↑G“ a „↑infrastruktury“. To je fiskální politika (vláda), ne monetární. ČNB pracuje s úroky, rezervami a cennými papíry.', 'Hlavní nástroj ČNB je dvoutýdenní (2T) repo sazba; diskontní sazba je spodní a lombardní horní hranice úroků.'],
  d: ['Cílování inflace: ČNB od roku 1998, cíl 2 % ± 1 p. b., horizont 12–18 měsíců.', 'Transmisní mechanismus: sazby → úvěry a kurz → spotřeba a investice → ceny (se zpožděním).', 'Nestandardní nástroje: devizové intervence, kvantitativní uvolňování.'],
  q: [
    ['Co je dvoustupňový bankovní systém?', 'Centrální banka (emise hotovosti, měnová politika, dohled) a komerční banky (vklady, úvěry, bezhotovostní peníze).'],
    ['Jaké jsou funkce ČNB?', 'Cenová stabilita a monetární politika, emise bankovek a mincí, dohled nad finančním trhem, banka bank a banka státu, správa devizových rezerv.'],
    ['Jaké nástroje monetární politiky má ČNB?', 'Úrokové sazby (2T repo, diskontní, lombardní), povinné minimální rezervy, operace na volném trhu; přímé nástroje se dnes nepoužívají.'],
    ['Co udělá ČNB při vysoké inflaci?', 'Monetární restrikci: zvýší sazby, úvěry zdraží, klesne spotřeba a investice, inflace zpomalí.'],
    ['Co je peněžní multiplikátor?', 'Kolikrát mohou banky znásobit vklad úvěrováním: m = 1 / r. Při r = 2 % až 50×.'],
    ['Proč je ČNB nezávislá na vládě?', 'Aby politici nemohli tisknout peníze na krytí výdajů; nezávislost zvyšuje důvěryhodnost boje s inflací.']
  ],
  s: ['ma9', 'ma7', 'ma12', 'ma14']
},
{
  id: 'ma12', o: 'makro', c: 12, n: 'Fiskální a důchodová politika', img: ['IMG_4925.jpg'],
  j: 'Fiskální politika ovlivňuje ekonomiku přes veřejné rozpočty a veřejný dluh: daně, vládní výdaje a transfery. Hlavním nástrojem je státní rozpočet. V krizi vláda volí expanzi (nižší daně, vyšší výdaje), při přehřátí restrikci. Saldo rozpočtu je přebytek, nebo schodek.',
  b: [
    ['Fiskální politika', [
      'Ovlivňování ekonomiky skrze veřejné rozpočty a veřejný dluh.',
      'Cíl ⇒ stabilní ekonomický růst, ↓ nezaměstnanost, ↓ inflace, stabilní cenová hladina, vnější rovnováha.'
    ]],
    ['Veřejné rozpočty', [
      'a) nadnárodní (EU); b) federální (u nás do roku 1992, ČSFR); c) státní (tvoří nejvíc peněz); d) místní (kraje, obce); další (zdravotní pojišťovny…).',
      'Saldo **skutečné** = příjmy − výdaje. **Strukturální** = jaké by bylo, kdybychom byli na potenciálu (odhad). **Cyklické** = skutečné − strukturální.'
    ]],
    ['Státní rozpočet', [
      'Hlavní nástroj vlády = plán hospodaření, kolik stát vybere a utratí.',
      '**Příjmy**: daně přímé (z příjmu, dědictví) a nepřímé (DPH, spotřební; platí se přes obchod státu); cla (hranice, protekcionismus); sociální pojištění (důchodové, nemocenské); dotace od EU. Dluhopisy (vydané státem) a úvěry nejsou příjmy, stát jimi kryje schodek (financování).',
      '**Výdaje**: transfery = platba bez výkonu práce (starobní a invalidní důchody, sociální dávky, mateřská, rodičovská, přídavky na děti); dotace firmám; investice do školství, zdravotnictví, armády, policie; úroky ze státního dluhu; vládní nákupy G (stavba nemocnice, silnice, platy, nákup policejních aut, vojenská technika).'
    ]],
    ['Saldo a dluh', [
      'Příjmy > výdaje = **přebytek** → aktivní saldo.',
      'Příjmy < výdaje = **schodek** → pasivní saldo.',
      '**Veřejný dluh** = státní dluh + kumulované dluhy dalších rozpočtů (obce, kraje…).'
    ]],
    ['Expanze × restrikce', [
      '**Expanze** (krize, dno, inflace zpravidla dole, ↑ nezaměstnanost): ↓ daně, ↑ státní investice a ↑G → peníze do oběhu, ↑C. Doplní ji monetární expanze (↓i, aby se víc půjčovalo).',
      '**Restrikce** (příliš rychle rostoucí ekonomika, inflace zpravidla nahoře): ↑ daně, ↓G = stahování peněz z oběhu; může ale zvýšit nezaměstnanost. Doplní ji monetární restrikce (↑i).'
    ]]
  ],
  v: ['Saldo = příjmy − výdaje', 'Cyklické saldo = skutečné − strukturální'],
  g: ['Fiskální expanze: AD doprava (Y roste)'],
  p: ['Skutečné saldo máš na listu jako „P + V“. Saldo je rozdíl: příjmy − výdaje.', 'Dluhopisy a úvěry máš mezi příjmy. Příjmy to nejsou: stát si jimi půjčuje na krytí schodku. Kdo je do příjmů započte, vyjde mu saldo skoro nulové.', 'Na listu chybí důchodová politika, přestože je v názvu otázky (viz Doplň).'],
  d: ['**Důchodová politika**: ovlivňování výše a rozdělení důchodů – minimální mzda, mzdy ve veřejném sektoru, valorizace důchodů, daně a transfery jako přerozdělování (navazuje na mikro 13).', 'Automatické stabilizátory (progresivní daně, podpora v nezaměstnanosti) × diskreční opatření (rozhodnutí vlády).', 'Maastrichtská kritéria: schodek nejvýš 3 % HDP, dluh nejvýš 60 % HDP; český zákon o rozpočtové odpovědnosti (dluhová brzda 55 % HDP).', 'Vytěsňovací efekt a časová zpoždění fiskální politiky.'],
  q: [
    ['Co je fiskální politika a jaký je její hlavní nástroj?', 'Působení na ekonomiku přes příjmy a výdaje veřejných rozpočtů; hlavní nástroj je státní rozpočet.'],
    ['Jaké jsou příjmy a výdaje státního rozpočtu?', 'Příjmy: daně, pojistné, cla, dotace EU, (dluhopisy). Výdaje: transfery, dotace, investice, nákupy G, úroky z dluhu.'],
    ['Co je fiskální expanze a restrikce?', 'Expanze: nižší daně, vyšší výdaje (v recesi). Restrikce: vyšší daně, nižší výdaje (při přehřátí).'],
    ['Rozdíl mezi schodkem a dluhem?', 'Schodek je roční rozdíl příjmů a výdajů (tok), dluh je souhrn všech dosavadních schodků (stav).'],
    ['Co je strukturální a cyklické saldo?', 'Strukturální = saldo při potenciálním produktu (bez vlivu cyklu), cyklické = část salda způsobená cyklem (skutečné − strukturální).'],
    ['Co je důchodová politika?', 'Ovlivňování výše a rozdělení důchodů: minimální mzda, regulace mezd, daně a transfery.']
  ],
  s: ['ma11', 'ma14', 'm13']
},
{
  id: 'ma13', o: 'makro', c: 13, n: 'Vnější ekonomická rovnováha', img: ['IMG_4926.jpg'],
  j: 'Vnější rovnováha je stabilita zahraničních ekonomických vztahů, tedy vyrovnanost peněžních toků mezi ČR a zahraničím. Zaznamenává je platební bilance. Mezinárodní obchod se vyplácí kvůli specializaci a rozdílným podmínkám, ale nese i rizika.',
  b: [
    ['Vnější rovnováha', [
      '= stabilita zahraničních ekonomických vztahů = vyrovnanost všech peněžních toků mezi ČR a zahraničím.'
    ]],
    ['Proč mezinárodní obchod (+)', [
      'Odlišnost výrobních podmínek: teplo, zima, zásoby ropy, přístup k vodě, demografie.',
      'Klesající náklady z velkovýroby: specializace, každý dělá, co umí nejlépe.',
      'Lepší technologie a know-how; širší výběr pro spotřebitele.',
      'Využití přebytků pro export; lepší alokace zdrojů; sdílení nápadů (globalizace).',
      '↑Ex → ↑HDP → ↑ devizové příjmy (získané cizí měny slouží k nákupu dovozu).'
    ]],
    ['Rizika (−)', [
      'Levný dovoz může ohrozit domácí firmy.',
      'Závislost na dovozu (ropa, zemní plyn); Ex < Im ⇒ odliv peněz.',
      'Závislost na měnovém kurzu.'
    ]],
    ['Platební bilance', [
      '= souhrnný výkaz všech transakcí se zahraničím za období.',
      'Export = **kredit** (+, peníze k nám). Import = **debet** (−, peníze od nás). Saldo = Ex − Im.',
      '1. **Běžný účet**: obchodní bilance (zboží), bilance služeb, bilance výnosů, běžné převody.',
      '2. **Kapitálový účet**. 3. **Finanční účet**: přímé investice, portfoliové investice, finanční deriváty, ostatní.',
      '4. **Saldo chyb a opomenutí**. 5. **Změna devizových rezerv**. Celkem se platební bilance dorovná na 0.',
      'Čtení **vertikální** (sloupce kredit, debet, saldo) a **horizontální** (jednotlivé účty: zboží, služby, důchody, transfery, kapitálový, finanční).',
      'Příklad z listu: obchodní bilance kredit 3,2, debet 2,9, saldo +0,3 → Ex > Im.'
    ]]
  ],
  v: ['Saldo obchodní bilance = Ex − Im', 'Běžný + kapitálový + finanční účet + chyby a opomenutí (+ změna rezerv) = 0'],
  g: ['Tabulka platební bilance: řádky účtů, sloupce kredit, debet, saldo'],
  p: ['Na listu máš „export + import = saldo“. Saldo je rozdíl: Ex − Im.'],
  d: ['Teorie mezinárodního obchodu: absolutní výhoda (A. Smith), komparativní výhoda (D. Ricardo).', 'ČR je exportní ekonomika (automobilový průmysl), obchodní bilance bývá v přebytku; výnosy (dividendy) odtékají k zahraničním vlastníkům.', 'Souvislost s kurzem (makro 9) a protekcionismem (makro 14).'],
  q: [
    ['Co je vnější ekonomická rovnováha?', 'Stav, kdy jsou vyrovnané ekonomické vztahy se zahraničím, hlavně platební bilance (běžný účet).'],
    ['Co je platební bilance a jaké má účty?', 'Výkaz všech transakcí se zahraničím za období: běžný, kapitálový a finanční účet, chyby a opomenutí, změna rezerv.'],
    ['Co zahrnuje běžný účet?', 'Obchodní bilanci (zboží), služby, výnosy (mzdy, dividendy, úroky) a běžné převody.'],
    ['Co je kredit a debet v platební bilanci?', 'Kredit = příliv peněz (export), debet = odliv (import).'],
    ['Proč státy obchodují? Vysvětli komparativní výhodu.', 'Kvůli rozdílným podmínkám a specializaci. Komparativní výhoda: vyplatí se vyrábět to, co má nejnižší náklady obětované příležitosti, i když jiný stát umí všechno levněji.']
  ],
  s: ['ma9', 'ma14', 'ma15']
},
{
  id: 'ma14', o: 'makro', c: 14, n: 'Makroekonomická úloha státu a protekcionismus', img: ['IMG_4927.jpg'],
  j: 'Stát do ekonomiky zasahuje tam, kde trh selhává: dává právní rámec, stabilizuje cyklus, alokuje zdroje, přerozděluje důchody a hlídá měnu. Nástroji jsou hlavně monetární a fiskální politika. Protekcionismus chrání domácí trh cly, kvótami a normami, ale zdražuje zboží a brzdí obchod.',
  b: [
    ['Úloha státu', [
      'Nejvíc se řešila v 50.–60. letech, po 2. světové válce a Velké hospodářské krizi → stát musel zasáhnout (Marshallův plán).',
      'Volný trh tehdy sám selhal (↑ nezaměstnanost, ↑ chudoba) → stát musí být aktivní v přerozdělování.',
      'Keynes prosazoval zásah státu ⇒ ↑G, fiskální a monetární politika.',
      'Dohled na efektivnost a stabilitu systému, spravedlnost v rozdělovacím procesu, dohled a právní rámec trhu.'
    ]],
    ['Funkce státu', [
      '**Legislativní** = právní rámec trhu.',
      '**Regulační / stabilizační** = vliv na hospodářský cyklus.',
      '**Alokační** = víc mikro (faktory, veřejné statky).',
      '**Redistribuční** = rozdělování důchodů.',
      '**Měnová** = stabilní měnový kurz.',
      '**Podnikatelská** = státní podniky (Česká pošta, ČD).'
    ]],
    ['Nástroje státu', [
      '**Monetární politika** → ovlivňování cenové hladiny skrze úrokové sazby ČNB a objem peněz v oběhu. Restrikce (↑i → ↓C, ↓I), aby klesla inflace × expanze (↓i → ↑C, ↑I), aby inflace vzrostla. Nevýhody: pomalá reakce, malý vliv na KB přes povinné minimální rezervy.',
      '**Fiskální politika** → ovlivňování HDP a nezaměstnanosti skrze daně a vládní nákupy. Restrikce (zpomalení ekonomiky: ↓Y, ↑ daně, ↓G, aby nebyla tak velká inflace) × expanze (krize, dno: nakopnout ↑G, aby ↑C a ↑I, ↓ daně).'
    ]],
    ['Protekcionismus', [
      '= ochrana domácího trhu a produktů ⇒ cla, kvóty, certifikáty, normy.',
      '**Plusy**: ↑ příjmy z cel do rozpočtu, ↑ domácí výroba, zachování pracovních míst.',
      '**Minusy**: ↑ ceny produktů = ↓ spotřeba; ↓ obchod a ↓Im = zpomalení ekonomiky; ↓ výběr zboží.'
    ]]
  ],
  v: [],
  g: [],
  p: [],
  d: ['Opak protekcionismu: liberalizace obchodu (WTO, jednotný trh EU). ČR nemá vlastní celní politiku, cla určuje EU.', 'Odvetná opatření: cla vyvolají cla druhé strany (obchodní války, např. USA × Čína).', 'Necelní bariéry: dotace exportu, technické normy, antidumpingová opatření.', 'Spor liberálů a keynesiánců o roli státu (navazuje na makro 10 a 15).'],
  q: [
    ['Jaké funkce má stát v ekonomice?', 'Legislativní, stabilizační, alokační, redistribuční, měnová, podnikatelská.'],
    ['Proč úloha státu vzrostla po Velké hospodářské krizi?', 'Trh sám nedokázal odstranit masovou nezaměstnanost a chudobu; Keynes prosadil aktivní zásahy (výdaje státu, stabilizační politika).'],
    ['Co je protekcionismus a jaké má nástroje?', 'Ochrana domácích výrobců před zahraniční konkurencí: cla, dovozní kvóty, normy a certifikáty, dotace.'],
    ['Jaké má protekcionismus výhody a nevýhody?', 'Plus: příjmy z cel, ochrana domácí výroby a míst. Minus: vyšší ceny, menší výběr, méně obchodu, odvetná cla, pomalejší růst.'],
    ['Porovnej monetární a fiskální politiku.', 'Monetární dělá ČNB přes úroky a množství peněz, cílí inflaci. Fiskální dělá vláda přes daně a výdaje, cílí růst a zaměstnanost.']
  ],
  s: ['ma10', 'ma11', 'ma12', 'ma13', 'm15']
},
{
  id: 'ma15', o: 'makro', c: 15, n: 'Dějiny ekonomického myšlení', img: ['IMG_4928.jpg', 'IMG_4929.jpg'],
  j: 'Ekonomické myšlení vede od antiky (ekonomie jako součást filozofie) přes scholastiku (spravedlivá cena, zákaz úroku), merkantilismus (bohatství = drahé kovy, víc vyvážet) a Locka s Humem (kritika merkantilismu) ke klasické škole (Smith, Ricardo) a socialismu (Saint-Simon, Marx). Druhý list přidává vztahy inflace, nezaměstnanosti a kurzu (Phillipsova křivka, Okunův zákon).',
  b: [
    ['Antika (8.–4. st. př. n. l.)', [
      'Ekonomie v rámci filozofie; hospodářství stálo hlavně na zemědělství (otroci).',
      '**Platón**: cílem je morálka a vyšší dobro, zisk kazí mysl → důraz na hierarchii společnosti a spravedlnost.',
      '**Aristotelés**: přirozené je jen takové vlastnictví, které je nutné k životu × směna za účelem zisku je nepřirozená („hromadit majetek je zlé“); při směně se výrobky musí rovnat.'
    ]],
    ['Scholastika (13.–14. st.)', [
      'Snažila se spojit víru (křesťanství) s Aristotelovým učením (teologie + filozofie).',
      'Půjčování peněz na úrok je špatné, odmítavý postoj k obchodu.',
      '**Tomáš Akvinský**: přebírá Aristotela, dává ho dohromady s Bohem; úrok (lichvu) odsuzuje, připouští jen náhradu škody, kterou věřitel půjčkou utrpí.',
      '**Spravedlivá cena**: do jaké výše je směna přijatelná, aby se nikdo neobohacoval na úkor druhého.'
    ]],
    ['Merkantilismus (16.–18. st.)', [
      'Zásadní obrat v ekonomii.',
      'Bohatství země = drahé kovy, kolonizace, zahraniční obchod.',
      'Zvyšování bohatství ⇒ musím víc vyvážet než dovážet; stát podporuje export, aby přibývalo peněz ve státní pokladně.',
      'Omezení dovozu výrobků × dovážet jen suroviny.',
      '**Thomas Mun**: upřednostňoval dovoz surovin, aby posílil vývoz kvalitních výrobků.',
      'Důraz na populační růst = víc daní.'
    ]],
    ['John Locke a David Hume', [
      '**Locke**: empirismus, liberalismus; rozum = tabula rasa, důležité je poznání a zkušenost ze smyslů; práce tvoří hodnotu výrobku.',
      '**Hume**: kvantitativní teorie peněz ⇒ víc peněz v oběhu = vyšší cenová hladina.',
      'Kritik merkantilismu: skutečné bohatství nejsou kovy a peníze, ale práce.',
      'Mechanismus: Ex > Im → příliv drahých kovů → víc peněz → ↑ cenová hladina → export je drahý a klesá → Im > Ex → odliv peněz do zahraničí → pokles cen. Vše se samo vyrovná.'
    ]],
    ['Klasická a neoklasická škola (18.–20. st.)', [
      '**Adam Smith**: ekonomie jako samostatná věda; maximalizace zisku, dělba práce.',
      '**Neviditelná ruka trhu** = přirozený řád, vše se vyrovná díky harmonii zájmů jedince a společnosti → stát nemá zasahovat → zdokonalování a investice.',
      '**David Ricardo**: hodnota výrobku vychází z nákladů na práci a kapitál.'
    ]],
    ['Socialismus (18.–19. st.)', [
      'Kolektivní vlastnictví, rovnost; zrušení soukromého vlastnictví, aby se bohatství rozdělilo spravedlivě; plánované hospodářství.',
      '**Henri de Saint-Simon**: utopický socialismus, představa, že si všichni budou rovni, bohatství rozdělené spravedlivě podle podílu a všichni budou spolupracovat; věřil technice a pokroku („vědci řídí stát“).',
      '**Karl Marx**: kapitalismus = třídní boj mezi vlastníky výrobních faktorů a dělníky (proletariátem); hodnota výrobku dle práce → kapitalisté vykořisťují dělníky a tak získávají zisk; chtěl beztřídní společnost (socialismus, komunismus) skrze proletářskou revoluci; kapitalismus podle něj vždy padne kvůli třídním bojům.'
    ]],
    ['Druhý list: inflace, nezaměstnanost, kurz', [
      '**Phillipsova křivka**: ↑π ↓u (lidé mají víc příjmů = ↑AD a firmy zvedají ceny) × ↓π ↑u. Nelze snížit obojí → vybrat cíl.',
      '**Okunův zákon**: ↓ HDP o 2 % → ↑ nezaměstnanost o 1 p. b.',
      '↓π: ↓P, tzn. ↓Y, ↑u (málo pracovních míst); posiluje CZK → ↑Im (silnější měna zlevňuje dovezené věci), ↓Ex.',
      'Oslabení koruny (23 → 26 Kč/€): vývozci vydělají, dovážet se nevyplatí (↑Ex, ↓Im). Posílení (26 → 23): naopak.'
    ]]
  ],
  v: ['Kvantitativní teorie peněz: M · V = P · Y', 'Okun: −2 % HDP ≈ +1 p. b. nezaměstnanosti'],
  g: ['Phillipsova křivka (krátkodobá klesající, dlouhodobá svislá)'],
  p: ['Tomáš Akvinský úrok neobhajoval. Odsuzoval ho jako lichvu a připouštěl jen náhradu škody, kterou věřitel půjčkou utrpí.', 'U kurzu máš „↑Ex ↓Im = oslabování měny“. Příčina je obráceně: oslabení koruny vede k ↑Ex a ↓Im. Samotný vyšší export by korunu naopak posílil (cizinci potřebují koruny).', 'Řádek „když ↑π, pak ↓HDP“ se tluče s Phillipsovou křivkou o kus níž. Při poptávkové inflaci roste π i HDP a nezaměstnanost klesá; ↑π s ↓HDP platí jen u nabídkového šoku (stagflace).', 'Locke žil v 17. století (1632–1704), Hume v 18. (1711–1776); na listu máš u Locka 16.–18. st.'],
  d: ['**Fyziokraté** (F. Quesnay, Ekonomická tabulka): bohatství vzniká jen v zemědělství, „laissez faire“; patří mezi merkantilismus a klasiky.', '**Marginalisté a neoklasici** (Jevons, Menger, Walras, Marshall): mezní užitek, rovnováha nabídky a poptávky. Neoklasiku máš v nadpisu, ale ne v obsahu.', '**J. M. Keynes** (Obecná teorie, 1936): aktivní stát a řízení agregátní poptávky.', '**Monetarismus** (M. Friedman): důraz na množství peněz, pravidla místo zásahů.', '**Rakouská škola** (Mises, Hayek) a neoliberalismus.', 'J. B. Say (Sayův zákon: nabídka si vytváří poptávku), T. R. Malthus (populace).'],
  q: [
    ['Co hlásal merkantilismus?', 'Bohatství = drahé kovy; vyvážet víc než dovážet, státní podpora exportu, omezování dovozu hotových výrobků.'],
    ['Jak Hume kritizoval merkantilismus?', 'Kvantitativní teorií peněz: přebytek obchodu přivede kovy, ty zvednou ceny, export zdraží a přebytek zmizí. Bohatstvím je práce, ne kovy.'],
    ['Co je neviditelná ruka trhu?', 'Smithova myšlenka, že jednotlivci sledující vlastní zájem nevědomky přispívají k blahu společnosti; trh se řídí sám a stát nemá zasahovat.'],
    ['Čím přispěl David Ricardo?', 'Pracovní teorie hodnoty, teorie renty a komparativní výhoda v mezinárodním obchodě.'],
    ['Jaké byly hlavní myšlenky Karla Marxe?', 'Třídní boj, vykořisťování dělníků (nadhodnota), pád kapitalismu a beztřídní společnost přes proletářskou revoluci.'],
    ['Co učila scholastika o úroku a ceně?', 'Úrok je hřích (lichva), cena má být spravedlivá, nikdo se nemá obohatit na úkor druhého (Tomáš Akvinský).'],
    ['Co říká Phillipsova křivka?', 'Krátkodobě nepřímý vztah inflace a nezaměstnanosti: nižší nezaměstnanost za cenu vyšší inflace a naopak.']
  ],
  s: ['ma7', 'ma8', 'ma9', 'ma10']
}
];


// Plán učení: tři fáze, jedna položka = jeden den práce.
// Dny se rozpočítají mezi začátek učení a státnice, svátky (měsíc-den) jsou volno.
const VOLNO = ['12-24', '12-25', '12-26', '12-31', '01-01'];
const FAZE = [
  {
    n: 'Fáze 1: naučit se',
    p: 'Každý den dvě nové otázky, první den tři. Přečti si přepis, oprav si v sešitě části Pozor, nakresli grafy, udělej test ABCD a nakonec projdi kartičky. Počítej asi se dvěma hodinami denně.',
    units: [
      { t: 'Trh, spotřebitel a výroba', ids: ['m1', 'm2', 'm4'], u: 'Nakresli nabídku a poptávku s rovnováhou, indiferenční mapu s linií rozpočtu a graf TP / AP / MP.' },
      { t: 'Firma, náklady a zisk', ids: ['m3', 'm9'], u: 'Doplň si do listu AC a AVC, bod zvratu a bod uzavření.' },
      { t: 'Dokonalá a monopolistická konkurence', ids: ['m5', 'm6'], u: 'Projdi si srovnávací tabulku čtyř tržních struktur u Mikro 6.' },
      { t: 'Oligopol a monopol', ids: ['m7', 'm8'], u: 'Nakresli zalomenou poptávku a graf monopolu s obdélníkem zisku.' },
      { t: 'Výrobní faktory, půda a kapitál', ids: ['m10', 'm11'], u: 'Spočítej si cenu půdy při rentě 10 000 Kč a úroku 5 %.' },
      { t: 'Trh práce a rozdělování bohatství', ids: ['m12', 'm13'], u: 'Nakresli trh práce s minimální mzdou a Lorenzovu křivku.' },
      { t: 'Všeobecná rovnováha a selhání trhu', ids: ['m14', 'm15'], u: 'Nakresli krabicový diagram a graf negativní externality.' },
      { t: 'Opakování mikra', ids: [], o: 'mikro', u: 'Všechny mikro grafy nakresli naslepo na čistý papír.' },
      { t: 'Měření ekonomiky a agregátní nabídka', ids: ['ma1', 'ma2'], u: 'Tři metody výpočtu HDP nahlas zpaměti a grafy LRAS a SRAS.' },
      { t: 'Agregátní poptávka a rovnováha', ids: ['ma3', 'ma4'], u: 'Tři efekty sklonu AD a všechny čtyři šoky v modelu AD–AS.' },
      { t: 'Růst a hospodářské cykly', ids: ['ma5', 'ma6'], u: 'Nakresli cyklus s fázemi a vypiš, co růst žene a co ho brzdí.' },
      { t: 'Inflace a nezaměstnanost', ids: ['ma7', 'ma8'], u: 'Spočítej míru inflace a nezaměstnanosti na vlastních číslech.' },
      { t: 'Peníze a monetární politika', ids: ['ma9', 'ma11'], u: 'Projdi, co se stane s vývozem a dovozem, když koruna oslabí.' },
      { t: 'Hospodářská a fiskální politika', ids: ['ma10', 'ma12'], u: 'Nakresli magický čtyřúhelník a dopiš si důchodovou politiku.' },
      { t: 'Vnější rovnováha a úloha státu', ids: ['ma13', 'ma14'], u: 'Rozepiš si platební bilanci na účty a vypiš nástroje protekcionismu.' },
      { t: 'Dějiny ekonomického myšlení', ids: ['ma15'], u: 'Udělej si časovou osu škol od antiky po Keynese.' },
      { t: 'Opakování makra', ids: [], o: 'makro', u: 'Všechny makro grafy nakresli naslepo na čistý papír.' }
    ]
  },
  {
    n: 'Fáze 2: říct to nahlas',
    p: 'Každý den dvě otázky bez papíru, jako u komise. Mikro a makro se střídají, aby ti nic nevypadlo z hlavy. K tomu kartičky na opakování. Asi hodina a půl denně.',
    u: 'Každou otázku odvyprávěj nahlas za 5 minut bez papíru, i s grafem. Pak ti aplikace ukáže body osnovy a ty si odškrtneš, co zaznělo. Podle toho se otázka sama přepne na Umím, nebo zůstane na Učím se.',
    units: [
      { ids: ['m2', 'm3'] }, { ids: ['ma1', 'ma2'] },
      { ids: ['m4', 'm5'] }, { ids: ['ma3', 'ma4'] },
      { ids: ['m6', 'm7'] }, { ids: ['ma5', 'ma6'] },
      { ids: ['m8', 'm9'] }, { ids: ['ma7', 'ma8'] },
      { ids: ['m10', 'm11'] }, { ids: ['ma9', 'ma10'] },
      { ids: ['m12', 'm13'] }, { ids: ['ma11', 'ma12'] },
      { ids: ['m14', 'm15'] }, { ids: ['ma13', 'ma14'] },
      { ids: ['ma15', 'm1'] }
    ]
  },
  {
    n: 'Fáze 3: nanečisto',
    p: 'Losování jako u zkoušky a dotahování slabých míst. Asi hodina denně, poslední den jen lehce.',
    units: [
      { t: 'Simulace 1', ids: [], z: true, u: 'Vylosuj mikro a makro otázku. 10 minut příprava na papír, pak 10 minut mluv. Nahraj se na telefon a poslechni si to.' },
      { t: 'Slabá místa', ids: [], slabe: true, u: 'Přečti si znovu otázky, které nemáš na Umím.' },
      { t: 'Simulace 2', ids: [], z: true, u: 'Znovu losuj. Ideálně ti někdo klade doplňující otázky.' },
      { t: 'Grafy naslepo', ids: [], u: 'Všechny grafy ze všech otázek na čistý papír, bez koukání. Co nejde, nakresli třikrát.' },
      { t: 'Simulace 3', ids: [], z: true, u: 'Losuj dvakrát po sobě. Hlídej si čas a souvislosti mezi otázkami.' },
      { t: 'Slabá místa', ids: [], slabe: true, u: 'Přečti si zbytek otázek, které nejsou na Umím.' },
      { t: 'Simulace 4', ids: [], z: true, u: 'Generálka: celá zkouška i s doplňujícími otázkami, nejlépe s někým.' },
      { t: 'Lehké opakování', ids: [], u: 'Jen vzorce, grafy a části Pozor. Večer se vyspi.' }
    ]
  }
];
