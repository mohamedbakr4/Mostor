let list = document.querySelector('.nav-list');

function lists(){
    list.classList.toggle('active')
}

    var swiper = new Swiper(".mySwiper", {
    pagination: {
        el: ".swiper-paginations",
        clickable:true

    },
    autoplay:{
        delay:2500,
    }, loop:true
    });

        var Swiper = new Swiper(".scroll", {
    slidesPerView: 5,
    spaceBetween: 20,
    navigation:{
        nextEl:".swiper-bottom-next",
        prevEl:".swiper-bottom-prev"
    },
    autoplay:{
    dleay:2500,
    }, loop:true,
    breakpoints:{
        1200:{
    slidesPerView: 5,
    spaceBetween: 20,   
        },
        1000:{
    slidesPerView: 4,
    spaceBetween: 15,
        },
        700:{
    slidesPerView: 3,
    spaceBetween: 15,
        },
        0:{
    slidesPerView: 2,
    spaceBetween: 10,
        },
    }
    });


    let card = document.querySelector('.car');

    function close_open_list(){
        card.classList.toggle('active-car');
    }

fetch('products.json')
.then(function(Response){return Response.json()})
.then(data=>{

    const buttomAll= document.querySelectorAll('.btnadd');
    buttomAll.forEach(buttom=>{
            buttom.addEventListener('click',(event)=>{
            const productId=event.target.getAttribute('dataId');
            const selectproduct=data.find(product=> product.id==productId);
            addtoLocalstorage(selectproduct);

            const btnadd=document.querySelectorAll(`.btnadd[dataId="${productId}"]`);
            btnadd.forEach(btn=>{
                btn.classList.add('activer');
                btn.innerHTML=`<i class="fa-solid fa-cart-shopping"></i> item to car`
            })
        })
    })
})


function addtoLocalstorage(selectproduct){

    let cart=JSON.parse(localStorage.getItem('cart'))||[];
    cart.push({...selectproduct,none:1});
    localStorage.setItem('cart',JSON.stringify(cart));

        addtocart();
}



function addtocart(){
    const checkoutItem=document.getElementById('checkoutItem');
    var sup=document.getElementById('sup')
    var total=document.getElementById('total')

    if(checkoutItem){
        checkoutItem.innerHTML=''
        sup.innerHTML=`0$`
        total.innerHTML=`0$`
    }



    

    const containerCart=document.getElementById('main_car')
    let cart=JSON.parse(localStorage.getItem('cart'))||[]
    var allprice=0
    var allnone=0
    

    containerCart.innerHTML="";
    cart.forEach((item , index)=>{
        const totalprice=item.price*item.none;

        allprice +=totalprice
        allnone +=item.none
        containerCart.innerHTML+=`
            <div class="part-item">
            <img src="${item.img}">
            <div class="items-car">
                <h4>${item.name}</h4>
                <p>$${totalprice}</p>
                <div class="buttom-car">
                <button class="plus" Indexpro="${index}">+</button>
                <span class="none">${item.none}</span>   
                <button class="mins" minespro=${index}>-</button>   
                </div>
            </div>
            <button class="remove" datainex="${index}"><i class="fa-solid fa-trash"></i></button>
            </div>`
            if(checkoutItem){
                sup.innerHTML=`${allprice}$`
                total.innerHTML=`${allprice+20}$`
                checkoutItem.innerHTML +=`
                        <div class="item">
                        <div class="item-img">
                            <img src="${item.img}" alt="">
                            <div class="text-item">
                                <h4>${item.name}</h4>
                                <p class="price">$${totalprice}</p>
                                <div class="quant">
                                <button class="plus" Indexpro="${index}">+</button>
                                <span class="none">${item.none}</span>   
                                <button class="mins" minespro=${index}>-</button> 
                                </div>

                            </div>
                        </div>
                                <button class="remove" datainex="${index}"><i class="fa-solid fa-trash"></i></button>
                    </div>`
            }
    })


        const Allplus = document.querySelectorAll('.plus');
    Allplus.forEach(button => {
        button.addEventListener("click", (event)=>{
            
            const indexpro=event.target.getAttribute('Indexpro');
            let cart=JSON.parse(localStorage.getItem('cart'))||[];
            cart[indexpro].none += 1;
            localStorage.setItem('cart',JSON.stringify(cart));

            addtocart();

        })
    })

    const Allmins = document.querySelectorAll('.mins');
    Allmins.forEach(button => {
        button.addEventListener("click", (event)=>{
            const Minespro=event.target.getAttribute('minespro');
            if(cart[Minespro].none>1){
            let cart=JSON.parse(localStorage.getItem('cart'))||[];
            cart[Minespro].none -= 1;
            localStorage.setItem('cart',JSON.stringify(cart));
            addtocart();

            }

        })
    })
    const totalcar=document.querySelector('.totalcar');
    totalcar.innerHTML=`$${allprice}`;

    const spantop=document.querySelector('.span-top');
    spantop.innerHTML=`${allnone}`
    const nambercar=document.querySelector('.nambercar');
    nambercar.innerHTML=`${allnone}`

    


        const removeItem=document.querySelectorAll('.remove');
    removeItem.forEach( btn=> {
        btn.addEventListener('click', (event)=>{
        const indexproduct = event.target.getAttribute('datainex');
        removeItemtocart(indexproduct);
    })
    
})

}





    function removeItemtocart (index) {
    let cart=JSON.parse(localStorage.getItem('cart'))||[];
    const product= cart.splice(index,1)[0];
    localStorage.setItem('cart',JSON.stringify(cart));
    addtocart()
    last(product.id)
    
}

function last(productId){
                const btnadd=document.querySelectorAll(`.btnadd[dataId="${productId}"]`);
            btnadd.forEach(btn=>{
                btn.classList.remove('activer');
                btn.innerHTML=`<i class="fa-solid fa-cart-shopping"></i> add to car`

        })
}

addtocart()


const btn=document.querySelector('.ul')
function nav(){
document.getElementById('ul').classList.toggle('gf')}