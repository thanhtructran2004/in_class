let products = [
{ sku: "SKU-1707",
    name: "Laptop", 
    category: "Electronics",
    price: 1199.99,
    inventory: 8
},
{sku: "SKU-1708",
    name: "Lipstick",
    category: "Comestic",
    price: 49.99,
    inventory: 200
},
{sku: "SKU-1709",
    name: "Milk",
    category: "Groceries",
    price: 5.99,
    inventory: 100
},
{sku: "SKU-1710",
    name: "Mop",
    category: "Household",
    price: 25.99,
    inventory: 50
},
{sku: "SKU-1711",
    name: "Headphones",
    category: "Electronics",
    price: 500.99,
    inventory: 100
}
];

console.log("Initial Product:");

products.forEach(obj => console.log(`${obj.sku}| Name: ${obj.name} | Category: ${obj.category}
    | Price: ${obj.price} | Stock: ${obj.inventory}`));

// Step 03: Category Discounts

for (let product of products ){
    let discount = 0;

    switch (products.category) {
        case "electronics":
            discount = 0.2;
            break;
        case "comestic":
            discount = 0.15;
            break;
        case "groceries":
        case "household":
            discount = 0.1;
            break;
        default:
            discount = 0;
    }

let promoPrice = products.price * (1 - discount);
products.promoPrice = promoPrice;
}

console.log(products)

// Step 04: Cusomer Type Adjustment

const customer = [
{customerType: "Senior",
    couponRates: 0.07
},
{customerType: "Student",
    couponRates: 0.05
},
{cutomerType: "Teacher",
    couponRates: 0
}
];


let customerType = "Student";
let extraDiscount = 0;

if (customerType = "Student") {
    discount = 0.05,
    console.log("Extra 5% off oderder total");
} else if (customerType = "Senior") {
    discount = 0.07,
    console.log ("Extra 7% off order total");
} else {
    discount = 0
};
