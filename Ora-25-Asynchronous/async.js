// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// BLLOKU 1 - Kodi sinkron
// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Demo 1: tri rreshta me radhe
console.log("1. Zgjohem");
console.log("2. Pi kafe");
console.log("3. Shkoj ne pune");


// Demo 2: funksioni ne mes
function makeGreeting(emri){
    return "Pershendetje, " + emri + "!";
}

// console.log("Fillon");
const mesazhi = makeGreeting("Riana");
console.log(mesazhi);
console.log("Mbaron");


// Demo 3: alert blookon gjithcka
console.log("Para alert");
alert("Prit!")
console.log("Pas alert")


// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// BLLOKU 2 - Kodi asinkron me setTimeout
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

console.log("A")

setTimeout(() => {
    console.log("B");
}, 1000);

console.log("C");

console.log("A")
setTimeout(() => {
    console.log("B");
}, 0);
console.log("C");


//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// KRIJIMI I NJE PROMISE
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
function merrKafe(deshton){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (deshton){
                reject("Nuk ka me kafe");
            } else {
                resolve("Kafeja gati!")
            }
        }, 1000);
    })
}

// Gjendja pending
const porosia = merrKafe(false);
console.log(porosia); // Promise { <pending> }


// Marrja e rezltatit me .then dhe .catch
merrKafe(false)
    .then((mesazhi) => {
        console.log(mesazhi);
    })
    .catch((gabimi) => {
        console.log("Gabim: ", gabimi);
    });