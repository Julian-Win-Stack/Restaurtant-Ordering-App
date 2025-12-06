import {menuArray} from './data.js'

let menu = document.getElementById('menu')
let orderDetails = document.getElementById('order-details')
let cardDetailDiv = document.getElementById('card-detail-div')
let thankYouReplace = document.getElementById('thank-you-replace')
let cardDetailForm = document.getElementById('card-detail-form')
const overLay = document.getElementById('overlay')
const starsPopup = document.getElementById('stars-popup')
const starI = document.querySelectorAll('.star')
let firstTime = true
const orderArray = []
let html = ``

let contentString = ``
menuArray.forEach(object => {
    contentString += `<div class="menu-cover">  
                    <div class="menu-section">
                    <div class="menu-icon">${object.emoji}</div>
                    <div class="menu-text">
                        <h3 class='food-text'>${object.name}</h3>
                        <p class="menu-ingredients">${object.ingredients.join(',')}</p>
                        <p class='price-text'>$${object.price}</p>
                    </div>
                </div>
                <div class="plus-sign-cover">
                    <button class="plus-sign" data-action='${object.name}'>+</button>
                </div>
                </div>`
});
menu.innerHTML += contentString


document.addEventListener('click',(e) => {
    const action = e.target.dataset.action
    const removeBtn = e.target.dataset.removeBtn
    const orderBtn = e.target.dataset.order 
    const closePopup = e.target.dataset.btn 
    const star = e.target.dataset.star 
    if (action){
        menuArray.forEach((item)=> {
        if (action === item.name){
            orderArray.push(item)
        }
    })

    }

    if (removeBtn){
        orderArray.splice(removeBtn,1)
        
    }

    if (orderBtn){
        cardDetailDiv.style.display = 'block'
    }

    if (closePopup === 'close'){
        overLay.style.display = 'none'
        starsPopup.style.display = 'none'
        
    }
    if (star){
        for (let i = 0; i <= Number(star); i++){
            starI[i].style.color = '#FFD700'
        }
         setTimeout(() => {
            starsPopup.style.display = 'none'
            overLay.style.display = 'none'
        }, 500);
      
    }
    
    render()

})

function render(){

    html = `<h2 class="food-text order-head">Your Order</h2>`

    orderArray.forEach((item,index) => {
        html += `<div class="each-order">
                    <div class="food-and-remove">
                        <h3 class="food-text" >${item.name}</h3>
                        <button class="remove-btn" data-remove-btn =${index}>remove</button>
                    </div>
                    <div class="each-item-total">
                        <p class="price-text">$${item.price}</p>
                    </div>
                </div>`
    })
    const subtotalPrice = orderArray.reduce((total,first) => {
        return total + first.price
    },0)

    const discount = Math.floor((orderArray.filter((pizza)=> pizza.name === 'Pizza').length) / 2)
    const discountTotal = discount * 5
    const totalPrice = subtotalPrice - discountTotal
    

    if (firstTime){
            if (discount >= 1){
        for(let i = 0; i < discount ; i++){
            html += `<div class="each-order">
                    <div class="food-and-remove">
                        <h3 class="food-text discount" > $5 discount for every 2 pizzas</h3>
                    </div>
                    <div class="each-item-total">
                        <p class="food-text discount">($5)</p>
                    </div>
                </div>`
        }

        html += ` 
            <div class="food-and-remove total-price">
                <h2 class="food-text discount">Total discount:</h2>
                <p class="each-item-total price-text discount">($${discountTotal})</p>
            </div>
            <div class="food-and-remove ">
                <h2 class="food-text">Total price:</h2>
                <p class="each-item-total price-text">$${totalPrice}</p>
            </div>
            <button class="order-btn" data-order = 'order'>Complete Order</button>`

            orderDetails.innerHTML = html

    } else {
    html += `<div class="food-and-remove total-price">
                <h2 class="food-text">Total price:</h2>
                <p class="each-item-total price-text">$${totalPrice}</p>
            </div>
            <button class="order-btn" data-order = 'order'>Complete Order</button>`

            orderDetails.innerHTML = html

    }
    
    } else{
        thankYou()
    }



}

cardDetailForm.addEventListener('submit',(e)=>{
    e.preventDefault()

    if (!cardDetailForm.checkValidity()){
        cardDetailForm.reportValidity()
        
    } else {
        
            thankYou()
            cardDetailDiv.style.display = 'none'

        setTimeout(() => {
            starsPopup.style.display = 'flex'
            overLay.style.display = 'block'
        }, 1500);
    }
    firstTime = false
})

function thankYou(){
    const name = document.getElementById('name').value
                html = `<div id="thanks">
                <p>Thanks,${name}! Your order is on its way!</p>
            </div>`

    orderDetails.innerHTML = html
}





