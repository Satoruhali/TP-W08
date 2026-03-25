//Pseudo code clone palnity 
// On a une heure = nombre entier 
//Si l'heure n'es pas un nombre valide = (undefined) 
// ou pas entre 0 et 23 alors afficher un message "invalide"
//Si l'heure est strinctement inférieur a 12 alors matin  
//Si l'heure est strictement inférieur à 18 alors c'est l'après midi 
//Sinon c'est le soir 


const heure = 11;

let periode ;
if (typeof heure == Number || Number.isNaN(heure) || heure < 0 || heure >23){
periode = invalide ;
}
else if (heure < 12){
    periode = "matin" ;
} 

else if (heure < 18 ){
    periode = "après-midi"; 
} 
else {
    periode = "soir";
}

document.getElementById("result").textContent = periode ;