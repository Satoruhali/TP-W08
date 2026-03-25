const statut = "confirmé";
const valeur = null ;

const message = statut === "confirmé" ? "Confirmé" : "Annulé ou autre"
const affichage = valeur ?? "Non défini";

document.getElementById("result").textContent = affichage ;

