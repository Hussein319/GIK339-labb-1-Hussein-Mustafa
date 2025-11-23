
/* UPPGIFT 2 - Variabler och scope */

// Variabler i roten av filen
var globalVar = "Jag är deklarerad med var i roten";
let globalLet = "Jag är deklarerad med let i roten";
const globalConst = "Jag är deklarerad med const i roten";

// console.log innan block (alla finns här)
console.log("Före blocket:");
console.log("globalVar:", globalVar);
console.log("globalLet:", globalLet);
console.log("globalConst:", globalConst);

// Ett block
{
  var varNumber = 1;      // var är inte blockscope: den "läcker" ut ur blocket
  let letNumber = 2;      // let är blockscope
  const constNumber = 3;  // const är också blockscope

  console.log("Inuti blocket:");
  console.log("varNumber:", varNumber);
  console.log("letNumber:", letNumber);
  console.log("constNumber:", constNumber);
}

console.log("Efter blocket:");
// varNumber finns fortfarande utanför blocket
console.log("varNumber (utanför blocket):", varNumber);

// letNumber och constNumber finns inte här utanför blocket.
// För att undvika fel använder vi typeof, som inte kraschar även
// om variabeln inte är definierad.
console.log("typeof letNumber (utanför blocket):", typeof letNumber);
console.log("typeof constNumber (utanför blocket):", typeof constNumber);

/* 
  Reflektion uppgift 2

 1.     Skillnaden mellan var, let och const handlar mest om var de funkar och hur de kan användas.
        var funkar inte som block-scope. Det betyder att om du skriver var inuti en klammerparentes { },
        till exempel i en if-sats,så finns variabeln ändå kvar utanför blocket. 
        Den gäller alltså i hela funktionen eller globalt.
        
        let och const är däremot block-scope. Det betyder att de bara finns inuti det block där du skriver dem. 
        Om du försöker använda dem utanför så får du ett error (ReferenceError). 
        Därför kan man ibland använda typeof för att testa utan att krascha programmet.

        const där emot kan inte byta värde efter att den har fått sitt värde.
        let och var kan ändras senare.

        med enklare ord använd const när värdet inte ska ändras och let när det kan ändras.

  2. Vad händer vid olika placering av console.log():
      Du kan bara använda variabler som redan finns skapade.
      Om variabeln skapas efteråt, kan du inte använda den innan.

      Inuti ett block kan du använda både globala variabler och de variabler som du skapar i blocket.

      Efter ett block kan du bara använda globala variabler och variabler som är skapade med var i blocket.
      Variabler som är skapade med let eller const i blocket fungerar inte utanför blocket.
*/


/* UPPGIFT 3 - Jämförelser och specialvärden */

// == (lös jämförelse, gör typkonvertering)
console.log("'3' == 3:", '3' == 3);     // true, pga typkonvertering

// === (strikt jämförelse, ingen typkonvertering)
console.log("'3' === 3:", '3' === 3);   // false, olika typer (string vs number)

// NaN
console.log("NaN === NaN:", NaN === NaN); // false

// null och undefined
console.log("null == undefined:", null == undefined);   // true
console.log("null === undefined:", null === undefined); // false

// Ternary operator för att avgöra om undefined är truthy eller falsy
let something;
let ternaryResult = something ? "truthy" : "falsy";
console.log("Är undefined truthy eller falsy?", ternaryResult); // "falsy"

/*
  Reflektion uppgift 3

  1. Output för == och ===:
      '3' == 3 blir true eftersom == försöker konvertera värdena 
       till samma typ innan jämförelse (string '3' -> number 3).

      '3' === 3 blir false eftersom === kräver att både typ och värde
       är lika. Här är det string vs number.

      NaN === NaN är false eftersom NaN enligt specifikationen aldrig
       är lika med någonting, inte ens sig självt.

      null == undefined är true eftersom == behandlar dem som 
       "ungefär samma sak" (båda är avsaknad av värde).

      null === undefined är false eftersom de har olika typ.

  2. Uttryck som står för sig själva (t.ex. i en ternary eller if-sats): 
      
      I en ternary (villkor ? värde1 : värde2) eller i en if-sats (if (villkor) {}) 
      kontrollerar JavaScript om uttrycket är truthy eller falsy.

      JavaScript tolkar nästan alla värden som antingen sant eller falskt.

      öljande värden är falsy:
      undefined, null, 0, NaN, "" (tom sträng).
      Alla andra värden är truthy.


  3. Vad NaN, undefined och null representerar:
      NaN (Not-a-Number) är resultatet av ett ogiltigt räkneuttryck, t.ex. 0 / 0 eller Number("hej").
      Det är fortfarande typen "number", men betyder att det inte är ett giltigt tal.

      undefined betyder oftast att en variabel finns, men inte har fått något värde ännu,
      eller att en funktion inte returnerar något.

      null är ett tomt värde som du själv sätter för att visa att något är tomt eller saknas.
*/


/* =========================================================
   UPPGIFT 4 - Funktioner
   ========================================================= */

// Variabel i roten med samma namn som funktionsparametern
let name = "Kalle (global variabel)";

// Funktion som tar en parameter (name) och returnerar "Hej " + name
function greet(name) {
  return "Hej " + name;
}

// Anrop av funktionen med valfritt argument
const greeting1 = greet("Mikaela");
console.log("greeting1:", greeting1);

// Man kan också skicka in den globala variabeln 'name' som argument
const greeting2 = greet(name);
console.log("greeting2 (med global name):", greeting2);

// Visa skillnad mellan global 'name' och parameter 'name'
console.log("Global variabel name utanför funktionen:", name);

/*
  Reflektion uppgift 4 

  I funktionen greet(name) skuggar parametern name den globala variabeln name.
  Det betyder att funktionen använder sitt eget name, inte det globala.
  När du anropar greet(name) är det värdet du skickar in som bestämmer vad parametern innehåller,
  oavsett om det finns en global variabel med samma namn.
*/


/*
   Lite "klar"-meddelande i konsolen */
   
console.log("Alla uppgifter är körda. Kontrollera konsolen för output.");
