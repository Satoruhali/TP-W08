
function tarif(age, estMembre){
    if (age < 0 || age > 120) return "Âge invalide";

    if (age < 18) return "Non admis";

if (estMembre) return "Tarif réduit";
 return "Tarif plein";
    
}

const message =  tarif(25 , true )

document.getElementById("result").textContent = message;