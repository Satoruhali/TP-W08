const creneauLibre = true ;
const placeDisponible = false;

let message ;

if (!creneauLibre || !placeDisponible){

if (!creneauLibre)  message = "Créneau pris";
else message = "Indisponible"; 

}
else if (creneauLibre && placeDisponible) {
 message = "Tu peut réserver ";
}
else {
    message = "Indisponible";
}

document.getElementById("result").textContent = message ;