// // info-popup.js

//     let infoContainerLoaded = false;

//     card.addEventListener('click', async (e) => {
//         // Prevent opening popup when clicking buttons
//         if (
//             e.target.closest('.qty-dec-btn') ||
//             e.target.closest('.qty-inc-btn') ||
//             e.target.closest('.cart-btn')
//         ) return;

//         // Load info container once
//         if (!infoContainerLoaded) {
//             const response = await fetch('info-container.html');
//             const data = await response.text();
//             document.getElementById('infoContainer').innerHTML = data;
//             infoContainerLoaded = true;
//         }

//         const aboutFoodContainer = document.querySelector('.about-food-container');
//         const blurOverlay = document.getElementById('blur-overlay');
//         const closeBtn = document.querySelector('.close-info-btn');

//         // Show popup
//         aboutFoodContainer.style.display = 'flex';
//         blurOverlay.style.display = 'block';
//         document.body.style.overflow = 'hidden';

//         // Close popup
//         closeBtn.onclick = blurOverlay.onclick = () => {
//             aboutFoodContainer.style.display = 'none';
//             blurOverlay.style.display = 'none';
//             document.body.style.overflow = 'auto';
//         };
//     });

