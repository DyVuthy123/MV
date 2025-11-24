let header = document.querySelector('header');
let menu = document.querySelector('#menu-icon');
let navbar= document.querySelector('.navbar');

window.addEventListener('scroll',() => {
  header.classList.toggle('shadow', window.scrollY > 0);
});

menu.onclick = () =>{
  menu.classList.toggle('bx-x');
  navbar.classList.toggle('active');
}
window.onscroll = () =>{
  menu.classList.remove('bx-x');
  navbar.classList.remove('active');

}
var swiper = new Swiper(".Home", {
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

  });

//swiper
  var swiper = new Swiper(".coming-container", {
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 55000,
      disableOnInteraction: false,
    },
    centeredSlides: true,
    breakpoints: {
      0:{
        slidesPerView: 2,
      },
      568: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 4,
      },
      968: {
        slidesPerView: 5,
      },
    },
  });




// ====== SEARCH SYSTEM ======
const searchInput = document.getElementById('search-product');

// Movies list
const movieBoxes = document.querySelectorAll('.movies .box');
// Coming soon list
const comingBoxes = document.querySelectorAll('.coming .box');

// Event when typing in search bar
searchInput.addEventListener('input', function () {
    const text = searchInput.value.trim().toLowerCase();

    // Filter movies
    movieBoxes.forEach(box => {
        const title = box.querySelector('h3')?.textContent.toLowerCase() || '';
        const genre = box.querySelector('span')?.textContent.toLowerCase() || '';

        if (title.includes(text) || genre.includes(text)) {
            box.style.display = "";
        } else {
            box.style.display = "none";
        }
    });

    // Filter coming movies
    comingBoxes.forEach(box => {
        const title = box.querySelector('h3')?.textContent.toLowerCase() || '';
        const genre = box.querySelector('span')?.textContent.toLowerCase() || '';

        if (title.includes(text) || genre.includes(text)) {
            box.style.display = "";
        } else {
            box.style.display = "none";
        }
    });
});







