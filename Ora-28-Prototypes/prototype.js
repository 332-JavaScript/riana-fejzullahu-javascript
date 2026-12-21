// const Person = function(name, birthYear){
//     this.name = name;
//     this.birthYear = birthYear;
// }

// const Arti = new Person("Arti", 2009);
// const Endi = new Person("Endi", 1995);
// const Riana = new Person("Riana", 2010);
// const Fisteku = new Person("Fisteku", 1967);
// const John = new Person("John", 2001);

// console.log(Arti);
// console.log(Endi);
// console.log(Riana);
// console.log(Fisteku);
// console.log(John);


// let Person = function(firstName, lastName){
//     this.firstName = firstName;
//     this.lastName = lastName;
// }

// Person.prototype.sayHi = function(){
//     console.log(`Hi ${this.firstName} ${this.lastName}`);
// };

// let elon = new Person("Elon", "Musk");
// console.log(elon);
// elon.sayHi();

// let bill = new Person("Bill", "Gates");
// console.log(bill);
// bill.sayHi();


// const PersonDetails = {
//     pershkrimi(){
//         console.log(`${this.name} lindi ne vitin ${this.Year}.`);
//     }
// }

// const shtoPerson = function(name, Year){
//     const person = Object.create(PersonDetails);
//     person.name = name;
//     person.Year = Year;
//     return person;
// }

// const Filani = shtoPerson("Filani", 2007);
// const Beni = shtoPerson("Beni", 2009);
// const Albani = shtoPerson("Albani", 2006);

// console.log(Filani);
// console.log(Beni);
// console.log(Albani);

const Vetura = {
    shfaqInfo: function(marka, vitiProdhimit){
        document.getElementById("marka").textContent = "Marka: " + this.marka;
        document.getElementById("viti").textContent = "Viti i Prodhimit: " + this.vitiProdhimit;
    }

}

const vetura1 = Object.create(Vetura);
vetura1.marka = "Porsche";
vetura1.vitiProdhimit = 2026;


document.getElementById("butoni").addEventListener()
vetura1.shfaqInfo;