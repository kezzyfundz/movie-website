


$(document).ready(function() {
  $('.owl-carousel').owlCarousel({
    items: 1,
    margin: 20,
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    nav: true,
    dots: true,
    responsive: true,
    // autoPlay: true,
    responsive: {
      0: { items: 1, dots: false },
      487: { items: 1, dots: false },
      768: { items: 2, dots: false },
      992: { items: 3, dots: false }
    }
  });
});

  $('.owl-carousel1').owlCarousel({
    items: 5,
    margin: 20,
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    nav: true,
    dots: true,
    responsive: true,
    // autoPlay: true,
    responsive: {
      0: { items: 2, 
        dots: false
      },
      487: { items: 2, dots: false },
      768: { items: 3, dots: false },
      992: { items: 4, dots: false }
    }
  });

  $('.owl-carousel2').owlCarousel({
    items: 5,
    margin: 20,
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    nav: true,
    dots: true,
    responsive: true,
    // autoPlay: true,
    responsive: {
      0: { items: 2, 
        dots: false
      },
      487: { items: 2, dots: false },
      768: { items: 3, dots: false },
      992: { items: 4, dots: false }
    }
  });
  $('.owl-carousel4').owlCarousel({
    items: 1,
    loop: true,
    autoplay: true,
    autoplayTimeout: 4000,
     autoplayHoverPause: true,
    dots: true,
    nav: false,
    animateOut: 'fadeOut',
    animateIn: 'fadeIn'
  });

  let mynavlinks = document.querySelectorAll('.nav-link')

mynavlinks.forEach((Link) =>{
    Link.addEventListener('click', function(){
        mynavlinks.forEach((otherLink) => otherLink.classList.remove('activ')) 
        Link.classList.add('activ')
    })
 })


   let mynavbar = document.querySelector('.mynavbar')
let heroSection = document.querySelector('.heropage')

window.addEventListener('scroll', function(){
    let heroTop = heroSection.offsetTop
    let heroHeight = heroSection.offsetHeight
     let heroMidpoint = (heroTop + heroHeight / 2); // Adjusted for navbar height

  if (this.window.scrollY > heroMidpoint){
    mynavbar.classList.add('fixed')
  }
  else{
    mynavbar.classList.remove('fixed')
  }
})
let scrolbar = document.querySelectorAll('.scrolbar')
window.addEventListener ('scroll', function(){
 if(window.scrollY > heroSection.offsetTop + heroSection.offsetHeight/2){
    scrolbar.forEach((bar) => bar.classList.remove('hide'))
 }else{
    scrolbar.forEach((bar) => bar.classList.add('hide'))
   }
})


    setTimeout(function() {
    $('.preloader').fadeOut('slow');
  }, 5000);
  // ...existing code...

$('.navbar-toggler').on('click', function() {
  $(this).toggleClass('opened');
  $(this).find('.navbar-toggler-icon').toggleClass('d-none');
  $(this).find('.close-icon').toggleClass('d-none');
});
document.addEventListener('DOMContentLoaded', function() {
  const downloadBtn = document.getElementById('download-button');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function(){
      let downloadOption = document.getElementById('download-option').value;
      const downloadLink = 'https:';
      document.getElementById("download-link").innerHTML = `Your download will start shortly.... <a href="${downloadLink}">click here if it doesnt start </a>`;
    });
  }
 
  // ...existing code...
});
