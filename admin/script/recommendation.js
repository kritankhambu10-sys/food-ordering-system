class getOptions {
  constructor() {}

  async getMainCat() {
    try {
      const response = await fetch(
        "http://127.0.0.1:3002/host/getMainCategory"
      ); // fixed typo
      const data = await response.json(); // await is correct here
      const items = document.querySelectorAll(".itemForm");
      items.forEach((item, index) => {
        const mainCategory = item.children[0];
        data.mainOptions.forEach((option) => {
          const category = document.createElement("option");
          category.value = option;
          category.textContent = option;
          mainCategory.appendChild(category);
        });
        mainCategory.addEventListener("change", (e) => {
          e.preventDefault();
          this.getSubCat(mainCategory.value, index);
        });
      });
    } catch (error) {
      console.log("Error fetching main categories:", error);
    }
  }

  async getSubCat(mainCategory, selectNum) {
    try {
      const response = await fetch(
        `http://127.0.0.1:3002/host/getSubCategory?mainCat=${encodeURIComponent(
          mainCategory
        )}`
      );
      const data = await response.json();
      const items = document.querySelectorAll(".itemForm");
      items.forEach((item, index) => {
        const subCategory = item.children[1];
        if (index === selectNum) {
          subCategory.innerHTML ="";
          data.subCategory.forEach((option) => {
            const category = document.createElement("option");
            category.value = option;
            category.textContent = option;
            subCategory.appendChild(category);
          });
          subCategory.addEventListener("change", (e) => {
            e.preventDefault();
            this.getFoods(mainCategory, subCategory.value, index);
          });
        }
      });
    } catch (err) {
      console.log("error while geting sub category", err);
    }
  }

  async getFoods(mainCategory, subCategory, selectNum) {
    try {
      const response = await fetch(
        `http://127.0.0.1:3002/host/getFood?mainCat=${encodeURIComponent(
          mainCategory
        )}&food=${encodeURIComponent(subCategory)}`
      );
      const data = await response.json();
      const items = document.querySelectorAll(".itemForm");
      items.forEach((item, index) => {
       
        if (index === selectNum) {
           const foods = item.children[2];
           foods.innerHTML = "";
          data.allFood.forEach((option) => {
            const category = document.createElement("option");
            category.value = option.name;
            category.textContent = option.name;
            foods.appendChild(category);
          });
        }
      });
    } catch (err) {
      console.log("error while geting sub category", err);
    }
  }
}

const first = new getOptions();
first.getMainCat();



document.addEventListener("DOMContentLoaded", (e) => {
  let title;
  let hiddenInput = document.querySelector('#titleInput').children[1].value;
  let firstFood;
  let secondFood;
  let thirdFood;
  let fourthFood;
  

  document.getElementById("titleInput").addEventListener("submit", (e) => {
    e.preventDefault();

      const btn = e.target.querySelector("button");
  if (btn.innerText === "Add Title") {
    const obj = Object.fromEntries(new FormData(e.target).entries());
    title = obj;
    e.target.querySelector('input').disabled = true;
    btn.innerText = "Edit Title"; // ✅ fixed 'butotn'
    btn.style.backgroundColor = "#c64859";
    
    
  }
  else{
    btn.innerText = "Add Title";
     e.target.querySelector('input').disabled = false;
     btn.style.backgroundColor = "#A01B2C";
  }

  });

  document.getElementById("firstFood").addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = e.target.querySelector("button");
    const selects = e.target.querySelectorAll('select')
    if (btn.innerText === "Add") {
      const obj = Object.fromEntries(new FormData(e.target).entries());
      firstFood = obj;
      btn.innerText = "Edit"; // ✅ fixed 'butotn'
       btn.style.backgroundColor = "#c64859";
      selects.forEach(select => select.disabled = true);
    } else {
      btn.innerText = "Add";
      btn.style.backgroundColor = "#A01B2C";
      selects.forEach(select => select.disabled = false);
    }
  });

  document.getElementById("secondFood").addEventListener("submit", (e) => {
    e.preventDefault();

    const btn = e.target.querySelector("button");
    const selects = e.target.querySelectorAll('select')
    if (btn.innerText === "Add") {
      const obj = Object.fromEntries(new FormData(e.target).entries());
      secondFood = obj;
      btn.innerText = "Edit"; // ✅ fixed 'butotn'
       btn.style.backgroundColor = "#c64859";
      selects.forEach(select => select.disabled = true);
    } else {
      btn.innerText = "Add";
      btn.style.backgroundColor = "#A01B2C";
      selects.forEach(select => select.disabled = false);
    }
  });

  document.getElementById("thirdFood").addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = e.target.querySelector("button");
    const selects = e.target.querySelectorAll('select')
    if (btn.innerText === "Add") {
      const obj = Object.fromEntries(new FormData(e.target).entries());
      thirdFood = obj;
      btn.innerText = "Edit"; // ✅ fixed 'butotn'
       btn.style.backgroundColor = "#c64859";
      selects.forEach(select => select.disabled = true);
    } else {
      btn.innerText = "Add";
      btn.style.backgroundColor = "#A01B2C";
      selects.forEach(select => select.disabled = false);
    }
  });
  document.getElementById("fourthFood").addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = e.target.querySelector("button");
    const selects = e.target.querySelectorAll('select')
    if (btn.innerText === "Add") {
      const obj = Object.fromEntries(new FormData(e.target).entries());
      fourthFood = obj;
      btn.innerText = "Edit"; // ✅ fixed 'butotn'
       btn.style.backgroundColor = "#c64859";
      selects.forEach(select => select.disabled = true);
    } else {
      btn.innerText = "Add";
      btn.style.backgroundColor = "#A01B2C";
      selects.forEach(select => select.disabled = false);
    }
  });

  document.getElementById("doneBtn").addEventListener("click", async(e) => {
 
    // if (title && firstFood && secondFood && thirdFood && fourthFood) {
      const arr = [title, firstFood, secondFood, thirdFood, fourthFood,document.querySelector('#titleInput').children[1].value];
      console.log("dddd",title)
      console.log("FINAL ARRAY:", arr);
 const data = await fetch(" http://127.0.0.1:3002/host/addRecommendation",{
method:'POST',
headers:{"Content-Type":"application/json"},
body: JSON.stringify({arr}),
credentials: "include",
 })
 if(data){
   window.location.href ="http://127.0.0.1:5200/admin/template/recommendation.html";
 }

  });






