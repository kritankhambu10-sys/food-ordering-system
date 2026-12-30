document.addEventListener('DOMContentLoaded',async(e)=>{

const response = await fetch("http://127.0.0.1:3002/host/getUsers",{
  method:"GET"
})

const data = await response.json();

const table = document.querySelector('.table');
data.users.forEach((user,index )=> {
  const tr = document.createElement('tr')


  tr.innerHTML =`        <td>${index}</td>
        <td><img src="http://127.0.0.1:3002/profile/${encodeURIComponent(user.profile.slice(8))}" alt=""></td>
        <td>${user.firstname}</td>
         <td>${user.email}/td>
         <td>${user.phone}</td>
        <td>${user.firstname}</td>`
        table.appendChild(tr)
  
});

})