
//Create shopping items for easy update// 

console.log("JS Loaded");
let shopping_items = document.getElementById("prod"); /*remember semicolons*/
let cartTotal = document.getElementById("cartTotal");
const phoneInput = document.getElementById('phone');

let cartDisplay = document.getElementById("cartDisplay");
let cartPrice = document.getElementById("cartPrice");

let body = document.getElementById("body");

let cartButton = document.querySelector("#cart");


let subscribeButton = document.getElementById("button_submit");



let shopping_items_data = [
    {
    id: "Z01",
    name: "ABC Tee Shirt Small",
    price: 25,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_TeeShirt.png",  
    },
    {
    id: "Z02",
    name: "ABC Water Bottle Small",
    price: 15,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_WaterBottle.png",
    },
    {
    id: "Z03",
    name: "ABC Yoga Mat Small",
    price: 30,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_YogaMat.png",
    },
    {
    id: "Z04",
    name: "ABC Tee Shirt Medium",
    price: 25,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_TeeShirt.png",  
    },
    {
    id: "Z05",
    name: "ABC Water Bottle Medium",
    price: 15,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_WaterBottle.png",
    },
    {
    id: "Z06",
    name: "ABC Yoga Mat Medium",
    price: 30,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_YogaMat.png",
    }, {
    id: "Z07",
    name: "ABC Tee Shirt Large",
    price: 25,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_TeeShirt.png",  
    },
    {
    id: "Z08",
    name: "ABC Water Bottle Large",
    price: 15,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_WaterBottle.png",
    },
    {
    id: "Z09",
    name: "ABC Yoga Mat Large",
    price: 30,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_YogaMat.png",
    },
    {
    id: "Z010",
    name: "ABC Tee Shirt X-Large",
    price: 25,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_TeeShirt.png",  
    },
    {
    id: "Z011",
    name: "ABC Water Bottle X-Large",
    price: 15,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_WaterBottle.png",
    },
    {
    id: "Z012",
    name: "ABC Yoga Mat X-Large",
    price: 30,
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "images/Products/Client2_YogaMat.png",
    }]


/*defines the item*/
let generateProducts = () => {

    return (shopping_items.innerHTML = shopping_items_data.map((x)=>{
        return`
        <div id="product-id${x.id}" class="item">
                <img src="${x.img}">
                <h2>${x.name}</h2>
                <div class="price"><h3>$${x.price}</h3></div>
                <div class="desc">${x.desc}</div>
                <button class="addtocart" onclick="addToCart('${x.id}')">Add to Cart</button> 
            </div>      
        
        `;
    })
    .join(""))/*removes commas*/;
    


};/*remember semicolons*/

generateProducts();



//Update Cart Total
function updateCartTotal(){

    cartTotal.innerHTML = shoppingCart.reduce(

        (total, item) => total + item.quantity,

        0

    );

}

//Establish Shopping Cart in memory
let shoppingCart = JSON.parse(

    localStorage.getItem("shoppingCart")

) || [];

// Refresh totals on page load
updateCartTotal();
calculateTotal();



//Function to account for adding items to cart by prodcut ID//
function addToCart(id){
 
    let selectedProduct = shopping_items_data.find(
        (product) => product.id === id

    ); //find the product

    let existingItem = shoppingCart.find(

        (item) => item.id === id
    ); //Searches the cart

    if(existingItem){

        existingItem.quantity += 1; //Accounts for existing items. Will increment if item already exists

    } else {

        shoppingCart.push({

            ...selectedProduct, quantity: 1
        });

    }


    updateCartTotal();

    calculateTotal();

    displayCart();

    localStorage.setItem (

        "shoppingCart",

        JSON.stringify(shoppingCart)
    );

    console.log(shoppingCart.length);

}



//View shopping cart

