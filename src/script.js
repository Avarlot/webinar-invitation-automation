function triggerAddEmailToEvent() {
  // Récupérer la feuille active
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Vérifiez que la modification concerne l'ajout d'une ligne avec un email dans la colonne B
  var lastRow = sheet.getLastRow();
  var email = sheet.getRange(lastRow, 2).getValue(); // Récupère l'email dans la colonne B

  // Vérifie que l'email est valide
  if (email) {
    addEmailToEvent(email);
  } else {
    Logger.log("Aucun email trouvé dans la colonne B");
  }
}

function testPersonne() {
  // Récupérer la feuille active
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Récupérer la liste des emails dans la colonne B
  var emailRange = sheet.getRange(1, 2, sheet.getLastRow(), 1); // Colonne B (de la première à la dernière ligne)
  var emails = emailRange.getValues().map(function(row) { return row[0]; }); // Extraire les emails dans un tableau
  
  // L'ID de l'événement existant (utilisez l'ID que vous avez obtenu)
  var eventId = '54rqucp8l6lghaffkn32k237s2@google.com'; // Remplacez ceci par l'ID réel de votre événement
  
  // Accéder à votre calendrier Google
  var calendar = CalendarApp.getDefaultCalendar();
  
  try {
    // Chercher l'événement avec cet ID
    var event = calendar.getEventById(eventId);

    // Vérifier si l'événement existe
    if (event) {
      // Récupérer la liste des invités actuels
      var currentGuests = event.getGuestList().map(function(guest) { return guest.getEmail(); });
      Logger.log("Liste des invités actuels : " + currentGuests.join(", "));
      
      // Comparer et ajouter les nouveaux emails
      emails.forEach(function(email) {
        if (currentGuests.indexOf(email) === -1) { // Si l'email n'est pas encore dans la liste des invités
          addEmailToEvent(email, event); // Ajouter l'email à l'événement
        } else {
          Logger.log("L'email déjà présent : " + email);
        }
      });
    } else {
      Logger.log("L'événement avec l'ID spécifié n'existe pas.");
    }
  } catch (error) {
    Logger.log("Erreur : " + error.message);
  }
}

function addEmailToEvent(email, event) {
  try {
    // Ajouter l'email comme invité à l'événement
    event.addGuest(email);
    Logger.log("Email ajouté à l'événement : " + email);
  } catch (error) {
    Logger.log("Erreur lors de l'ajout de l'email : " + email + " | " + error.message);
  }
}

