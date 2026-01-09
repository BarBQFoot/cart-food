const addButton = document.querySelectorAll(".add-to-cart");


 let cart = [];
document.addEventListener("DOMContentLoaded", () => {
   
    addButton.forEach((btn) => {
btn.addEventListener("click", () =>{
    const card = btn.closest(".food-card")
    const foodName = card.querySelector("h2").innerText;
    const priceText = card.querySelector("h3").innerText;
    
    const pricefood = Number(priceText.replace("บาท", "").trim());

    const existItem = cart.find(item => item.name === foodName);

    if(existItem){
        existItem.qty += 1;
    }else{
        cart.push({
        name:foodName,
        price: pricefood,
        qty: 1
    });
    }

    
    
   console.log(cart);
    console.log("กดแล้ว");
    renderCart();
   
});
});
});

function renderCart(){
    const cartList = document.querySelector("#cart-list");
    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        cartList.innerHTML += `
       <div
          class="flex flex-col border-t-2 border-black/10 rounded-lg shadow-xl p-3 my-3 hover:-translate-y-1 transition"
        >
          <div class="flex mb-2">
            <img
              class="h-20 w-20 rounded-lg"
              src="https://th.bing.com/th/id/OIP.oKubwCMNqI2sx9jMlUlBpAHaE8?w=251&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3"
              alt=""
            />
            <div class="flex flex-1 justify-between px-3">
                <div>
                    <span class="text-2xl">${item.name}</span>
                    <p class="text-gray-500">อาหารจานเดียว</p>
                </div>
                <div class=" text-right">
                    <span class="text-xl">${item.price} x ${item.qty}</span>
                    <p class="text-xl">${item.price * item.qty} บาท</p>
                </div>
              
            </div>
          </div>

          <div class="flex gap-1 rounded-lg">
            <button type="button" 
                    class="btn-decrease w-1/2 text-2xl p-3 bg-gray-300 rounded-lg"
                    data-index="${index}"
                >
              - ลด
            </button>
            <button type="button" 
                    class="btn-delete w-1/2 text-2xl p-3 bg-red-300 rounded-lg"
                    data-index=${index}>
              - ลบ
            </button>
          </div>
        
        </div>
        `;
    });
     btnDecrease();
     btnDelete();
     renderSummary();
     
}

function btnDecrease(){
    const DecreaseBtn = document.querySelectorAll(".btn-decrease");
    DecreaseBtn.forEach((btn) => {
        btn.addEventListener("click", () => {
            const index = btn.dataset.index;

            cart[index].qty -= 1;
            if(cart[index].qty === 0){
                cart.splice(index, 1);
            }
            renderCart();
        });
    });
}

function btnDelete(){
    const DeleteBtn = document.querySelectorAll(".btn-delete");
    DeleteBtn.forEach((btn) =>{
        btn.addEventListener("click", () =>{
            const index = btn.dataset.index;
            cart.splice(index, 1);
            renderCart();

        });  
    });
}

function renderSummary(){
    const totalItemEl = document.querySelector(".total-item");
    const totalQtyEl = document.querySelector(".total-qty");
    const totalPriceEl = document.querySelector(".total-price");
    const subPriceEl = document.querySelector(".sub-price");

    const totalItem = cart.length;

    let totalQty = 0;
    let totalPrice = 0;
    let subPrice = 0;

    cart.forEach((item) =>{
        totalQty += item.qty;
        totalPrice += item.price * item.qty;
        subPrice += item.price * item.qty;
    });

    totalItemEl.innerText = totalItem;
    totalQtyEl.innerText = totalQty;
    totalPriceEl.innerText = `${totalPrice} บาท`;
    subPriceEl.innerText = `${subPrice} บาท`;

}



