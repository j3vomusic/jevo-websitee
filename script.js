// SLIDER MUSICALE
const tracks = ["musica1.mp3","musica2.mp3","musica3.mp3"];
let current = 0;
const audio = new Audio(tracks[current]);

function nextTrack() {
current = (current + 1) % tracks.length;
audio.src = tracks[current];
audio.play();
}

function prevTrack() {
current = (current - 1 + tracks.length) % tracks.length;
audio.src = tracks[current];
audio.play();
}

// SCROLL ANIMATION
const sections = document.querySelectorAll('section, .about');
window.addEventListener('scroll', () => {
sections.forEach(section => {
const rect = section.getBoundingClientRect();
if(rect.top < window.innerHeight - 100) {
section.style.opacity = 1;
section.style.transform = 'translateY(0)';
} else {
section.style.opacity = 0;
section.style.transform = 'translateY(20px)';
}
});
});

// FADE-IN ALL’APERTURA
window.addEventListener('load', () => {
document.querySelector('.hero').classList.add('show');
});

// FADE-OUT VIDEO DURANTE SCROLL
const hero = document.querySelector('.hero video');
window.addEventListener('scroll', () => {
const heroHeight = hero.parentElement.offsetHeight; // altezza sezione Hero
let scrollY = window.scrollY;
// calcola opacità da 1 a 0 mentre scrolli la Hero
let newOpacity = 1 - (scrollY / heroHeight);
if(newOpacity < 0) newOpacity = 0;
hero.style.opacity = newOpacity;
});
