// Course content. Every line in vocab / sentences / text is "Italian|English".
// Add units or levels by appending to UNITS; card ids are derived from unit id + line index,
// so only ever APPEND lines to an existing unit (inserting shifts ids of saved progress).

window.UNITS = [
{
  id: 'a1-01', level: 'A1', title: 'Ciao! Greetings and names',
  can: 'I can greet people, say my name and ask how someone is, formally and informally.',
  grammar: [
    'Italian is read as written, and every vowel is pronounced clearly. <b>c/g</b> before e or i sound like "ch/j" (ciao = chao, gelato = jelato). <b>ch/gh</b> are hard: che = ke. <b>gn</b> is like Russian "нь" (gnocchi), <b>gli</b> like a soft "ль".',
    'Double consonants are held longer and change meaning: <i>nono</i> (ninth) vs <i>nonno</i> (grandfather). Say them like a short pause.',
    'Two kinds of "you", like ты / Вы: <b>tu</b> for friends and peers, <b>Lei</b> for formal situations. Lei takes the "he/she" verb form: <i>Come sta?</i> (formal) vs <i>Come stai?</i>',
    'The subject pronoun is usually dropped, because the verb ending already says who: <i>Sono Marco</i> = I am Marco. <i>Mi chiamo</i> works like "меня зовут".'
  ],
  vocab: `ciao|hi; bye (informal)
buongiorno|good morning; hello (formal)
buonasera|good evening
buonanotte|good night
arrivederci|goodbye
a presto|see you soon
sì|yes
no|no
grazie|thank you
prego|you're welcome; go ahead
per favore|please
scusa|sorry; excuse me (informal)
mi scusi|excuse me (formal)
io|I
tu|you (informal)
lui|he
lei / Lei|she / you (formal)
mi chiamo|my name is
come ti chiami?|what's your name? (informal)
come si chiama?|what's your name? (formal)
piacere|nice to meet you
come stai?|how are you? (informal)
come sta?|how are you? (formal)
sto bene|I'm fine
bene|well, fine
male|badly
così così|so-so
e tu?|and you?
anche|also, too
molto|very; a lot`,
  sentences: `Ciao, mi chiamo Marco. E tu?|Hi, my name is Marco. And you?
Buongiorno, come sta?|Good morning, how are you? (formal)
Sto bene, grazie. E tu?|I'm fine, thanks. And you?
Piacere, io sono Anna.|Nice to meet you, I'm Anna.
Scusa, come ti chiami?|Sorry, what's your name?
Grazie mille!|Thanks a lot!
Arrivederci, a presto!|Goodbye, see you soon!
Molto bene, grazie.|Very well, thank you.`,
  text: { title: 'Al bar', lines: `Marco: Ciao! Mi chiamo Marco. E tu come ti chiami?|Marco: Hi! My name's Marco. And what's your name?
Anna: Ciao Marco, io sono Anna. Piacere!|Anna: Hi Marco, I'm Anna. Nice to meet you!
Marco: Piacere mio. Come stai?|Marco: My pleasure. How are you?
Anna: Bene, grazie. E tu?|Anna: Fine, thanks. And you?
Marco: Così così. Sono stanco.|Marco: So-so. I'm tired.
Anna: Oh no! Un caffè?|Anna: Oh no! A coffee?
Marco: Sì, grazie!|Marco: Yes, thanks!
Anna: Ah, ecco il professor Rossi. Buongiorno, professore! Come sta?|Anna: Ah, here's Professor Rossi. Good morning, professor! How are you?
Rossi: Buongiorno, Anna. Bene, grazie, e Lei?|Rossi: Good morning, Anna. Fine, thanks, and you?
Anna: Molto bene, grazie. Arrivederci!|Anna: Very well, thanks. Goodbye!` },
  speak: [
    'Greet a friend and ask how they are.',
    'Introduce yourself: say your name and "nice to meet you".',
    'Greet your professor formally in the morning and ask how they are.',
    'Say goodbye to a friend you will see soon.'
  ]
},
{
  id: 'a1-02', level: 'A1', title: 'Where are you from?',
  can: 'I can say where I am from, my nationality and which languages I speak, and ask others the same.',
  grammar: [
    '<b>essere</b> (to be): io <b>sono</b>, tu <b>sei</b>, lui/lei <b>è</b>, noi <b>siamo</b>, voi <b>siete</b>, loro <b>sono</b>. Note: è (is) has an accent, e (and) does not.',
    'Nationality adjectives in <b>-o</b> change for women: russo / russa, italiano / italiana. Those in <b>-e</b> stay the same: inglese, francese. They are written lowercase.',
    'Negation: put <b>non</b> before the verb. <i>Non sono italiano.</i> Questions keep the same word order and use rising intonation, like in Russian: <i>Parli italiano?</i>',
    '"From" a city: <i>Sono di Roma</i> or <i>Vengo da Roma</i>. -are verbs in "I" end in <b>-o</b>: parlo (I speak), studio (I study).'
  ],
  vocab: `essere|to be
sono|I am; they are
sei|you are (informal)
è|he / she / it is; you are (formal)
siamo|we are
siete|you are (plural)
di dove sei?|where are you from?
sono di...|I'm from... (a city)
vengo da...|I come from...
italiano / italiana|Italian (m / f)
russo / russa|Russian (m / f)
uzbeko / uzbeka|Uzbek (m / f)
inglese|English (m / f)
la lingua|language
parlo|I speak
parli|you speak
studio|I study
abito a...|I live in... (a city)
un po'|a little
lo studente / la studentessa|student (m / f)
l'Italia|Italy
la città|city
non|not
dove|where
perché|why; because
ma|but
e|and
di|of; from`,
  sentences: `Di dove sei?|Where are you from?
Sono di Tashkent, ma abito a Mosca.|I'm from Tashkent, but I live in Moscow.
Non sono italiano, sono russo.|I'm not Italian, I'm Russian.
Parli italiano?|Do you speak Italian?
Parlo inglese e russo, e un po' di italiano.|I speak English and Russian, and a little Italian.
Siamo studenti.|We are students.
Lei è di Roma?|Are you from Rome? (formal)
Perché studi italiano?|Why do you study Italian?`,
  text: { title: 'Mi presento', lines: `Ciao a tutti! Mi chiamo Dilnoza.|Hi everyone! My name is Dilnoza.
Sono uzbeka, di Samarcanda.|I'm Uzbek, from Samarkand.
Parlo uzbeko, russo e inglese.|I speak Uzbek, Russian and English.
Adesso studio italiano, perché voglio fare un master in Italia.|Now I'm studying Italian, because I want to do a master's in Italy.
L'italiano è una lingua molto bella.|Italian is a very beautiful language.
Non è difficile, ma è diverso dal russo.|It isn't difficult, but it's different from Russian.
Il mio amico Luca è di Bologna.|My friend Luca is from Bologna.
Lui parla italiano e un po' di inglese.|He speaks Italian and a little English.
Siamo amici e parliamo ogni giorno.|We are friends and we talk every day.` },
  speak: [
    'Say where you are from and which languages you speak.',
    'Ask a new classmate where they are from and if they speak English.',
    'Say that you are not Italian, and why you are learning Italian.'
  ]
},
{
  id: 'a1-03', level: 'A1', title: 'Numbers, age and "avere"',
  can: 'I can count to 100, say my age and phone number, and say I am hungry, thirsty or cold.',
  grammar: [
    '<b>avere</b> (to have): <b>ho</b>, <b>hai</b>, <b>ha</b>, <b>abbiamo</b>, <b>avete</b>, <b>hanno</b>. The h is silent: ho = "o".',
    'Age uses avere, not essere: <i>Ho 25 anni</i> (literally "I have 25 years"). So do hunger, thirst and cold: <i>ho fame, ho sete, ho freddo</i>.',
    'Tens: venti, trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta, cento. Before uno and otto the vowel drops: ventuno, ventotto. Tre takes an accent at the end of a compound: ventitré.',
    'Numbers are written as one word: trentaquattro (34), cinquantasette (57).'
  ],
  vocab: `zero|0
uno|1
due|2
tre|3
quattro|4
cinque|5
sei|6 (also: you are)
sette|7
otto|8
nove|9
dieci|10
undici|11
dodici|12
tredici|13
quattordici|14
quindici|15
sedici|16
diciassette|17
diciotto|18
diciannove|19
venti|20
trenta|30
quaranta|40
cinquanta|50
cento|100
avere|to have
ho|I have
hai|you have
l'anno|year
quanti anni hai?|how old are you?
ho fame|I'm hungry
ho sete|I'm thirsty
il numero di telefono|phone number
quanto costa?|how much does it cost?`,
  sentences: `Quanti anni hai?|How old are you?
Ho ventisei anni.|I'm twenty-six.
Mio fratello ha diciannove anni.|My brother is nineteen.
Qual è il tuo numero di telefono?|What's your phone number?
Abbiamo due esami domani.|We have two exams tomorrow.
Hai tempo stasera?|Do you have time tonight?
Non ho fame, ho sete.|I'm not hungry, I'm thirsty.
Quanto costa? Costa dieci euro.|How much is it? It costs ten euros.`,
  text: { title: 'Luca e la sua famiglia', lines: `Luca ha ventiquattro anni.|Luca is twenty-four.
Ha un fratello e una sorella.|He has a brother and a sister.
Il fratello ha diciotto anni, la sorella ha trentadue anni.|His brother is eighteen, his sister is thirty-two.
Luca ha un piccolo appartamento a Bologna.|Luca has a small flat in Bologna.
Ha anche un gatto. Il gatto ha cinque anni.|He also has a cat. The cat is five.
Oggi Luca ha un esame all'università.|Today Luca has an exam at the university.
Ha paura? No, non ha paura.|Is he scared? No, he isn't scared.
Ha fame! Prima dell'esame mangia un panino.|He's hungry! Before the exam he eats a sandwich.` },
  speak: [
    'Count from 1 to 20 out loud, then by tens to 100.',
    'Say your age and the ages of two people in your family.',
    'Say your phone number digit by digit.',
    'Say that you are hungry but not thirsty.'
  ]
},
{
  id: 'a1-04', level: 'A1', title: 'Family, articles and "my"',
  can: 'I can talk about my family and ask about someone else\'s.',
  grammar: [
    'Nouns have gender. Usually <b>-o</b> is masculine (il libro), <b>-a</b> feminine (la casa), <b>-e</b> can be either (il padre, la madre).',
    '"The": <b>il</b> (most masculine), <b>lo</b> (masculine before s+consonant or z: lo studente, lo zio), <b>l\'</b> (before a vowel: l\'amico), <b>la</b> (feminine).',
    'Plural: -o → -i, -a → -e, -e → -i. Articles: il → <b>i</b>, lo / l\' (m) → <b>gli</b>, la / l\' (f) → <b>le</b>. i fratelli, gli amici, le sorelle.',
    'Possessives come with the article: <i>la mia casa, il tuo libro</i>. Exception: a single family member has no article: <b>mia madre, mio padre</b>, but <i>i miei genitori</i>.'
  ],
  vocab: `la famiglia|family
il padre|father
la madre|mother
i genitori|parents
il fratello|brother
la sorella|sister
il figlio|son
la figlia|daughter
il marito|husband
la moglie|wife
il nonno|grandfather
la nonna|grandmother
lo zio|uncle
la zia|aunt
il cugino / la cugina|cousin (m / f)
l'amico / l'amica|friend (m / f)
il ragazzo / la ragazza|boy / girl; boyfriend / girlfriend
mio / mia|my (m / f)
tuo / tua|your (m / f)
suo / sua|his, her; your (formal)
nostro / nostra|our
sposato / sposata|married
figlio unico|only child
grande|big; older
piccolo|small; younger
giovane|young
anziano|elderly
questo / questa|this (m / f)`,
  sentences: `Questa è mia madre.|This is my mother.
Ho due fratelli e una sorella.|I have two brothers and a sister.
I miei genitori abitano a Tashkent.|My parents live in Tashkent.
Mia sorella è sposata e ha un figlio.|My sister is married and has a son.
Come si chiama tuo padre?|What's your father's name?
Sei figlio unico?|Are you an only child?
La mia famiglia è grande.|My family is big.
Il nonno di Anna è molto anziano.|Anna's grandfather is very old.`,
  text: { title: 'La famiglia di Anna', lines: `Anna ha una famiglia grande.|Anna has a big family.
Suo padre si chiama Paolo ed è medico.|Her father is called Paolo and he is a doctor.
Sua madre, Giulia, è insegnante.|Her mother, Giulia, is a teacher.
Anna ha due fratelli, Marco e Stefano.|Anna has two brothers, Marco and Stefano.
Marco è sposato. Sua moglie si chiama Sara.|Marco is married. His wife is called Sara.
Hanno una figlia piccola, Sofia. Sofia ha tre anni.|They have a little daughter, Sofia. Sofia is three.
Stefano è giovane e studia a Bologna.|Stefano is young and studies in Bologna.
La domenica tutta la famiglia mangia a casa dei nonni.|On Sundays the whole family eats at the grandparents' house.
La nonna cucina sempre la pasta. È buonissima!|Grandma always cooks pasta. It's delicious!` },
  speak: [
    'Describe your family: who they are, their names and ages.',
    'Imagine showing a photo: "Questo è mio fratello..." for three people.',
    'Ask a friend about their family: brothers, sisters, parents.'
  ]
},
{
  id: 'a1-05', level: 'A1', title: 'At the café',
  can: 'I can order food and drinks politely, ask the price and ask for the bill.',
  grammar: [
    '"A / an": <b>un</b> (masculine), <b>uno</b> (masculine before s+consonant or z: uno studente), <b>una</b> (feminine), <b>un\'</b> (feminine before a vowel: un\'acqua).',
    '<b>Vorrei</b> = "I would like". It is the polite way to order. <b>Prendo</b> = "I\'ll have". <i>Per me...</i> = "For me...".',
    'Euro does not change in the plural: <i>un euro, due euro</i>. Prices: <i>tre euro e cinquanta</i> (3.50).',
    'In Italy <i>un caffè</i> means an espresso. At a bar you often pay at the till (<i>la cassa</i>) first, then order at the counter.'
  ],
  vocab: `il bar|café, coffee bar
il caffè|espresso, coffee
il cappuccino|cappuccino
il tè|tea
l'acqua naturale|still water
l'acqua frizzante|sparkling water
il succo d'arancia|orange juice
la birra|beer
il vino rosso|red wine
il cornetto|croissant
il panino|sandwich, bread roll
il bicchiere|glass
la tazza|cup
vorrei|I would like
prendo|I'll have; I take
per me|for me
il conto|the bill
quant'è?|how much is it (in total)?
ecco|here is / here you are
caldo|hot
freddo|cold
il cameriere|waiter
la cassa|till, cash desk
il tavolo|table
cosa prende?|what will you have? (formal)
altro?|anything else?
basta così|that's all`,
  sentences: `Buongiorno! Vorrei un caffè, per favore.|Good morning! I'd like an espresso, please.
Per me un cappuccino e un cornetto.|For me a cappuccino and a croissant.
Prendo un'acqua frizzante.|I'll have a sparkling water.
Quant'è?|How much is it?
Sono quattro euro e cinquanta.|That's four euros fifty.
Il conto, per favore.|The bill, please.
Ecco a Lei.|Here you are. (formal)
Un tavolo per due, per favore.|A table for two, please.`,
  text: { title: 'Un cappuccino, per favore', lines: `Barista: Buongiorno! Cosa prende?|Barista: Good morning! What will you have?
Cliente: Buongiorno. Vorrei un cappuccino e un cornetto, per favore.|Customer: Good morning. I'd like a cappuccino and a croissant, please.
Barista: Il cornetto vuoto o alla crema?|Barista: Plain croissant or with custard?
Cliente: Alla crema, grazie. E anche un bicchiere d'acqua.|Customer: With custard, thanks. And also a glass of water.
Barista: Naturale o frizzante?|Barista: Still or sparkling?
Cliente: Naturale. Basta così. Quant'è?|Customer: Still. That's all. How much is it?
Barista: Sono tre euro e ottanta. Paga alla cassa, per favore.|Barista: That's three euros eighty. Pay at the till, please.
Cliente: Ecco. Grazie, buona giornata!|Customer: Here you are. Thanks, have a nice day!
Barista: Grazie a Lei, arrivederci!|Barista: Thank you, goodbye!` },
  speak: [
    'Order a coffee and a croissant politely.',
    'Order for two people: one drink and one snack each.',
    'Ask how much it is, and ask for the bill.'
  ]
},
{
  id: 'a1-06', level: 'A1', title: 'My day: -are verbs and time',
  can: 'I can describe my daily routine, tell the time and talk about the days of the week.',
  grammar: [
    'Regular <b>-are</b> verbs: parlare → parl<b>o</b>, parl<b>i</b>, parl<b>a</b>, parl<b>iamo</b>, parl<b>ate</b>, parl<b>ano</b>. Stress in "they": <b>PAR</b>lano, not parLAno.',
    'Reflexive verbs take mi / ti / si, like Russian -ся: <i>mi sveglio</i> (I wake up), <i>ti alzi</i>, <i>si sveglia</i>.',
    'Time: <i>Che ore sono? Sono le otto. È l\'una. È mezzogiorno.</i> "At" a time = <b>alle</b> (alle sette), <b>all\'una</b>. e mezza = half past, e un quarto = quarter past.',
    'Days are lowercase. With an article they mean a habit: <i>il lunedì</i> = on Mondays.'
  ],
  vocab: `lavorare|to work
studiare|to study
abitare|to live (somewhere)
mangiare|to eat
arrivare|to arrive
tornare|to return, come back
ascoltare|to listen (to)
guardare|to watch, look at
cucinare|to cook
mi sveglio|I wake up
mi alzo|I get up
la mattina|morning; in the morning
il pomeriggio|afternoon
la sera|evening
la notte|night
oggi|today
domani|tomorrow
sempre|always
spesso|often
non... mai|never
che ore sono?|what time is it?
alle otto|at eight
e mezza|half past
lunedì|Monday
martedì|Tuesday
mercoledì|Wednesday
giovedì|Thursday
venerdì|Friday
sabato|Saturday
domenica|Sunday
il fine settimana|the weekend`,
  sentences: `Che ore sono? Sono le nove e mezza.|What time is it? It's half past nine.
Mi sveglio alle sette.|I wake up at seven.
Lavoro dal lunedì al venerdì.|I work from Monday to Friday.
La sera studio italiano per un'ora.|In the evening I study Italian for an hour.
Mangiamo sempre insieme.|We always eat together.
Non guardo mai la televisione.|I never watch TV.
Il sabato ascolto musica e cucino.|On Saturdays I listen to music and cook.
A che ora torni a casa?|What time do you come home?`,
  text: { title: 'La giornata di Sara', lines: `Sara abita a Milano e lavora in un ufficio.|Sara lives in Milan and works in an office.
Ogni giorno si sveglia alle sei e mezza.|Every day she wakes up at half past six.
Fa colazione con un caffè e un cornetto.|She has breakfast with a coffee and a croissant.
Alle otto prende la metro e arriva in ufficio alle otto e mezza.|At eight she takes the metro and gets to the office at half past eight.
Lavora fino alle cinque e mezza.|She works until half past five.
La sera torna a casa, cucina e guarda una serie.|In the evening she comes home, cooks and watches a series.
Il martedì e il giovedì studia inglese.|On Tuesdays and Thursdays she studies English.
Il fine settimana non lavora: dorme molto e incontra gli amici.|At the weekend she doesn't work: she sleeps a lot and meets friends.
Va a letto a mezzanotte.|She goes to bed at midnight.` },
  speak: [
    'Describe your typical weekday, with at least five times.',
    'Ask someone what time it is, and answer.',
    'Say what you do at the weekend, and one thing you never do.'
  ]
},
{
  id: 'a1-07', level: 'A1', title: 'In town: places and directions',
  can: 'I can ask where places are, understand simple directions and describe my city.',
  grammar: [
    '<b>c\'è</b> (there is) + singular, <b>ci sono</b> (there are) + plural. Like "есть": <i>C\'è una farmacia? Ci sono due musei.</i>',
    'a, di, da, in, su merge with "the": a + il = <b>al</b>, in + il = <b>nel</b>, di + il = <b>del</b>, da + il = <b>dal</b>; with la: alla, nella, della, dalla. <i>Vicino alla stazione, davanti al parco.</i>',
    'Directions use the formal command form. Learn them as phrases: <i>vada dritto</i> (go straight), <i>giri a destra / a sinistra</i> (turn right / left), <i>prenda la seconda strada</i>.',
    '<b>Dov\'è</b> = where is. <b>Scusi</b> = excuse me (formal), the normal way to stop a stranger.'
  ],
  vocab: `la strada|road, street
la via|street (in addresses)
la piazza|square
la stazione|station
la fermata dell'autobus|bus stop
il museo|museum
la chiesa|church
la farmacia|pharmacy
il supermercato|supermarket
la banca|bank
il ristorante|restaurant
l'albergo|hotel
l'ospedale|hospital
il parco|park
vicino (a)|near (to)
lontano (da)|far (from)
a destra|on the right
a sinistra|on the left
dritto|straight on
davanti a|in front of
dietro|behind
accanto a|next to
all'angolo|on the corner
c'è|there is
ci sono|there are
dov'è?|where is?
scusi|excuse me (formal)
a piedi|on foot`,
  sentences: `Scusi, dov'è la stazione?|Excuse me, where is the station?
C'è una farmacia qui vicino?|Is there a pharmacy near here?
Vada dritto e poi giri a destra.|Go straight on and then turn right.
Il museo è accanto alla chiesa.|The museum is next to the church.
In piazza ci sono molti ristoranti.|There are many restaurants in the square.
La fermata dell'autobus è davanti al parco.|The bus stop is in front of the park.
È lontano? No, sono cinque minuti a piedi.|Is it far? No, it's five minutes on foot.
Abito in via Garibaldi, al numero dieci.|I live at number ten, Via Garibaldi.`,
  text: { title: 'Una passeggiata a Bologna', lines: `Bologna è una città nel nord dell'Italia.|Bologna is a city in the north of Italy.
In centro c'è Piazza Maggiore, una piazza grande e bella.|In the centre there is Piazza Maggiore, a big, beautiful square.
In piazza ci sono una chiesa enorme, la Basilica di San Petronio, e molti caffè.|In the square there are a huge church, the Basilica of San Petronio, and many cafés.
Vicino alla piazza ci sono le Due Torri.|Near the square there are the Two Towers.
In città ci sono tanti portici: sono come strade coperte.|In the city there are lots of porticoes: they are like covered streets.
Quando piove, la gente cammina sotto i portici.|When it rains, people walk under the porticoes.
L'università di Bologna è molto antica.|The University of Bologna is very old.
Ci sono studenti di tutto il mondo.|There are students from all over the world.
La stazione non è lontana dal centro: sono quindici minuti a piedi.|The station isn't far from the centre: it's fifteen minutes on foot.` },
  speak: [
    'Stop a stranger politely and ask where the station is.',
    'Give directions from your home to the nearest shop.',
    'Describe the centre of your city with c\'è and ci sono.'
  ]
},
{
  id: 'a1-08', level: 'A1', title: 'Food and shopping: -ere / -ire verbs',
  can: 'I can buy food at a market or shop, ask prices and quantities, and say what I prefer.',
  grammar: [
    '<b>-ere</b>: prendere → prend<b>o</b>, prend<b>i</b>, prend<b>e</b>, prend<b>iamo</b>, prend<b>ete</b>, prend<b>ono</b>.',
    '<b>-ire</b>: dormire → dorm<b>o</b>, dorm<b>i</b>, dorm<b>e</b>, dorm<b>iamo</b>, dorm<b>ite</b>, dorm<b>ono</b>. Some add <b>-isc-</b>: capire → cap<b>isco</b>, cap<b>isci</b>, cap<b>isce</b>, capiamo, capite, cap<b>iscono</b> (also finire, preferire).',
    '"Some": di + article: <b>del</b> pane, <b>della</b> frutta, <b>dei</b> pomodori. Or <i>un po\' di</i>.',
    'Quantities: <i>un chilo di</i>, <i>un etto di</i> (100 g; due etti = 200 g), <i>un litro di</i>, <i>una bottiglia di</i>.'
  ],
  vocab: `il pane|bread
la frutta|fruit
la verdura|vegetables
la mela|apple
il pomodoro|tomato
il formaggio|cheese
il prosciutto|ham
la carne|meat
il pesce|fish
il pollo|chicken
l'uovo (le uova)|egg (eggs)
il latte|milk
lo zucchero|sugar
il sale|salt
il riso|rice
un chilo di|a kilo of
un etto di|100 grams of
una bottiglia di|a bottle of
il mercato|market
prendere|to take; to have (food)
comprare|to buy
vendere|to sell
dormire|to sleep
capire|to understand
preferire|to prefer
finire|to finish
fresco|fresh
buono|good, tasty
quanto costano?|how much are they?
può ripetere?|can you repeat? (formal)`,
  sentences: `Vorrei un chilo di mele e due etti di prosciutto.|I'd like a kilo of apples and 200 grams of ham.
Quanto costano i pomodori?|How much are the tomatoes?
Prendo anche del pane.|I'll also take some bread.
Preferisco il pesce alla carne.|I prefer fish to meat.
Non capisco, può ripetere?|I don't understand, can you repeat?
Il mercato apre alle sette e chiude all'una.|The market opens at seven and closes at one.
Compriamo della frutta fresca?|Shall we buy some fresh fruit?
Dormo otto ore ogni notte.|I sleep eight hours every night.`,
  text: { title: 'Al mercato', lines: `Il sabato mattina Paolo va al mercato.|On Saturday mornings Paolo goes to the market.
Al mercato la frutta e la verdura sono fresche e non costano molto.|At the market the fruit and vegetables are fresh and don't cost much.
Paolo compra un chilo di pomodori, delle zucchine e un po' di basilico.|Paolo buys a kilo of tomatoes, some courgettes and a bit of basil.
Poi va al banco del formaggio.|Then he goes to the cheese stall.
"Buongiorno! Vorrei due etti di parmigiano, per favore."|"Good morning! I'd like 200 grams of parmesan, please."
"Ecco. Altro?" "Sì, anche una mozzarella."|"Here you are. Anything else?" "Yes, a mozzarella too."
"Sono otto euro e venti."|"That's eight euros twenty."
Paolo paga e torna a casa.|Paolo pays and goes home.
A pranzo prepara la pasta al pomodoro con la mozzarella e il basilico.|For lunch he makes pasta with tomato, mozzarella and basil.` },
  speak: [
    'Buy three things at a market: say the quantity and ask the price.',
    'Say which food you prefer and which you don\'t eat.',
    'Say you don\'t understand and politely ask the person to repeat.'
  ]
},
{
  id: 'a1-09', level: 'A1', title: 'Free time: likes and plans',
  can: 'I can say what I like and don\'t like, and invite someone or accept and refuse an invitation.',
  grammar: [
    '<b>mi piace</b> + one thing or a verb, <b>mi piacciono</b> + plural. Exactly like "мне нравится / нравятся": <i>Mi piace il calcio. Mi piace leggere. Mi piacciono i film.</i>',
    'For other people: <b>ti</b> piace (you), <b>gli</b> piace (him), <b>le</b> piace (her), <b>Le</b> piace (you, formal).',
    'Irregular and very common: <b>andare</b> vado, vai, va, andiamo, andate, vanno. <b>fare</b> faccio, fai, fa, facciamo, fate, fanno.',
    '<b>volere</b> voglio, vuoi, vuole... and <b>potere</b> posso, puoi, può... and <b>dovere</b> devo, devi, deve... all take an infinitive: <i>Vuoi venire? Non posso, devo studiare.</i>'
  ],
  vocab: `il tempo libero|free time
leggere|to read
scrivere|to write
ballare|to dance
cantare|to sing
viaggiare|to travel
nuotare|to swim
correre|to run
giocare a calcio|to play football
fare sport|to do sport
fare una passeggiata|to go for a walk
andare al cinema|to go to the cinema
il libro|book
il film|film
la musica|music
la canzone|song
la palestra|gym
mi piace|I like (one thing)
mi piacciono|I like (several things)
non mi piace|I don't like
andare|to go
vado|I go
fare|to do, to make
faccio|I do, I make
voglio|I want
posso|I can
devo|I must, I have to
insieme|together
stasera|this evening, tonight
volentieri|gladly`,
  sentences: `Cosa fai nel tempo libero?|What do you do in your free time?
Mi piace molto leggere.|I really like reading.
Mi piacciono i film italiani.|I like Italian films.
Non mi piace correre.|I don't like running.
Vado in palestra tre volte alla settimana.|I go to the gym three times a week.
Vuoi venire al cinema stasera?|Do you want to come to the cinema tonight?
Stasera non posso, devo studiare.|Tonight I can't, I have to study.
Facciamo una passeggiata insieme?|Shall we go for a walk together?`,
  text: { title: 'Un messaggio di Luca', lines: `Ciao Anna! Come va?|Hi Anna! How's it going?
Stasera io e Marco andiamo al cinema.|Tonight Marco and I are going to the cinema.
C'è un film nuovo di un regista italiano. Dicono che è bellissimo.|There's a new film by an Italian director. They say it's great.
Vuoi venire con noi? Il film comincia alle nove.|Do you want to come with us? The film starts at nine.
Prima possiamo mangiare una pizza insieme.|Before that we can eat a pizza together.
So che ti piace la pizza napoletana: c'è una pizzeria nuova vicino al cinema.|I know you like Neapolitan pizza: there's a new pizzeria near the cinema.
Se stasera non puoi, sabato facciamo una passeggiata in centro.|If you can't tonight, on Saturday we'll go for a walk in the centre.
Fammi sapere! Un abbraccio, Luca.|Let me know! A hug, Luca.` },
  speak: [
    'Say three things you like and two you don\'t like.',
    'Invite a friend to do something tonight: say what, where and when.',
    'Refuse an invitation politely, give a reason, and suggest another day.'
  ]
},
{
  id: 'a1-10', level: 'A1', title: 'Travel: trains and hotels',
  can: 'I can buy a ticket, ask about departures and platforms, and check in at a hotel.',
  grammar: [
    'Transport with <b>in</b>: in treno, in aereo, in macchina, in autobus. But <b>a piedi</b> (on foot).',
    'Cities take <b>a</b>, countries take <b>in</b>: <i>Vado a Roma. Vado in Italia. Abito a Milano, in Italia.</i>',
    'The present tense is fine for near plans: <i>Domani parto</i> = I\'m leaving tomorrow. <b>fra / tra</b> + time = "in": <i>fra due ore</i> = in two hours.',
    '<b>Posso</b> + infinitive is the easy way to ask permission: <i>Posso pagare con la carta?</i>'
  ],
  vocab: `il viaggio|trip, journey
il treno|train
l'aereo|plane
l'autobus|bus
la macchina|car
la bicicletta|bicycle
il biglietto|ticket
andata e ritorno|return (ticket)
solo andata|one way
il binario|platform
l'aeroporto|airport
la valigia|suitcase
il passaporto|passport
la prenotazione|booking, reservation
la camera singola|single room
la camera doppia|double room
partire|to leave, depart
prenotare|to book
pagare|to pay
la carta|card
il ritardo|delay
in orario|on time
fra / tra|in (time from now)
a che ora parte?|what time does it leave?
la chiave|key
la colazione|breakfast`,
  sentences: `Un biglietto per Firenze, andata e ritorno, per favore.|A return ticket to Florence, please.
A che ora parte il treno?|What time does the train leave?
Da quale binario parte?|Which platform does it leave from?
Il treno è in ritardo di dieci minuti.|The train is ten minutes late.
Vado in Italia in aereo.|I'm going to Italy by plane.
Ho una prenotazione a nome Karimov.|I have a booking under the name Karimov.
Posso pagare con la carta?|Can I pay by card?
La colazione è inclusa?|Is breakfast included?`,
  text: { title: 'Da Roma a Firenze', lines: `Dilnoza è a Roma per una settimana.|Dilnoza is in Rome for a week.
Oggi vuole andare a Firenze per vedere gli Uffizi.|Today she wants to go to Florence to see the Uffizi.
Va alla stazione Termini e compra un biglietto alla macchinetta.|She goes to Termini station and buys a ticket from the machine.
Il treno veloce parte alle nove e un quarto dal binario dodici.|The fast train leaves at quarter past nine from platform twelve.
Il viaggio dura un'ora e mezza.|The journey takes an hour and a half.
Dal finestrino Dilnoza guarda le colline della Toscana. Sono bellissime.|From the window Dilnoza looks at the hills of Tuscany. They're beautiful.
A Firenze va a piedi dalla stazione al centro.|In Florence she walks from the station to the centre.
Ha una prenotazione in un piccolo albergo vicino al Duomo.|She has a booking in a small hotel near the Duomo.
La camera è singola, piccola ma molto carina.|The room is a single, small but very nice.` },
  speak: [
    'Buy a train ticket: destination, one way or return, and ask the departure time.',
    'Check in at a hotel: say you have a booking and ask about breakfast.',
    'Explain how you get to work or university, and how long it takes.'
  ]
},
{
  id: 'a1-11', level: 'A1', title: 'Home and describing things',
  can: 'I can describe my home, objects and colours, and ask about a room for rent.',
  grammar: [
    'Adjectives agree with the noun and usually come after it: <i>una casa grande, due case grandi, un libro rosso, una borsa rossa</i>.',
    'A few short common adjectives often come before: bello, buono, grande, piccolo, nuovo, vecchio: <i>un piccolo appartamento</i>.',
    '<b>molto</b> + adjective = very (molto bella). <b>-issimo</b> = extremely: bell<b>issima</b>, car<b>issimo</b>.',
    '<b>questo</b> (this) / <b>quello</b> (that). Quello changes like the article: quel libro, quello studente, quell\'albergo, quella casa.'
  ],
  vocab: `la casa|house, home
l'appartamento|flat, apartment
la camera da letto|bedroom
la cucina|kitchen; cooking
il bagno|bathroom
il soggiorno|living room
il balcone|balcony
la finestra|window
la porta|door
il letto|bed
la sedia|chair
il divano|sofa
la scrivania|desk
l'armadio|wardrobe
bianco|white
nero|black
rosso|red
blu|blue (never changes)
verde|green
giallo|yellow
grigio|grey
nuovo|new
vecchio|old
bello|beautiful, nice
brutto|ugly
comodo|comfortable
luminoso|bright
caro|expensive; dear
economico|cheap
quello / quella|that (m / f)
l'affitto|rent`,
  sentences: `Il mio appartamento è piccolo ma luminoso.|My flat is small but bright.
Ci sono due camere da letto e un bagno.|There are two bedrooms and a bathroom.
Questa sedia è molto comoda.|This chair is very comfortable.
Quella casa bianca è bellissima.|That white house is beautiful.
L'affitto è caro: ottocento euro al mese.|The rent is expensive: eight hundred euros a month.
Le finestre sono grandi e la cucina è nuova.|The windows are big and the kitchen is new.
Cerco una stanza in un appartamento condiviso.|I'm looking for a room in a shared flat.
Il divano è verde e il tavolo è nero.|The sofa is green and the table is black.`,
  text: { title: 'Affittasi stanza', lines: `Affittasi stanza singola a Padova, vicino all'università.|Single room for rent in Padua, near the university.
L'appartamento è al terzo piano, con ascensore.|The flat is on the third floor, with a lift.
Ci sono tre camere da letto, una cucina grande, un soggiorno e due bagni.|There are three bedrooms, a big kitchen, a living room and two bathrooms.
La stanza è luminosa e ha un balcone.|The room is bright and has a balcony.
Ci sono un letto, una scrivania, una sedia e un armadio.|There's a bed, a desk, a chair and a wardrobe.
Gli altri due coinquilini sono studenti, tranquilli e simpatici.|The other two flatmates are students, quiet and friendly.
L'affitto è di quattrocentocinquanta euro al mese, spese incluse.|The rent is 450 euros a month, bills included.
Disponibile da settembre. Per informazioni scrivere a Giulia.|Available from September. For information write to Giulia.` },
  speak: [
    'Describe your home room by room.',
    'Describe your own room: furniture, colours, what you like about it.',
    'Call about a room for rent: ask the price, the location and when it is free.'
  ]
},
{
  id: 'a1-12', level: 'A1', title: 'Yesterday: the past tense',
  can: 'I can say what I did yesterday, last week or on a trip, and ask others about their past.',
  grammar: [
    '<b>Passato prossimo</b> = avere or essere (present) + past participle. -are → <b>-ato</b>, -ere → <b>-uto</b>, -ire → <b>-ito</b>: ho parlato, ho avuto, ho dormito.',
    'Most verbs use <b>avere</b>. Verbs of movement or change of state (andare, venire, arrivare, partire, tornare, stare, essere) use <b>essere</b>, and the participle agrees: <i>sono andato</i> (m), <i>sono andata</i> (f), <i>siamo andati</i>.',
    'Common irregular participles: fare → <b>fatto</b>, prendere → <b>preso</b>, vedere → <b>visto</b>, leggere → <b>letto</b>, scrivere → <b>scritto</b>, bere → <b>bevuto</b>, essere / stare → <b>stato</b>.',
    'Time words: ieri, la settimana scorsa, l\'anno scorso. <b>fa</b> = ago, after the time: <i>tre giorni fa</i> (три дня назад).'
  ],
  vocab: `ieri|yesterday
l'altro ieri|the day before yesterday
la settimana scorsa|last week
l'anno scorso|last year
fa|ago
già|already
non... ancora|not yet
ho fatto|I did, I made
ho visto|I saw
ho mangiato|I ate
ho preso|I took
ho letto|I read (past)
ho bevuto|I drank
sono andato / andata|I went (m / f)
sono stato / stata|I was, I have been (m / f)
sono arrivato / arrivata|I arrived (m / f)
sono tornato / tornata|I came back (m / f)
è stato bello|it was nice
poi|then
dopo|after, afterwards
prima|before, first
mai|ever (in questions); never`,
  sentences: `Cosa hai fatto ieri?|What did you do yesterday?
Ieri sono andato al mare con gli amici.|Yesterday I went to the sea with friends.
Ho mangiato una pizza buonissima.|I ate a really good pizza.
Sei mai stato in Italia?|Have you ever been to Italy?
Non ho ancora visto quel film.|I haven't seen that film yet.
Tre anni fa ho cominciato a studiare inglese.|Three years ago I started studying English.
La settimana scorsa abbiamo visitato Venezia.|Last week we visited Venice.
Anna è tornata a casa tardi.|Anna came home late.`,
  text: { title: 'Il primo giorno a Bologna', lines: `Ieri è stato il mio primo giorno a Bologna.|Yesterday was my first day in Bologna.
Sono arrivato alla stazione alle dieci di mattina.|I arrived at the station at ten in the morning.
Ho preso un autobus e sono andato al mio nuovo appartamento.|I took a bus and went to my new flat.
I miei coinquilini sono stati molto gentili: abbiamo bevuto un caffè insieme.|My flatmates were very kind: we had a coffee together.
Il pomeriggio ho fatto una passeggiata sotto i portici.|In the afternoon I went for a walk under the porticoes.
In Piazza Maggiore ho visto tanti studenti.|In Piazza Maggiore I saw lots of students.
La sera ho mangiato le tagliatelle al ragù. Buonissime!|In the evening I ate tagliatelle with ragù. Delicious!
Ho parlato solo italiano tutto il giorno.|I spoke only Italian all day.
Sono andato a letto stanco ma molto felice.|I went to bed tired but very happy.` },
  speak: [
    'Say what you did yesterday, in at least five sentences.',
    'Tell the story of a trip you took: where, how, what you saw and ate.',
    'Ask a friend three questions about their weekend.'
  ]
}
];

