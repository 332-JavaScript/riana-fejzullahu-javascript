const pyetjet = [
    {
        pyetja: "Ne cilin vit filloi Lufta e Pare Boterore?",
        opsionet: [1913, 1939, 1918, 1914],
        correct: 1914
    },
    {
        pyetja: "Cili ishte perandori i pare i Romes?",
        opsionet: ["Julius Caesar", "Augustus", "Constantine I", "Mark Anthony"],
        correct: "Augustus"
    },
    {
        pyetja: "Ne cilin qyteterim te lashte u ndertuan piramidat e Gizes?",
        opsionet: ["Greqi", "Mesopotami", "Egjipt", "Rome"],
        correct: "Egjipt"
    },
    {
        pyetja: "Ne cilin vit filloi Revolucioni Francez?",
        opsionet: [1789, 1776, 1804, 1813],
        correct: 1789
    },
    {
        pyetja: "Cili ka qene presidenti i pare i Shteteve te Bashkuara te Amerikes?",
        opsionet: ["George Washington", "John F. Kennedy", "Abraham Lincoln", "Thomas Jefferson"],
        correct: "George Washington"
    },
    {
        pyetja: "Kush ishte lideri i Bashkimit Sovjetik gjate shumices se Luftes se Dyte Boterore?",
        opsionet: ["Vladimir Lenin", "Joseph Stalin", "Nikita Khrushchev", "Mikahil Gorbachev"],
        correct: "Joseph Stalin"
    },
    {
        pyetja: "Kush e zbuloi Ameriken ne vitin 1492?",
        opsionet: ["Vasco da Gama", "Marco Polo", "Christopher Columbus", "Ferdinand Magellan"],
        correct: "Christopher Columbus"
    },
    {
        pyetja: "Cili shtet e dhuroi Statujen e Lirise te Shtetet e Bashkuara te Amerikes?",
        opsionet: ["Italia", "Anglia", "Spanja", "Franca"],
        correct: "Franca"
    },
    {
        pyetja: "Cili shtet ishte i pari qe dergoi nje njeri ne hapesire?",
        opsionet: ["Bashkimi Sovjetik", "Kina", "Shtetet e Bashkuara", "Gjermania"],
        correct: "Bashkimi Sovjetik"
    },
    {
        pyetja: "Kush ishte gruaja e pare qe fitoi Nobel Prize?",
        opsionet: ["Ada Lovelace", "Angela Merkel", "Rosalind Franklin", "Marie Curie"],
        correct: "Marie Curie"
    }
];


const kuizi = document.getElementById("kuizi");
const rezultati = document.getElementById("rezultati");

const pyetja = document.getElementById("pyetja");
const opsionet = document.getElementById("opsionet");

const btnSubmit = document.getElementById("btn-submit");
const btnRifillo = document.getElementById("btn-rifillo");

const mesazhi = document.getElementById("mesazhi");
const points = document.getElementById("points");


let indeksi = 0;
let piket = 0;
let pergjigjjaZgjedhur = null;


function shfaqPyetjen() {

    pyetja.textContent = pyetjet[indeksi].pyetja;

    opsionet.innerHTML = "";

    mesazhi.textContent = "";

    pergjigjjaZgjedhur = null;

    for (let i = 0; i < pyetjet[indeksi].opsionet.length; i++) {

        opsionet.innerHTML +=
            `<button class="option">${pyetjet[indeksi].opsionet[i]}</button>`;

    }

    const butonat = document.querySelectorAll(".option");

    for (let i = 0; i < butonat.length; i++) {

        butonat[i].addEventListener("click", function() {

            pergjigjjaZgjedhur = pyetjet[indeksi].opsionet[i];

            for (let j = 0; j < butonat.length; j++) {

                butonat[j].className = "option";

            }

            butonat[i].className = "option selected";

        });

    }

}

btnSubmit.addEventListener("click", function() {

    if (pergjigjjaZgjedhur === null) {

        mesazhi.textContent = "Ju lutem zgjidhni nje pergjigje!";

        return;

    }

    if (pergjigjjaZgjedhur === pyetjet[indeksi].correct) {

        piket++;

    }

    indeksi++;

    if (indeksi < pyetjet.length) {

        shfaqPyetjen();

    }

    else {

        shfaqRezultatin();

    }

});

function shfaqRezultatin() {

    kuizi.style.display = "none";

    rezultati.style.display = "flex";

    points.textContent = "Ju keni fituar " + piket + " nga " + pyetjet.length + " pike!";

}

btnRifillo.addEventListener("click", function() {

    indeksi = 0;

    piket = 0;

    pergjigjjaZgjedhur = null;

    rezultati.style.display = "none";

    kuizi.style.display = "flex";

    shfaqPyetjen();

});

shfaqPyetjen();