//  age
const INPUT_NB1 = document.getElementById('nb1');
const BTN_VALIDER1 = document.getElementById('valider1');
const P_RESULTAT1 = document.getElementById('resultat1');

BTN_VALIDER1.addEventListener('click', () => {
    let nombreATester = INPUT_NB1.valueAsNumber;
    
    //isNan <0 > 120
    
    if(nombreATester > 17){
        P_RESULTAT1.textContent = `La personne ${nombreATester} est majeure`;
    } else {
        P_RESULTAT1.textContent = `La personne ${nombreATester} est mineure`;
        alert('non non pas pour toi !');
    }
});

// année bissextile
const INPUT_NB2 = document.getElementById('nb2');
const BTN_VALIDER2 = document.getElementById('valider2');
const P_RESULTAT2 = document.getElementById('resultat2');

BTN_VALIDER2.addEventListener('click', () => {
    let nombreATester = INPUT_NB2.valueAsNumber;

    if ((nombreATester % 4 === 0 && nombreATester % 100 !== 0) || (nombreATester % 400 === 0)) {
        P_RESULTAT2.textContent = `L'année ${nombreATester} est bissextile`;
    } else {
        P_RESULTAT2.textContent = `L'année ${nombreATester} n'est pas bissextile`;
    }
});
 
//boissons exercice 3  

const INPUT_CODE = document.getElementById('Code');
const BTNOK = document.getElementById('btnok');
const RESULTAT3 = document.getElementById('resultat3');

BTNOK.addEventListener('click', () => {
    const code=INPUT_CODE.value
    let message=""
    let image=""

    switch(code) {
        case "542" :
        message= 'voila votre café'
        break;
        case "421" :
        message = 'voila votre thé'
        break;
        case "623" :
        message= 'voila votre café'
        break;

    }
   resultat.textContent=messsage
   console.log(message);

});
