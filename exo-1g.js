const SPAN_MAX = document.getElementById("max")
const BTN_EASY = document.getElementById('btnfacile');
const BTN_MEDIUM = document.getElementById('btnmoyen');
const BTN_DIFFIULT = document.getElementById('btndifficile');

let tentativesRestantes;
let max;
let nombreATrouver;

BTN_EASY.addEventListener('click', () => {
  tentativesRestantes = 5;
  max = 10;


  nombreATrouver = Math.floor(Math.random() * max) + 1

  SPAN_MAX.textContent = max;

  document.getElementById("tentatives").innerText =
  `Tentatives restantes ☠ : ${tentativesRestantes}`;
})

BTN_MEDIUM.addEventListener('click',()=>{
  tentativesRestantes=10
  max=50

  nombreATrouver = Math.floor(Math.random() * max) + 1
  SPAN_MAX.textContent=max;

  document.getElementById("tentatives").innerText =
  `Tentatives restantes ☠ : ${tentativesRestantes}`;
})
BTN_DIFFIULT.addEventListener('click',()=>{
  tentativesRestantes=15
  max=1000

  nombreATrouver = Math.floor(Math.random() * max) + 1
  SPAN_MAX.textContent=max;

  document.getElementById("tentatives").innerText =
  `Tentatives restantes ☠ : ${tentativesRestantes}`;
})





function verifier() {
  const val = document.getElementById("proposition").valueAsNumber;

  if (isNaN(val) || val < 1 || val > max) {
    document.getElementById("resultat").innerText =
      "☢ hmm relis stp la consigne ...☢ ";
    return;
  }

  tentativesRestantes--;

  if (val === nombreATrouver) {
    document.getElementById("resultat").innerText =
      ` Il était temps... bon bravo, j'imagine? ☹  Le nombre était bien ${nombreATrouver}`;
    document.getElementById("tentatives").innerText = "";
    return;
    
  } else if (val < nombreATrouver) {
    document.getElementById("resultat").innerText = `C'est plus ⇯ grand que  ${val}`;
  } else {
    document.getElementById("resultat").innerText = `C'est plus ☟ petit que  ${val}`;
  }

  if (tentativesRestantes <= 0) {
    document.getElementById("resultat").innerText =
      ` ☠ MuhaHa Perdu ☠ ! Le nombre était ${nombreATrouver}`;
    document.getElementById("tentatives").innerText = "";
  } else {
    document.getElementById("tentatives").innerText =
      `Tentatives restantes : ${tentativesRestantes}`;
  }
}
