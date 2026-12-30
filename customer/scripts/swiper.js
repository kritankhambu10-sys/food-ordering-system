

(async function loadHomeOption() {
  const response = await fetch("http://127.0.0.1:3002/menuCat", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });
  const data = await response.json();

  data.allCat.forEach((category) => {
    const optionContainer = document.querySelector("#optionContainer");
    const option = document.createElement("div");
    option.classList.add("card", "swiper-slide");

    const image = category.optionImage;
    const newImage = image.replace(/\\/g, "/");
    option.innerHTML = `<div class="image-box">
                        <img src="http://127.0.0.1:3002/${newImage}" alt="vegetarian" />
                    </div>
                    <div class="food-name"><h3>${category.mainCategory}</h3></div>`;

  option.addEventListener("click", (e) => {
    console.log("hello",category.mainCategory,category.subCategory[0]);
  
  window.location.href =   `http://127.0.0.1:5200/customer/template/menu.html?mainCat=${category.mainCategory}&food=${category.subCategory[0]}`;
  });
                    
    optionContainer.appendChild(option);
    
  });
})();




document.addEventListener('DOMContentLoaded',e=>{
  var swiper = new Swiper(".slide-container", {
  slidesPerView: "4",
  spaceBetween: 20,
  loop: true, // now safe because card width is fixed!
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// const buttons = document.querySelectorAll(".card");

// const images = document.querySelectorAll(".card img");
// // On hover, highlight hovered card and gray out others
// buttons.forEach((button) => {
//   button.addEventListener("mouseover", function () {
//     buttons.forEach((b, i) => {
//       // inner forEach has index 'i'
//       if (b !== button) {
//         b.style.backgroundColor = "rgba(62, 62, 62, 1)";
//         b.style.border = "5px solid #c42a3fff";
//         images[i].style.filter = "brightness(50%)";
//       } else {
//         b.style.backgroundColor = "rgba(27, 27, 27, 1)";
//         b.style.border = "8px solid #A01B2C";
//         images[i].style.filter = "brightness(100%)";
//       }
//     });
//   });

//   button.addEventListener("mouseout", () => {
//     buttons.forEach((b, i) => {
//       b.style.backgroundColor = "rgb(41, 41, 41)";
//       b.style.border = "5px solid #A01B2C";
//       images[i].style.filter = "brightness(100%)";
//     });
//   });
// });

// const swipeNext = document.querySelector(".swiper-button-next");
// const swipePrev = document.querySelector(".swiper-button-prev");

// swipeNext.addEventListener("mouseover", function () {
//   buttons.forEach((b, i) => {
//     b.style.backgroundColor = "rgba(62, 62, 62, 1)"; // Gray all cards
//     b.style.border = "5px solid #A01B2C";
//     images[i].style.filter = "brightness(50%)"; // Dim images
//   });
// });

// swipeNext.addEventListener("mouseout", function () {
//   buttons.forEach((b, i) => {
//     b.style.backgroundColor = "rgb(41, 41, 41)"; // Reset background
//     b.style.border = "5px solid #A01B2C";
//     images[i].style.filter = "brightness(100%)"; // Reset image brightness
//   });
// });

// swipePrev.addEventListener("mouseover", function () {
//   buttons.forEach((b, i) => {
//     b.style.backgroundColor = "rgba(62, 62, 62, 1)";
//     b.style.border = "5px solid #A01B2C";
//     images[i].style.filter = "brightness(50%)";
//   });
// });

// swipePrev.addEventListener("mouseout", function () {
//   buttons.forEach((b, i) => {
//     b.style.backgroundColor = "rgb(41, 41, 41)";
//     b.style.border = "5px solid #A01B2C";
//     images[i].style.filter = "brightness(100%)";
//   });
// });
})
//   next.addEventListener("mouseout", function () {
//     buttons.forEach(b => {
//       b.style.backgroundColor = "";       // Reset to default
//       b.style.border = "";                // Reset to default
//     });
//   });
// });
