// --- Typing Animation ---
const typingText = "Frontend Developer | JavaScript | React";
let i = 0;
function typing() {
  if(i < typingText.length) {
    document.getElementById("typing").innerHTML += typingText.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}
typing();

// Select button
 function toggleTheme() {
  const body = document.body;
  body.classList.toggle('dark-mode'); // CSS me jo hai wahi toggle
}

// --- Smooth Scroll ---
const links = document.querySelectorAll('.navbar a');
links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if(target){
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// --- Navbar Active on Scroll ---
window.addEventListener('scroll', () => {
  const fromTop = window.scrollY + 120;
  links.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if(section && section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop){
      link.style.fontWeight = "700";
      link.style.color = "#00c6ff";
    } else {
      link.style.fontWeight = "400";
      link.style.color = "";
    }
  });
});

// --- Floating Cards ---
const cards = document.querySelectorAll('.card');
cards.forEach((card,index)=>{
  card.style.animation=`float 3s ease-in-out infinite`;
  card.style.animationDelay=`${index*0.3}s`;
});