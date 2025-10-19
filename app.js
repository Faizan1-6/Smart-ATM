function smartATM(amount) {
  var denominations = [5000, 1000, 500, 100, 50, 20, 10];
  var result = {};
  var totalNotes = 0;

  if (amount % 10 !== 0) {
    console.log("Cannot dispense the exact amount with available denominations.");
    return;
  }

  var reserve = amount > 1000 ? 400 : 0;
  var mainAmount = amount - reserve;

  for (var note of denominations) {
    if (mainAmount >= note) {
      var count = Math.floor(mainAmount / note);
      mainAmount = mainAmount % note;
      result[note] = count;
      totalNotes += count;
    } else {
      result[note] = 0;
    }
  }

  for (var note of denominations.slice().reverse()) {
    if (reserve >= note) {
      var count = Math.floor(reserve / note);
      reserve = reserve % note;
      result[note] = (result[note] || 0) + count;
      totalNotes += count;
    }
  }

  console.log(`\n Input Amount: ${amount}\n`);
  for (var note of denominations) {
    console.log(`${note}: ${result[note]}`);
  }
  console.log(`\n Total Notes: ${totalNotes}\n`);
}

smartATM(7000);
  console.log("------------------------------");
smartATM(12430);
  console.log("------------------------------");
smartATM(6000);
  console.log("------------------------------");
smartATM(12345);
