// window.addEventListener("contextmenu", function (e) {
//   console.log("window checked");
//   e.preventDefault();

// });

//! var img = document.querySelectorAll(".sub-img img");
// var mainimg = document.querySelector("#main-img");

// for (var i = 0; i < img.length; i++) {
//   img[i].addEventListener("click", function (e) {
//     var imgsrc = e.target.getAttribute("src");
//     mainimg.setAttribute("src", imgsrc);
//   });
// }

var allImages = Array.from(document.querySelectorAll("img"));
var lightContanier = document.getElementById("lightContanier");
var closIcon = document.getElementById("closIcon");
var currentIndex;

for (var i = 0; i < allImages.length; i++) {
  allImages[i].addEventListener("click", function (e) {
    //show model
    lightContanier.classList.replace("d-none", "d-flex");
    // change model image
    var currentImageSrc = e.target.getAttribute("src");
    lightContanier.firstElementChild.style.cssText = `
        
        
          background-image: url(${currentImageSrc});
        `;
    currentIndex = allImages.indexOf(e.target);
  });
}

// next model & preve model
function slide(step) {
  currentIndex = currentIndex + step;

  if (currentIndex === allImages.length) {
    currentIndex = 0;
  } else if (currentIndex < 0) {
    currentIndex = allImages.length - 1;
  }

  var imgSrc = allImages[currentIndex].getAttribute("src");
  lightContanier.firstElementChild.style.cssText = `
        
        
          background-image: url(${imgSrc});
        `;
}
closIcon.nextElementSibling.addEventListener("click", function () {
  slide(1);
});
closIcon.previousElementSibling.addEventListener("click", function () {
  slide(-1);
});

function clooseModel() {
  lightContanier.classList.replace("d-flex", "d-none");
}

lightContanier.addEventListener("click",function (e) {
   
    if (e.target === e.currentTarget) {
        clooseModel();
    }
});








closIcon.addEventListener("click", function () {
  clooseModel();
});

document.addEventListener("keydown", function (e) {
    console.log(e.code);
    

  if (e.key === "ArrowRight") {
    slide(1);
  } else if (e.key === "ArrowLeft") {
    slide(-1);
  } else if (e.key === " ") {
    clooseModel();
  }
});
