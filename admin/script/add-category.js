// ---------- Modal Open/Close ----------
let mainCatSelect;
let subCatSelect;
document.getElementById("Main-Category").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("Main-Category-container").style.display = "flex";
  document.getElementById("overlay1").style.display = "block";
});

document.getElementById("sub-Category").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("Sub-Category-container").style.display = "flex";
  document.getElementById("overlay1").style.display = "block";
});

document.getElementById("delete-Category").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("delete-Category-container").style.display = "flex";
  document.getElementById("overlay1").style.display = "block";
});

// Close modals if clicked outside
document.getElementById("overlay1").addEventListener("click", (e) => {
  const main = document.getElementById("Main-Category-container");
  const sub = document.getElementById("Sub-Category-container");
  const del = document.getElementById("delete-Category-container");

  if (
    !(
      main.contains(e.target) ||
      sub.contains(e.target) ||
      del.contains(e.target)
    )
  ) {
    main.style.display = "none";
    sub.style.display = "none";
    del.style.display = "none";
    document.getElementById("overlay1").style.display = "none";
  }
});

// ---------- Add Main Category ----------
document
  .getElementById("Main-Category-form")
  .addEventListener("submit", async (e) => {
    console.log("main is click")
    e.preventDefault();
    const obj = new FormData(e.target);
    try {
      await fetch("http://127.0.0.1:3002/host/addMainCategory", {
        method: "POST",
        body: obj,
        credentials: "include",
      });
      console.log("Main category added:", obj);

      // Refresh main categories in all selects
      loadMainCategories();
    } catch (err) {
      console.log("Error adding main category:", err);
    }
  });

// ---------- Add Sub Category ----------
document
  .getElementById("Sub-Category-form")
  .addEventListener("submit", async (e) => {
      console.log("sub is click")
  
    e.preventDefault();
    const obj = Object.fromEntries(new FormData(e.target).entries());
    try {
      await fetch("http://127.0.0.1:3002/host/addSubCategory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj),
        credentials: "include",
      });
      console.log("Sub category added:", obj);

      // Refresh subcategories if needed
    } catch (err) {
      console.log("Error adding sub category:", err);
    }
  });

// ---------- Load Main Categories ----------
(async function loadMainCategories() {
  try {
    const response = await fetch("http://127.0.0.1:3002/host/getMainCategory", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });
    const data = await response.json();
    const mainOptions = data.mainOptions; // array of main categories

    // All main category selects
    const mainSelects = document.querySelectorAll(".mainCategory");
    mainSelects.forEach((select) => {
      mainOptions.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
      });
    });

    const defCollection = document.getElementById("food-option"); // HTMLCollection
  
    const def = defCollection; // first element in the collection
    const category = def[0].value; // now works

    try {
      const response = await fetch(
        "http://127.0.0.1:3002/host/postSubCategory",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ category }),
          credentials: "include",
        }
      );

      const data = await response.json();
      const subArr = data.allSubCategory;

      const subCategories = document.querySelectorAll(".subCategory");

      subCategories.forEach((sc) => {
        if (!sc[0]) {
          sc.innerHTML = "";
          subArr.forEach((sub) => {
            const option = document.createElement("option");
            option.value = sub;
            option.textContent = sub;
            sc.appendChild(option);
          });
        }
      });

      //here is am------------------------------------------------------------------------------------------------------------------
      const mainCategory = document.getElementsByClassName("mainCategory")[0];

      let mainCatSelect = mainCategory.value;
      let subCatSelect = subCategories[0].value;

      subCategories[0].addEventListener("change", () => {
        subCatSelect = subCategories[0].value;
        updateTable(mainCatSelect, subCatSelect);
      });

      mainCategory.addEventListener("change", async () => {
        mainCatSelect = mainCategory.value;
        const response = await fetch(
          "http://127.0.0.1:3002/host/postSubCategory",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ category: mainCatSelect }),
            credentials: "include",
          }
        );

        const data = await response.json();
        const subArr = data.allSubCategory;
        subCatSelect = subArr[0];
        updateTable(mainCatSelect, subCatSelect);
      });
    } catch (err) {
      console.log("Error fetching subcategories:", err);
    }
  } catch (err) {
    console.log("Error fetching main categories:", err);
  }
})();

// Load main categories on page load

// ---------- Event Delegation for Main Category Select (catt class) ----------
document.addEventListener("change", async (e) => {
  if (e.target && e.target.classList.contains("catt")) {
    // triggers when any main category is changed

    const category = e.target.value;

    if (!category) return;

    try {
      const response = await fetch(
        "http://127.0.0.1:3002/host/postSubCategory",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ category }),
          credentials: "include",
        }
      );

      const data = await response.json();
      
      const subArr = data.allSubCategory;

      const subCategories = document.querySelectorAll(".subCategory");
      
      subCategories.forEach((sc) => {
        console.log(sc)
    
        if ((sc[0].value === "")) {
          sc.innerHTML = "";
          subArr.forEach((sub) => {
            console.log(sub)
            const option = document.createElement("option");
            option.value = sub;
            option.textContent = sub;
            sc.appendChild(option);
          });
        } else {
          sc.innerHTML = '<option value="">Select Sub Category</option>';
          subArr.forEach((sub) => {
            const option = document.createElement("option");
            option.value = sub;
            option.textContent = sub;
            sc.appendChild(option);
          });
        }
      });
    } catch (err) {
      console.log("Error fetching subcategories:");
    }
  }
});

