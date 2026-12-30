 (async function navLoad() {
      const response = await fetch("navigation.html");
      const data = await response.text();
      const nav = document.querySelector("#navigation");
      nav.innerHTML = data;

      const cart = document.querySelector(".cart");
      if (cart) cart.style.display = "none";

      nav.addEventListener("click", (e) => {
        const target = e.target;

        if (target.closest("a.login")) {
          e.preventDefault();
          window.location.href = "homePage.html";
          return;
        }

        if (target.closest("a.register")) {
          e.preventDefault();
          return;
        }

        if (target.closest(".logout")) {
          e.preventDefault();
          fetch("logout", {
            method: "GET",
            credentials: "include",
          })
            .then(() => window.location.href = "homePage.html")
            .catch((err) => console.error("Logout error:", err));
        }
      });



  async function getCart() {
    const response = await fetch("http://127.0.0.1:3002/getCard", {
      credentials: "include",
    });
  
    const data = await response.json();
   
    const cartList = document.querySelector('.cart-list');
     cartList.innerHTML ="";
     let subTotal = 0;
    data.cartItem.forEach(order=>{
      const div = document.createElement('div')
      div.className = "cart-item";
      div.innerHTML =`
      <span>${order.food.name} (x${order.quantity})</span><span>Rs. ${Number(order.food.price)*Number(order.quantity)}</span>
      `;
    
 const perFood = Number(order.food.price) * Number(order.quantity);
  subTotal = subTotal + perFood;
cartList.appendChild(div);

    })
const priceBox = document.querySelector('.price-box')


if(subTotal){
 priceBox.children[0].textContent = `Sub Totol: Rs ${subTotal}`
priceBox.children[1].textContent = `Delivery Charge: Rs 150`
priceBox.children[2].textContent = `Grand Total: Rs ${subTotal + 150}`
}

   document.getElementById('fullName').value = `${data.userInfo?.firstname} ${data.userInfo?.lastname ? data.userInfo.lastname : ""}`
   document.getElementById('email').value = `${data.userInfo?.email}`
   document.getElementById('phone').value = `${data.userInfo?.phone}`
   document.getElementById('address')



  }

  getCart();














    })();