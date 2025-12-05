
console.log('tableau des noms vide')
let nom =[];
//recup des choses
let input=document.getElementById('nomInput')
let button=document.getElementById('ajouterBtn');
let affichage=document.getElementById('listenoms');
let buttonAf=document.getElementById('tirerbtn');
let result=document.getElementById('resultat');

function majAffichage(){
  affichage.textContent=nom.join(' ♦ ')
}
button.addEventListener('click',function(){
  let valeur =input.value.trim() //? ici c ets juste pour recupere la chaine et enlever les espaces vides de debut et fin
  if(valeur !==''){ ///ici si ce n est pas une valeure vide apreq le trim
    nom.push(valeur); /// donc on ajoute le nom(car on a ecris qlq chose)
    majAffichage();//pr appl ma fonction 
    input.value=''; // ici c est juste pour vider le champ apres avoir ecris qlq chose
    input.focus(); //! ici c est juste focus dans l'input donc curseur revient ici 
  
  }
})

buttonAf.addEventListener('click', function () {
  if (nom.length === 0) /*lng du tabl*/ {
    result.textContent = 'Aucun nom à tirer.';
    return;
  }

  let index = Math.floor(Math.random() * nom.length);
  let tire = nom[index];
  result.textContent = `${tire} tu es éliminé ☠`;

  
  nom.splice(index, 1);/*sup el du tabl*/
  majAffichage(); /*maj mon tbl*/

});






//*ex2//

const INPUT = document.getElementById('jInput');
const BOUTON = document.getElementById('lastbtn');
const LISTE = document.getElementById('listejoueurs');

let joueurs = [];

BOUTON.addEventListener('click', function () {
  const valeur = INPUT.value.trim();

  if (valeur === '') {
    alert("Merci d'entrer un nom.");
    return; 
  }
  if (!joueurs.map(d=> d.toLowerCase()).includes(valeur.toLowerCase())){ /*pas de doubl */
    joueurs.push(valeur);

    LISTE.innerHTML = ''; 
joueurs.forEach((joueur, indice) => {
  LISTE.innerHTML += `<li>${joueur} <button onclick = "supprimer(${indice})">⛌☠︎︎⛌</button></li>`;
})

    INPUT.value = '';
    INPUT.focus();
  } else {
    alert("Ce joueur est déjà dans la liste !");
  }
});

function supprimer(indice) {
  joueurs.splice(indice, 1);
  mettreAJourListe(); 
}

function mettreAJourListe() {
  LISTE.innerHTML = '';
  joueurs.forEach((joueur, indice) => {
    LISTE.innerHTML += `<li>${joueur} <button onclick="supprimer(${indice})">⛌☠︎︎⛌</button></li>`;
  });
}

 





















/**favTrainers.forEach((trainer) => {
    UL_TRAINERS.innerHTML += `<li>${trainer}</li>`;
}); */
/*tableau.forEach( (valeur) => {}  //parcourir chacun des éléments
ELEMENT_HTML.innerHTML += 'quelque chose' //ajouter du contenu html dans un autre */



/*function loopProduct(){
  LISTE.innerHTML=''
}*/




/*⋆༺𓆩☠︎︎𓆪༻⋆*///pour btn supp

 //* ⛌☠︎︎⛌ btn supp 

/*let htmlListe = ''; /*creation variable decl variable modifi 
    for (let i = 0; i < joueurs.length; i++) {
      htmlListe += `<li>${joueurs[i]}</li>`;
    }
    LISTE.innerHTML = htmlListe*/



//nom.push('Jager'); //ajouter
//nom.push('Ackerman');
//nom.push('Arlert');
//console.log(nom[0]);//consulter une case en particulier

//afficher tout le tableau
//console.table(nom); ///affichage plus striucturé


//document.getElementById('affichage').textContent= nom;

//supprimer 
//nom.pop()///supprime tj le dernier element 
//nom.shift() supprimer tj le premier element

//nous on va utiliser celui la 
//! tableau.slice(indexdedepart,nbelementasupp)  si on ecrit pas le nb il va tt suppirmer de ce au il suit 
//nom.slice(1, 1) //*on ecrit de ou on veut commencer a supprimer
//console.log(nom);




 /// moche DIV_AFF.textContent=nom.toString();
 /// join nous laisser choisir notre separateur si c est vide () c est une ','
 //DIV_AFF.textContent=nom.join(' | ');