function displayCart() {
    

    if(shoppingCart.length ===0){

        
        cartDisplay.style.backgroundColor = "#c5c3c3";
        cartDisplay.style.color="#3446c4";
        cartDisplay.style.fontFamily="Arial";
        cartDisplay.style.textAlign="center";
        cartDisplay.style.display="block";
        

       
        cartDisplay.innerHTML = `
        
        <h2>There are 0 items in your cart</h2>
          <div class="cart_buttons">




    <button onclick="event.stopPropagation(); closeCart()">
        Close Cart
    </button>`
        ;
       } else {
        cartDisplay.style.display = "block"; //makes the cart visible again
        cartDisplay.innerHTML = shoppingCart.map((item, index) => { //passes the items from shoppingCart to a list for each to be displayed 
            return `
            
            
            <div class="cart-item">
            
            <img src="${item.img}" alt="${item.name}" width="60" height="50"> 

            <p>${item.name}</p>

            <p>$${item.price.toFixed(2)}</p>
            
            <p>Quantity: ${item.quantity}</p>
            
            <div class="trashcan"  onclick="removeItem(${index})">
            
            <i class="bi bi-trash3"></i></div>

            </div> 

            
            `  ; //returns the new layout for HTML file

        }).join("") 
        
        +
        
        `
        <div class="cart_buttons">

    <button onclick="checkoutCart()">
        Checkout
    </button>

    <button onclick="clearCart()">
        Clear Cart
    </button>


    <button onclick="event.stopPropagation(); closeCart()">
        Cancel
    </button>

</div>
        `
        ;
        }

        
     }

    




function removeItem(index) { //passing the selected index number. i.e. gets the clicked item

    

    //Check quantity of items in cart

    if(shoppingCart[index].quantity > 1) { //.quantity accesses the value quantity

        shoppingCart[index].quantity -=1; //the decrement
    } else{

        shoppingCart.splice(index, 1); //removes the entire item from the cart.
    }
    updateCartTotal();

    calculateTotal();
    
    

    localStorage.setItem(

        "shoppingCart",

        JSON.stringify(shoppingCart)
    );


    displayCart();


}





function calculateTotal(){

    let costTotal =0;

    shoppingCart.forEach((item)=> { //loops through the array

   
    costTotal += item.price * item.quantity;



});


cartPrice.innerHTML = `$${costTotal.toFixed(2)}`;
}


function closeCart(){

    cartDisplay.style.display="none";
    console.log("Close cart clicked");
    
}


function clearCart(){

   let response = confirm("Are you sure you want to proceed with emptying your cart?");

   if (response ===true) {



    shoppingCart = [];

    

        


        localStorage.setItem(

            "shoppingCart",

            JSON.stringify(shoppingCart)

        );

        calculateTotal();

        updateCartTotal();

        cartDisplay.style.display = "none";

        closeCart();  
        
        

   } else {

    console.log(response);
   }
}


//Function to checkout

function checkoutCart(){

    let orderSummary = shoppingCart.map((item)=>{

return `${item.name}
Quantity: ${item.quantity}
Price: $${item.price * item.quantity}`;

    }).join("\n\n");


    alert(

`Thank you for your order!

Items Purchased:

${orderSummary}

Total: ${cartPrice.innerHTML}`

    );


shoppingCart = [];

    localStorage.setItem(
        "shoppingCart",
        JSON.stringify(shoppingCart)
    );

    updateCartTotal();

    calculateTotal();

    displayCart();

    closeCart();
    

}





//sign up for subscription
function subscribeUser(event){

    event.preventDefault();

    let emailField = document.getElementById("email_address");

    let subscriber = emailField.value;

    let subscribers = JSON.parse(
        localStorage.getItem("subscribers")
    ) || [];

    subscribers.push({
        email: subscriber
    });

    localStorage.setItem(
        "subscribers",
        JSON.stringify(subscribers)
    );

    console.log(subscribers);

    alert("Thank you for subscribing!");

    emailField.value = "";
}
        

//Submit information for interests
function submitForm(event){

    console.log("Function started");


    event.preventDefault();

    let form = document.querySelector(".contact_us");

        if(!form.checkValidity()){
        form.reportValidity();
        return;
    }

    let formData ={
        firstName: document.getElementById("fname").value,
        lastName: document.getElementById("lname").value,
        emailAdd: document.getElementById("email").value,
        phone: document.getElementById("tel").value,
        interest: document.getElementById("interest").value //no need to add comma after last listed item
    };

    let submissions = JSON.parse(

        localStorage.getItem(
            "submissions"
        )
    ) || [];

    submissions.push(formData);

    localStorage.setItem(
        "submissions",

        JSON.stringify(submissions)
    
    );

    form.reset();

    alert(
        "Thank you! We will contact you shortly!"
    );



}






