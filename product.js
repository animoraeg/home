import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";
import { COLORS } from "./colors.js";

const supabase = createClient(

"https://mpsltocppjctgnwfwgwh.supabase.co",

"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wc2x0b2NwcGpjdGdud2Z3Z3doIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1NDc1NTMsImV4cCI6MjA5NzEyMzU1M30.RzQUfV3KuhfPXa4NvB5jpVOmbBc6fbwbIzSlhvERhcc"

);

// قراءة id من الرابط
const params = new URLSearchParams(window.location.search);

const productId = params.get("id");

// عناصر الصفحة
const mainMedia = document.getElementById("mainMedia");

const thumbs = document.getElementById("thumbs");

const productName = document.getElementById("productName");

const productPrice = document.getElementById("productPrice");

const productDescription = document.getElementById("productDescription");

const colorList = document.getElementById("colorList");

const qtyElement = document.getElementById("qty");

let selectedColor = COLORS[0];

let quantity = 1;

let currentProduct = null;

/* ================= LOAD PRODUCT ================= */

async function loadProduct(){

    const { data, error } = await supabase

    .from("products")

    .select("*")

    .eq("id", productId)

    .single();

    if(error){

        alert("Product Not Found");

        return;

    }

    currentProduct = data;

    // بيانات المنتج

    productName.textContent = data.name;

    productPrice.textContent = `${data.price} EGP`;

    productDescription.textContent =
    data.description || "No Description";

    // الصور والفيديو

    const media = [];

    if(data.product_image){

        media.push({

            type:"image",

            url:data.product_image

        });

    }

    if(data.product_image2){

        media.push({

            type:"image",

            url:data.product_image2

        });

    }

    if(data.product_video){

        media.push({

            type:"video",

            url:data.product_video

        });

    }

    renderGallery(media);

    renderColors();

}

loadProduct();

/* ================= GALLERY ================= */

function renderGallery(media){

    mainMedia.innerHTML = "";

    thumbs.innerHTML = "";

    media.forEach((item,index)=>{

        const thumb = document.createElement("div");

        thumb.className = "thumb";

        if(index===0){

            thumb.classList.add("active");

        }

        if(item.type==="image"){

            thumb.innerHTML =

            `<img src="${item.url}">`;

        }else{

            thumb.innerHTML =

            `<video src="${item.url}" muted></video>`;

        }

        thumb.onclick=()=>{

            document

            .querySelectorAll(".thumb")

            .forEach(t=>t.classList.remove("active"));

            thumb.classList.add("active");

            if(item.type==="image"){

                mainMedia.innerHTML=

                `<img src="${item.url}">`;

            }else{

                mainMedia.innerHTML=

                `<video
                src="${item.url}"
                controls
                autoplay></video>`;

            }

        };

        thumbs.appendChild(thumb);

    });

    // أول عنصر

    if(media.length){

        if(media[0].type==="image"){

            mainMedia.innerHTML=

            `<img src="${media[0].url}">`;

        }else{

            mainMedia.innerHTML=

            `<video
            src="${media[0].url}"
            controls
            autoplay></video>`;

        }

    }

}

/* ================= COLORS ================= */

function renderColors(){

    colorList.innerHTML = "";

    COLORS.forEach((color,index)=>{

        const div = document.createElement("div");

        div.className = "color-item";

        div.style.background = color.code;

        div.title = color.name;

        if(index===0){

            div.classList.add("active");

        }

        div.onclick = ()=>{

            document.querySelectorAll(".color-item")
            .forEach(c=>c.classList.remove("active"));

            div.classList.add("active");

            selectedColor = color;

        };

        colorList.appendChild(div);

    });

}

/* ================= QUANTITY ================= */

document.getElementById("plusQty").onclick = ()=>{

    quantity++;

    qtyElement.textContent = quantity;

};

document.getElementById("minusQty").onclick = ()=>{

    if(quantity>1){

        quantity--;

        qtyElement.textContent = quantity;

    }

};

/* ================= ADD TO CART ================= */

document.getElementById("addCart").onclick = ()=>{

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    const exist = cart.find(item=>

        item.id==currentProduct.id &&

        item.color==selectedColor.name

    );

    if(exist){

        exist.quantity += quantity;

    }else{

        cart.push({

            id:currentProduct.id,

            name:currentProduct.name,

            price:currentProduct.price,

            image:currentProduct.product_image,

            quantity:quantity,

            color:selectedColor.name

        });

    }

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    alert("Added To Cart ✅");

};

/* ================= BUY NOW ================= */

document.getElementById("buyNow").onclick = ()=>{

    document.getElementById("addCart").click();

    window.location.href = "checkout.html";

};