import {menuArray} from './data.js'

let menu = document.getElementById('menu')
let orderDetails = document.getElementById('order-details')
let cardDetailDiv = document.getElementById('card-detail-div')
let thankYouReplace = document.getElementById('thank-you-replace')
let cardDetailForm = document.getElementById('card-detail-form')
const orderArray = []

let contentString = ``
menuArray.forEach(object => {
    contentString += `<div id="menu-cover">  
                    <div id="menu-section">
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
    
    render()

})

function render(){

    let html = `<h2 class="food-text order-head">Your Order</h2>`

    orderArray.forEach((item,index) => {
        html += `<div id="each-order">
                    <div class="food-and-remove">
                        <h3 class="food-text" >${item.name}</h3>
                        <button class="remove-btn" data-remove-btn =${index}>remove</button>
                    </div>
                    <div class="each-item-total">
                        <p class="price-text">$${item.price}</p>
                    </div>
                </div>`
    })
    const totalPrice = orderArray.reduce((total,first) => {
        return total + first.price
    },0)

    thankYouReplace.innerHTML = `<div class="food-and-remove total-price">
                <h2 class="food-text">Total price:</h2>
                <p class="each-item-total price-text">$${totalPrice}</p>
            </div>
            <button class="order-btn" data-order = 'order'>Complete Order</button>`

            orderDetails.innerHTML = html
}

cardDetailForm.addEventListener('submit',(e)=>{
    e.preventDefault()

    if (!cardDetailForm.checkValidity()){
        cardDetailForm.reportValidity()
        
    } else {
        const name = document.getElementById('name').value
                thankYouReplace.innerHTML = `<div id="thanks">
                <p>Thanks,${name}! Your order is on its way!</p>
            </div>`

            cardDetailDiv.style.display = 'none'
    }

})



