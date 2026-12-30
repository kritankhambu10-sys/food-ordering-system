  async function loadNav() {
    const response = await fetch("navigation.html");
    const data = await response.text();
    document.getElementById("navigation").innerHTML = data;

        const notificationBtn = document.getElementById("notificationBtn");
    const notificationContainer = document.getElementById("notificationContainer");

    notificationBtn.addEventListener("click", () => {
      notificationContainer.classList.toggle("show");
    });

    // close if clicked outside
    document.addEventListener("click", (e) => {
      if (!notificationBtn.contains(e.target) && !notificationContainer.contains(e.target)) {
        notificationContainer.classList.remove("show");
      }
    });
  }

  loadNav();