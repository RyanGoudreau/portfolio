// template_4ip7p9e
// service_m44xoia
// Public api key TbvszNzBRjwcDpM2c
let isModalOpen = false;
let contrastToggle =false;
const scaleFactor = 1 /20;

function moveBackground(event) {
  const shapes = document.querySelectorAll(".shape");
  const x = event.clientX * scaleFactor;
  const y = event.clientY * scaleFactor;

  for (let i=0; i< shapes.length; ++i) {
    const isOdd = i % 2 !== 0;
    const boolInt = isOdd ? -1 : 1;
    // console.log(isOdd)
    shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px)`;
  }
  
}

function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
    document.body.classList += " dark-theme"
  }

  else {
    document.body.classList.remove("dark-theme")
  }
  
}


function contact(event) {
  event.preventDefault();
  const loading =document.querySelector('.modal__overlay--loading')
  const success =document.querySelector('.modal__overlay--success')
  loading.classList += " modal__overlay--visible";

  console.log('it worked')
  emailjs
    .sendForm('service_m44xoia',
      'template_4ip7p9e',
      event.target,
      'TbvszNzBRjwcDpM2c'
    ).then(() => {
      // throw new error("error");
      loading.classList.remove("modal__overlay--visible");
      success.classList += " modal__overlay--visible";
    }).catch(() => {
      loading.classList.remove("modal__overlay--visible");
      alert ("The email service is temporarily unavailable. Please contact me directly on Ryangoudreau@hotmail.com");
    })  
  
}


function toggleModal() {
    if (isModalOpen) {
      isModalOpen = false;
    return document.body.classList.remove("modal--open");
  }
  isModalOpen = true;
    // toggle modal
  document.body.classList += " modal--open";
  //console.log('toggleModal()')
}