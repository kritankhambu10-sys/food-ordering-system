document.addEventListener("DOMContentLoaded", async () => {
  const response = await fetch("navigation.html"); // ✅ not 'template/navigation.html'
  const data = await response.text();
  document.getElementById("nav-bar").innerHTML = data;

  async function loadLogin() {
    const response = await fetch("login.html");
    const data = await response.text();
    document.querySelector("#loginPage").innerHTML = data;

    const loginBtn = document.querySelector(".nav-right a:nth-child(1)");
    const loginContainer = document.querySelector(".login-container");

    const close = document.querySelector(".close-login-btn");
    loginContainer.style.display = "none";
    const blurOverlay = document.getElementById("blur-overlay");

    loginBtn.addEventListener("click", (event) => {
      if (event.target.classList.contains("login")) {
        loginContainer.style.display = "flex";
        blurOverlay.style.display = "block";
        document.body.style.overflow = "hidden";
      }
    });

    close.addEventListener("click", (event) => {
      loginContainer.style.display = "none";
      blurOverlay.style.display = "none";
      document.body.style.overflow = "auto";
    });

    if (blurOverlay) {
      blurOverlay.addEventListener("click", () => {
        loginContainer.style.display = "none";
        blurOverlay.style.display = "none";
        document.body.style.overflow = "auto";
      });
    }

    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", async (g) => {
      g.preventDefault();
      let obj = Object.fromEntries(new FormData(loginForm).entries());
      const res = await fetch("http://127.0.0.1:3002/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj),
        credentials: "include", // VERY IMPORTANT
      });

      const data = await res.json();
      if (data.error) {
        const name = document.getElementById(`error-${data.error.path}`);
        document
          .querySelectorAll(".error-message")
          .forEach((el) => (el.innerText = ""));
        name.innerText = data.error.msg;
      } else {
        const status = data;
        if (data) {
          window.location.href =
            "http://127.0.0.1:5200/customer/template/homePage.html";
        }
      }
    });
  }
  loadLogin();

  //Register
  async function loadRegister() {
    const response = await fetch("register.html");
    const html = await response.text();
    document.querySelector("#registerPage").innerHTML = html;

    const registerContainer = document.querySelector(".register-container");
    const registerBtn = document.querySelector(".nav-right .register");
    const closeBtn = document.querySelector(".close-register-btn");
    const blurOverlay = document.getElementById("blur-overlay");
    const loginContainer = document.querySelector(".login-container");
    const registerForm = document.getElementById("registerForm");

    registerContainer.style.display = "none";

    registerBtn.addEventListener("click", (e) => {
      e.preventDefault();
      registerContainer.style.display = "flex";
      blurOverlay.style.display = "block";
      document.body.style.overflow = "hidden";
    });

    closeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      registerContainer.style.display = "none";
      blurOverlay.style.display = "none";
      document.body.style.overflow = "auto";
    });

    blurOverlay.addEventListener("click", (e) => {
      e.preventDefault();
      registerContainer.style.display = "none";
      blurOverlay.style.display = "none";
      document.body.style.overflow = "auto";
    });

    registerForm.addEventListener("submit", (g) => {
      g.preventDefault();

      const formData = new FormData(registerForm);

      fetch("http://127.0.0.1:3002/register", {
        method: "POST",
        body: formData,
        credentials: "include",
      })
        .then((res) => res.json())
        .then((res) => {
          document
            .querySelectorAll(".error-message")
            .forEach((el) => (el.innerText = ""));

          if (res.errors) {
            res.errors.forEach((err) => {
              console.log(err.path);
              const msg = err.msg;
              console.log(msg);
              const field = err.path;
              const errorElement = document.getElementById(`error-${field}`);
              if (errorElement) {
                errorElement.innerText = msg;
              }
            });

            return;
          }

          // SUCCESS
          registerContainer.style.display = "none";
          blurOverlay.style.display = "none";
          document.body.style.overflow = "auto";

          if (loginContainer) {
            loginContainer.style.display = "flex";
            blurOverlay.style.display = "block";
            document.body.style.overflow = "hidden";
          }

          console.log("REGISTER SUCCESS:", res);
        })
        .catch((err) => {
          console.log("Error sending register data:", err);
        });
    });
  }

  loadRegister();

  const notificationBtn = document.querySelector("#notification-btn");
  const notificationBox = document.querySelector("#notificationBox");
  const notificationNum = document.querySelector(".notification-num");

  const add = document.querySelector(".nav-center a:nth-child(2)");
  add.addEventListener("click", (e) => {
    e.preventDefault(); // prevent default link jump
    document.getElementById("journey").scrollIntoView({ behavior: "smooth" });
  });

  if (!notificationBtn || !notificationBox || !notificationNum) {
    console.error("Notification elements not found!");
    return;
  }

  // Load notifications
  async function loadNotification() {
    try {
      const response = await fetch("http://127.0.0.1:3002/getNotification", {
        credentials: "include",
      });
      const data = await response.json();

      // Clear previous notifications
      notificationBox.innerHTML = "";

      data.notification.forEach((notification) => {
        const div = document.createElement("div");
        div.className = "notification-item";
        div.innerHTML = `
                    ${notification.msg}
                    <button>Rate</button>
                    <span class="time">${notification.dateTime}</span>`;
        notificationBox.appendChild(div);
        const ratingBtn = div.querySelector("button");
        if (!notification.ratingItems.length > 0) {
          ratingBtn.style.display = "none";
        }

        //open and close rating container
        const blurOverlay = document.getElementById("blur-overlay");
        const ratingContainer = document.querySelector(".rating-container");

        ratingBtn.addEventListener("click", (e) => {
          console.log(notification.ratingItems);
          ratingContainer.style.display = "flex";
          notificationBox.style.display = "none";
          blurOverlay.style.display = "block";

          passRatingInfo(notification.ratingItems,notification._id);
        });

        blurOverlay.addEventListener("click", (e) => {
          e.preventDefault();
          ratingContainer.style.display = "none";
          blurOverlay.style.display = "none";
          document.body.style.overflow = "auto";
        });
      });

      notificationNum.textContent = data.unread;
      notificationNum.style.display = data.unread == 0 ? "none" : "block";
    } catch (err) {
      console.log("Error while updating notifications:", err);
    }
  }

  await loadNotification();

  notificationBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    notificationBox.style.display =
      notificationBox.style.display === "flex" ? "none" : "flex";

    try {
      const res = await fetch("http://127.0.0.1:3002/notificationRead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: "read" }),
        credentials: "include",
      });
      const data = await res.json();

      await loadNotification(); // reload notifications after marking read
    } catch (err) {
      console.log("Error while pressing notification:", err);
    }
  });

