{
const app=document.getElementById("app");
const K="saveSanta.v1";
const L=(en,de)=>({en,de});
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const T=o=>`<span class="en">${o.en}</span><span class="de">${o.de}</span>`;
const ul=(items,cls="list")=>`<ul class="${cls}">${items.map(x=>`<li>${T(x)}</li>`).join("")}</ul>`;
const ol=items=>`<ol class="list">${items.map(x=>`<li>${T(x)}</li>`).join("")}</ol>`;
const ask=o=>`<p class="ask">${T(o)}</p>`;

const ORDER=["A","B","C","D"];
const W={
 A:{name:L("The Ice Tower","Der Eisturm"),glyph:"🧊",color:"#8ee3f5",key:35,
  intro:L("The Ice Tower is very high and very cold. Only brave and confident heroes can climb it!","Der Eisturm ist sehr hoch und sehr kalt. Nur mutige und selbstbewusste Helden können ihn besteigen!")},
 B:{name:L("The Riddle Library","Die Rätselbibliothek"),glyph:"📚",color:"#ffd166",key:21,
  intro:L("Thousands of old books – and one of them hides a magic key. You need a clever head and lots of patience!","Tausende alte Bücher – und eines davon versteckt einen Zauberschlüssel. Du brauchst einen klugen Kopf und viel Geduld!")},
 C:{name:L("The Reindeer Race Track","Die Rentier-Rennbahn"),glyph:"🦌",color:"#ffa45c",key:54,
  intro:L("Dr. Frostbite took Santa’s reindeer to his race track. Get ready – this is hard work!","Dr. Frostbite hat die Rentiere des Weihnachtsmanns zu seiner Rennbahn gebracht. Mach dich bereit – das ist harte Arbeit!")},
 D:{name:L("The Elf Village","Das Elfendorf"),glyph:"🧝",color:"#86d99a",key:40,
  intro:L("Dr. Frostbite was here and the elves are sad and angry. Be kind and fair to help them!","Dr. Frostbite war hier und die Elfen sind traurig und wütend. Sei freundlich und gerecht, um ihnen zu helfen!")}
};
const PLACES={
 start:{name:L("Santa’s Workshop","Die Werkstatt des Weihnachtsmanns"),glyph:"🎅",color:"#ff8a93",
  intro:L("North Pole, 23 December. The crime scene.","Nordpol, 23. Dezember. Der Tatort.")},
 final:{name:L("Dr. Frostbite’s Castle","Die Burg von Dr. Frostbite"),glyph:"🏰",color:"#b9c9e2",
  intro:L("Black Mountain. Santa is somewhere in here …","Black Mountain. Irgendwo hier drin ist der Weihnachtsmann …")}
};
const place=s=>W[s]||PLACES[s];

const ADJ=[["brave","mutig","A"],["confident","selbstbewusst","A"],["clever","klug","B"],["patient","geduldig","B"],["good at sports","sportlich","C"],["hard-working","fleißig","C"],["kind","freundlich, nett","D"],["fair","fair, gerecht","D"]];
const adjW=a=>ADJ.find(x=>x[0]===a)[2];
const pathFor=adj=>{const a=adjW(adj[0]),b=adjW(adj[1]);return a!==b?[a,b]:[a,ORDER[(ORDER.indexOf(a)+1)%4]]};
const nLetters=a=>a.replace(/[^a-z]/g,"").length;
const finalCode=()=>String(S.worlds.reduce((s,w)=>s+W[w].key,0)+nLetters(S.adj.join("")));

const person=(id,name,o)=>({id,h:`<b class="nm">👤 ${name}</b>${T(o)}`});
const door=(n,o)=>({id:"d"+n,h:`<span class="door">🚪</span><b>Door ${n}</b><span class="sign">${T(o)}</span>`});

const P={
start:[
{id:"s1",title:L("Who was in the workshop?","Wer war in der Werkstatt?"),
 story:L("Last night, somebody came into Santa’s workshop and took Santa away. Five elves saw something. Read what they say.","Letzte Nacht ist jemand in die Werkstatt gekommen und hat den Weihnachtsmann mitgenommen. Fünf Elfen haben etwas bemerkt. Lies, was sie sagen."),
 task:ul([
  L("<b>Holly:</b> “I saw the person at the window. He was very tall.”","<b>Holly:</b> „Ich habe die Person am Fenster gesehen. Er war sehr groß.“"),
  L("<b>Jingle:</b> “I found some hair on the floor. It was red and curly.”","<b>Jingle:</b> „Ich habe ein paar Haare auf dem Boden gefunden. Sie waren rot und lockig.“"),
  L("<b>Twinkle:</b> “He didn’t wear glasses. I’m sure!”","<b>Twinkle:</b> „Er trug keine Brille. Da bin ich mir sicher!“"),
  L("<b>Sparkle:</b> “He wore a blue coat.”","<b>Sparkle:</b> „Er trug einen blauen Mantel.“"),
  L("<b>Tinsel:</b> “I saw his face for a second. He didn’t have a beard.”","<b>Tinsel:</b> „Ich habe kurz sein Gesicht gesehen. Er hatte keinen Bart.“")
 ],"quotes")+ask(L("Who was it? Tap the right person.","Wer war es? Tippe auf die richtige Person.")),
 type:"choice",layout:"cards",ok:"nibbles",opts:[
  person("grizzle","Grizzle",L("Grizzle is tall. He has got short black hair and a beard. He wears glasses and a green coat.","Grizzle ist groß. Er hat kurze schwarze Haare und einen Bart. Er trägt eine Brille und einen grünen Mantel.")),
  person("snowy","Snowy",L("Snowy is short. She has got long blond hair. She wears glasses and a blue coat.","Snowy ist klein. Sie hat lange blonde Haare. Sie trägt eine Brille und einen blauen Mantel.")),
  person("bramble","Bramble",L("Bramble is tall. He has got curly red hair and a beard. He wears a blue coat.","Bramble ist groß. Er hat lockige rote Haare und einen Bart. Er trägt einen blauen Mantel.")),
  person("pip","Pip",L("Pip is short. He has got curly red hair. He wears a green coat.","Pip ist klein. Er hat lockige rote Haare. Er trägt einen grünen Mantel.")),
  person("flake","Flake",L("Flake is tall. He has got short blond hair. He wears glasses and a blue coat.","Flake ist groß. Er hat kurze blonde Haare. Er trägt eine Brille und einen blauen Mantel.")),
  person("nibbles","Nibbles",L("Nibbles is tall. He has got curly red hair. He wears a blue coat.","Nibbles ist groß. Er hat lockige rote Haare. Er trägt einen blauen Mantel."))
 ],
 hint:L("Check the people one by one. Jingle’s clue is very important: red, curly hair. Now only three people are left.","Prüft die Personen eine nach der anderen. Jingles Hinweis ist sehr wichtig: rote, lockige Haare. Jetzt bleiben nur noch drei Personen übrig."),
 win:L("Yes! It was Nibbles, Dr. Frostbite’s helper. Nibbles is very sorry. He gives you a secret message …","Ja! Es war Nibbles, der Helfer von Dr. Frostbite. Nibbles tut es sehr leid. Er gibt euch eine geheime Nachricht …")},
{id:"s2",title:L("Nibbles’ secret message","Die geheime Nachricht von Nibbles"),
 story:L("Nibbles wrote down what Dr. Frostbite did. But the verbs are in the wrong form! Put them into the simple past. The first letters of the five verbs make a secret word.","Nibbles hat aufgeschrieben, was Dr. Frostbite gemacht hat. Aber die Verben stehen in der falschen Form! Setzt sie ins Simple Past. Die Anfangsbuchstaben der fünf Verben ergeben ein Geheimwort."),
 task:ol([
  L("Dr. Frostbite ______ (bring) a big bag to the workshop.","Dr. Frostbite ______ (bringen) einen großen Sack in die Werkstatt."),
  L("He ______ (leave) the workshop at midnight.","Er ______ (verlassen) die Werkstatt um Mitternacht."),
  L("On the way, he ______ (eat) all of Santa’s cookies.","Unterwegs ______ (essen) er alle Kekse des Weihnachtsmanns."),
  L("Then he ______ (come) back for the reindeer food.","Dann ______ (kommen) er wegen des Rentierfutters zurück."),
  L("He ______ (keep) Santa in his castle on a secret mountain.","Er ______ (behalten/festhalten) den Weihnachtsmann in seiner Burg auf einem geheimen Berg.")
 ])+ask(L("The secret word is the name of the mountain: ______ Mountain.","Das Geheimwort ist der Name des Berges: ______ Mountain.")),
 type:"text",fields:[{l:L("Secret word","Geheimwort"),a:["black","black mountain"]}],
 hint:L("Careful, these are irregular verbs! The first one is “brought” → B.","Vorsicht, das sind unregelmäßige Verben! Das erste ist „brought“ → B."),
 win:L("Black Mountain! That’s where Dr. Frostbite’s castle is. But the castle door is locked with magic. You need two magic keys. Your superpowers show you where to find them!","Black Mountain! Dort steht die Burg von Dr. Frostbite. Aber das Burgtor ist mit Magie verschlossen. Ihr braucht zwei Zauberschlüssel. Eure Superkräfte zeigen euch, wo ihr sie findet!")}
],
A:[
{id:"a1",title:L("The frozen door","Die eingefrorene Tür"),
 story:L("The door of the Ice Tower is frozen. It has got a lock with four numbers.","Die Tür des Eisturms ist zugefroren. Sie hat ein Schloss mit vier Ziffern."),
 task:ol([
  L("How many Sundays are there in Advent?","Wie viele Sonntage gibt es im Advent?"),
  L("The famous English Christmas song is called “The ___ Days of Christmas”. How many days?","Das berühmte englische Weihnachtslied heißt „The ___ Days of Christmas“. Wie viele Tage?"),
  L("How many arms has a snowflake got?","Wie viele Arme hat eine Schneeflocke?")
 ])+ask(L("Write the numbers one after the other. That’s the code!","Schreibt die Zahlen hintereinander. Das ist der Code!")),
 type:"text",fields:[{l:L("Code","Code"),a:["4126"]}],
 hint:L("The first number is 4. The number in the song has two digits. A snowflake has as many arms as a hexagon has corners.","Die erste Zahl ist 4. Die Zahl im Lied hat zwei Ziffern. Eine Schneeflocke hat so viele Arme, wie ein Sechseck Ecken hat."),
 win:L("Click! The door opens. Inside, there are 300 icy stairs …","Klick! Die Tür geht auf. Drinnen gibt es 300 eisige Stufen …")},
{id:"a2",title:L("The broken stairs","Die kaputte Treppe"),
 story:L("Oh no – the stairs are broken! You need something to climb up. Find the adjectives. Then take the letter with the right number.","Oh nein – die Treppe ist kaputt! Ihr braucht etwas zum Hochklettern. Findet die Adjektive. Nehmt dann den Buchstaben mit der richtigen Nummer."),
 task:ol([
  L("She isn’t afraid of the dark or of big dogs. → <b>letter 2</b>","Sie hat keine Angst vor der Dunkelheit oder vor großen Hunden. → <b>2. Buchstabe</b>"),
  L("He always thinks: “I can do it! I’m good at this!” → <b>letter 2</b>","Er denkt immer: „Ich schaffe das! Darin bin ich gut!“ → <b>2. Buchstabe</b>"),
  L("She can wait for a long time and she doesn’t get angry. → <b>letter 1</b>","Sie kann lange warten und wird nicht wütend. → <b>1. Buchstabe</b>"),
  L("He knows a lot and he solves problems very fast. → <b>letter 3</b>","Er weiß viel und löst Probleme sehr schnell. → <b>3. Buchstabe</b>")
 ])+ask(L("What do you need to climb up?","Was braucht ihr zum Hochklettern?")),
 type:"text",fields:[{l:L("Secret word","Geheimwort"),a:["rope","ropes"]}],
 hint:L("The adjectives start with b…, c…, p…, c… . The first one is BRAVE – letter 2 is R.","Die Adjektive beginnen mit b…, c…, p…, c… . Das erste ist BRAVE – der 2. Buchstabe ist R."),
 win:L("A rope! You climb up and up and up …","Ein Seil! Ihr klettert höher und höher …")},
{id:"a3",title:L("Four doors","Vier Türen"),
 story:L("At the top of the stairs, there are four doors. Behind one door, there are more stairs. Behind the other doors, there are snow monsters! Every door has got a sign. But careful: only ONE sign is true.","Oben an der Treppe gibt es vier Türen. Hinter einer Tür geht die Treppe weiter. Hinter den anderen Türen warten Schneemonster! An jeder Tür hängt ein Schild. Aber Vorsicht: Nur EIN Schild sagt die Wahrheit."),
 task:ask(L("Which door do you open? (A wrong door freezes you for 30 seconds!)","Welche Tür öffnet ihr? (Eine falsche Tür friert euch 30 Sekunden ein!)")),
 type:"choice",layout:"doors",ok:"d2",opts:[
  door(1,L("The stairs are behind door 3 or door 4.","Die Treppe ist hinter Tür 3 oder Tür 4.")),
  door(2,L("The stairs are not behind this door.","Die Treppe ist nicht hinter dieser Tür.")),
  door(3,L("The stairs are behind door 1.","Die Treppe ist hinter Tür 1.")),
  door(4,L("The stairs are not behind door 1.","Die Treppe ist nicht hinter Tür 1."))
 ],
 hint:L("Imagine the stairs are behind door 1. Which signs are true now? Count them. Then imagine door 2, door 3 …","Stellt euch vor, die Treppe ist hinter Tür 1. Welche Schilder stimmen dann? Zählt sie. Dann probiert Tür 2, Tür 3 …"),
 win:L("Phew! No snow monster – just more stairs. You are almost at the top!","Puh! Kein Schneemonster – nur noch mehr Stufen. Ihr seid fast oben!")},
{id:"a4",title:L("Dr. Frostbite’s diary","Das Tagebuch von Dr. Frostbite"),
 story:L("At the top of the tower, you find Dr. Frostbite’s diary. Read it carefully.","Oben im Turm findet ihr das Tagebuch von Dr. Frostbite. Lest es genau."),
 task:ul([
  L("<b>Monday:</b> I didn’t sleep well. I counted snowflakes all night.","<b>Montag:</b> Ich habe nicht gut geschlafen. Ich habe die ganze Nacht Schneeflocken gezählt."),
  L("<b>Tuesday:</b> I built a new ice castle on Black Mountain. It had eight towers!","<b>Dienstag:</b> Ich habe eine neue Eisburg auf dem Black Mountain gebaut. Sie hatte acht Türme!"),
  L("<b>Wednesday:</b> I wanted to buy ten big bags, but the shop only had five. So I bought five.","<b>Mittwoch:</b> Ich wollte zehn große Säcke kaufen, aber der Laden hatte nur fünf. Also habe ich fünf gekauft."),
  L("<b>Thursday:</b> The sun came out and one tower melted. Oh no!","<b>Donnerstag:</b> Die Sonne kam heraus und ein Turm ist geschmolzen. Oh nein!"),
  L("<b>Friday:</b> I watched the elves through the window. They had a big Christmas party. Nobody invited me.","<b>Freitag:</b> Ich habe die Elfen durchs Fenster beobachtet. Sie hatten eine große Weihnachtsfeier. Niemand hat mich eingeladen."),
  L("<b>Saturday:</b> Nibbles and I went to Santa’s workshop. We took Santa! Now there is no party for anybody. Ha!","<b>Samstag:</b> Nibbles und ich sind in die Werkstatt des Weihnachtsmanns gegangen. Wir haben den Weihnachtsmann mitgenommen! Jetzt gibt es für niemanden eine Feier. Ha!")
 ],"quotes")+ask(L("How many towers has the castle got now? How many bags did Dr. Frostbite buy? Multiply the two numbers (×).","Wie viele Türme hat die Burg jetzt? Wie viele Säcke hat Dr. Frostbite gekauft? Multipliziert die beiden Zahlen (×).")),
 type:"text",fields:[{l:L("Number","Zahl"),a:["35"]}],
 hint:L("Careful: one tower melted on Thursday. And he didn’t buy ten bags!","Vorsicht: Am Donnerstag ist ein Turm geschmolzen. Und er hat nicht zehn Säcke gekauft!"),
 win:L("35 – correct! A magic key falls out of the diary. Hmm … Dr. Frostbite was sad because nobody invited him. Remember that!","35 – richtig! Ein Zauberschlüssel fällt aus dem Tagebuch. Hmm … Dr. Frostbite war traurig, weil ihn niemand eingeladen hat. Merkt euch das!")}
],
B:[
{id:"b1",title:L("The secret code","Der Geheimcode"),
 story:L("In the Riddle Library, you find a very old book. On the first page, somebody wrote a strange message. It’s a secret code! Look at the example:","In der Rätselbibliothek findet ihr ein sehr altes Buch. Auf der ersten Seite hat jemand eine seltsame Nachricht geschrieben. Es ist ein Geheimcode! Seht euch das Beispiel an:"),
 task:`<div class="code">SANTA → TBOUB</div>`+ask(L("Now read the message:","Lest jetzt die Nachricht:"))+`<div class="code">UIF LFZ JT VOEFS UIF TUBS</div>`+ask(L("Where is the key?","Wo ist der Schlüssel?")),
 type:"text",fields:[{l:L("Answer (in English)","Antwort (auf Englisch)"),a:/\bstar\b/}],
 hint:L("Every letter moved one step in the alphabet: S → T, A → B. So go one step back: U → T, I → H, F → E. The first word is THE.","Jeder Buchstabe ist im Alphabet einen Schritt weitergerückt: S → T, A → B. Geht also einen Schritt zurück: U → T, I → H, F → E. Das erste Wort ist THE."),
 win:L("THE KEY IS UNDER THE STAR. You look under the big star on the library’s Christmas tree. No key – but a note with a new riddle!","THE KEY IS UNDER THE STAR. Ihr schaut unter den großen Stern am Weihnachtsbaum der Bibliothek. Kein Schlüssel – aber ein Zettel mit einem neuen Rätsel!")},
{id:"b2",title:L("Who read which book?","Wer hat welches Buch gelesen?"),
 story:L("The note says: Three elves read three books in the library – a book about reindeer, a book about snowmen and a book about stars. They wore jumpers in three colours: red, green and blue.","Auf dem Zettel steht: Drei Elfen haben in der Bibliothek drei Bücher gelesen – ein Buch über Rentiere, ein Buch über Schneemänner und ein Buch über Sterne. Sie trugen Pullis in drei Farben: rot, grün und blau."),
 task:ul([
  L("Jingle wore a red jumper.","Jingle trug einen roten Pulli."),
  L("Twinkle didn’t wear the blue jumper.","Twinkle trug nicht den blauen Pulli."),
  L("The elf in the green jumper read the book about snowmen.","Der Elf im grünen Pulli las das Buch über Schneemänner."),
  L("Holly didn’t read the book about stars.","Holly las nicht das Buch über Sterne.")
 ],"quotes"),
 helper:true,
 post:ask(L("Write the first letters of the elves in this order: reindeer – snowmen – stars. (Example: JHT)","Schreibt die Anfangsbuchstaben der Elfen in dieser Reihenfolge: Rentiere – Schneemänner – Sterne. (Beispiel: JHT)")),
 type:"text",fields:[{l:L("Letters","Buchstaben"),a:["htj"]}],
 hint:L("Jingle has got the red jumper. So Twinkle can only have … green! And green = snowmen.","Jingle hat den roten Pulli. Also kann Twinkle nur … grün haben! Und grün = Schneemänner."),
 win:L("Holly read about reindeer, Twinkle about snowmen and Jingle about stars. A secret shelf opens …","Holly las über Rentiere, Twinkle über Schneemänner und Jingle über Sterne. Ein geheimes Regal öffnet sich …")},
{id:"b3",title:L("The secret shelf","Das geheime Regal"),
 story:L("Behind the shelf, there is a box with four locks. Each lock shows a row of numbers or letters. What comes next?","Hinter dem Regal steht eine Kiste mit vier Schlössern. Jedes Schloss zeigt eine Reihe aus Zahlen oder Buchstaben. Was kommt als Nächstes?"),
 type:"text",fields:[
  {l:L("Lock 1:&nbsp; 1, 2, 4, 8, 16, ?","Schloss 1:&nbsp; 1, 2, 4, 8, 16, ?"),a:["32"]},
  {l:L("Lock 2:&nbsp; 24, 21, 18, 15, ?","Schloss 2:&nbsp; 24, 21, 18, 15, ?"),a:["12"]},
  {l:L("Lock 3:&nbsp; M, T, W, T, F, S, ?","Schloss 3:&nbsp; M, T, W, T, F, S, ?"),a:["s"]},
  {l:L("Lock 4:&nbsp; J, F, M, A, M, J, ?","Schloss 4:&nbsp; J, F, M, A, M, J, ?"),a:["j"]}
 ],
 hint:L("Lock 3: Monday, Tuesday, Wednesday … Lock 4: January, February, March …","Schloss 3: Monday, Tuesday, Wednesday … (Wochentage). Schloss 4: January, February, March … (Monate)."),
 win:L("Click, click, click, click! The box opens. Inside, there is one last riddle – and something shiny …","Klick, klick, klick, klick! Die Kiste geht auf. Darin liegt ein letztes Rätsel – und etwas Glänzendes …")},
{id:"b4",title:L("What am I?","Was bin ich?"),
 story:L("Solve the four riddles. Write the English words.","Löst die vier Rätsel. Schreibt die englischen Wörter auf."),
 type:"text",fields:[
  {l:L("1. I have got green needles, but I can’t sew. In December, people put presents under me.","1. Ich habe grüne Nadeln, aber ich kann nicht nähen. Im Dezember legen die Leute Geschenke unter mich."),a:["christmas tree","tree","fir tree","xmas tree","fir"]},
  {l:L("2. I’m white and cold. Children make me in winter. I have got a carrot nose.","2. Ich bin weiß und kalt. Kinder bauen mich im Winter. Ich habe eine Karottennase."),a:["snowman","snowmen"]},
  {l:L("3. On Christmas Eve, I hang at the fireplace. In the morning, I’m full of presents.","3. An Heiligabend hänge ich am Kamin. Am Morgen bin ich voller Geschenke."),a:["stocking","stockings","christmas stocking"]},
  {l:L("4. Santa sits in me. Reindeer pull me through the sky.","4. Der Weihnachtsmann sitzt in mir. Rentiere ziehen mich durch den Himmel."),a:["sleigh","sledge","sled","sleigh"]}
 ],
 hint:L("The words begin with: C… t…, s…, s…, s… .","Die Wörter beginnen mit: C… t…, s…, s…, s… ."),
 win:L("Brilliant! Under the last book, you find a magic key. Its number is 21: snowman (7) + stocking (8) + sleigh (6) letters.","Super! Unter dem letzten Buch findet ihr einen Zauberschlüssel. Seine Zahl ist 21: snowman (7) + stocking (8) + sleigh (6) Buchstaben.")}
],
C:[
{id:"c1",title:L("The reindeer race","Das Rentierrennen"),
 story:L("Dr. Frostbite made Santa’s reindeer run a race. Five reindeer ran: Dasher, Comet, Cupid, Vixen and Blitzen. (Their names come from a famous Christmas poem from 1823!) Read what happened.","Dr. Frostbite hat die Rentiere des Weihnachtsmanns ein Rennen laufen lassen. Fünf Rentiere sind gelaufen: Dasher, Comet, Cupid, Vixen und Blitzen. (Ihre Namen stammen aus einem berühmten Weihnachtsgedicht von 1823!) Lest, was passiert ist."),
 task:ul([
  L("Cupid finished last.","Cupid kam als Letzter ins Ziel."),
  L("Comet finished before Dasher.","Comet kam vor Dasher ins Ziel."),
  L("Blitzen finished right after Comet.","Blitzen kam direkt nach Comet ins Ziel."),
  L("Dasher finished before Vixen.","Dasher kam vor Vixen ins Ziel."),
  L("Vixen wasn’t first and she wasn’t last.","Vixen war nicht Erste und nicht Letzte.")
 ],"quotes"),
 type:"text",fields:[{l:L("Who won?","Wer hat gewonnen?"),a:["comet"]},{l:L("Who came third?","Wer wurde Dritter?"),a:["dasher"]}],
 hint:L("Cupid is number 5. Blitzen always runs directly behind Comet. Who can be first?","Cupid ist Nummer 5. Blitzen läuft immer direkt hinter Comet. Wer kann Erster sein?"),
 win:L("Comet won, then came Blitzen, Dasher, Vixen and Cupid. The reindeer are tired – but they are happy to see you!","Comet hat gewonnen, dann kamen Blitzen, Dasher, Vixen und Cupid. Die Rentiere sind müde – aber sie freuen sich, euch zu sehen!")},
{id:"c2",title:L("Sports quiz","Sport-Quiz"),
 story:L("The reindeer coach has got a sports quiz for you. Answer the questions. Then add the three numbers (+).","Der Rentier-Trainer hat ein Sport-Quiz für euch. Beantwortet die Fragen. Addiert dann die drei Zahlen (+)."),
 task:ol([
  L("How many players from ONE team are on the pitch in a football match?","Wie viele Spieler EINER Mannschaft stehen bei einem Fußballspiel auf dem Platz?"),
  L("How many rings are there on the Olympic flag?","Wie viele Ringe sind auf der Olympischen Flagge?"),
  L("How many minutes does a normal football match last (without extra time)?","Wie viele Minuten dauert ein normales Fußballspiel (ohne Nachspielzeit)?")
 ]),
 type:"text",fields:[{l:L("Total","Summe"),a:["106"]}],
 hint:L("The Olympic rings are blue, yellow, black, green and red. A football match has got two halves of 45 minutes.","Die Olympischen Ringe sind blau, gelb, schwarz, grün und rot. Ein Fußballspiel hat zwei Halbzeiten mit je 45 Minuten."),
 win:L("106 – brilliant! The coach opens the gate to the toy factory.","106 – super! Der Trainer öffnet das Tor zur Spielzeugfabrik.")},
{id:"c3",title:L("Hard work in the toy factory","Harte Arbeit in der Spielzeugfabrik"),
 story:L("Dr. Frostbite’s elves worked very hard. On Monday, they made 12 teddy bears. On Tuesday, they made twice as many teddy bears as on Monday. On Wednesday, they made 6 teddy bears fewer than on Tuesday.","Die Elfen von Dr. Frostbite haben sehr hart gearbeitet. Am Montag haben sie 12 Teddybären gemacht. Am Dienstag haben sie doppelt so viele Teddybären gemacht wie am Montag. Am Mittwoch haben sie 6 Teddybären weniger gemacht als am Dienstag."),
 task:ask(L("How many teddy bears did they make on the three days?","Wie viele Teddybären haben sie an den drei Tagen gemacht?")),
 type:"text",fields:[{l:L("Teddy bears","Teddybären"),a:["54"]}],
 hint:L("“twice as many” = doppelt so viele (2 ×). “6 fewer” = 6 weniger.","„twice as many“ = doppelt so viele (2 ×). „6 fewer“ = 6 weniger."),
 win:L("54 teddy bears! The elves are very tired. You help them to pack the teddies. Hard work – but now the reindeer can go home!","54 Teddybären! Die Elfen sind sehr müde. Ihr helft ihnen, die Teddys einzupacken. Harte Arbeit – aber jetzt können die Rentiere nach Hause!")},
{id:"c4",title:L("Jump over the ice!","Springt über das Eis!"),
 story:L("The way back is frozen. Jump from COLD to WARM! At each step, you can change only ONE letter.","Der Rückweg ist zugefroren. Springt von COLD nach WARM! Bei jedem Schritt dürft ihr nur EINEN Buchstaben ändern."),
 task:`<div class="code">COLD → ? → ? → ? → WARM</div>`,
 type:"text",fields:[
  {l:L("Step 1: a thin rope (a phone charger has got one, too)","Schritt 1: eine dünne Schnur (ein Handy-Ladekabel hat auch eine)"),a:["cord"]},
  {l:L("Step 2: “Christmas” is a ___ . It has got nine letters.","Schritt 2: „Christmas“ ist ein ___ . Es hat neun Buchstaben."),a:["word"]},
  {l:L("Step 3: a small animal that lives in the ground. Birds love to eat it.","Schritt 3: ein kleines Tier, das in der Erde lebt. Vögel fressen es gern."),a:["worm"]}
 ],
 hint:L("Step 1: COLD → CO_D (change the L). Step 2: change the C. Step 3: change the D.","Schritt 1: COLD → CO_D (ändert das L). Schritt 2: ändert das C. Schritt 3: ändert das D."),
 win:L("COLD – CORD – WORD – WORM – WARM. You did it! Comet gives you a magic key with the number 54 – one for every teddy bear.","COLD – CORD – WORD – WORM – WARM. Geschafft! Comet gibt euch einen Zauberschlüssel mit der Zahl 54 – eine für jeden Teddybären.")}
],
D:[
{id:"d1",title:L("Fair cookies","Gerechte Kekse"),
 story:L("Mrs Claus baked 40 cookies. Dr. Frostbite wanted all of them, but Mrs Claus says: “Let’s be fair! Everybody gets the same number.” At the table, there are 4 elves, Mrs Claus, you two heroes and Santa’s cat. The cat doesn’t eat cookies.","Frau Claus hat 40 Kekse gebacken. Dr. Frostbite wollte alle haben, aber Frau Claus sagt: „Lasst uns gerecht sein! Alle bekommen gleich viele.“ Am Tisch sitzen 4 Elfen, Frau Claus, ihr zwei Helden und die Katze des Weihnachtsmanns. Die Katze isst keine Kekse."),
 type:"text",fields:[{l:L("How many cookies does each person get?","Wie viele Kekse bekommt jede Person?"),a:["5"]},{l:L("How many cookies are left?","Wie viele Kekse bleiben übrig?"),a:["5"]}],
 hint:L("Count only the people who eat cookies. The cat doesn’t count!","Zählt nur die Personen, die Kekse essen. Die Katze zählt nicht!"),
 win:L("5 cookies for everybody, and 5 are left – for Santa when he comes back! The elves smile.","5 Kekse für alle, und 5 bleiben übrig – für den Weihnachtsmann, wenn er zurückkommt! Die Elfen lächeln.")},
{id:"d2",title:L("True or false?","Richtig oder falsch?"),
 story:L("The elves talk about Christmas in England and around the world. Is it true or false? Take the right letter. The letters make a word.","Die Elfen sprechen über Weihnachten in England und auf der ganzen Welt. Stimmt es oder stimmt es nicht? Nehmt den richtigen Buchstaben. Die Buchstaben ergeben ein Wort."),
 task:`<div class="scroll"><table class="tf"><tr><th></th><th class="l">true</th><th class="l">false</th></tr>${[
  [L("In England, children open their presents on the morning of the 25th of December.","In England öffnen Kinder ihre Geschenke am Morgen des 25. Dezember."),"G","K"],
  [L("In Australia, it is very cold at Christmas.","In Australien ist es an Weihnachten sehr kalt."),"E","I"],
  [L("Children in England hang up stockings for their presents.","Kinder in England hängen Strümpfe für ihre Geschenke auf."),"F","L"],
  [L("The tradition of the Christmas tree comes from Germany.","Die Tradition des Weihnachtsbaums kommt aus Deutschland."),"T","A"],
  [L("At Christmas dinner in England, people pull Christmas crackers.","Beim Weihnachtsessen in England ziehen die Leute an Knallbonbons (Christmas crackers)."),"S","R"]
 ].map(([s,t,f],k)=>`<tr><td>${k+1}. ${T(s)}</td><td class="l">${t}</td><td class="l">${f}</td></tr>`).join("")}</table></div>`,
 type:"text",fields:[{l:L("Word","Wort"),a:["gifts"]}],
 hint:L("Australia is in the south of the world. In December, it is summer there!","Australien liegt im Süden der Erde. Im Dezember ist dort Sommer!"),
 win:L("GIFTS – right! In Australia, many people have their Christmas lunch on the beach.","GIFTS – richtig! In Australien essen viele Leute an Weihnachten am Strand.")},
{id:"d3",title:L("Kind words","Nette Worte"),
 story:L("Dr. Frostbite wrote mean words on the walls of the elf village. Find the opposites. Then take the letter with the right number.","Dr. Frostbite hat gemeine Wörter an die Wände des Elfendorfs geschrieben. Findet die Gegenteile. Nehmt dann den Buchstaben mit der richtigen Nummer."),
 task:ol([
  L("lazy ↔ ? → <b>letter 1</b>","faul ↔ ? → <b>1. Buchstabe</b>"),
  L("unfriendly ↔ ? → <b>letter 4</b>","unfreundlich ↔ ? → <b>4. Buchstabe</b>"),
  L("sad ↔ ? → <b>letter 2</b>","traurig ↔ ? → <b>2. Buchstabe</b>"),
  L("scared ↔ ? → <b>letter 2</b>","ängstlich ↔ ? → <b>2. Buchstabe</b>"),
  L("impatient ↔ ? → <b>letter 3</b>","ungeduldig ↔ ? → <b>3. Buchstabe</b>")
 ])+ask(L("Write the opposites in English! What do the elves paint on the walls?","Schreibt die Gegenteile auf Englisch! Was malen die Elfen an die Wände?")),
 type:"text",fields:[{l:L("Secret word","Geheimwort"),a:["heart","hearts"]}],
 hint:L("lazy ↔ hard-working → H. unfriendly ↔ friendly → letter 4 is E.","lazy ↔ hard-working → H. unfriendly ↔ friendly → der 4. Buchstabe ist E."),
 win:L("HEART! The elves paint big red hearts on the walls. The village looks beautiful again.","HEART! Die Elfen malen große rote Herzen an die Wände. Das Dorf sieht wieder wunderschön aus.")},
{id:"d4",title:L("Who ate the gingerbread man?","Wer hat den Lebkuchenmann gegessen?"),
 story:L("Santa’s gingerbread man is gone! One of three elves ate it. But only ONE elf tells the truth.","Der Lebkuchenmann des Weihnachtsmanns ist weg! Einer von drei Elfen hat ihn gegessen. Aber nur EIN Elf sagt die Wahrheit."),
 task:ul([
  L("<b>Holly:</b> “Jingle ate it.”","<b>Holly:</b> „Jingle hat ihn gegessen.“"),
  L("<b>Jingle:</b> “I didn’t eat it.”","<b>Jingle:</b> „Ich habe ihn nicht gegessen.“"),
  L("<b>Twinkle:</b> “Holly didn’t eat it.”","<b>Twinkle:</b> „Holly hat ihn nicht gegessen.“")
 ],"quotes")+ask(L("Be a fair judge: who ate the gingerbread man? (A wrong answer freezes you for 30 seconds!)","Seid gerechte Richter: Wer hat den Lebkuchenmann gegessen? (Eine falsche Antwort friert euch 30 Sekunden ein!)")),
 type:"choice",layout:"three",ok:"holly",opts:[{id:"holly",h:"🧝 Holly"},{id:"jingle",h:"🧝 Jingle"},{id:"twinkle",h:"🧝 Twinkle"}],
 hint:L("Try each elf: “Imagine Holly ate it. Who tells the truth now?” Count the true sentences. It must be exactly one.","Probiert jeden Elf aus: „Stellt euch vor, Holly hat ihn gegessen. Wer sagt jetzt die Wahrheit?“ Zählt die wahren Sätze. Es muss genau einer sein."),
 win:L("It was Holly! She says: “I’m sorry. I was so hungry!” She bakes a new gingerbread man for Santa. That’s fair! The elves give you a magic key with the number 40 – like the 40 cookies.","Es war Holly! Sie sagt: „Es tut mir leid. Ich hatte so Hunger!“ Sie backt einen neuen Lebkuchenmann für den Weihnachtsmann. Das ist fair! Die Elfen geben euch einen Zauberschlüssel mit der Zahl 40 – wie die 40 Kekse.")}
],
final:[
{id:"f1",title:L("The castle door","Das Burgtor"),
 story:L("You are on Black Mountain. In front of you is Dr. Frostbite’s castle. The big door has got a number lock. Next to it, there is a sign:","Ihr seid auf dem Black Mountain. Vor euch steht die Burg von Dr. Frostbite. Das große Tor hat ein Zahlenschloss. Daneben hängt ein Schild:"),
 task:`<div class="letter">${T(L("The code = the numbers on your two magic keys added together (+) + the number of letters in your two superpowers. Count only letters – no spaces and no “-”!","Der Code = die Zahlen auf euren zwei Zauberschlüsseln zusammengezählt (+) + die Anzahl der Buchstaben in euren zwei Superkräften. Zählt nur Buchstaben – keine Leerzeichen und kein „-“!"))}</div>`,
 type:"text",fields:[{l:L("Code","Code"),a:()=>[finalCode()]}],
 hint:()=>{const a=S.adj[0],k=S.worlds.map(w=>W[w].key);return L(`Your keys: ${k[0]} and ${k[1]}. Your superpowers: “${S.adj[0]}” and “${S.adj[1]}”. “${a}” has got ${nLetters(a)} letters.`,`Eure Schlüssel: ${k[0]} und ${k[1]}. Eure Superkräfte: „${S.adj[0]}“ und „${S.adj[1]}“. „${a}“ hat ${nLetters(a)} Buchstaben.`)},
 win:L("The door opens slowly … You are inside the castle!","Das Tor öffnet sich langsam … Ihr seid in der Burg!")},
{id:"f2",title:L("Where is Santa?","Wo ist der Weihnachtsmann?"),
 story:L("The castle has got nine rooms. Nibbles sends you a message:","Die Burg hat neun Zimmer. Nibbles schickt euch eine Nachricht:"),
 task:ul([
  L("“We didn’t put Santa in a corner room.”","„Wir haben den Weihnachtsmann nicht in ein Eckzimmer gesteckt.“"),
  L("“He isn’t in the room in the middle.”","„Er ist nicht im Zimmer in der Mitte.“"),
  L("“His room is next to the kitchen.”","„Sein Zimmer ist neben der Küche.“"),
  L("“Santa said: ‘Oh no, there are no books here! I’m so bored!’”","„Der Weihnachtsmann hat gesagt: ‚Oh nein, hier gibt es keine Bücher! Mir ist so langweilig!‘“")
 ],"quotes")+ask(L("Tap Santa’s room. (A wrong room freezes you for 30 seconds!)","Tippt auf das Zimmer des Weihnachtsmanns. (Ein falsches Zimmer friert euch 30 Sekunden ein!)")),
 type:"choice",layout:"rooms",ok:"bathroom",opts:[
  ["kitchen","🍳","Kitchen","Küche"],["library","📖","Library","Bibliothek"],["ice","❄️","Ice Room","Eiszimmer"],
  ["bathroom","🛁","Bathroom","Badezimmer"],["hall","🕯️","Great Hall","Große Halle"],["toys","🧸","Toy Room","Spielzimmer"],
  ["bedroom","🛏️","Bedroom","Schlafzimmer"],["dungeon","⛓️","Dungeon","Verlies"],["garden","⛄","Snow Garden","Schneegarten"]
 ].map(([id,g,e,d])=>({id,h:`<span class="g">${g}</span>${T(L(e,d))}`})),
 hint:L("“Next to” means directly left, right, above or below – not diagonal.","„Neben“ heißt direkt links, rechts, darüber oder darunter – nicht schräg."),
 win:L("You open the bathroom door. There he is: Santa Claus! “Ho ho ho! Thank you, superheroes!”","Ihr öffnet die Badezimmertür. Da ist er: der Weihnachtsmann! „Ho ho ho! Danke, ihr Superhelden!“")}
]};

const fresh=()=>({screen:"intro",hero:{name:"",av:"🦸‍♀️",hl:"short",hc:"brown",eyes:"blue"},adj:[],worlds:[],prog:{start:0,A:0,B:0,C:0,D:0,final:0},keys:{},hints:5,used:{},vals:{},grid:{},cur:null,solved:false,wrong:0,freeze:0,de:false,end:{choice:"",text:""},done:false,date:""});
let S=fresh();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const cp=()=>P[S.cur.seq][S.cur.i];
const AV=["🦸‍♀️","🦸‍♂️","🦸","🧙","🥷","🦊","🐻‍❄️","🤖","🐉","🦄"];

const SCENE=`<svg class="scene" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1d3a"/><stop offset="1" stop-color="#2d61a6"/></linearGradient>
<linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8ff"/><stop offset="1" stop-color="#c6d9f0"/></linearGradient></defs>
<rect width="800" height="360" fill="url(#sk)"/>
<g fill="#fff">${[[40,30],[120,60],[210,25],[300,80],[380,40],[460,95],[530,30],[720,40],[760,110],[690,140],[250,130],[90,120],[410,130],[600,150],[780,20]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.3:2.2}" opacity="${i%2?.6:.95}"/>`).join("")}</g>
<circle cx="680" cy="78" r="36" fill="#fff4cf"/><circle cx="696" cy="68" r="32" fill="#112a50"/>
<path d="M0 250 L90 175 L170 232 L260 150 L340 222 L430 165 L520 240 L610 185 L700 235 L800 170 V360 H0Z" fill="#4a7cbc" opacity=".55"/>
<path d="M360 310 L515 128 L548 146 L590 108 L780 310Z" fill="#0c1628"/>
<path d="M500 146 L515 128 L548 146 L590 108 L618 142 L600 150 L585 137 L560 158 L538 146 L518 158Z" fill="#e8f1ff"/>
<g fill="#08101f"><rect x="566" y="74" width="48" height="40"/><rect x="552" y="58" width="17" height="56"/><rect x="611" y="52" width="17" height="62"/><path d="M549 58 L560.5 38 L572 58Z"/><path d="M608 52 L619.5 30 L631 52Z"/><rect x="581" y="64" width="18" height="12"/></g>
<g fill="#ffd166"><rect x="557" y="70" width="6" height="9" rx="2"/><rect x="616" y="64" width="6" height="9" rx="2"/><rect x="583" y="92" width="14" height="22" rx="7"/></g>
<path d="M619.5 30 V16 L634 21 L619.5 26" fill="#e63946"/>
<path d="M0 296 C150 250 300 292 430 286 C570 280 690 250 800 268 V360 H0Z" fill="url(#hl)"/>
<path d="M0 334 C200 304 420 336 800 312 V360 H0Z" fill="#b5cbe6"/>
<g fill="#1f5a45"><path d="M300 290 L318 240 L336 290Z"/><path d="M326 292 L340 254 L354 292Z"/><path d="M720 270 L738 222 L756 270Z"/></g>
<g><path d="M174 220 L196 220 L214 282 L156 282Z" fill="#e63946"/><path d="M174 220 L196 220 L204 248Z" fill="#b51f2c"/>
<rect x="176" y="220" width="18" height="46" rx="7" fill="#1f4fa3"/><path d="M180 266 V282 M190 266 V282" stroke="#14213d" stroke-width="6" stroke-linecap="round"/>
<path d="M193 228 L208 202" stroke="#1f4fa3" stroke-width="7" stroke-linecap="round"/><circle cx="209" cy="200" r="5" fill="#f2c9a0"/>
<circle cx="185" cy="208" r="11" fill="#f2c9a0"/><path d="M174 204 Q185 193 196 204 Z" fill="#14213d"/><rect x="175" y="205" width="20" height="5" rx="2.5" fill="#14213d"/>
<path d="M185 233 l2.5 5 5.5 .8 -4 3.8 1 5.4 -5 -2.6 -5 2.6 1 -5.4 -4 -3.8 5.5 -.8Z" fill="#ffd166"/></g>
<g fill="#fff" opacity=".85">${[[60,180],[140,240],[240,200],[350,180],[470,220],[520,170],[650,200],[740,240],[30,300],[420,100],[290,40],[560,60]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?2.5:3.5}"/>`).join("")}</g>
</svg>`;

function top(){
 if(["intro","create"].includes(S.screen))return "";
 const bonus=ORDER.filter(w=>!S.worlds.includes(w)&&S.prog[w]>=4).length;
 return `<header class="top"><div class="who"><span class="av">${esc(S.hero.av)}</span><span>${esc(S.hero.name)}<br><small>${S.adj.map(esc).join(" · ")}</small></span></div>
 ${ORDER.filter(w=>S.keys[w]).map(w=>`<span class="pill key" title="${W[w].name.en}">🗝️ ${W[w].key}</span>`).join("")}
 ${bonus?`<span class="pill">${"⭐".repeat(bonus)}</span>`:""}
 <span class="pill">💡 ${S.hints} / 5</span></header>`;
}
const foot=()=>`<footer class="foot"><span id="rs"><button class="lnk" data-act="reset">Neues Spiel starten</button></span></footer>`;

function rIntro(){
 return `<section class="hero">${SCENE}<div class="htitle"><h1>Save Santa!</h1><p>A Christmas escape room for superheroes</p></div></section>
 <section class="wrap"><article class="card ${S.de?"showde":""}">
 <div class="cardtop"><h3>${T(L("North Pole, 23 December","Nordpol, 23. Dezember"))}</h3><button class="btn debtn" data-act="de">🇩🇪 Deutsch</button></div>
 <p class="story">${T(L("At the North Pole, the elves are very busy. But this morning, something terrible happened: Santa Claus is gone! On his desk, the elves found a letter:","Am Nordpol haben die Elfen viel zu tun. Doch heute Morgen ist etwas Schreckliches passiert: Der Weihnachtsmann ist verschwunden! Auf seinem Schreibtisch fanden die Elfen einen Brief:"))}</p>
 <div class="letter">${T(L("Dear elves, I have got Santa. Without him, there will be NO Christmas this year! Ha ha ha! – Dr. Frostbite","Liebe Elfen, ich habe den Weihnachtsmann. Ohne ihn gibt es dieses Jahr KEIN Weihnachten! Ha ha ha! – Dr. Frostbite"))}</div>
 <p class="story">${T(L("The elves need help. They need a superhero. They need YOU!","Die Elfen brauchen Hilfe. Sie brauchen einen Superhelden. Sie brauchen EUCH!"))}</p>
 ${ul([
  L("Work together with your partner.","Arbeitet mit eurem Partner / eurer Partnerin zusammen."),
  L("You have got <b>5 hints</b> for the whole game. Use them carefully!","Ihr habt <b>5 Tipps</b> für das ganze Spiel. Setzt sie klug ein!"),
  L("Too many wrong answers? Dr. Frostbite freezes your screen for 30 seconds.","Zu viele falsche Antworten? Dr. Frostbite friert euren Bildschirm 30 Sekunden lang ein."),
  L("Don’t understand a text? Tap <b>🇩🇪 Deutsch</b>.","Ihr versteht einen Text nicht? Tippt auf <b>🇩🇪 Deutsch</b>.")
 ],"rules")}
 <div class="actions"><button class="btn go" data-act="toCreate">${T(L("Create your superhero →","Erstellt euren Superhelden →"))}</button></div>
 </article></section>`;
}

function rCreate(){
 const h=S.hero,sel=(k,arr)=>`<select data-h="${k}" id="h-${k}">${arr.map(x=>`<option ${h[k]===x?"selected":""}>${x}</option>`).join("")}</select>`;
 let prev="";
 if(S.adj.length===2){const [a,b]=pathFor(S.adj);const same=adjW(S.adj[0])===adjW(S.adj[1]);
  prev=`<div class="preview">${T(L(`Your hero is ${S.adj[0]} and ${S.adj[1]}. Your way: ${W[a].glyph} ${W[a].name.en} + ${W[b].glyph} ${W[b].name.en}`,`Euer Held ist ${S.adj[0]} und ${S.adj[1]}. Euer Weg: ${W[a].glyph} ${W[a].name.de} + ${W[b].glyph} ${W[b].name.de}`))}${same?T(L(" (Both powers belong to the same world – so you visit one more world.)"," (Beide Kräfte gehören zur selben Welt – deshalb besucht ihr noch eine weitere Welt.)")):""}</div>`}
 else prev=`<div class="preview">${T(L(`Choose ${2-S.adj.length} more.`,`Wählt noch ${2-S.adj.length} aus.`))}</div>`;
 return `<section class="wrap"><article class="card ${S.de?"showde":""}">
 <div class="cardtop"><h3>${T(L("Create your superhero","Erstellt euren Superhelden"))}</h3><button class="btn debtn" data-act="de">🇩🇪 Deutsch</button></div>
 <label class="fld">${T(L("Your hero’s name","Der Name eures Helden"))}<input id="h-name" data-h="name" maxlength="24" placeholder="e.g. Captain Snowflake" value="${esc(h.name)}" autocomplete="off"></label>
 <p class="ask">${T(L("Choose a look:","Wählt ein Aussehen:"))}</p>
 <div class="avs">${AV.map(a=>`<button class="av ${h.av===a?"on":""}" data-act="av" data-v="${a}" aria-label="Avatar ${a}">${a}</button>`).join("")}</div>
 <p class="sent">My hero has got ${sel("hl",["long","short","curly"])} ${sel("hc",["blond","brown","black","red","white","blue","green"])} hair and ${sel("eyes",["blue","brown","green","grey"])} eyes.<span class="de">Mein Held hat … Haare und … Augen.</span></p>
 <h3 style="font-size:28px;margin-top:18px">${T(L("Choose two superpowers","Wählt zwei Superkräfte"))}</h3>
 <p>${T(L("Your two adjectives are your superpowers. They decide which worlds you visit!","Eure zwei Adjektive sind eure Superkräfte. Sie entscheiden, welche Welten ihr besucht!"))}</p>
 <div class="adjs">${ADJ.map(([e,d,w])=>`<button class="adj ${S.adj.includes(e)?"on":""}" style="--c:${W[w].color}" data-act="adj" data-v="${e}" aria-pressed="${S.adj.includes(e)}">${e}<small>${d}</small></button>`).join("")}</div>
 ${prev}<div id="fb" class="fb"></div>
 <div class="actions"><button class="btn go" data-act="createDone">${T(L("Start the mission →","Mission starten →"))}</button></div>
 </article></section>`;
}

function rMap(){
 const reqDone=S.worlds.every(w=>S.prog[w]>=4);
 const tile=w=>{const req=S.worlds.includes(w),done=S.prog[w]>=4,open=(req||S.done)&&!done;
  const st=done?`✓ 🗝️ ${W[w].key}`:req?(S.prog[w]>0?T(L(`Riddle ${S.prog[w]+1} of 4`,`Rätsel ${S.prog[w]+1} von 4`)):T(L("Your way! Go!","Euer Weg! Los!"))):S.done?T(L("Bonus world ⭐","Bonus-Welt ⭐")):T(L("Not your way","Nicht euer Weg"));
  const pw=ADJ.filter(a=>a[2]===w).map(a=>a[0]).join(" + ");
  return `<button class="tile" style="--c:${W[w].color}" data-act="world" data-v="${w}" ${open?"":"disabled"}><span class="g">${W[w].glyph}</span><h3>${T(W[w].name)}</h3><span class="pw">${pw}</span><span class="st">${st}</span></button>`};
 const castle=`<button class="tile castle" data-act="castle" ${reqDone&&!S.done?"":"disabled"}><span class="g">🏰</span><h3>${T(L("Black Mountain – Dr. Frostbite’s Castle","Black Mountain – Die Burg von Dr. Frostbite"))}</h3><span class="st">${S.done?T(L("Santa is free! ✓","Der Weihnachtsmann ist frei! ✓")):reqDone?T(L("You have got both keys – go!","Ihr habt beide Schlüssel – los!")):T(L("You need two magic keys","Ihr braucht zwei Zauberschlüssel"))}</span></button>`;
 const order=[...S.worlds,...ORDER.filter(w=>!S.worlds.includes(w))];
 return `<section class="wrap ${S.de?"showde":""}"><div class="maph"><h2>${T(L("Mission map","Missionskarte"))}</h2><button class="btn debtn" data-act="de">🇩🇪 Deutsch</button></div>
 <div class="map">${order.map(tile).join("")}${castle}</div>
 ${S.done?`<div class="actions"><button class="btn go" data-act="toCert">${T(L("Show my certificate 🏅","Urkunde zeigen 🏅"))}</button></div>`:""}
 </section>`;
}

function rGrid(){
 const rows=["Holly","Jingle","Twinkle"],cols=["🦌 reindeer","⛄ snowmen","⭐ stars","red","green","blue"];
 return `<div class="scroll"><table class="lg"><caption>${T(L("Your notes: tap a box for ✗ or ✓","Eure Notizen: Tippt auf ein Kästchen für ✗ oder ✓"))}</caption><tr><th></th>${cols.map(c=>`<th>${c}</th>`).join("")}</tr>${rows.map((r,ri)=>`<tr><th>${r}</th>${cols.map((c,ci)=>{const v=S.grid[ri+"-"+ci]||0;return `<td><button class="gc g${v}" data-act="gc" data-v="${ri}-${ci}" aria-label="${r} ${c}">${["","✗","✓"][v]}</button></td>`}).join("")}</tr>`).join("")}</table></div>`;
}

function rPuzzle(){
 const {seq,i}=S.cur,p=cp(),pl=place(seq),n=P[seq].length,vals=S.vals[p.id]||[];
 const dots=P[seq].map((_,k)=>`<i class="${k<i?"d":k===i?"c":""}"></i>`).join("");
 let body="";
 if(p.type==="text")body=`<div class="fields">${p.fields.map((f,k)=>`<label class="fld"><span>${T(f.l)}</span><input data-f="${k}" id="f-${p.id}-${k}" value="${esc(vals[k]||"")}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${S.solved?"disabled":""}></label>`).join("")}</div>`;
 else body=`<div class="opts ${p.layout}">${p.opts.map(o=>`<button class="opt" data-act="opt" data-v="${o.id}" ${S.solved?"disabled":""}>${o.h}</button>`).join("")}</div>`;
 const hint=typeof p.hint==="function"?p.hint():p.hint;
 const last=i===n-1;
 const nextLabel=!last?L("Next riddle →","Nächstes Rätsel →"):seq==="final"?L("Free Santa! 🎅","Befreit den Weihnachtsmann! 🎅"):L("Back to the map 🗺️","Zurück zur Karte 🗺️");
 const keyBox=last&&W[seq]?`<div class="gotkey"><span style="font-size:34px">🗝️</span><span>${T(L("You have got a magic key:","Ihr habt einen Zauberschlüssel:"))}</span><b>${W[seq].key}</b></div>`:"";
 const frozen=Date.now()<S.freeze;
 return `<section class="wrap ${S.de?"showde":""}" id="pz">
 <div class="banner" style="--c:${pl.color}"><span class="glyph">${pl.glyph}</span><div><h2>${T(pl.name)}</h2><div>${T(pl.intro)}</div><div class="dots" aria-label="Riddle ${i+1} of ${n}">${dots}</div></div></div>
 <article class="card" id="card">
 <div class="cardtop"><h3>${T(p.title)}</h3><button class="btn debtn" data-act="de">🇩🇪 Deutsch</button></div>
 <p class="story">${T(p.story)}</p>
 ${p.task||""}${p.helper?rGrid():""}${p.post||""}
 ${body}
 ${S.used[p.id]?`<div class="hint">💡 ${T(hint)}</div>`:""}
 <div id="fb" class="fb"></div>
 ${S.solved?`<div class="win" id="win"><b>✓ </b>${T(p.win)}${keyBox}<br><button class="btn go" data-act="next">${T(nextLabel)}</button></div>`
 :`<div class="actions">${p.type==="text"?`<button class="btn go" data-act="check">${T(L("Check ✓","Prüfen ✓"))}</button>`:""}${S.used[p.id]?"":`<button class="btn ghost" data-act="hint">💡 ${T(L(`Hint (${S.hints} left)`,`Tipp (noch ${S.hints})`))}</button>`}</div>`}
 ${frozen?`<div class="freeze" id="frz"><div class="ic">🥶</div><b>Frozen!</b><p>${T(L("Wrong! Dr. Frostbite froze your screen. Think again …","Falsch! Dr. Frostbite hat euren Bildschirm eingefroren. Denkt noch einmal nach …"))}</p><p class="n"><span id="frs">${Math.ceil((S.freeze-Date.now())/1000)}</span> s</p></div>`:""}
 </article></section>`;
}

function rEnding(){
 const c=S.end.choice;
 return `<section class="wrap"><div class="banner" style="--c:${PLACES.final.color}"><span class="glyph">🎅</span><div><h2>${T(L("Santa is free!","Der Weihnachtsmann ist frei!"))}</h2></div></div>
 <article class="card ${S.de?"showde":""}">
 <div class="cardtop"><h3>${T(L("A visitor","Ein Besucher"))}</h3><button class="btn debtn" data-act="de">🇩🇪 Deutsch</button></div>
 <p class="story">${T(L("Suddenly, the door opens – and there is Dr. Frostbite. He doesn’t look angry. He looks very sad. “Nobody likes me,” he says quietly. “The elves had a big party and nobody invited me. So I wanted to stop Christmas for everybody.”","Plötzlich geht die Tür auf – und da steht Dr. Frostbite. Er sieht nicht wütend aus. Er sieht sehr traurig aus. „Niemand mag mich“, sagt er leise. „Die Elfen hatten eine große Feier und niemand hat mich eingeladen. Deshalb wollte ich Weihnachten für alle verhindern.“"))}</p>
 <p class="ask">${T(L("What do you do?","Was macht ihr?"))}</p>
 <div class="choices">
  <button class="opt" data-act="endc" data-v="lock">🔒 ${T(L("Lock Dr. Frostbite in the bathroom!","Dr. Frostbite im Badezimmer einsperren!"))}</button>
  <button class="opt" data-act="endc" data-v="invite">💌 ${T(L("Invite Dr. Frostbite to the Christmas party.","Dr. Frostbite zur Weihnachtsfeier einladen."))}</button>
 </div>
 ${c==="lock"?`<div class="santa">${T(L("Santa says: “Hmm … Then he is alone again – and next year, he does the same thing. Is there a better idea?”","Der Weihnachtsmann sagt: „Hmm … Dann ist er wieder allein – und nächstes Jahr macht er dasselbe. Gibt es eine bessere Idee?“"))}</div>`:""}
 ${c==="invite"?`<div class="santa">${T(L("“What a great idea!” says Santa. “That’s what real heroes do.” Dr. Frostbite smiles for the first time in 100 years.","„Was für eine tolle Idee!“, sagt der Weihnachtsmann. „Das machen echte Helden.“ Dr. Frostbite lächelt zum ersten Mal seit 100 Jahren."))}</div>
  <label class="fld">${T(L("Write one kind sentence to Dr. Frostbite – in English!","Schreibt Dr. Frostbite einen netten Satz – auf Englisch!"))}<textarea id="kind" maxlength="160" placeholder="e.g. You can sit next to me at the party!">${esc(S.end.text)}</textarea></label>
  <div id="fb" class="fb"></div>
  <div class="actions"><button class="btn go" data-act="finish">${T(L("Get our certificate 🏅","Urkunde holen 🏅"))}</button></div>`:""}
 </article></section>`;
}

function rCert(){
 const h=S.hero,bonus=ORDER.filter(w=>!S.worlds.includes(w)&&S.prog[w]>=4).length,left=4-S.worlds.length-bonus;
 return `<section class="wrap"><div class="cert">
 <h2>Certificate of Heroism</h2><p class="sub">Heldenurkunde</p>
 <div class="bigav">${esc(h.av)}</div>
 <p>This is to certify that</p><p class="hname">${esc(h.name)}</p>
 <p>saved Santa Claus and Christmas on ${esc(S.date)}.</p>
 <dl class="facts">
  <dt>Superpowers</dt><dd>${S.adj.map(esc).join(" &amp; ")}</dd>
  <dt>Looks</dt><dd>My hero has got ${esc(h.hl)} ${esc(h.hc)} hair and ${esc(h.eyes)} eyes.</dd>
  <dt>Magic keys</dt><dd>${S.worlds.map(w=>`🗝️ ${W[w].key} (${W[w].name.en})`).join("<br>")}</dd>
  <dt>Hints used</dt><dd>${5-S.hints} of 5</dd>
  ${bonus?`<dt>Bonus worlds</dt><dd>${"⭐".repeat(bonus)}</dd>`:""}
 </dl>
 <p class="kindq">To Dr. Frostbite: “${esc(S.end.text)}”</p>
 <div class="sig">Santa Claus</div><small>North Pole</small>
 </div>
 <p class="shot">📸 Take a screenshot! · Macht einen Screenshot!</p>
 ${left>0?`<div class="center"><button class="btn go" data-act="toMap">Bonus missions: ${left} more ${left===1?"world":"worlds"} →</button><p style="color:#c9d8ec">Bonus-Missionen: Besucht die anderen Welten und sammelt Sterne für eure Urkunde!</p></div>`:""}
 </section>`;
}

let lastKey="",tick=null;
function render(){
 const v={intro:rIntro,create:rCreate,map:rMap,puzzle:rPuzzle,ending:rEnding,cert:rCert}[S.screen]||rIntro;
 app.innerHTML=top()+v()+foot();
 const key=S.screen+(S.cur?S.cur.seq+S.cur.i:"");
 if(key!==lastKey){window.scrollTo(0,0);lastKey=key}
 clearInterval(tick);
 if(S.screen==="puzzle"&&Date.now()<S.freeze){
  tick=setInterval(()=>{const r=Math.ceil((S.freeze-Date.now())/1000),el=document.getElementById("frs");
   if(r<=0){clearInterval(tick);document.getElementById("frz")?.remove();return}
   if(el)el.textContent=r},300);
 }
}
const fb=(cls,o)=>{const el=document.getElementById("fb");if(el){el.className="fb "+cls;el.innerHTML=T(o)}};

const norm=s=>String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim().replace(/^(a|an|the) /,"");
const match=(v,a)=>{const n=norm(v),c=n.replace(/ /g,"");if(a instanceof RegExp)return a.test(n);return a.some(x=>{const m=norm(x);return m===n||m.replace(/ /g,"")===c})};

function solve(){
 const {seq,i}=S.cur;S.solved=true;S.wrong=0;S.prog[seq]=Math.max(S.prog[seq],i+1);
 if(i===P[seq].length-1&&W[seq])S.keys[seq]=W[seq].key;
 save();render();
 document.getElementById("win")?.scrollIntoView({block:"center",behavior:"smooth"});
}
function wrong(choice,multi){
 if(choice){S.freeze=Date.now()+30000;save();render();return}
 S.wrong++;
 if(S.wrong>=3){S.wrong=0;S.freeze=Date.now()+30000;save();render();return}
 save();
 const base=multi?L("At least one answer is wrong. Check again!","Mindestens eine Antwort ist falsch. Prüft noch einmal!"):L("Not quite. Try again!","Nicht ganz. Versucht es noch einmal!");
 fb("bad",S.wrong===2?L(base.en+" Careful: one more wrong answer and Dr. Frostbite freezes your screen!",base.de+" Vorsicht: Noch eine falsche Antwort und Dr. Frostbite friert euren Bildschirm ein!"):base);
}
function check(){
 const p=cp();if(S.solved||Date.now()<S.freeze)return;
 const vals=p.fields.map((f,k)=>document.querySelector(`[data-f="${k}"]`)?.value||"");
 if(vals.some(v=>!v.trim())){fb("warn",L("Please fill in all the boxes.","Bitte füllt alle Felder aus."));return}
 p.fields.every((f,k)=>match(vals[k],typeof f.a==="function"?f.a():f.a))?solve():wrong(false,p.fields.length>1);
}
function next(){
 const {seq,i}=S.cur;S.solved=false;S.wrong=0;S.de=false;
 if(i+1<P[seq].length)S.cur={seq,i:i+1};
 else if(seq==="final"){S.screen="ending";S.cur=null}
 else{S.screen="map";S.cur=null}
 save();render();
}
function go(seq){S.cur={seq,i:Math.min(S.prog[seq],P[seq].length-1)};S.solved=false;S.wrong=0;S.de=false;S.screen="puzzle"}

function act(a,v){
 switch(a){
  case "toCreate":S.screen="create";S.de=false;break;
  case "av":S.hero.av=v;break;
  case "adj":{const k=S.adj.indexOf(v);if(k>=0)S.adj.splice(k,1);else{if(S.adj.length>=2)S.adj.shift();S.adj.push(v)}break}
  case "createDone":
   if(!S.hero.name.trim()){fb("warn",L("Please give your hero a name.","Bitte gebt eurem Helden einen Namen."));return}
   if(S.adj.length<2){fb("warn",L("Please choose two superpowers.","Bitte wählt zwei Superkräfte."));return}
   S.worlds=pathFor(S.adj);go("start");break;
  case "de":S.de=!S.de;break;
  case "hint":{const p=cp();if(S.used[p.id])return;
   if(S.hints<=0){fb("bad",L("No hints left! You have to solve it on your own.","Keine Tipps mehr! Ihr müsst es allein schaffen."));return}
   S.hints--;S.used[p.id]=1;break}
  case "check":check();return;
  case "opt":{const p=cp();if(S.solved||Date.now()<S.freeze)return;v===p.ok?solve():wrong(true);return}
  case "next":next();return;
  case "world":if(S.prog[v]<4)go(v);break;
  case "castle":if(S.prog.final>=2){S.screen="ending";S.cur=null}else go("final");break;
  case "gc":S.grid[v]=((S.grid[v]||0)+1)%3;break;
  case "endc":S.end.choice=v;break;
  case "finish":{const t=(S.end.text||"").trim();
   if(t.split(/\s+/).filter(Boolean).length<3){fb("warn",L("Please write a sentence with at least three words.","Bitte schreibt einen Satz mit mindestens drei Wörtern."));return}
   S.done=true;S.date=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});S.screen="cert";break}
  case "toMap":S.screen="map";S.de=false;break;
  case "toCert":S.screen="cert";break;
  case "reset":document.getElementById("rs").innerHTML=`Wirklich alles löschen und neu starten? <button class="lnk" data-act="resetYes">Ja</button> <button class="lnk" data-act="resetNo">Nein</button>`;return;
  case "resetYes":S=fresh();lastKey="";break;
  case "resetNo":break;
 }
 save();render();
}

app.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(b&&!b.disabled)act(b.dataset.act,b.dataset.v)});
const onInput=e=>{const el=e.target;
 if(el.dataset.f!=null&&S.cur){const id=cp().id;(S.vals[id]=S.vals[id]||[])[+el.dataset.f]=el.value;save()}
 else if(el.dataset.h){S.hero[el.dataset.h]=el.value;save()}
 else if(el.id==="kind"){S.end.text=el.value;save()}};
app.addEventListener("input",onInput);app.addEventListener("change",onInput);
app.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.dataset.f!=null){e.preventDefault();check()}});

const boot=d=>{let s=d&&d.screen?d:null;if(!s){try{s=JSON.parse(localStorage.getItem(K)||"null")}catch(e){}}
 S=Object.assign(fresh(),s||{});render()};
window.claude?.hot?.snapshot?.(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
}
