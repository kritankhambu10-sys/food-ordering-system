
    async function openADD() {
    const response = await fetch('addFood.html');
    const data = await response.text();
    document.querySelector('#addFoodContainer').innerHTML = data;




    const openBtn = document.querySelector(".add-btn");
    const closeBtn = document.getElementById("closeFormBtn");
    const overlay = document.getElementById("overlay");
    const  container = document.querySelector(".add-food-container")

    // Open form
    openBtn.addEventListener("click", () => {
      overlay.style.display = "flex";
      container.style.display = "flex";

    });

    // Close form
    closeBtn.addEventListener("click", () => {
      overlay.style.display = "none";
    });

const addFood = document.getElementById('addFoodForm');


addFood.addEventListener('submit', async(e) => {
    e.preventDefault(); // Prevent page reload
try{


    const obj = new FormData(addFood);
    fetch('http://127.0.0.1:3002/host/addFood',{
      method:'POST',
      body: obj,
      credentials:'include'
    }
      
    )
}catch(err){
  console.log("error while adding food", err)
}
});


  }

openADD();