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

//search 
const cart = [
  { name: 'Venom' },
  { name: 'Dunkirk' },
  { name: 'Batman Vs Superman' },
  { name: 'John Wick' },
  { name: 'Aquaman' },
  { name: 'Black Panther' },
  { name: 'Thor' },
  { name: 'Bumblebee' },
  { name: 'Mortal Engines' },
  { name: 'UnderWorld Blood Wars' },
];

// Search functionality
document.getElementById("search-product").addEventListener("input", (event) => {
  const searchItem = event.target.value.toLowerCase();
  const finds = cart.filter(pro => pro.name.toLowerCase().includes(searchItem));

  const showProductContainer = document.getElementById("show-product");
  if (finds.length > 0) {
      showProductContainer.innerHTML = finds.map(pro => `
          <div class="box">
              <h3>${pro.name}</h3>
          </div>
      `).join('');
  } else {
      showProductContainer.innerHTML = `
          <div class="text-center p-3">
              <h5 class="text-danger">Search not found</h5>
              <p class="text-muted">Please try another keyword...</p>
          </div>
      `;
  }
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







