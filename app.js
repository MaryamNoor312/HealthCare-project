AOS.init({ once: true, duration: 1000, easing: 'ease-out-quart' });

document.getElementById('heroForm').addEventListener('submit', function(e) {
  e.preventDefault();
  Swal.fire({
    icon: 'success',
    title: 'Appointment Requested!',
    html: '<p class="text-lg">Thank you! We will call you shortly to confirm.</p>',
    confirmButtonColor: '#0D9488'
  });
  this.reset();
});

let doctorIndex = 0;
const carousel = document.getElementById('doctorsCarousel');
const cardWidth = 336;

function nextDoctor() {
  if (doctorIndex < carousel.children.length - 3) {
    doctorIndex++;
    carousel.style.transform = `translateX(-${doctorIndex * cardWidth}px)`;
  }
}

function prevDoctor() {
  if (doctorIndex > 0) {
    doctorIndex--;
    carousel.style.transform = `translateX(-${doctorIndex * cardWidth}px)`;
  }
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

document.getElementById('menuBtn').addEventListener('click', function() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('hidden');
  this.querySelector('i').classList.toggle('fa-bars');
  this.querySelector('i').classList.toggle('fa-times');
});