"use strict";

const quotes = [
  "Tag en dag af gangen, du skal nok nå det hele.",
  "Livet er ikke altid som man håber, men man bliver altid stærkere.",
  "Man skal huske at øvelse gør mester.",
  "Angst, skal ikke have lov til at bestemme.",
  "Du har ikke travlt, tag det roligt og lev i nuet.",
  "Det er dit liv, så husk at lev det.",
  "udvikling sker, når du øver dig.",
  "Hvis du tænker meget på det, gør det.",
  "Små skridt, giver stor succes.",
  "Succes kræver op og nedture, men du skal nok nå det.",
];

function getRandomQuote() {
  if (quotes.length === 0) {
    return "ikke flere citater"; // Håndterer tilfælde med ingen citater
  }

  const randomIndex = Math.floor(Math.random() * quotes.length); // Genererer et tilfældigt indeks

  return quotes[randomIndex]; // Returnerer et tilfældigt citat
}

function displayRandomQuote() {
  const randomQuote = getRandomQuote(); // Henter et citat
  document.getElementById("quotes").textContent = randomQuote; // Viser det på siden
}

document
  .getElementById("displayQuoteBtn")
  .addEventListener("click", displayRandomQuote); // Tilføjer en klik-begivenhed til knappen
