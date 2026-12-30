// ----------------------------
// Truncate table descriptions
// ----------------------------
document.querySelectorAll(".table tr:not(.heading) td:nth-child(4)").forEach(td => {
  const fullText = td.innerText;              // full description
  td.setAttribute("data-full", fullText);     // store full text in data attribute

  // Show only first 3 words in table
  const words = fullText.split(" ");
  td.innerText = words.slice(0, 3).join(" ") + (words.length > 3 ? "..." : "");
});

// ----------------------------
// Edit modal functionality
// ----------------------------

// Select all edit buttons
const editBtns = document.querySelectorAll(".action.edit");

// Select the cancel button
const closeEditBtn = document.querySelector("#closeEditBtn");

// Select the edit container
const editContainer = document.querySelector(".edit-container");

// Select form fields
const foodNameInput = document.querySelector("#foodName");
const priceInput = document.querySelector("#price");
const descriptionInput = document.querySelector("#description");

// Open edit modal with full data
editBtns.forEach(btn => {
  btn.addEventListener("click", function(e) {
    e.preventDefault();

    const row = btn.closest("tr");

    // Get data from the row
    const foodName = row.cells[2].innerText;                  // Food Name
    const description = row.cells[3].dataset.full;            // Full Description
    const price = row.cells[4].innerText.replace("$", "");    // Price without $

    // Fill form inputs with full data
    foodNameInput.value = foodName;
    priceInput.value = price;
    descriptionInput.value = description;

    // Show modal
    editContainer.style.display = "block";
  });
});

// Close modal
closeEditBtn.addEventListener("click", function() {
  editContainer.style.display = "none";
});


