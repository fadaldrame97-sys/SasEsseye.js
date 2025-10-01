const prompt = require("prompt-sync")();

let livres = [ 
{ isbn: "145", 
titre: "Une si longue lettre", 
auteur: "Mariama Ba", 
annee: 1988, 
disponible: true }, 

{ isbn: "234", 
    titre: "L'enfant noir",
    auteur: "Sadibou",
    annee: 2008, 
    disponible: true } 
]; 


let abonnes = [ 
{   id: 1, nom: "Fatou", 
    prenom: "ndiaye",
    email: "fatou@mail.com" } 
]; 

let emprunts = [ 
{   abonneId: 1,
    isbn: "123", 
    dateEmprunt: "2025-09-22" } 
]; 

let livre= [];
let abonés= [];
let livreemprentés= [];
let abonné=prompt("")

function PrMenu() {
    console.clear();
  console.log("===  MUNI BIB ===");
  console.log("1. Gestion livres");
   console.log("2. Gestion abonnés");
  console.log("3. Emprunter un livre");
    console.log("4. Retourner un livre");
  console.log("5. Voir les emprunts");
    console.log("0. Quitter");
}

function Gestionlivres(){

    let aj=prompt("ajoutez une tache");
    listeTaches.push({ id: 1, description: aj, isDone: false } )

    console.log(listeTaches); 
}
function Gestionabonés(){

   for (let tache of listeTaches){
        console.log(tache); 
   }

}


function emprunterlivres(){
  let id = +prompt("entrer id de tache que tu va modifiier");
    for (let task  of listeTaches ){
        if (task.id==id) {
            return task;
        }
    }

}


function retournerLivre(){
    
let description = prompt("entrer la modification de description ");
let task = cherchertache();
task.description = description;    
    
}

function voirlesemprunter(){
    let task = cherchertache();
    let index = listeTaches.indexOf(task);
    delete listeTaches[index]

    
}

function quitter(){

    console.log(); 
}


 

switch(livre){
   
    case "1" :{
   
    Gestionlivres()
}
    break

    case "2":{
    
    Gestionabonés()()

    }
    break

    case "3":{
    emprunterlivres()

 }
    break
    case"4":{
retournerLivre()
}
    
    break


    case"5":{
        
       voirlesemprunter()
        }
   break

   case"5":{
        
       quitter()
        }
    }
