document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".search-bar input");
  const searchContainer = document.getElementById("search-option-container");
  const searchList = document.querySelector(".search-options");

  searchContainer.style.display = "none";

  searchInput.addEventListener("input", async (e) => {
    const query = e.target.value.trim();

    if (!query) {
      searchContainer.style.display = "none";
      searchList.innerHTML = "";
      return;
    }

    searchContainer.style.display = "block";

    try {
      const response = await fetch(`http://127.0.0.1:3002/getsearch?food=${query}`);
      const data = await response.json();

      searchList.innerHTML = "";
if(data.food && data.food.length > 0){
      data.food.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item.name;

        li.addEventListener("click", () => {
          window.location.href = `http://127.0.0.1:5200/customer/template/menu.html?mainCat=${item.mainCategory}&food=${item.subCategory}`

        });

        searchList.appendChild(li);
      });
    }else{
  const li = document.createElement("li");
  li.textContent = "No such food";
  li.style.cursor = "default";  // optional: make it clear it's not clickable
  searchList.appendChild(li);

    }
    } catch (err) {
      console.error("Error fetching search data:", err);
    }
  });


});
