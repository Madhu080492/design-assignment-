const products=[

{
name:"Men T Shirt",
price:799,
category:"Men",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
},

{
name:"Women Dress",
price:1299,
category:"Women",
image:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400"
},

{
name:"Kids Jacket",
price:999,
category:"Kids",
image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400"
},

{
name:"Lipstick",
price:499,
category:"Beauty",
image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400"
},

{
name:"Sneakers",
price:1999,
category:"Men",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
},

{
name:"Handbag",
price:1499,
category:"Women",
image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"
}

]

let cart=[]
let wishlist=[]

const container=document.getElementById("product-container")

function displayProducts(list){

container.innerHTML=""

list.forEach((product,index)=>{

const card=document.createElement("div")

card.classList.add("product")

card.innerHTML=`

<img src="${product.image}">
<h3>${product.name}</h3>
<p>₹${product.price}</p>

<button class="cartBtn" onclick="addToCart(${index})">Add to Bag</button>
<button class="wishBtn" onclick="addToWishlist(${index})">Wishlist</button>

`

container.appendChild(card)

})

}

displayProducts(products)

function addToCart(index){

cart.push(products[index])

document.getElementById("cartCount").innerText=cart.length

alert("Added to Bag")

}

function addToWishlist(index){

wishlist.push(products[index])

alert("Added to Wishlist")

}

function searchProduct(){

let value=document.getElementById("searchBar").value.toLowerCase()

let filtered=products.filter(p=>p.name.toLowerCase().includes(value))

displayProducts(filtered)

}

function filterCategory(cat){

let filtered=products.filter(p=>p.category==cat)

displayProducts(filtered)

}

function showAll(){

displayProducts(products)

}

function openCart(){

document.getElementById("cartSection").classList.remove("hidden")

let items=document.getElementById("cartItems")

items.innerHTML=""

cart.forEach(p=>{
items.innerHTML+=`<p>${p.name} - ₹${p.price}</p>`
})

}

function closeCart(){
document.getElementById("cartSection").classList.add("hidden")
}

function openWishlist(){

document.getElementById("wishlistSection").classList.remove("hidden")

let items=document.getElementById("wishlistItems")

items.innerHTML=""

wishlist.forEach(p=>{
items.innerHTML+=`<p>${p.name} - ₹${p.price}</p>`
})

}

function closeWishlist(){
document.getElementById("wishlistSection").classList.add("hidden")
}