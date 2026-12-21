
// CLASS PJATA
class Pjata {
    constructor(name, price, category) {
        this.name = name;
        this.price = price;
        this.category = category;
    }
}


// CLASS MENU
class Menu {
    constructor(pjatat = []) {
        this.pjatat = pjatat;
    }

    addPlate(pjata) {
        this.pjatat.push(pjata);
    }

    removePlate(index) {
        this.pjatat.splice(index, 1);
    }

    shfaqInfo() {
        return this.pjatat;
    }
}



class Porosia {
    constructor(klienti) {
        this.klienti = klienti;
        this.pjatat_e_porositura = [];
    }

    shtoPjate(pjata) {
        // Check if the dish already exists
        let pjataEkzistuese = this.pjatat_e_porositura.find(
            p => p.name === pjata.name
        );

        if (pjataEkzistuese) {
            // Increase quantity
            pjataEkzistuese.quantity++;
        } else {
            // Add new dish with quantity 1
            this.pjatat_e_porositura.push({
                ...pjata,
                quantity: 1
            });
        }
    }

    largoPjate(index) {
        this.pjatat_e_porositura.splice(index, 1);
    }

    zvogeloSasi(index) {
        if (this.pjatat_e_porositura[index].quantity > 1) {
            this.pjatat_e_porositura[index].quantity--;
        } else {
            this.largoPjate(index);
        }
    }

    llogaritFaturen() {
        let totali = 0;

        for (let i = 0; i < this.pjatat_e_porositura.length; i++) {
            totali +=
                this.pjatat_e_porositura[i].price *
                this.pjatat_e_porositura[i].quantity;
        }

        return totali;
    }
}



// CREATE DISHES
// STARTERS
let bruschetta = new Pjata("Bruschetta", 4.50, "Starter");
let caesarSalad = new Pjata("Caesar Salad", 5.50, "Starter");
let garlicBread = new Pjata("Garlic Bread", 3.00, "Starter");
let soup = new Pjata("Tomato Soup", 3.80, "Starter");

// MAIN DISHES
let pizza = new Pjata("Four Seasons Pizza", 7.85, "Main Dish");
let sushi = new Pjata("California Rolls", 6.80, "Main Dish");
let burger = new Pjata("Classic Burger", 8.50, "Main Dish");
let pasta = new Pjata("Carbonara Pasta", 7.50, "Main Dish");
let steak = new Pjata("Grilled Steak", 13.50, "Main Dish");
let chicken = new Pjata("Grilled Chicken", 9.00, "Main Dish");
let lasagna = new Pjata("Italian Lasagna", 8.20, "Main Dish");
let risotto = new Pjata("Mushroom Risotto", 8.00, "Main Dish");

// DESSERTS
let cake = new Pjata("Red Velvet", 3.45, "Dessert");
let cheesecake = new Pjata("Cheesecake", 4.00, "Dessert");
let tiramisu = new Pjata("Tiramisu", 4.50, "Dessert");
let iceCream = new Pjata("Vanilla Ice Cream", 2.50, "Dessert");
let brownie = new Pjata("Chocolate Brownie", 3.80, "Dessert");

// DRINKS
let water = new Pjata("Mineral Water", 1.50, "Drink");
let cola = new Pjata("Coca-Cola", 2.00, "Drink");
let lemonade = new Pjata("Fresh Lemonade", 2.50, "Drink");
let orangeJuice = new Pjata("Orange Juice", 2.80, "Drink");
let coffee = new Pjata("Espresso", 1.80, "Drink");



// CREATE MENU
let menu = new Menu([
    bruschetta,
    caesarSalad,
    garlicBread,
    soup,

    pizza,
    sushi,
    burger,
    pasta,
    steak,
    chicken,
    lasagna,
    risotto,

    cake,
    cheesecake,
    tiramisu,
    iceCream,
    brownie,

    water,
    cola,
    lemonade,
    orangeJuice,
    coffee
]);


// CREATE ORDER
let porosia = new Porosia("");


// DISPLAY MENU
function displayMenu() {
    let menuList = document.getElementById("menu-list");

    menuList.innerHTML = "";

    menu.pjatat.forEach((pjata, index) => {
        menuList.innerHTML += `
            <div class="dish">
                <div>
                    <h3>${pjata.name}</h3>
                    <p>${pjata.category}</p>
                    <div class="price">
                        ${pjata.price.toFixed(2)} €
                    </div>
                </div>

                <button onclick="addToOrder(${index})">
                    + Add
                </button>
            </div>
        `;
    });
}


// ADD DISH TO ORDER
function addToOrder(index) {
    porosia.shtoPjate(menu.pjatat[index]);
    displayOrder();
}


function displayOrder() {
    let orderList = document.getElementById("order-list");

    if (porosia.pjatat_e_porositura.length === 0) {
        orderList.innerHTML =
            '<p class="empty">No dishes added yet.</p>';
    } else {
        orderList.innerHTML = "";

        porosia.pjatat_e_porositura.forEach((pjata, index) => {
            let subtotal = pjata.price * pjata.quantity;

            orderList.innerHTML += `
                <div class="order-item">
                    <div>
                        <h4>${pjata.name}</h4>
                        <span>
                            ${pjata.price.toFixed(2)} € × ${pjata.quantity}
                        </span>
                        <p class="subtotal">
                            Subtotal: ${subtotal.toFixed(2)} €
                        </p>
                    </div>

                    <div class="quantity-controls">
                        <button onclick="decreaseQuantity(${index})">
                            -
                        </button>

                        <strong>${pjata.quantity}</strong>

                        <button onclick="increaseQuantity(${index})">
                            +
                        </button>
                    </div>
                </div>
            `;
        });
    }

    document.getElementById("total").textContent =
        porosia.llogaritFaturen().toFixed(2) + " €";
}



// REMOVE DISH
function removeFromOrder(index) {
    porosia.largoPjate(index);
    displayOrder();
}


// GENERATE BILL

function showBill() {
    let klienti = document.getElementById("customer").value.trim();

    if (klienti === "") {
        alert("Please enter customer name!");
        return;
    }

    if (porosia.pjatat_e_porositura.length === 0) {
        alert("Please add at least one dish!");
        return;
    }

    porosia.klienti = klienti;

    alert(
        "===== BILL =====\n" +
        "Customer: " + porosia.klienti + "\n\n" +

        porosia.pjatat_e_porositura.map(
            p =>
                p.name +
                " x " + p.quantity +
                " = " +
                (p.price * p.quantity).toFixed(2) + " €"
        ).join("\n") +

        "\n\nTOTAL: " +
        porosia.llogaritFaturen().toFixed(2) + " €"
    );
}




function increaseQuantity(index) {
    porosia.pjatat_e_porositura[index].quantity++;
    displayOrder();
}

function decreaseQuantity(index) {
    porosia.zvogeloSasi(index);
    displayOrder();
}


// INITIAL DISPLAY
displayMenu();
