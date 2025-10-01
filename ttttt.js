const readline = require('readline');

// Stockage en mémoire
let books = [];
let subscribers = [];
let borrowings = [];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Utilitaires
function waitForEnter(callback) {
  rl.question("\nAppuyez sur Entrée pour continuer...", () => {
    callback();
  });
}

function mainMenu() {
  console.clear();
  console.log("=== BIBLIOTHÈQUE MUNICIPALE DE CASABLANCA ===");
  console.log("1. Gérer les livres");
  console.log("2. Gérer les abonnés");
  console.log("3. Emprunter un livre");
  console.log("4. Retourner un livre");
  console.log("5. Voir les emprunts");
  console.log("0. Quitter");

  rl.question("\nChoisissez une option : ", (answer) => {
    switch (answer) {
      case "1":
        bookMenu();
        break;
      case "2":
        subscriberMenu();
        break;
      case "3":
        borrowBook();
        break;
      case "4":
        returnBook();
        break;
      case "5":
        listBorrowings();
        break;
      case "0":
        console.log("Merci d’avoir utilisé notre système !");
        rl.close();
        break;
      default:
        console.log("Option invalide.");
        waitForEnter(mainMenu);
    }
  });
}

//////////////////////////////
// GESTION DES LIVRES
//////////////////////////////
function bookMenu() {
  console.clear();
  console.log("=== GESTION DES LIVRES ===");
  console.log("1. Ajouter un livre");
  console.log("2. Rechercher un livre");
  console.log("3. Trier les livres par titre");
  console.log("4. Lister tous les livres");
  console.log("0. Retour");

  rl.question("\nChoisissez une option : ", (answer) => {
    switch (answer) {
      case "1":
        rl.question("Titre : ", (title) => {
          rl.question("Auteur : ", (author) => {
            books.push({ id: books.length + 1, title, author });
            console.log("✅ Livre ajouté !");
            waitForEnter(bookMenu);
          });
        });
        break;
      case "2":
        rl.question("Titre ou auteur à rechercher : ", (query) => {
          const results = books.filter(b =>
            b.title.toLowerCase().includes(query.toLowerCase()) ||
            b.author.toLowerCase().includes(query.toLowerCase())
          );
          if (results.length === 0) {
            console.log("Aucun livre trouvé.");
          } else {
            console.log("Résultats :");
            results.forEach(b => console.log(`${b.id}. "${b.title}" - ${b.author}`));
          }
          waitForEnter(bookMenu);
        });
        break;
      case "3":
        books.sort((a, b) => a.title.localeCompare(b.title));
        console.log("Livres triés par titre.");
        waitForEnter(bookMenu);
        break;
      case "4":
        if (books.length === 0) {
          console.log("Aucun livre disponible.");
        } else {
          books.forEach(b => console.log(`${b.id}. "${b.title}" - ${b.author}`));
        }
        waitForEnter(bookMenu);
        break;
      case "0":
        mainMenu();
        break;
      default:
        console.log("Option invalide.");
        waitForEnter(bookMenu);
    }
  });
}

//////////////////////////////
// GESTION DES ABONNÉS
//////////////////////////////
function subscriberMenu() {
  console.clear();
  console.log("=== GESTION DES ABONNÉS ===");
  console.log("1. Ajouter un abonné");
  console.log("2. Lister les abonnés");
  console.log("0. Retour");

  rl.question("\nChoisissez une option : ", (answer) => {
    switch (answer) {
      case "1":
        rl.question("Nom de l’abonné : ", (name) => {
          subscribers.push({ id: subscribers.length + 1, name });
          console.log(" Abonné ajouté !");
          waitForEnter(subscriberMenu);
        });
        break;
      case "2":
        if (subscribers.length === 0) {
          console.log("Aucun abonné trouvé.");
        } else {
          subscribers.forEach(s => console.log(`${s.id}. ${s.name}`));
        }
        waitForEnter(subscriberMenu);
        break;
      case "0":
        mainMenu();
        break;
      default:
        console.log("Option invalide.");
        waitForEnter(subscriberMenu);
    }
  });
}

//////////////////////////////
// EMPRUNT
//////////////////////////////
function borrowBook() {
  console.clear();
  if (books.length === 0 || subscribers.length === 0) {
    console.log("Ajoutez d'abord des livres et des abonnés.");
    return waitForEnter(mainMenu);
  }

  console.log("=== EMPRUNTER UN LIVRE ===");
  console.log("Livres disponibles :");

  const availableBooks = books.filter(book => !borrowings.find(b => b.book.id === book.id));
  if (availableBooks.length === 0) {
    console.log("Aucun livre disponible pour emprunt.");
    return waitForEnter(mainMenu);
  }

  availableBooks.forEach(b => console.log(`${b.id}. "${b.title}" - ${b.author}`));
  rl.question("ID du livre : ", (bookId) => {
    const book = books.find(b => b.id == bookId);
    if (!book || borrowings.find(b => b.book.id == book.id)) {
      console.log("❌ Livre invalide ou déjà emprunté.");
      return waitForEnter(mainMenu);
    }

    console.log("Abonnés :");
    subscribers.forEach(s => console.log(`${s.id}. ${s.name}`));
    rl.question("ID de l’abonné : ", (subscriberId) => {
      const subscriber = subscribers.find(s => s.id == subscriberId);
      if (!subscriber) {
        console.log("❌ Abonné non trouvé.");
        return waitForEnter(mainMenu);
      }

      borrowings.push({ book, subscriber, date: new Date() });
      console.log(`📚 ${subscriber.name} a emprunté "${book.title}"`);
      waitForEnter(mainMenu);
    });
  });
}

//////////////////////////////
// RETOUR
//////////////////////////////
function returnBook() {
  console.clear();
  if (borrowings.length === 0) {
    console.log("Aucun emprunt en cours.");
    return waitForEnter(mainMenu);
  }

  console.log("=== RETOUR D'UN LIVRE ===");
  borrowings.forEach((b, i) => {
    console.log(`${i + 1}. "${b.book.title}" - emprunté par ${b.subscriber.name}`);
  });

  rl.question("Numéro de l’emprunt à retourner : ", (index) => {
    const idx = parseInt(index) - 1;
    if (idx < 0 || idx >= borrowings.length) {
      console.log("❌ Numéro invalide.");
      return waitForEnter(mainMenu);
    }

    const returned = borrowings.splice(idx, 1)[0];
    console.log(`✅ Livre "${returned.book.title}" retourné par ${returned.subscriber.name}.`);
    waitForEnter(mainMenu);
  });
}

//////////////////////////////
// LISTE DES EMPRUNTS
//////////////////////////////
function listBorrowings() {
  console.clear();
  console.log("=== EMPRUNTS EN COURS ===");

  if (borrowings.length === 0) {
    console.log("Aucun emprunt.");
  } else {
    borrowings.forEach((b, i) => {
      console.log(`${i + 1}. "${b.book.title}" par ${b.subscriber.name} le ${b.date.toLocaleDateString()}`);
    });
  }

  waitForEnter(mainMenu);
}

//////////////////////////////
// DÉMARRAGE
//////////////////////////////
mainMenu();
