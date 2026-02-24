function playMusic() {
  const music = document.getElementById("music");
  music.play();
  alert("Bonne fête 🎉 Profite de chaque instant ❤️");
}

const text = "Joyeux anniversaire à la plus belle personne ✨";
let i = 0;

function type() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 80);
  }
}
type();

function enter() {
  document.querySelector(".intro").style.display = "none";
  document.querySelector(".main").style.display = "block";
}
function answer(liked) {
  const result = document.getElementById("result");

  if (liked) {
    result.innerHTML = `
      💖💖 OUF…  
      Franchement j’avais le cœur qui battait 😭  
      Je suis trop content que ça t’ait plu.  
      Tu mérites mille fois plus que ça 💫
    `;
    confetti();
  } else {
    result.innerHTML = `
      🥺 Oh mince…  
      Désolé si c’était pas ouf.  
      Promis, la prochaine fois je ferai encore mieux 💌  
      Merci d’avoir été honnête ❤️
    `;
  }
}
function confetti() {
  for (let i = 0; i < 30; i++) {
    const c = document.createElement("span");
    c.innerHTML = "🎉";
    c.style.position = "fixed";
    c.style.left = Math.random() * 100 + "vw";
    c.style.top = "-10px";
    c.style.fontSize = "2rem";
    c.style.animation = "fall 3s linear";
    document.body.appendChild(c);

    setTimeout(() => c.remove(), 3000);
  }
}