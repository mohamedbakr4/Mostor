fetch('products.json')
.then(function(Response){return Response.json()})
.then(function(data){

    const updataWrapper = document.getElementById('updataWrapper');

    let cart=JSON.parse(localStorage.getItem('cart'))||[]

    data.forEach(element => {
        if(element.old_price){

            const iscart=cart.some(cratitem=>cratitem.id===element.id);

            updataWrapper.innerHTML+=`
                <div class="swiper-slide">                
        <div class="box-scroll">
            <span class="sale">${Math.floor((element.old_price - element.price)/ element.old_price * 100)}%</span>
            <img src="${element.img}">
            <div class="icon-swiper">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
            </div>
            <p>${element.name}</p>
            <div class="span-swiper">
                <span>$${element.price}</span>
                <span class="not">$${element.old_price}</span>
            </div>
            <div class="btnAdd">
            <button class="btnadd ${iscart? 'activer': ''}" dataId="${element.id}"><i class="fa-solid fa-cart-shopping"></i> ${iscart? 'item in car': 'add to car'}</button>
            <i class="fa-regular fa-heart"></i>
            </div>
            </div>
        </div>
            `

        }
        
    });
})


fetch('products.json')
.then(function(Response){return Response.json()})
.then(function(data){

    const electronics = document.getElementById('electronics');
        let cart=JSON.parse(localStorage.getItem('cart'))||[]

    data.forEach(element => {
        if(element.catetory=="electronics"){
        const iscart=cart.some(cratitem=>cratitem.id===element.id);
const discund = element.old_price? `<span class="sale">
${Math.floor((element.old_price - element.price)/ element.old_price * 100)}%</span>`:"";

const old_price = element.old_price? `<span class="not">$${element.old_price}</span>`:"";

            Electronics.innerHTML+=`
                <div class="swiper-slide">                
        <div class="box-scroll">
            ${discund}
            <img src="${element.img}">
            <div class="icon-swiper">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
            </div>
            <p>${element.name}</p>
            <div class="span-swiper">
                <span>$${element.price}</span>
                ${old_price}
            </div>
            <div class="btnAdd">
            <button class="btnadd ${iscart? 'activer': ''}" dataId="${element.id}"><i class="fa-solid fa-cart-shopping"></i> ${iscart? 'item in car': 'add to car'}</button>
            <i class="fa-regular fa-heart"></i>
            </div>
            </div>
        </div>
            `
        }
        
    });
})


fetch('products.json')
.then(function(Response){return Response.json()})
.then(function(data){

    const mobiles = document.getElementById('mobiles');
        let cart=JSON.parse(localStorage.getItem('cart'))||[]

    data.forEach(element => {
        if(element.catetory=="mobiles"){
            const iscart=cart.some(cratitem=>cratitem.id===element.id);
const discund = element.old_price? `<span class="sale">
${Math.floor((element.old_price - element.price)/ element.old_price * 100)}%</span>`:"";

const old_price = element.old_price? `<span class="not">$${element.old_price}</span>`:"";

            mobiles.innerHTML+=`
                <div class="swiper-slide">                
        <div class="box-scroll">
            ${discund}
            <img src="${element.img}">
            <div class="icon-swiper">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
            </div>
            <p>${element.name}</p>
            <div class="span-swiper">
                <span>$${element.price}</span>
                ${old_price}
            </div>
            <div class="btnAdd">
            <button class="btnadd ${iscart? 'activer': ''}" dataId="${element.id}"><i class="fa-solid fa-cart-shopping"></i>${iscart? 'item in car': 'add to car'}</button>
            <i class="fa-regular fa-heart"></i>
            </div>
            </div>
        </div>
            `
        }
        
    });
})


fetch('products.json')
.then(function(Response){return Response.json()})
.then(function(data){

    const appliances = document.getElementById('appliances');
        let cart=JSON.parse(localStorage.getItem('cart'))||[]

    data.forEach(element => {
        if(element.catetory=="appliances"){
            const iscart=cart.some(cratitem=>cratitem.id===element.id);
const discund = element.old_price? `<span class="sale">
${Math.floor((element.old_price - element.price)/ element.old_price * 100)}%</span>`:"";

const old_price = element.old_price? `<span class="not">$${element.old_price}</span>`:"";

            appliances.innerHTML+=`
                <div class="swiper-slide">                
        <div class="box-scroll">
            ${discund}
            <img src="${element.img}">
            <div class="icon-swiper">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
            </div>
            <p>${element.name}</p>
            <div class="span-swiper">
                <span>$${element.price}</span>
                ${old_price}
            </div>
            <div class="btnAdd">
            <button class="btnadd ${iscart? 'activer': ''}" dataId="${element.id}"><i class="fa-solid fa-cart-shopping"></i>${iscart? 'item in car': 'add to car'}</button>
            <i class="fa-regular fa-heart"></i>
            </div>
            </div>
        </div>
            `
        }
        
    });
})













