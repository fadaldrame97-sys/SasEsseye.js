let books = [];
let subscribers = [];
let borrowings = [];

// Fonction pour afficher le menu principal
function showMenu() {
  console.clear();
  console.log("=== MENU BIBLIOTHÈQUE ===");
  console.log("1. Ajouter un livre");
  console.log("2. Ajouter un abonné");
  console.log("3. Emprunter un livre");
  console.log("4. Retourner un livre");
  console.log("5. Lister les livres");
  console.log("6. Lister les abonnés");
  console.log("0. Quitter");

  const choice = prompt("Choisissez une option : ");

  if (choice === "1") {
    addBook();
  } else if (choice === "2") {
    addSubscriber();
  } else if (choice === "3") {
    borrowBook();
  } else if (choice === "4") {
    returnBook();
  } else if (choice === "5") {
    listBooks();
  } else if (choice === "6") {
    listSubscribers();
  } else if (choice === "0") {
    console.log("Merci d’avoir utilisé le système de gestion de bibliothèque !");
    return;
  } else {
    console.log("Option invalide.");
    waitForEnter(showMenu);
  }
}

// Fonction pour ajouter un livre
function addBook() {
  const title = prompt("Entrez le titre du livre : ");
  const author = prompt("Entrez l'auteur du livre : ");

  books.push({ title, author });
  console.log(`Livre ajouté : "${title}" de ${author}`);

  waitForEnter(showMenu);
}

// Fonction pour ajouter un abonné
function addSubscriber() {
  const name = prompt("Entrez le nom de l’abonné : ");
  subscribers.push({ name });
  console.log(`Abonné ajouté : ${name}`);

  waitForEnter(showMenu);
}

// Fonction pour emprunter un livre
function borrowBook() {
  if (books.length === 0 || subscribers.length === 0) {
    console.log("Il n'y a pas de livres ou d'abonnés. Veuillez d'abord ajouter des livres et des abonnés.");
    waitForEnter(showMenu);
    return;
  }

  listBooks();
  const bookIndex = prompt("Entrez le numéro du livre à emprunter : ");
  const book = books[bookIndex - 1];

  if (!book) {
    console.log("Livre non trouvé.");
    waitForEnter(showMenu);
    return;
  }

  listSubscribers();
  const subscriberIndex = prompt("Entrez le numéro de l’abonné : ");
  const subscriber = subscribers[subscriberIndex - 1];

  if (!subscriber) {
    console.log("Abonné non trouvé.");
    waitForEnter(showMenu);
    return;
  }

  borrowings.push({ book, subscriber });
  console.log(`${subscriber.name} a emprunté "${book.title}"`);

  waitForEnter(showMenu);
}

// Fonction pour retourner un livre
function returnBook() {
  if (borrowings.length === 0) {
    console.log("Il n'y a pas de livres empruntés.");
    waitForEnter(showMenu);
    return;
  }

  listBorrowings();
  const borrowIndex = prompt("Entrez le numéro de l’emprunt à retourner : ");
  const borrowing = borrowings[borrowIndex - 1];

  if (!borrowing) {
    console.log("Emprunt non trouvé.");
    waitForEnter(showMenu);
    return;
  }

  borrowings.splice(borrowIndex - 1, 1); // Supprime l'emprunt
  console.log(`${borrowing.subscriber.name} a retourné "${borrowing.book.title}"`);

  waitForEnter(showMenu);
}

// Fonction pour lister les livres
function listBooks() {
  if (books.length === 0) {
    console.log("Il n'y a aucun livre dans la bibliothèque.");
    return;
  }

  console.log("Liste des livres :");
  books.forEach((book, index) => {
    console.log(`${index + 1}. "${book.title}" de ${book.author}`);
  });
}

// Fonction pour lister les abonnés
function listSubscribers() {
  if (subscribers.length === 0) {
    console.log("Il n'y a aucun abonné.");
    return;
  }

  console.log("Liste des abonnés :");
  subscribers.forEach((subscriber, index) => {
    console.log(`${index + 1}. ${subscriber.name}`);
  });
}

// Fonction pour lister les emprunts en cours
function listBorrowings() {
  if (borrowings.length === 0) {
    console.log("Aucun emprunt en cours.");
    return;
  }

  console.log("Emprunts en cours :");
  borrowings.forEach((borrowing, index) => {
    console.log(`${index + 1}. ${borrowing.subscriber.name} a emprunté "${borrowing.book.title}"`);
  });
}

// Fonction pour attendre que l'utilisateur appuie sur une touche avant de revenir au menu
function waitForEnter(callback) {
  prompt("Appuyez sur Entrée pour continuer...");
  callback();
}

// Démarre l'application
showMenu();