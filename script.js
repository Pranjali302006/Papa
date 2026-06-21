// Pages

const pages = document.querySelectorAll(".page");
const nextBtns = document.querySelectorAll(".next");

let currentPage = 0;

// Music

const music = document.getElementById("bgMusic");

// Show Page

function showPage(index){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

}

// Navigation

nextBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        // Start music on first click

        if(btn.classList.contains("start-btn")){

            music.play().catch(()=>{
                console.log("Music blocked");
            });

        }

        if(currentPage < pages.length - 1){

            currentPage++;

            showPage(currentPage);

        }

    });

});

// Initial Page

showPage(0);

// =======================
// Gallery
// =======================

const galleryImage =
document.getElementById("galleryImage");

const caption =
document.getElementById("caption");

const photos = [

{
image:"images/photo1.jpg",
caption:"माझा पहिला हिरो ❤️"
},

{
image:"images/photo2.jpg",
caption:"नेहमी माझ्यासोबत ❤️"
},

{
image:"images/photo3.jpg",
caption:"Best Memories ❤️"
},

{
image:"images/photo4.jpg",
caption:"My Happy Place ❤️"
},

{
image:"images/photo5.jpg",
caption:"Forever Together ❤️"
},

{
image:"images/photo6.jpg",
caption:"Thank You Papa ❤️"
},

{
image:"images/photo7.jpg",
caption:"My Inspiration ❤️"
},

{
image:"images/photo8.jpg",
caption:"Forever My Hero ❤️"
}

];

let photoIndex = 0;

function updateGallery(){

    if(galleryImage){

        galleryImage.src =
        photos[photoIndex].image;

    }

    if(caption){

        caption.innerText =
        photos[photoIndex].caption;

    }

}

const nextPhoto =
document.getElementById("nextBtn");

const prevPhoto =
document.getElementById("prevBtn");

if(nextPhoto){

nextPhoto.addEventListener("click",()=>{

    photoIndex++;

    if(photoIndex >= photos.length){

        photoIndex = 0;

    }

    updateGallery();

});

}

if(prevPhoto){

prevPhoto.addEventListener("click",()=>{

    photoIndex--;

    if(photoIndex < 0){

        photoIndex = photos.length - 1;

    }

    updateGallery();

});

}

// Auto Slide

setInterval(()=>{

    if(galleryImage){

        photoIndex++;

        if(photoIndex >= photos.length){

            photoIndex = 0;

        }

        updateGallery();

    }

},3000);

// =======================
// Floating Hearts
// =======================

const heartsContainer =
document.getElementById("hearts");

function createHeart(){

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
    Math.random() * 100 + "vw";

    heart.style.bottom = "-20px";

    heart.style.fontSize =
    Math.random() * 25 + 20 + "px";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

}

// Hearts Every Second

setInterval(()=>{

    if(heartsContainer){

        createHeart();

    }

},1000);

// =======================
// Final Gift Button
// =======================

const giftBtn =
document.getElementById("giftBtn");

if(giftBtn){

giftBtn.addEventListener("click",()=>{

    giftBtn.innerHTML =
    "❤️ Love You Papa ❤️";

    for(let i=0;i<120;i++){

        setTimeout(()=>{

            createHeart();

        },i*50);

    }

    alert(
`Happy Father's Day ❤️

Thank You For Everything Papa.

- Ayush`
    );

});

}

// =======================
// Smooth Entrance Animation
// =======================

window.addEventListener("load",()=>{

    document.body.style.opacity = "1";

});
// Opening Animation

const floatingContainer =
document.getElementById("floatingContainer");

function createFloatingItem(){

    const item =
    document.createElement("div");

    const icons = [
        "❤️",
        "💖",
        "🎈",
        "🎈",
        "✨",
        "⭐"
    ];

    item.innerHTML =
    icons[Math.floor(Math.random()*icons.length)];

    item.classList.add("float-item");

    item.style.left =
    Math.random()*100 + "vw";

    item.style.fontSize =
    (25 + Math.random()*35) + "px";

    item.style.animationDuration =
    (5 + Math.random()*5) + "s";

    floatingContainer.appendChild(item);

    setTimeout(()=>{
        item.remove();
    },10000);

}

// Opening Burst

window.addEventListener("load",()=>{

    for(let i=0;i<60;i++){

        setTimeout(()=>{

            createFloatingItem();

        },i*100);

    }

});
// Photo Memory Slider

const memorySlider =
document.getElementById("memorySlider");

const memoryText =
document.getElementById("memoryText");

const memoryPhotos = [

{
img:"image/1.jpeg",
text:"माझा पहिला हिरो ❤️"
},

{
img:"image/2.jpeg",
text:"नेहमी माझ्यासोबत ❤️"
},

{
img:"image/3.jpeg",
text:"Best Memories Together ❤️"
},

{
img:"image/4.jpeg",
text:"My Happy Place ❤️"
},

{
img:"image/5.jpeg",
text:"Forever Grateful ❤️"
},

{
img:"image/6.jpeg",
text:"Always Supporting Me ❤️"
},

{
img:"image/6 ayu.jpeg",
text:"Thank You Papa ❤️"
},

{
img:"image/555.jpeg",
text:"Forever My Hero ❤️"
}

];

let memoryIndex = 0;

setInterval(()=>{

if(memorySlider){

    memoryIndex++;

    if(memoryIndex >= memoryPhotos.length){

        memoryIndex = 0;

    }

    memorySlider.src =
    memoryPhotos[memoryIndex].img;

    memoryText.innerHTML =
    memoryPhotos[memoryIndex].text;

}

},2500);