// CEFR roadmap. Hours are rough cumulative guided-learning estimates (Cambridge English
// guidance, adapted); treat them as orientation, not a promise.
window.LEVELS = [
  { id: 'A1', name: 'Breakthrough', hours: 100, months: '0 to 3',
    can: ['Introduce yourself and others', 'Order food, buy tickets, ask directions', 'Talk about family, routine, likes', 'Say what you did yesterday'],
    plan: 'The 12 units in this app, plus very easy listening every day.' },
  { id: 'A2', name: 'Waystage', hours: 200, months: '3 to 6',
    can: ['Describe your past (imperfetto vs passato prossimo)', 'Make plans and talk about the future', 'Handle shops, doctors, offices', 'Read short messages and simple articles'],
    plan: 'Next content pack: 12 units, longer stories, object pronouns, future tense, imperfetto.' },
  { id: 'B1', name: 'Threshold', hours: 400, months: '6 to 12',
    can: ['Keep a conversation going on familiar topics', 'Tell a story and give opinions with reasons', 'Follow the main points of podcasts for learners', 'Write a simple email or short essay'],
    plan: 'Shift to reading and listening to real material. Conditional, subjunctive basics. Weekly speaking with a partner or AI tutor.' },
  { id: 'B2', name: 'Vantage', hours: 600, months: '12 to 20',
    can: ['Speak fluently with native speakers without strain', 'Follow lectures and TV in standard Italian', 'Argue a point in discussion and writing', 'Read university texts in your field'],
    plan: 'Mostly real content in your master\'s field, plus exam prep (CELI 3 or CILS DUE B2) if the university asks for a certificate.' }
];

