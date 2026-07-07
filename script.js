// ===============================
// HAPPY BIRTHDAY QUDSY
// by Bree 🤍
// ===============================

AOS.init({
    duration: 1200,
    once: true
});

const startBtn = document.getElementById("startBtn");
const loading = document.getElementById("loading");
const content = document.getElementById("content");
const music = document.getElementById("music");
const typing = document.getElementById("typing");

const message = `Selamat ulang tahun, Sayangku. 🤍

Cieee... kesayangannya aku sekarang udah 23 tahun aja. 🤍
Makin gemes deh lihatnya, hehe.

Sekali lagi, selamat ulang tahun ya, Sayank.

Semoga dengan bertambahnya usiamu, semua hal yang selama ini kamu impikan bisa satu per satu terwujud. Semoga kamu selalu diberi kesehatan, kebahagiaan, dan semakin kuat menghadapi apa pun yang ada di depan nanti.

Oh iya, ada satu hal yang selalu pengen aku bilang...

Kalau ada apa-apa, jangan dipendam sendiri ya. Cerita ke aku. Mau itu hal kecil, hal besar, lagi senang, lagi sedih, lagi capek, lagi kesel, atau apa pun itu, cerita aja ke aku. Aku mungkin nggak selalu punya solusi, tapi aku akan selalu berusaha jadi orang yang dengerin kamu.

Semoga rezekimu juga selalu dilancarkan, semua urusanmu dipermudah, dan setiap langkah yang kamu ambil selalu diberi jalan terbaik oleh semesta.

Dan selama kamu masih memilih aku menjadi pendampingmu, entah untuk hari ini, besok, atau semoga sampai nanti... aku akan terus berusaha menjadi rumah buat kamu.

Tempat kamu pulang.

Tempat kamu merasa tenang.

Tempat kamu bisa menjadi diri kamu sendiri tanpa harus berpura-pura menjadi siapa pun.

Kamu boleh cerita apa aja ke aku.

Kamu boleh mengeluh, marah, sedih, nangis, atau sekadar ingin didengarkan.

Pokoknya selama kamu masih memilih aku, aku akan terus berusaha memberikan yang terbaik yang aku bisa.

Dan satu doa lagi...

Semoga umur kita sama-sama panjang, sama-sama diberi kesehatan, dan semoga kita masih bisa terus berjalan bersama sampai waktu yang semesta izinkan.

Aku mungkin bukan orang yang sempurna.

Kalau kata lagunya Denny Caknan...

"Aku pancen ora sempurna, gampang terluka. Tapi yen wes bab setya, aku juara."

Mungkin aku memang masih banyak kurangnya.

Tapi satu hal yang selalu ingin aku usahakan adalah tetap setia, tetap menemanimu, dan tetap memilihmu setiap hari.

Hari ini adalah hari spesialmu.

Dan aku berharap...

Aku masih bisa mengucapkan "Selamat ulang tahun, Sayank" di tahun-tahun berikutnya.

Terima kasih sudah hadir di hidupku.

Aku akan selalu menyayangi kamu, lebih dari apa pun.

Happy Birthday, Sayank. 🤍

— Almer`;

startBtn.onclick = () => {

    loading.style.opacity = "0";

    setTimeout(() => {

        loading.style.display = "none";

        content.classList.remove("hidden");

        music.play();

        typeWriter();

        createHearts();

        drawStars();

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    },800);

}

let i = 0;

function typeWriter(){

    if(i < message.length){

        typing.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter,35);

    }

}

// =======================
// Floating Hearts
// =======================

function createHearts(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="❤";

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=(18+Math.random()*25)+"px";

        heart.style.animationDuration=(4+Math.random()*3)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },7000);

    },250);

}

// =======================
// Lightbox
// =======================

const photos=document.querySelectorAll(".photos img");

const lightbox=document.getElementById("lightbox");

const lightboxImage=document.getElementById("lightboxImage");

const close=document.getElementById("closeLightbox");

photos.forEach(photo=>{

    photo.onclick=()=>{

        lightbox.classList.remove("hidden");

        lightboxImage.src=photo.src;

    }

});

close.onclick=()=>{

    lightbox.classList.add("hidden");

}

lightbox.onclick=(e)=>{

    if(e.target===lightbox){

        lightbox.classList.add("hidden");

    }

}

// =======================================
// STAR BACKGROUND
// =======================================

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

for(let i=0;i<180;i++){

    stars.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        r:Math.random()*2,

        s:Math.random()*0.4+0.1

    });

}

function drawStars(){

    animateStars();

}

function animateStars(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="white";

    stars.forEach(star=>{

        ctx.beginPath();

        ctx.arc(

            star.x,

            star.y,

            star.r,

            0,

            Math.PI*2

        );

        ctx.fill();

        star.y+=star.s;

        if(star.y>canvas.height){

            star.y=0;

            star.x=Math.random()*canvas.width;

        }

    });

    requestAnimationFrame(animateStars);

}

setInterval(()=>{

    const shooting=document.createElement("div");

    shooting.style.position="fixed";

    shooting.style.top=Math.random()*250+"px";

    shooting.style.left="-150px";

    shooting.style.width="140px";

    shooting.style.height="2px";

    shooting.style.background="linear-gradient(to right,white,transparent)";

    shooting.style.transform="rotate(-20deg)";

    shooting.style.zIndex="100";

    shooting.style.transition="2s linear";

    document.body.appendChild(shooting);

    setTimeout(()=>{

        shooting.style.left="120vw";

        shooting.style.top=(Math.random()*350+150)+"px";

    },30);

    setTimeout(()=>{

        shooting.remove();

    },2300);

},7000);


function fireworks(){

    for(let i=0;i<100;i++){

        const p=document.createElement("div");

        p.innerHTML="✨";

        p.style.position="fixed";

        p.style.left="50%";

        p.style.top="50%";

        p.style.fontSize=(10+Math.random()*18)+"px";

        p.style.pointerEvents="none";

        p.style.transition="2s ease-out";

        document.body.appendChild(p);

        const x=(Math.random()-0.5)*700;

        const y=(Math.random()-0.5)*700;

        setTimeout(()=>{

            p.style.transform=`translate(${x}px,${y}px)`;

            p.style.opacity="0";

        },50);

        setTimeout(()=>{

            p.remove();

        },2200);

    }

}


const ending = document.querySelector(".ending");

let firePlayed = false;

window.addEventListener("scroll",()=>{

    const top = ending.getBoundingClientRect().top;

    if(top < window.innerHeight/2 && !firePlayed){

        firePlayed = true;

        fireworks();

    }

});