(async function getRecommendation() {
    const response = await fetch("http://127.0.0.1:3002/host/getRecommendation");
    const data = await response.json();
    
  
    data.data.forEach((item,index)=>{
      console.log(index)
      const tr = document.createElement('tr')
      tr.innerHTML = `        <td>${index+1}</td>
        <td>${item.title}</td>
        <td>
          <button class="edit-btn">Edit</button>
          <button class="delete-btn">Delete</button>
        </td>`

    // ✅ NOW THIS WILL WORK
    const editBtn = tr.querySelector(".edit-btn");
     const deleteBtn = tr.querySelector(".delete-btn");


    editBtn.addEventListener("click", (e) => {
      console.log("hello")
      e.preventDefault();
       editPage(item)
      
      console.log(item._id); // ✅ Correct ID will now print
    });

       deleteBtn.addEventListener("click", (e) => {
      console.log("hello")
      e.preventDefault();
       deleteRecommendation(item._id)
      
      console.log(item._id); // ✅ Correct ID will now print
    });


    document.querySelector("#TableBody").appendChild(tr);
  });
})()

async function deleteRecommendation(id){

 data = await fetch(" http://127.0.0.1:3002/host/deleteRecommendation",{
method:'POST',
headers:{"Content-Type":"application/json"},
body: JSON.stringify({id}),
credentia: "include",
})
if(data){
   window.location.href ="http://127.0.0.1:5200/admin/template/recommendation.html";
}
}


// -------------------- EDIT PAGE --------------------
async function editPage(item){
  document.querySelector('#ContentRecommendation').style.display = "flex";

  // Fill title
  document.getElementById('titleInput').children[0].value = item.title;
    document.getElementById('titleInput').children[1].value = item._id;

  // Loop through all food forms
  for (let i = 0; i < item.foods.length; i++) {
    const foodData = item.foods[i];
    console.log(foodData)
    const form = document.querySelectorAll(".itemForm")[i];

    // 1. Set main category
    const mainSelect = form.children[0];
    mainSelect.value = foodData.mainCategory;

    // 2. Populate subcategory and select the correct one
    await first.getSubCat(foodData.mainCategory, i);
    const subSelect = form.children[1];
    subSelect.value = foodData.subCategory;

    // 3. Populate food items and select the correct one
    await first.getFoods(foodData.mainCategory, foodData.subCategory, i);
    const foodSelect = form.children[2];
    foodSelect.value = foodData.name;

     const hiddenId = form.children[3];
hiddenId.value = foodData._id;


    // 4. Disable selects and update button
    form.querySelector("button").innerText = "Edit";
    form.querySelectorAll("select").forEach(sel => sel.disabled = true);
    form.querySelector("button").style.backgroundColor = "#c64859";
  }

  // Disable title input and update button
  const titleBtn = document.getElementById('titleInput').querySelector('button');
  document.getElementById('titleInput').children[0].disabled = true;
  titleBtn.innerText = "Edit Title";
  titleBtn.style.backgroundColor = "#c64859";
  document.querySelector("#doneBtn").innerText = "Save";

  document.querySelector("#cancelBtn").addEventListener('click',e=>{
    window.location.href ="http://127.0.0.1:5200/admin/template/recommendation.html";
  })



}





document.querySelector('.add-new-btn').addEventListener('click',e=>{
 document.querySelector('#ContentRecommendation').style.display = "flex";
})
document.querySelector('#cancelBtn').addEventListener('click',e=>{
 document.querySelector('#ContentRecommendation').style.display = "none";
})
 
});
