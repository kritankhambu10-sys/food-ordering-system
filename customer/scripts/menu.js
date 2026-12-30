const footer = document.querySelector(".footer");
const menuHead = document.querySelector(".menuHead");
const menuContainer = document.querySelector(".menu-container");
const myBag = document.querySelector(".my-bag");

window.addEventListener("scroll", () => {
  const footerRect = footer.getBoundingClientRect();
  const headerHeight = menuContainer.offsetHeight; // fixed header height

  // When top of thumbItems is less than headerHeight from top viewport (meaning thumbItems is under fixed elements)
  if (footerRect.top < headerHeight) {
    menuHead.classList.add("shift-up");
    menuContainer.classList.add("shift-up");
    myBag.classList.add("shift-up");
  } else {
    menuHead.classList.remove("shift-up");
    menuContainer.classList.remove("shift-up");
    myBag.classList.remove("shift-up");
  }
});

// NAVIGATION LOAD
async function navLoad() {
  const response = await fetch("navigation.html");
  const data = await response.text();
  const nav = document.querySelector("#navigation");
  nav.innerHTML = data;

  const cart = document.querySelector(".cart");
  if (cart) cart.style.display = "none";

  document.querySelector('#notification-btn').style.display = 'none';


  nav.addEventListener("click", (e) => {
    const target = e.target;

    if (target.closest("a.login")) {
      e.preventDefault();
      window.location.href =
        "http://127.0.0.1:5200/customer/template/homePage.html";
      return;
    }

    if (target.closest("a.register")) {
      e.preventDefault();
      console.log("Show register modal here...");
      return;
    }

    if (target.closest(".logout")) {
      e.preventDefault();
      fetch("http://127.0.0.1:3002/logout", {
        method: "GET",
        credentials: "include",
      })
        .then((res) => res.json())
        .then(() => {
          window.location.href =
            "http://127.0.0.1:5200/customer/template/homePage.html";
        })
        .catch((err) => console.error("Logout error:", err));
      return;
    }
  });





}