// Free passive input. Names are well-known free resources; check they are still available.
window.RESOURCES = [
  { level: 'A1', name: 'Easy Italian (Easy Languages)', what: 'Street interviews with subtitles in Italian and English. Watch with both, then Italian only.', url: 'https://www.youtube.com/results?search_query=Easy+Italian+super+easy' },
  { level: 'A1', name: 'Coffee Break Italian', what: 'Free audio course for beginners, good for commutes.', url: 'https://coffeebreaklanguages.com/coffeebreakitalian/' },
  { level: 'A1', name: 'Cartoons in Italian', what: 'Peppa Pig and similar kids\' shows: slow, clear, repetitive. Ideal passive input.', url: 'https://www.youtube.com/results?search_query=Peppa+Pig+italiano' },
  { level: 'A2', name: 'Learn Italian with Lucrezia', what: 'Short lessons and vlogs, much of it in slow Italian.', url: 'https://www.youtube.com/results?search_query=Learn+Italian+with+Lucrezia' },
  { level: 'A2', name: 'Podcast Italiano (principiante)', what: 'Davide Gemello\'s beginner episodes with transcripts.', url: 'https://podcastitaliano.com/' },
  { level: 'B1', name: 'Italiano Automatico', what: 'Natural-speed talks about Italian life and learning, in Italian.', url: 'https://www.youtube.com/results?search_query=Italiano+Automatico' },
  { level: 'B1', name: 'RaiPlay / RaiPlay Sound', what: 'Free Italian public TV, radio and podcasts. Some video may be geo-blocked outside Italy.', url: 'https://www.raiplaysound.it/' },
  { level: 'B2', name: 'Wikipedia in italiano', what: 'Read articles on topics from your field; turn unknown words into cards.', url: 'https://it.wikipedia.org/' }
];
