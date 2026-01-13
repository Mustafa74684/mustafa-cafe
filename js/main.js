var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
        nextEl: "#next",
        prevEl: "#prev",
    },

});

const cartIcon = document.querySelector('.cart-icon');
const carttab = document.querySelector('.cart-tab');
const closebtn = document.querySelector('.close-btn');
const cardlist = document.querySelector('.card-list');
const cartlist = document.querySelector('.cart-list');
const cartttotal = document.querySelector('.cart-total');
const cartvalue = document.querySelector('.cart-value');


cartIcon.addEventListener('click', () => carttab.classList.add('cart-tab-active'));
closebtn.addEventListener('click', () => carttab.classList.remove('cart-tab-active'));


let produclist = [];
let cartproduct = [];


const updatetotals = () => {
    let totalprice = 0;
    let totalquantity = 0;

    document.querySelectorAll('.item').forEach(item => {
        const quantity = parseInt(item.querySelector('.quantity-value').textContent);
        const price = parseFloat(
            item.querySelector('.item-total').textContent.replace('$','')
        );
        totalprice += price;
        totalquantity += quantity;
    });

    cartttotal.textContent = `$${totalprice.toFixed(2)}`;
    cartvalue.textContent  =totalquantity
};

const showcards = () => {

    produclist.forEach(product => {

        const ordercard = document.createElement('div');
        ordercard.classList.add('order-card');

        ordercard.innerHTML = `
    <div class="card-image">
      <img src="${product.image}">
    </div>
    <h4>${product.name}</h4>
    <h4 class="price">${product.price}</h4>
    <a href="#" class="btn card-btn">Add to Cart</a>
`;
    cardlist.appendChild(ordercard);


    const cardbtn = ordercard.querySelector('.card-btn');

    cardbtn.addEventListener('click',(e)=>{

        e.preventDefault();
        addtocart(product);


    })

    })


}


const addtocart = (product)=>{

    const existingproduct = cartproduct.find(item => item.id === product.id);
    if(existingproduct){

        alert('item already in your cart!');
        return;
    }

    cartproduct.push(product);
 
    let quantity = 1;

    let price = parseFloat(product.price.replace('$',''))





    const cartitem = document.createElement('div');
    cartitem.classList.add('item');

    cartitem.innerHTML = ` 
        <div class="item-image">
              <img src="${product.image}">
            </div>
            <div>
              <h4>${product.name}</h4>
              <h4 class="item-total"> ${product.price} </h4>
            </div class="flex">
            <a href="#" class="quantity-btn minus">
              <i class="fa-solid fa-minus"></i>

            </a>
            <h4 class="quantity-value">${quantity}</h4>
            <a href="#" class="quantity-btn plus">
              <i class="fa-solid fa-plus"></i>
            </a>



          </div>




    `;

    cartlist.appendChild(cartitem);
    updatetotals();
    

    const plusbtn = cartitem.querySelector('.plus');
    const quantityvalue = cartitem.querySelector('.quantity-value');
    const itemtotal = cartitem.querySelector ('.item-total');
    const minusbtn = cartitem.querySelector('.minus');



   plusbtn.addEventListener('click', (e) => {
    e.preventDefault();

    quantity++;
    quantityvalue.textContent = quantity;
    itemtotal.textContent = `$${(price * quantity).toFixed(2)}`;

    updatetotals(); 
});


minusbtn.addEventListener('click',(e)=>{
    e.preventDefault();

    if(quantity > 1) {
        quantity--;
        quantityvalue.textContent = quantity;
        itemtotal.textContent = `$${(price * quantity).toFixed(2)}`;
        updatetotals();
    }
    else{
        cartitem.classList.add('slide-out');
        setTimeout(()=>{
            cartitem.remove();
            cartproduct = cartproduct.filter(item => item.id !== product.id);
            updatetotals(); 
        },300);
    }
});
}

const initapp = () => {



    fetch('product.json').then
        (Response => Response.json()).then
        (data => {

            produclist = data;
            showcards();
        })
}

initapp();