let images = document.querySelectorAll(".gallery img");

let lightbox = document.getElementById("lightbox");
let lightboxImg = document.getElementById("lightbox-img");

let closeBtn = document.getElementById("close");

let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("prev");

let current = 0;


// image click
images.forEach((img,index)=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImg.src = img.src;

current=index;

});

});


// next
nextBtn.addEventListener("click",()=>{

current++;

if(current>=images.length){

current=0;

}

lightboxImg.src=images[current].src;

});



// previous
prevBtn.addEventListener("click",()=>{

current--;

if(current<0){

current=images.length-1;

}

lightboxImg.src=images[current].src;

});



// close
closeBtn.addEventListener("click",()=>{

lightbox.style.display="none";

});