function passRatingInfo(data,notificationId) {
  const ratingList = document.querySelector('.rating-list');
  ratingList.innerHTML = ''; // clear previous items

  data.forEach(item => {
    const div = document.createElement('div');
    div.className = "rate-item"; // match CSS

    const regex = /\\/g;
    const image = "http://127.0.0.1:3002/" + item.location.replace(regex,'/');
    console.log(image);

    div.innerHTML = `
      <div class="item_info">
        <img src="${image}" alt="Food Image">
        <h5>${item.name}</h5>
      </div>
      <div class="rating-section">
        <div class="stars">
          <span data-value="1">☆</span>
          <span data-value="2">☆</span>
          <span data-value="3">☆</span>
          <span data-value="4">☆</span>
          <span data-value="5">☆</span>
        </div>
        <button class="submitRating">Submit</button>
      </div>
    `;

    const stars = div.querySelectorAll('.stars span');
    const submitBtn = div.querySelector('.submitRating');
    let selectedRating = 0;

    // Star hover & click events
    stars.forEach(star => {
      star.addEventListener('mouseover', () => highlightStars(stars, star.dataset.value));
      star.addEventListener('click', () => {
        selectedRating = star.dataset.value;
        highlightStars(stars, selectedRating);
      });
      star.addEventListener('mouseout', () => highlightStars(stars, selectedRating));
    });

    // Submit button
    submitBtn.addEventListener('click', async() => {
      if(selectedRating > 0){

        const response = await fetch("http://127.0.0.1:3002/myRateing",{
          method:"POST",
          headers: { "Content-Type": "application/json" },
          body:JSON.stringify({selectedRating, food:item._id,notificationId}),
          credentials:"include"
        })
        const data = await response.json();
        console.log(data)
        passRatingInfo(data.remainingItem, data.notificationId);

      } else {
        alert("Please select a rating first!");
      }
    });

    // Highlight function
    function highlightStars(stars, rating) {
      stars.forEach(star => {
        star.classList.toggle('selected', star.dataset.value <= rating);
      });
    }

    ratingList.appendChild(div);
  });
}




  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (
      !e.target.closest("#notificationBox") &&
      !e.target.closest("#notification-btn")
    ) {
      notificationBox.style.display = "none";
    }
  });


  //myBag load

  async function myBagLoad() {
    const response = await fetch("myBag.html");
    const data = await response.text();
    document.querySelector("#cart").innerHTML = data;

    const openBagBtn = document.querySelector(".cart a:nth-child(1) ");
    const closeBagBtn = document.getElementById("close-cart");
    const myBag = document.querySelector(".my-bag");

    openBagBtn.addEventListener("click", () => {
      myBag.classList.toggle("show");
      closeBagBtn.style.display = "flex";
    });

    closeBagBtn.addEventListener("click", () => {
      myBag.classList.remove("show");
      openBagBtn.style.display = "inline-block";
      closeBagBtn.style.display = "none";
    });
  }
  myBagLoad();

  const logoutBtn = document.querySelector(".logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();

      fetch("http://127.0.0.1:3002/logout", {
        method: "GET",
        credentials: "include",
      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data);
          window.location.href =
            "http://127.0.0.1:5200/customer/template/homePage.html";
        })
        .catch((err) => console.error("Logout error:", err));
    });
  }

  (async function loadLogin() {
    const response = await fetch("login.html");
    const data = await response.text();
    document.querySelector("#loginPage").innerHTML = data;

    const loginBtn = document.querySelector(".nav-right a:nth-child(1)");
    const loginContainer = document.querySelector(".login-container");

    const close = document.querySelector(".close-login-btn");
    loginContainer.style.display = "none";
    const blurOverlay = document.getElementById("blur-overlay");

    loginBtn.addEventListener("click", (event) => {
      if (event.target.classList.contains("login")) {
        loginContainer.style.display = "flex";
        blurOverlay.style.display = "block";
        document.body.style.overflow = "hidden";
      }
    });

    close.addEventListener("click", (event) => {
      loginContainer.style.display = "none";
      blurOverlay.style.display = "none";
      document.body.style.overflow = "auto";
    });

    if (blurOverlay) {
      blurOverlay.addEventListener("click", () => {
        loginContainer.style.display = "none";
        blurOverlay.style.display = "none";
        document.body.style.overflow = "auto";
      });
    }

    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", async (g) => {
      g.preventDefault();
      let obj = Object.fromEntries(new FormData(loginForm).entries());
      const res = await fetch("http://127.0.0.1:3002/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj),
        credentials: "include", // VERY IMPORTANT
      });

      const data = await res.json();
      if (data.error) {
        const name = document.getElementById(`error-${data.error.path}`);
        document
          .querySelectorAll(".error-message")
          .forEach((el) => (el.innerText = ""));
        name.innerText = data.error.msg;
      } else {
        const status = data;
        if (data) {
          window.location.href =
            "http://127.0.0.1:5200/customer/template/homePage.html";
        }
      }
    });
  })();

  async function getCard() {
    const response = await fetch("http://127.0.0.1:3002/getCard", {
      credentials: "include",
    });
    const data = await response.json();
    const bag = document.querySelector("#bag-items");
    const bagUl = bag.querySelector("ul");
    bagUl.innerHTML = "";
    data.cartItem.forEach((obj) => {
      const food = obj.food;
      const li = document.createElement("li");
      li.className = "bag-item-qty";

      li.innerHTML = `
  <span class="quantity">X${obj.quantity}</span>

<div class="foodName"">
  <h4  style="font-size: 14px; color:#A01B2C" >${food.subCategory}:</h4>
  <p style="font-size: 12px"> ${food.name}</p>
  </div>
 
  <span class="price" >Rs.${food.price}</span>
  
  <button class="delete-cart-btn" >X</button>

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
    const qtyEl = document.querySelector(".qty-num");

    if (qtyEl) {
      qtyEl.textContent = data.orderNumber;

      if (data.orderNumber === 0 || data.orderNumber === "0") {
        qtyEl.style.display = "none";
      } else {
        qtyEl.style.display = "flex"; // show again if > 0
      }
    }
  }

  getCard();
});
