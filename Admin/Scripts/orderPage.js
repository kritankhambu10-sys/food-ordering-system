document.addEventListener('DOMContentLoaded', async() => {

  // ===== Status Dropdown Color Update =====


  const statusSelects = document.querySelectorAll('select#status');

  statusSelects.forEach(select => {
    const updateBorder = () => {
      switch(select.value) {
        case "Checkout":
          select.style.borderColor = "green";
          select.style.color = "green";
          break;
        case "Pending":
          select.style.borderColor = "purple";
          select.style.color = "purple";
          break;
        case "Canceled":
          select.style.borderColor = "red";
          select.style.color = "red";
          break;
        default:
          select.style.borderColor = "#232323";
          select.style.color = "#232323";
      }
    };

    // Initial color on page load
    updateBorder();

    // Update color when user changes selection
    select.addEventListener('change', updateBorder);
  });

  // ===== My Bag Open/Close =====
  const orderIcons = document.querySelectorAll('.action.delete img[alt="Delete"]');
  const myBag = document.querySelector('.my-bag');
  const overlay = document.querySelector('.bag-overlay');
  const closeBagBtn = document.querySelector('.close-bag');

  const openBag = (e) => {
    e.preventDefault();
    myBag.classList.add('show');
    overlay.classList.add('show');
  };

  const closeBag = () => {
    myBag.classList.remove('show');
    overlay.classList.remove('show');
  };

  // Open bag when clicking order icon
  orderIcons.forEach(icon => icon.addEventListener('click', openBag));

  // Close bag when clicking close button or overlay
  closeBagBtn.addEventListener('click', closeBag);
  overlay.addEventListener('click', closeBag);




 const response = await fetch("http://127.0.0.1:3002/host/usersOrder",{
    method:"GET",
    credentials: "include"
  })

const data = await response.json();
const table = document.querySelector('.table');
const tbody = table.querySelector('.tableBody');


tbody.innerHTML =""

let totalAmt = 150;

data.orderDetail.forEach(order=>{

order.orders.forEach(item=>{
totalAmt += item.food.price * Number(item.quantity)

 })
const tr = document.createElement('tr');

tr.innerHTML =`        <td>1</td>
      
        <td>${order.fullName}</td>
        <td>
       <a href="delete-food.html" class="action delete">
              <img src="../images/order-icon.png" alt="Delete">
            </a>
        </td>
        <td>${totalAmt}</td>
        <td>${order.phone}</td>
        <td>${order.address}</td>
        <td>      
            <select id="status" name="food">
        <option value="Pending">Pending</option>
        <option value="Checkout">Checkout</option>
        <option value="Canceled">Canceled</option>
      </select>
    </td> 
    `
if(order.orderStatus === "Checkout"){
  tr.querySelector("#status").disabled = true;
  tr.querySelector("#status").value = "Checkout";
}
 


   tr.querySelector('.action').addEventListener("click",e=>{
      e.preventDefault()

    showBag(order.orders)
    })


   tr.querySelector('#status').addEventListener('change',async(e)=>{
    e.preventDefault();
   console.log(order._id)
    console.log(e.target.value)
const response = await fetch("http://127.0.0.1:3002/host/updateOrderStatus",{
  method:"POST",
    headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({orderID:order._id,status:e.target.value}),
  credentials:"include"
})
const data = await response.json();


  })
    

    tbody.appendChild(tr);

})



function showBag(order){    
  myBag.classList.add('show');
  overlay.classList.add('show');
  const bagItem = document.querySelector('.bag-items');
  const ul = bagItem.querySelector('ul');
ul.innerHTML ="";
let amount = 0;
  order.forEach(item=>{
    console.log(item)
    const li = document.createElement('li');
    li.innerHTML = `

                    <span class="quantity">X${item.quantity}</span>
                <div class="item-type">
                    <h4>${item.food.subCategory}:</h4>
                    <p>${item.food.name}</p>
                </div>
                <span class="price">Rs.${item.food.price * Number(item.quantity)}</span>
    `


amount += item.food.price * Number(item.quantity);
    ul.appendChild(li);


  })


const delivery = 150;
const total = amount + delivery;


document.getElementById('subTotal').innerText = amount
document.getElementById('delivery').innerText = delivery
document.getElementById('total').innerText = total

}











});