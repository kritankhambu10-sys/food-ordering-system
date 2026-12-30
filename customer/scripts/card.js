document.querySelectorAll(".item-box").forEach(function (box) {
  let inc = box.querySelector(".qty-inc-btn");
  let dec = box.querySelector(".qty-dec-btn");
  let qty = box.querySelector(".qty");
  qty.innerText = 1;
  let number = 0;

  inc.addEventListener("click", () => {
    number = parseInt(qty.innerText);
    number += 1;
    qty.innerText = number;
  });

  dec.addEventListener("click", () => {
    number = parseInt(qty.innerText);
    if (number > 1) {
      number -= 1;
      qty.innerText = number;
    }
  });
});




























document.addEventListener("DOMContentLoaded", (e) => {
(async function hello() {
  try {
 

    const response = await fetch("http://127.0.0.1:3002/getTopFood");
    const result = await response.json();

    const foods = result?.data || [];
    const container = document.querySelector(".topFood");
  

    if (!foods.length) return;

    const oneContent = document.createElement("div");
    oneContent.className = "popular-items";

    const heading = document.createElement("h1");
    heading.innerHTML = `<span class="highlight">Our most popular dishes, ranked</span> by taste, love, and customer ratings.`;
    oneContent.appendChild(heading);

    const cardContainer = document.createElement("div");
    cardContainer.className = "item-card";

    /* ---------- LOAD INFO CONTAINER ONCE ---------- */
    let infoContainerLoaded = false; // ✅ keep only ONE
let i =1;
    for (const item of foods) {
      const food = item.foodId;

      const imagePath = food.location?.replace(/\\/g, "/"); // ✅ FIX

      const card = document.createElement("div");
      card.className = "item-box";
      card.innerHTML = `
        <div class="image-container">
          <img src="http://127.0.0.1:3002/${imagePath}" />
          <div class="badge">#${i++}</div>
        </div>

        <div class="item-shape"></div>
        <div class="item-shape2"></div>
        <div class="stars">★★★★★</div>

        <div class="heading">
          <p class="item-name">${food.name}</p>
          <div class="price-box">
            <span>RS.</span>
            <span>${food.price}</span>
          </div>
        </div>

        <p class="description">${food.description.slice(0, 60)}.......</p>

        <div class="quantity-btn">
          <div style="
            display: flex;
            width:100px;
            margin-right: 50px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
            padding: 1px;
            align-items: center;
            justify-content: center;
          ">
            <button class="qty-dec-btn">-</button>
            <p class="qty">1</p>
            <button class="qty-inc-btn">+</button>
          </div>
          <button class="cart-btn">ADD TO CART</button>
        </div>
      `;

      card.querySelector(".qty-inc-btn").addEventListener("click", (e) => {
        e.preventDefault();
        let quantity = parseInt(card.querySelector(".qty").textContent);
        card.querySelector(".qty").textContent = quantity + 1;
      });

      card.querySelector(".qty-dec-btn").addEventListener("click", (e) => {
        e.preventDefault();
        let quantity = parseInt(card.querySelector(".qty").textContent);
        card.querySelector(".qty").textContent = Math.max(1, quantity - 1);
      });

      card.querySelector(".cart-btn").addEventListener("click", async (e) => {
        e.preventDefault();
        await AddToCard(food, card.querySelector(".qty").textContent);
        card.querySelector(".qty").textContent = 1;
      });

      card.addEventListener("click", async (e) => {
        if (
          e.target.closest(".qty-dec-btn") ||
          e.target.closest(".qty-inc-btn") ||
          e.target.closest(".cart-btn")
        )
          return;

        if (!infoContainerLoaded) {
          const res = await fetch("info-container.html");
          document.getElementById("infoContainer").innerHTML =
            await res.text();
          infoContainerLoaded = true; // ✅ works now
        }

        const aboutFoodContainer = document.querySelector(".about-food-container");

        aboutFoodContainer.querySelector(".food-informations").children[0].textContent =
          food.name;
        aboutFoodContainer.querySelector(".food-informations").children[1].textContent =
          food.description;

        aboutFoodContainer.querySelector(".ingredient-content").children[1].textContent =
          food.ingredients;

        if (food.imageDetail) {
          const newimage = food.imageDetail.replace(/\\/g, "/");
          aboutFoodContainer.querySelector(".info-image-box").children[0].src =
            `http://127.0.0.1:3002/${newimage}`;
        }

        const blurOverlay = document.getElementById("blur-overlay");
        const closeBtn = document.querySelector(".close-info-btn");

        aboutFoodContainer.style.display = "flex";
        blurOverlay.style.display = "block";
        document.body.style.overflow = "hidden";

        closeBtn.onclick = blurOverlay.onclick = () => {
          aboutFoodContainer.style.display = "none";
          blurOverlay.style.display = "none";
          document.body.style.overflow = "auto";
        };
      });

      cardContainer.appendChild(card);
    }

    oneContent.appendChild(cardContainer);
    container.appendChild(oneContent);
  } catch (error) {
    console.error("Fetch error:", error);
  }
})();



  (async function hello() {
    try {
  
      const response = await fetch(
        "http://127.0.0.1:3002/host/getRecommendation"
      );
      const data = await response.json();
      const foodsArray = data.data;
      const container = document.querySelector(".homePage-food-boxs");
      foodsArray.forEach((obj) => {
        
        // const recommendContent = document.createElement('div');
        const oneContent = document.createElement("div");
        oneContent.className = "popular-items";
        const heading = document.createElement("h1");

        heading.innerHTML = `<span class="highlight">${obj.title.slice(
          0,
          30
        )}</span>${obj.title.slice(30, 80)}`;
        oneContent.appendChild(heading);

        const cardContainer = document.createElement("div");
        cardContainer.className = "item-card";

        obj.foods.forEach((food) => {
          const card = document.createElement("div");
          card.className = "item-box";
          card.innerHTML = `
              <div class="image-container">
                <img src="http://127.0.0.1:3002/${food.location}" />
               
              </div>

              <div class="item-shape"></div>
              <div class="item-shape2"></div>
              <div class="stars">★★★★★</div>

              <div class="heading">
                <p class="item-name">${food.name}</p>
                <div class="price-box">
                  <span>RS.</span>
                  <span>${food.price}</span>
                </div>
              </div>

              <p class="description">${food.description.slice(0, 60)}.......</p>

              <div class="quantity-btn">
                <div style="
                  display: flex;
                  width:100%;
               width:100px;
                  margin-right: 50px;
                  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                  padding: 1px;
                  align-items: center;
                   justify-content: center;
                 
                ">
                  <button class="qty-dec-btn">-</button>
                  <p class="qty">1</p>
                  <button class="qty-inc-btn">+</button>
                </div>
                <button class="cart-btn">ADD TO CART</button>
              </div>
`;

          card.querySelector(".qty-inc-btn").addEventListener("click", (e) => {
            e.preventDefault();
            let quantity = card.querySelector(".qty").textContent;
            quantity = parseInt(quantity) + 1;
            card.querySelector(".qty").textContent = quantity;
          });

          card.querySelector(".qty-dec-btn").addEventListener("click", (e) => {
            e.preventDefault();
            let quantity = card.querySelector(".qty").textContent;
            quantity =
              parseInt(quantity) > 1
                ? parseInt(quantity) - 1
                : parseInt(quantity);
            card.querySelector(".qty").textContent = quantity;
          });

          card
            .querySelector(".cart-btn")
            .addEventListener("click", async (e) => {
              e.preventDefault();
              const data = await AddToCard(
                food,
                card.querySelector(".qty").textContent
              );
           
              card.querySelector(".qty").textContent = 1;
            });

          if (card) {
            let infoContainerLoaded = false; // global flag

            card.addEventListener("click", async (e) => {
          

              // Prevent opening popup when clicking buttons
              if (
                e.target.closest(".qty-dec-btn") ||
                e.target.closest(".qty-inc-btn") ||
                e.target.closest(".cart-btn")
              )
                return;

              // Load info container once
              if (!infoContainerLoaded) {
                const response = await fetch("info-container.html");
                const data = await response.text();
                document.getElementById("infoContainer").innerHTML = data;
                infoContainerLoaded = true;
              }

              const aboutFoodContainer = document.querySelector(
                ".about-food-container"
              );

              const foodInfo =
                aboutFoodContainer.querySelector(".food-informations");
              foodInfo.children[0].textContent = food.name;
              foodInfo.children[1].textContent = food.description;
              const ingredient = aboutFoodContainer.querySelector(
                ".ingredient-content"
              );
              ingredient.children[1].textContent = food.ingredients;

              const foodImage =
                aboutFoodContainer.querySelector(".info-image-box");

              if (food.imageDetail) {
                const image = food.imageDetail;
                const newimage = image.replace(/\\/g, "/");
               
                foodImage.children[0].src = `http://127.0.0.1:3002/${newimage}`;
              }

              const blurOverlay = document.getElementById("blur-overlay");
              const closeBtn = document.querySelector(".close-info-btn");

              // Show popup
              aboutFoodContainer.style.display = "flex";
              blurOverlay.style.display = "block";
              document.body.style.overflow = "hidden";

              // Close popup
              closeBtn.onclick = blurOverlay.onclick = () => {
                aboutFoodContainer.style.display = "none";
                blurOverlay.style.display = "none";
                document.body.style.overflow = "auto";
              };
            });
          }

          cardContainer.appendChild(card);
        });

        oneContent.appendChild(cardContainer);
        container.appendChild(oneContent);
      });
    } catch (error) {
      console.error("Fetch error:", error);
    }
  })();

  async function AddToCard(food, quantity) {
    const response = await fetch("http://127.0.0.1:3002/getLoginInfo", {
      credentials: "include",
    });
    const data = await response.json();
    if (data.isLoggedIn) {
      const response = await fetch("http://127.0.0.1:3002/addToCard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: food._id, qty: quantity }),
        credentials: "include",
      });
      const responseMsg = await response.json();
      if (responseMsg) {
        getCard();
      }
    } else {
      window.location.href =
        "http://127.0.0.1:5200/customer/template/homePage.html";
    }
  }

  //   async function getCard() {
  //     const response = await fetch("http://127.0.0.1:3002/getCard", {
  //       credentials: "include",
  //     });
  //     const data = await response.json();
  //     const bag = document.querySelector("#bag-items");
  //     const bagUl = bag.querySelector("ul");
  //      bagUl.innerHTML = "";
  //     data.cartItem.forEach((obj) => {

  // const food = obj.food;
  // const li = document.createElement("li");
  // li.className = "bag-item-qty";

  // li.innerHTML = `
  //   <span class="quantity">X${obj.quantity}</span>

  // <div class="foodName"">
  //   <h4  style="font-size: 14px; color:#A01B2C" >${food.subCategory}:</h4>
  //   <p style="font-size: 12px"> ${food.name}</p>
  //   </div>

  //   <span class="price" >Rs.${food.price}</span>

  //   <button class="delete-cart-btn" >X</button>

  // `;

  // li.querySelector('.delete-cart-btn').addEventListener('click',async(e)=>{
  //         const response = await fetch("http://127.0.0.1:3002/deleteCart", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({id:obj._id}),
  //         credentials: "include",
  //       });

  //         getCard();
  // })
  //       bagUl.appendChild(li);
  //     });
  // const qtyEl = document.querySelector('.qty-num');

  // if (qtyEl) {
  //   qtyEl.textContent = data.orderNumber;

  //   if (data.orderNumber === 0 || data.orderNumber === "0") {
  //     qtyEl.style.display = "none";
  //   } else {
  //     qtyEl.style.display = "flex"; // show again if > 0
  //   }
  // }

  //   };

  //  getCard()
});
