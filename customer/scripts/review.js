 document.addEventListener("DOMContentLoaded",e=>{

 const reviewSwiper = new Swiper(".customer-reviews-slider", {
                slidesPerView: 'auto',
                spaceBetween: 20,
                loop: true,
                navigation: {
                    nextEl: ".review-button-next",
                    prevEl: ".review-button-prev",
                },
                pagination: {
                    el: ".review-pagination",
                    clickable: true,
                },
                autoplay: {
                    delay: 3000,
                    disableOnInteraction: false,
                },
            });




            let autoplayPaused = false;
            let autoplayTimeout;

            function stopAutoSlide() {
                if (!autoplayPaused) {
                    autoplayPaused = true;
                    reviewSwiper.autoplay.stop();
                    clearTimeout(autoplayTimeout);
                    autoplayTimeout = setTimeout(() => {
                        reviewSwiper.autoplay.start();
                        autoplayPaused = false;
                    }, 20000); // 20 seconds
                }
            }

            document.querySelector('.review-pagination').addEventListener('click', (e) => {
                if (e.target.classList.contains('swiper-pagination-bullet')) {
                    stopAutoSlide();
                }
            });



(async function getReviews(){
    
const response = await fetch("http://127.0.0.1:3002/getRandomReviews")
const data = await response.json();
const reviews = document.querySelector('#reviewContainer');


 reviews.innerHTML = "" ;

data.foodReview.forEach(review=>{
const profile = `http://127.0.0.1:3002/profile/${encodeURIComponent(
                review.userProfile.slice(8)
              )}`;

const foodPhoto = `http://127.0.0.1:3002/uploads/${encodeURIComponent(
                review.foodlocation.slice(8)
              )}`;
              


       const div = document.createElement('div')
    
div.className = " swiper-slide";


div.innerHTML = `

<div class="review-img">
                                    <img src="${foodPhoto}" />
                                </div>
                                <div class="user-review-profile-img">
                                    <img src="${profile}" alt="Food" />
                                </div>
                                <div class="reviewbox">
                                 <div class="review-author">${review.username}</div>
                                    
                                    <div class="review-text">
                                        <p>${review.review.slice(0,220)}</p>
                                    </div>
                                   <div class="FoodName" style="color:#A01B2C;font-weight: bold; position:absolute; bottom:20px
                                   ">${review.food}</div>
                                </div>
`

reviews.appendChild(div);

})

})();
            
    
 })