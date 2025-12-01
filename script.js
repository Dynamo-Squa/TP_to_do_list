const titreInput = document.getElementById("titre");
const categorieInput = document.getElementById("categorie");
const descriptionInput = document.getElementById("description");
const ajouterBtn = document.getElementById("ajouter");
const restartBtn = document.getElementById("restart_button");
const sectionTask = document.getElementById("mes_taches");
const afficherBtn = document.getElementById("afficher")
const supprBtn = document.getElementById("supprimer")
const dialog = document.querySelector("dialog");
const closeButton = document.querySelector("#fermer");

let id = 1;
let todos = [];

// Cette fonction va échapper les caractères permettant l'ajout de balises
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
function dateActuelle(){
    let date = new Date();
    let dateActu = String(date.toLocaleDateString());
    return dateActu;

}
function heureActuelle(){
    let heure = new Date();
    let heureActu = String(heure.toLocaleTimeString())
    return heureActu;
}
function displayTask(todoObject){

    const article = document.createElement('article');
    article.innerHTML = 
            `
            <h3>${todoObject.titre}</h3>
            <span class="titre_span">${escapeHtml(todoObject.categorie)}</span>
            <span class="date_span">crée le ${escapeHtml(todoObject.date)} ${escapeHtml(todoObject.heure)}</span>
            <button id="afficher" class="afficher" onclick="displayPopup(${todoObject.id})">Afficher</button>
            <button id="modifier" class="modifier">Modifier</button>
            <button id="supprimer" class="supprimer" onclick="supprTodo(${todoObject.id})">Supprimer</button>
            
            `
    sectionTask.appendChild(article);
    saveTodos();


}

function displayPopup(todoId){
    if (todoId === id){
        dialog.showModal();
        closeButton.addEventListener("click", () => {
        dialog.close();
        console.log("ok")
    });
    }
}

function supprTodo(todoId){
        if (confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")){
            
            todos = todos.filter((todo) => todo.id != todoId);
            saveTodos();
            loadTodos();

    }
    
}
function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(todos));
}
function loadTodos(){
    const articles = document.querySelectorAll("section article")
    articles.forEach(function(article){
        
            article.remove();
    })
    const todosString = localStorage.getItem("todos");
  if (!todosString) return;

  todos = JSON.parse(todosString);

  todos.forEach(function (todo) {
    if (todo.id >= id) {
      id = todo.id + 1;
    }
    console.log("nextid", id);
    displayTask(todo);
  });
}

function addTodo(){
    const todoTitre = titreInput.value.trim();
    const todoCategorie = categorieInput.value.trim();
    const description = descriptionInput.value.trim();
    const todoDate = dateActuelle();
    const todoHeure = heureActuelle();
    if (todoTitre === ""){
        return;
    }
    const todoObject = {"id":id, "titre":todoTitre, "categorie":todoCategorie, "description":description, "date":todoDate, "heure":todoHeure}
    todos.push(todoObject);
    id++;

    displayTask(todoObject);
    titreInput.value = "";
    console.log("hello");
}


ajouterBtn.addEventListener("click", addTodo);
loadTodos();
