/**
 * 08/01/2026
 * revision du code JavaScript
 * auteur: Yowane
 */

//la déclation de variable
//1.je déclare une variable pour enregistré le nom village
let village = "pamandzi";
console.log(village);

//2.je déclare une variable pour enregistre le de mon chanteur préf
let nomChanteur = "Dj Sozé";

//3.j'affiche dans la console le nom chanteur 
console.log(nomChanteur);
//4.le crée une variable pour enregistré l'age de chanteur
let age = 44;
console.log(age);
//5. je cree un tableau qui liste les 5 albums de mon chanteur 
let album = [
  "Faïka",
  "A dalah i chouchou",
  "Angeline",
  "Dipé",
  "fiancé"
];

//6.j'affiche dans la console les albums n°1, n°4 et n°5
console.log(album[0]);
console.log(album[3]);
console.log(album[4]);

/**
 * 7. je crée un disque CD sous form d'objet.
 * le disque 1 morceau.
 * les information du morceau sont :
 * titre:
 * nom du chanteur:
 * date de sortie:
 * durée
 * style de musique
 * compositeur
 * auteur
 * prix
 * lien vers Youtube
 */
const disqueCd = {
  titre: "Faïka",
  chanteur: "Dj Sozé",
  dateSortie: "16 juin 2013",
  duree: "3:24",
  style: "love",
  compositeur: "Dj Sozé",
  auteur: "Dj Sozé",
  prix:25.99,
  lienYoutube: "https://www.youtube.com/watch?v=Wm7wqtQ7l1o",
};

//8.j'affiche dans la console tout l'objet
console.log(disqueCd);

//9.j'affiche dans la console le lien vers Youtube de l'objet
console.log(disqueCd.lienYoutube);

//10.j'affiche dans la console le titre TOUT en MAJUSCULE 
console.log(disqueCd.titre.toUpperCase());

//11. j'affiche dans la console le style de musique tout en minuscule
console.log(disqueCd.style.toLowerCase());

//12je déclare une lise de notes: 34, 26, 86, 33, 17, 68
let notes = [
  34,
  26,
  86,
  33,
  17,
  68
];
console.log(notes);

//13.je récupere le plus grand nombre et je l'affiche dans la console
let maxNotes = Math.max(...notes)
console.log(maxNotes)

//14.j'affiche dans la console le petit nombre
let minNotes = Math.min(...notes);
console.log(minNotes);

let tableauFruits = ["Mangue", "papaye", "djack"];
let tableaulegumes = ["Demba", "tomates", "bred-mafane"];

//fusionner 2 tableaus différent
console.log(...tableauFruits, ...tableaulegumes);

//fusion
let fusionTableauxFruitsLegu = [...tableauFruits, ...tableaulegumes];
console.log(fusionTableauxFruitsLegu);

//la notion de MAP
//Une MAP permet de structurer(codes) les information sous forme de couple
//Le couple est formé d'une clé et d'une valeur ou value en anglais
//MAP() est un objet
//Je crée une ou plusieurs instances issues de l'objet MAP()
let mapVetements = new Map([
  ["t-shirt" , 100],
  ["chemise" , 200],
  ["robes" , 300],
  ["salouva" , 250]
]);
console.log("mapVetement Initial :", mapVetements);
//j'utilise des getters et setters pour manipuler la map
//getter(anglais) signifie accesseur. il permet d'accéder à la map.
//pour acceder, j'utilise la méthode get().
console.log("il ya", mapVetements.get("t-shirt"), "t-shirt");

//Setter(anglais) signifie modifieur.
//Il permet de modifier le couple dans la map ou d'ajouter un nouveau 
//pour modifier, j'utilise la méthode 
mapVetements.set("pantalon", 150);

console.log("mapVetements modifier :", mapVetements);
console.log("mapVetements", );


let text = "";
mapVetements.forEach(function(value, key){
  text += key + ' = ' + value + "\n ";
});
console.log(text);

//la méthode has() vérifie l'éxistence d'une clé dans la map
//attention à la casse. Il faut respecter les majuscule et les minuscule
console.log("es-ce qu'il ya des t-shirt? :", mapVetements.has("t-shirt"));

let couplesMap = mapVetements.entries();
console.log("couplesMap :", couplesMap);

for(let couple of couplesMap) {
  console.log(couplesMap)
};

//récuperation de la valeur
let valeurs = mapVetements.values();
console.log("valeursnmap :", valeurs)

//la boucle for() recupere chaque valeur individuellement
