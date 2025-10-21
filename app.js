function smartATM() {
  var amount = +(document.getElementById("amountInput").value);
  var notes = [5000, 1000, 500, 100, 50, 20, 10];
  var totalNotes = 0;
  var notesList = document.getElementById("notesList");
  var totalNotesText = document.getElementById("totalNotes");
  var errorMsg = document.getElementById("errorMsg");
  var outputDiv = document.getElementById("output");

  notesList.innerHTML = "";
  totalNotesText.innerHTML = "";
  errorMsg.style.display = "none";
  outputDiv.style.display = "none";

  if (!(amount) || amount <= 0) {
    errorMsg.innerText = "Please enter a valid amount.";
    errorMsg.style.display = "block";
    return;
  }

  if (amount % 10 !== 0) {
    errorMsg.innerText = "Amount must be in multiples of 10.";
    errorMsg.style.display = "block";
    return;
  }

  outputDiv.style.display = "block";

  for (var i = 0; i < notes.length; i++) {
    var note = notes[i];
    var count = Math.floor(amount / note);
    amount = amount % note;
    totalNotes = totalNotes + count;
    notesList.innerHTML = notesList.innerHTML + "<p>" + note + ": " + count + "</p>";
  }

  totalNotesText.innerHTML = "Total Notes: " + totalNotes;
}