document.addEventListener("DOMContentLoaded", async () => {
  await navLoad();

  const select = document.getElementById("food-option");
  const subList = document.getElementById("sub-categories");

  // FETCH MAIN CATEGORIES
  const response = await fetch("http://127.0.0.1:3002/menuCat", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });
  const data = await response.json();
  const mainCategories = data.mainCategory;
  const subCategory = data.subCategory;

  // INITIAL LOAD
  const urlParams = new URLSearchParams(window.location.search);
  const selectedCat = urlParams.get("mainCat") || mainCategories[0];
  const selectedFood = urlParams.get("food") || subCategory[0];

  getFood(selectedCat, selectedFood);
  postImg(selectedCat);

  // Populate dropdown
  mainCategories.forEach((mainCat) => {
    const option = document.createElement("option");
    option.value = mainCat;
    option.textContent = mainCat;
    select.appendChild(option);
  });

  select.value = selectedCat;

  // Fetch and populate subcategories
  async function populateSubCategories(mainCat) {
    const subResponse = await fetch(
      `http://127.0.0.1:3002/getSub?mainCat=${encodeURIComponent(mainCat)}`
    );
    const subData = await subResponse.json();

    subList.innerHTML = "";
    subData.subCategory.forEach((option, index) => {
      const li = document.createElement("li");
      li.textContent = option;
      li.className = "sub-options";

      if (index === 0) li.style.background = "#e0e0e0";

      li.addEventListener("click", () => {
        document.querySelectorAll(".sub-options").forEach((item) => {
          item.style.background = "";
        });
        li.style.background = "#e0e0e0";
        getFood(mainCat, option);
      });

      subList.appendChild(li);
    });

    return subData;
  }

  await populateSubCategories(selectedCat);

  // Handle dropdown change
  select.addEventListener("change", async (e) => {
    const mainCat = e.target.value;
    window.history.replaceState(
      {},
      "My Awesome Page",
      `?mainCat=${encodeURIComponent(mainCat)}`
    );

    const subData = await populateSubCategories(mainCat);
    postImg(subData.category.mainCategory);
    getFood(mainCat, subData.subCategory[0]);
  });

  // GET FOOD FUNCTION
  async function getFood(mainCat, food) {
    window.history.replaceState(
      {},
      "My Awesome Page",
      `?mainCat=${encodeURIComponent(mainCat)}&food=${encodeURIComponent(food)}`
    );

    const subResponse = await fetch(
      `http://127.0.0.1:3002/getFood?mainCat=${encodeURIComponent(
        mainCat
      )}&food=${encodeURIComponent(food)}`
    );

    const data = await subResponse.json();
    const allFood = data.allFood;
    const newCard = document.getElementById("menu-card");
    newCard.innerHTML = "";

    allFood.forEach((food) => {
      const card = document.createElement("div");
      card.className = "item-box card";
      card.innerHTML = `
              <div class="image-container">
                <img src="http://127.0.0.1:3002/${food.location}" />
                <div class="badge">#1</div>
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
                  gap: 30px;
                  margin-right: 50px;
                  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                  padding: 1px;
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
          parseInt(quantity) > 1 ? parseInt(quantity) - 1 : parseInt(quantity);
        card.querySelector(".qty").textContent = quantity;
      });

      card.querySelector(".cart-btn").addEventListener("click", async (e) => {
        e.preventDefault();
        await AddToCard(food, card.querySelector(".qty").textContent);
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

          // get LoginInfo

          const foodInfo =
            aboutFoodContainer.querySelector(".food-informations");
          foodInfo.children[0].textContent = food.name;
          foodInfo.children[1].textContent = food.description;
          const ingredient = aboutFoodContainer.querySelector(
            ".ingredient-content"
          );
          ingredient.children[1].textContent = food.ingredients;

          const foodImage = aboutFoodContainer.querySelector(".info-image-box");
          if (food.imageDetail) {
            const image = food.imageDetail;
            const newimage = image.replace(/\\/g, "/");
            console.log(newimage);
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

          const UserReview = document.querySelector("form");

          async function loadReview() {
            const reviewBox = document.querySelector(".message-box"); // selects the element with class 'message-box'
            // selects the first <form> element

            const getreview = await fetch(
              `http://127.0.0.1:3002/getReview?id=${encodeURIComponent(
                food._id
              )}`,
              {
                method: "GET",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
              }
            );

            const data = await getreview.json();

            const reviewContainer = document.querySelector(
              ".people-review-container"
            );
            reviewContainer.innerHTML = "";
            data.foodReviews.forEach((review) => {
              const image = review.user.profile;

              const imgUrl = `http://127.0.0.1:3002/profile/${encodeURIComponent(
                image.slice(8)
              )}`;
console.log(imgUrl)
              const container = document.createElement("div");
              container.className = "peoples-review";
              container.innerHTML = `
             <div class="review-header">
               <img src="http://127.0.0.1:3002/profile/${encodeURIComponent(
                 image.slice(8)
               )}" alt="${review.user.firstname}" class="profile-pic">
                <h6>${review.user.firstname} ${review.user.lastname}</h6>
                </div>
               <p>${review.review}</p> 
              <button id="delete-cmt">Delete</button>
               `;

               //delete permission
                if(data.userId !== review.user._id){
              container.querySelector("button").style.display ="none"
                }

              container
                .querySelector("button")
                .addEventListener("click", async(e) => {
                  console.log(food._id)
             const reviewId = review._id;
             const foodId = food._id;
             
            const res = await fetch("http://127.0.0.1:3002/deleteReview", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({reviewId,foodId}),
              credentials: "include", // VERY IMPORTANT
              
            });

            if(res){
                loadReview();
            }
                });

              reviewContainer.appendChild(container);
            });
          }
          loadReview();

          //post review
          UserReview.addEventListener("submit", async (e) => {
            e.preventDefault(); // prevents the form from submitting and refreshing the page
            let obj = Object.fromEntries(new FormData(e.target).entries());
            obj["id"] = food._id;

            const res = await fetch("http://127.0.0.1:3002/addReview", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(obj),
              credentials: "include", // VERY IMPORTANT
            });
            loadReview();
            e.target.children[0].value = "";
          });
        });

        newCard.appendChild(card);
      }
    });
  }

  // POST IMAGE FUNCTION
  async function postImg(mainCat) {
    const res = await fetch(
      `http://127.0.0.1:3002/getSub?mainCat=${encodeURIComponent(mainCat)}`
    );
    const data = await res.json();
    const image = data.category.backgroundImage;

    if (!image) return;

    const categoryImg = document.createElement("img");
    const cleanedImage = image.replace(/\\/g, "/");
    categoryImg.src = `http://127.0.0.1:3002/${cleanedImage}`;

    const container = document.getElementById("CategoryImg");
    container.innerHTML = "";
    container.appendChild(categoryImg);
  }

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

  async function getCard() {
    const response = await fetch("http://127.0.0.1:3002/getCard", {
      credentials: "include",
    });
    const data = await response.json();
    const bag = document.querySelector(".bag-items");
    const bagUl = bag.querySelector("ul");
    bagUl.innerHTML = "";
    data.cartItem.forEach((obj) => {
      const food = obj.food;
      const li = document.createElement("li");
      li.className = "bag-item-qty";

      li.innerHTML = `
 <span class="quantity">X${obj.quantity}</span>
      <div class="item-type">
        <h4>${food.subCategory}:</h4>
        <p>${food.name}</p>
      </div>
      <span class="price">Rs.${food.price}</span>
      <button class="delete-cart-btn">X</button>
`;
      li.querySelector(".delete-cart-btn").addEventListener(
        "click",
        async (e) => {
          const response = await fetch("http://127.0.0.1:3002/deleteCart", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: obj._id }),
            credentials: "include",
          });

          getCard();
        }
      );
      bagUl.appendChild(li);
    });
  }

  getCard();

  // fetch
});

// or 'inline-block' depending on layout


