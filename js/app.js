// ============================================================
// app.js - what ChiFlix DOES
// ------------------------------------------------------------
// HTML is the structure, CSS is the style, and JavaScript is
// the behavior. This file reads the shows from data.js and
// builds the page out of them.
//
// Something in here is broken. The browser will tell you what
// if you know where to look.
// ============================================================


// ---------- 1. The hero banner ----------
// Pick one show to feature at the top of the page.
function showHero() {
  const featured = shows[shows.length];

  document.getElementById("hero-title").textContent = featured.title;
  document.getElementById("hero-blurb").textContent = featured.blurb;
  document.getElementById("hero").style.background =
    "linear-gradient(135deg, " + featured.colors[0] + ", #111)";
}


// ---------- 2. One card ----------
// Turn a single show object into a card on the page.
function makeCard(show) {
  const card = document.createElement("div");
  card.className = "card";
  card.style.background =
    "linear-gradient(135deg, " + show.colors[0] + ", " + show.colors[1] + ")";

  card.innerHTML =
    '<div class="card-title">' + show.name + "</div>" +
    '<div class="card-meta"><span class="card-match">' + show.match +
    "% Match</span> " + show.year + " " + show.rating + "</div>";

  // TODO (Build): When someone clicks a card, show a pop-up
  // (sometimes called a "modal") with the show's title, year,
  // rating and blurb, plus a way to close it.

  return card;
}


// ---------- 3. One row ----------
// Build a row for one genre, like "Comedy" or "Drama".
function makeRow(genre) {
  const row = document.createElement("section");
  row.className = "row";

  const heading = document.createElement("h2");
  heading.textContent = genre;
  row.appendChild(heading);

  const cards = document.createElement("div");
  cards.className = "row-cards";

  // Keep only the shows that match this row's genre.
  const matching = shows.filter(function (show) {
    return show.genre === genre.toLowerCase();
  });

  matching.forEach(function (show) {
    cards.appendChild(makeCard(show));
  });

  row.appendChild(cards);
  return row;
}


// ---------- 4. All the rows ----------
function showRows() {
  const rowsContainer = document.getElementById("rows");
  const genres = ["Drama", "Comedy", "Sci-Fi", "Reality"];

  genres.forEach(function (genre) {
    rowsContainer.appendChild(makeRow(genre));
  }


// ---------- 5. Search ----------
// TODO (Build): Make the search box work. As someone types,
// only show cards whose title includes what they typed.
// The search box has the id "search" in index.html.


// ---------- 6. My List ----------
// TODO (Build): Add a "+ My List" button to each card. Saved
// shows should appear in a "My List" row at the top, and they
// should still be there after the page is refreshed.
// Hint: look up "localStorage".


// ---------- Start everything ----------
showHero();
showRows();
console.log("ChiFlix loaded! Every row should have shows in it.");
