document.addEventListener("DOMContentLoaded", () => {
fetch('http://127.0.0.1:3002/status', {
    method: 'GET',
    credentials: 'include'
})
.then(response => response.json())
.then(data => {
  if (data.isLoggedIn) {
    // User is logged in → hide login/register buttons
    document.querySelector(".nav-right").style.display = "none";
    // Show logout button
    document.querySelector(".logout").style.display = "block";
     document.querySelector(".cart").style.display = "block";
  } 
  else{
   document.querySelector(".nav-right").style.display = "block";
 document.querySelector(".logout").style.display = "none";
  document.querySelector(".cart").style.display = "none";
  

  }
})
.catch(err => console.error("Error fetching session:", err));

})