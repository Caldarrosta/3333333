/* ===========================
   CONFIGURAZIONE / TESTO
   ===========================
   Se vuoi cambiare la frase iniziale modifica la variabile `initialMessage`.
   Se vuoi cambiare il percorso del file JSON delle immagini modifica `IMAGES_JSON`.
*/
// const initialMessage = `................................................................................................................................................`;
// const IMAGES_JSON = 'images.json'; // nome del manifest delle immagini (metti nella stessa cartella)


interface DataStruct {
    text: string;
    images: Array<{ file: string, caption: string}>
}


const TYPING_SPEED = 24; // ms per carattere (modifica per velocità)
const HEART_FALL_COUNT = 30; // numero di cuori nella cascata

/* ===========================
   TYPING ANIMATION
   =========================== */
const greetingEl = document.getElementById('greeting');
const openGalleryBtn = document.getElementById('openGalleryBtn');
let typedIndex = 0;



async function getData() {

    const response = await fetch("data.json");
    if (!response.ok) {
        console.error(response.statusText);
        return;
    }

    const result = (await response.json()) as DataStruct;

    alert(result.text)
}

getData();


// function typeText(text, onComplete){
//   greetingEl.textContent = '';
//   typedIndex = 0;
//   const words = text;
//   const timer = setInterval(()=>{
//     // aggiunge un carattere alla volta (rispetta gli spazi e i ritorni a capo)
//     greetingEl.textContent = words.slice(0, ++typedIndex);
//     // Assicura che il testo resti centrato e vada a capo automaticamente grazie al CSS
//     if(typedIndex >= words.length){
//       clearInterval(timer);
//       if(onComplete) onComplete();
//     }
//   }, TYPING_SPEED);
// }

// /* Alla fine della digitazione mostra il cuore */
// function onTypingComplete(){
//   openGalleryBtn.style.display = 'inline-flex';
//   openGalleryBtn.animate([{transform:'scale(0.6)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.9,.2,1)'});
// }

// /* Avvia typing subito */
// typeText(initialMessage, onTypingComplete);

// /* Permetti all'utente di modificare facilmente la frase: modifica `initialMessage` sopra. */

// /* ===========================
//    NAVIGAZIONE SCREEN
//    =========================== */
// const welcomeScreen = document.getElementById('welcomeScreen');
// const galleryScreen = document.getElementById('galleryScreen');

// openGalleryBtn.addEventListener('click', ()=>{ showGallery(); });

// function showGallery(){
//   welcomeScreen.setAttribute('aria-hidden','true');
//   galleryScreen.setAttribute('aria-hidden','false');
//   galleryScreen.classList.add('active');
//   // carica immagini (se non caricate)
//   if(!window.galleryLoaded) loadImages();
// }

// /* ===========================
//    CAROSELLO: caricamento immagini dal JSON
//    =========================== */
// const imageWrapper = document.getElementById('imageWrapper');
// const captionEl = document.getElementById('caption');

// let images = []; // {file,caption}
// let currentIndex = 0;
// window.galleryLoaded = false;

// async function loadImages(){
//   try{
//     const res = await fetch(IMAGES_JSON, {cache:'no-store'});
//     if(!res.ok) throw new Error('Impossibile leggere ' + IMAGES_JSON + ' (prova con un server o GitHub Pages).');
//     const data = await res.json();
//     if(!Array.isArray(data) || data.length === 0) {
//       throw new Error('images.json vuoto o malformato.');
//     }
//     images = data;
//     window.galleryLoaded = true;
//     currentIndex = 0;
//     showImage(currentIndex);
//   }catch(err){
//     console.error(err);
//     // Mostra messaggio di errore utente-friendly
//     imageWrapper.innerHTML = `<div style="color:rgba(255,255,255,0.7);max-width:680px;text-align:center;padding:20px">Errore: non riesco a caricare le immagini. Assicurati che <code>${IMAGES_JSON}</code> esista nella stessa cartella e che il sito sia servito da un server (vedi istruzioni).<br><br>${err.message}</div>`;
//     captionEl.textContent = '';
//   }
// }

