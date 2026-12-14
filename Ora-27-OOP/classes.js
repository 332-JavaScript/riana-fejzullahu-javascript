// class Automjet{
//     constructor(marke,ngjyre){
//         this.marke = marke;
//         this.ngjyre = ngjyre;
//     }

//     vendosNgjyre(ngjyre){
//         this.ngjyre = ngjyre;
//     }
// }
// let automjeti = new Automjet("BMW", "e kuqe");
// console.log(automjeti.marke);
// console.log(automjeti.ngjyre);
// automjeti.vendosNgjyre("blu");
// console.log(automjeti.ngjyre);


// class Person {
//     constructor(emri,mosha){
//         this.emri = emri;
//         this.mosha = mosha;
//     }

//     info() {
//         return `${this.emri} eshte ${this.mosha} vjec.`;
//     }
// }

// const person1 = new Person("Arta", 25);
// console.log(person1.info());


class Library {
    constructor(librat = []){
        this.librat = librat;
    }

    shtoLiber(libri){
        this.librat.push(libri);
    }

    shfaqLibrat(){
        for(let i = 0; this.librat.length; i++){
            console.log(this.librat[i]);
        }
    }
}

let LibrariaIme = new Library(["Beni ecen vete", "Libri1", "Libri2"]);
LibrariaIme.shfaqLibrat();
LibrariaIme.shtoLiber("Orestia");
LibrariaIme.shfaqLibrat();


class Room {
    constructor (roomNumber, type, isAvailable){
        this.roomNumber = roomNumber;
        this.type = type;
        this.isAvailable = isAvailable;
    }

    reserveRoom(){
        if (this.isAvailable){
            this.isAvailable = false;
            console.log("Dhoma eshte rezervuar!");
            console.log("Numri i dhomes: " + this.roomNumber);
            console.log("Tipi i dhomes" + this.type);
        }
    }
}

let room1 = new Room(202, "regular", true);

room1.reserveRoom();



class KafshaShtepiake {
    constructor (emri, specia, uria = 50, energjia = 50) {
        this.emri = emri;
        this.specia = specia;
        this.uria = uria;
        this.energjia = energjia;
    }

    haUshqim() {
        this.uria -= 10;
        this.energjia += 5;
        console.log(`${this.emri} po ushqehet`);
    }
}