document
  .getElementById("delete-Category-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const obj = Object.fromEntries(new FormData(e.target).entries());

    const response = await fetch(
      "http://127.0.0.1:3002/host/postDeleteCategory",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj),
        credentials: "include",
      }
    );
    const info = await response.json();
    if (info) {
      window.location.href =
        "http://127.0.0.1:5200/admin/template/foodManagement.html";
    }
  });

async function updateTable(mainCatSelect, subCatSelect) {
  const response = await fetch("http://127.0.0.1:3002/host/postHome", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mainCatSelect, subCatSelect }),
    credentials: "include",
  });

  const data = await response.json();
  const allFood = data.allFood;
  

  let i = 0;
  const tBody = document.getElementById("food-table-body");
  tBody.innerHTML = "";
  allFood.forEach((food) => {
    const tr = document.createElement("tr");
    i++;

    tr.innerHTML = `
                  
          <td>${i}</td>
          <td><img src="http://127.0.0.1:3002/${food.location}" alt="${food.name}"></td>
          <td>${food.name}</td>
          <td>${food.description.slice(0,6)}</td>
          <td>${food.price}</td>
          <td class="actions">
            <a class="action edit">
            <div class ="id" style="display: none">${food._id}</div>
              <img src="../images/edit.png" alt="Edit">
            </a>
            <a href="delete-food.html" class="action delete">
              <img src="../images/delete.png" alt="Delete">
            </a>
          </td>
        `;

    tr.querySelector(".edit").addEventListener("click", (e) => {
      e.preventDefault();
      editForm(tr.querySelector(".id").textContent);
    });


                tr.querySelector(".delete").addEventListener("click", (e) => {
        e.preventDefault();
    
        deleteFood(tr.querySelector(".id").textContent)
      });
    tBody.appendChild(tr);
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("http://127.0.0.1:3002/host/getHome");
    const data = await response.json();
    const allFood = data.allFood;

    let i = 0;
    const tBody = document.getElementById("food-table-body");
    allFood.forEach((food) => {
      const tr = document.createElement("tr");
     
      i++;

      tr.innerHTML = `
                  
          <td>${i}</td>
          <td><img src="http://127.0.0.1:3002/${food.location}" alt="${food.name}"></td>
          <td>${food.name}</td>
          <td>${food.description.slice(0,5)}</td>
          <td>${food.price}</td>
          <td class="actions">
            <a class="action edit">
            <div class ="id" style="display: none">${food._id}</div>
              <img src="../images/edit.png" alt="Edit">
            </a>
            <a href="delete-food.html" class="action delete">
              <img src="../images/delete.png" alt="Delete">
            </a>
          </td>
        `;

      tr.querySelector(".edit").addEventListener("click", (e) => {
        e.preventDefault();
        editForm(tr.querySelector(".id").textContent);
      });

            tr.querySelector(".delete").addEventListener("click", (e) => {
        e.preventDefault();
        console.log("hello")
        deleteFood(tr.querySelector(".id").textContent)
      });
      tBody.appendChild(tr);
    });

    // you can populate your dropdowns here
  } catch (err) {
    console.error("Error fetching data:", err);
  }
});

async function editForm(id) {
  const response = await fetch("http://127.0.0.1:3002/host/getEditFood", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ _id: id }),
    credentials: "include",
  });
  const info = await response.json();

  const editContainer = document.querySelector(".edit-container");
  editContainer.style.display = "block";

  editContainer.querySelector("#foodName").value = info.name;
  editContainer.querySelector("#price").value = info.price;
  editContainer.querySelector("#description").value = info.description;
  editContainer.querySelector("#ingredients").value = info.ingredients || '';
  editContainer.querySelector("#id").value = id;

  editContainer
    .querySelector(".food-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();

      const obj = new FormData(editContainer.querySelector(".food-form"));

      const response = await fetch("http://127.0.0.1:3002/host/postEditFood", {
        method: "POST",
        body: obj,
        credentials: "include",
      });
      data = await response.json();
            window.location.href =
        "http://127.0.0.1:5200/admin/template/foodManagement.html";
    });
}


async function deleteFood(id){
    const response = await fetch("http://127.0.0.1:3002/host/deleteFood", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ _id: id }),
    credentials: "include",
  });
  const info = await response.json();
              window.location.href =
        "http://127.0.0.1:5200/admin/template/foodManagement.html";
  
}