// /* Mostra immagine con gestione del caricamento e fallback */
// function showImage(i){
//   if(!images || images.length===0) return;
//   currentIndex = ((i%images.length)+images.length)%images.length;
//   const item = images[currentIndex];
//   imageWrapper.innerHTML = ''; // reset
//   const img = new Image();
//   img.alt = item.caption || ('Immagine ' + (currentIndex+1));
//   img.loading = 'lazy';
//   img.src = item.file;
//   img.addEventListener('error', ()=>{
//     imageWrapper.innerHTML = `<div style="color:rgba(255,255,255,0.6);text-align:center;padding:20px">Non riesco a caricare <strong>${item.file}</strong>. Controlla il percorso.</div>`;
//     captionEl.textContent = item.caption || '';
//   });
//   img.addEventListener('load', ()=>{ /* ok */ });
//   imageWrapper.appendChild(img);
//   captionEl.textContent = item.caption || '';
// }

// /* Frecce e navigazione */
// document.getElementById('prevBtn').addEventListener('click', ()=> showImage(currentIndex-1));
// document.getElementById('nextBtn').addEventListener('click', ()=> showImage(currentIndex+1));

// /* Swipe support (touch) */
// let startX = null;
// let startTime = 0;
// const carousel = document.getElementById('carousel');

// carousel.addEventListener('touchstart', (e)=>{
//   const t = e.touches[0];
//   startX = t.clientX;
//   startTime = Date.now();
// }, {passive:true});

// carousel.addEventListener('touchend', (e)=>{
//   if(startX === null) return;
//   const t = e.changedTouches[0];
//   const dx = t.clientX - startX;
//   const dt = Date.now() - startTime;
//   startX = null;
//   if(Math.abs(dx) > 40 && dt < 600){
//     if(dx < 0) showImage(currentIndex+1);
//     else showImage(currentIndex-1);
//   }
// }, {passive:true});

// /* Doppio tocco per la cascata di cuori */
// let lastTap = 0;
// carousel.addEventListener('touchend', (e)=>{
//   const now = Date.now();
//   if(now - lastTap < 300){
//     // doppio tap
//     launchHearts(HEART_FALL_COUNT);
//   }
//   lastTap = now;
// });

// /* ===========================
//    CASCATA DI CUORI
//    =========================== */
// const heartsLayer = document.getElementById('heartsLayer');
// const bottomHeart = document.getElementById('bottomHeart');
// bottomHeart.addEventListener('click', ()=> launchHearts(HEART_FALL_COUNT));

// function launchHearts(n){
//   for(let k=0;k<n;k++){
//     createFallingHeart(k);
//   }
//   // rimuove i cuori dopo 6s per pulizia
//   setTimeout(()=>{ heartsLayer.innerHTML=''; }, 6500);
// }

// function createFallingHeart(index){
//   const el = document.createElement('div');
//   el.className = 'falling-heart';
//   el.innerText = '❤️';
//   // posizioni e durata casuali
//   const x = Math.random()*100; // percent
//   const delay = Math.random()*1.2; // sec
//   const dur = 3 + Math.random()*2.2; // sec
//   el.style.left = `calc(${x}% - 20px)`;
//   el.style.animationDuration = `${dur}s`;
//   el.style.animationDelay = `${delay}s`;
//   el.style.fontSize = `${12 + Math.random()*28}px`;
//   el.style.opacity = (0.7 + Math.random()*0.3);
//   heartsLayer.appendChild(el);
// }

// /* ===========================
//    ALTRE PICCOLE FUNZIONALITÀ
//    =========================== */

// /* Permette di riavviare la scrittura cliccando sulla frase */
// greetingEl.addEventListener('click', ()=>{
//   typeText(initialMessage, onTypingComplete);
//   openGalleryBtn.style.display='none';
// });

// /* Modalità accessibilità: invio da tastiera apre galleria */
// document.addEventListener('keydown',(e)=>{
//   if(e.key === 'Enter' && galleryScreen.getAttribute('aria-hidden') === 'true'){
//     showGallery();
//   }
// });

// /* Caricamento iniziale: se vuoi che la galleria sia già visibile, togli il commento qui sotto */
// // showGallery();
