// ============================================================
// data.js - the "database" for ChiFlix
// ------------------------------------------------------------
// Real streaming sites load their catalog from a server.
// To keep things simple, ours lives right here in a list
// (called an array) of objects. Each object is one show.
//
// Every show has the same set of properties:
//   title     - the name of the show
//   genre     - which row it belongs in
//   year      - when it came out
//   rating    - age rating
//   match     - "% match" score shown on the card
//   colors    - two colors used to paint the poster
//   blurb     - a short description
// ============================================================

const shows = [
  {
    title: "Lakefront Legends",
    genre: "Drama",
    year: 2025,
    rating: "TV-14",
    match: 97,
    colors: ["#1f4e79", "#6fa8dc"],
    blurb: "Four friends from Rogers Park chase a summer volleyball title on the lakefront."
  },
  {
    title: "Deep Dish Detectives",
    genre: "Comedy",
    year: 2024,
    rating: "TV-PG",
    match: 92,
    colors: ["#b45f06", "#ffd966"],
    blurb: "Two pizza delivery drivers solve neighborhood mysteries between orders."
  },
  {
    title: "The Red Line",
    genre: "Drama",
    year: 2026,
    rating: "TV-14",
    match: 89,
    colors: ["#990000", "#e06666"],
    blurb: "One train, 33 stops and a different stranger's story at every one."
  },
  {
    title: "Code Switch",
    genre: "Sci-Fi",
    year: 2026,
    rating: "TV-14",
    match: 95,
    colors: ["#20124d", "#8e7cc3"],
    blurb: "A teen coder finds out the app she built can predict tomorrow."
  },
  {
    title: "Wicker Park Bake Off",
    genre: "Reality",
    year: 2023,
    rating: "TV-G",
    match: 84,
    colors: ["#741b47", "#d5a6bd"],
    blurb: "Home bakers compete to win a storefront on Milwaukee Avenue."
  },
  {
    title: "Wind Chill",
    genre: "Comedy",
    year: 2025,
    rating: "TV-PG",
    match: 88,
    colors: ["#0c343d", "#76a5af"],
    blurb: "A family-run hot chocolate stand tries to survive the coldest winter on record."
  },
  {
    title: "Pilsen Nights",
    genre: "Drama",
    year: 2024,
    rating: "TV-14",
    match: 91,
    colors: ["#7f6000", "#f1c232"],
    blurb: "A muralist and a DJ team up to save their neighborhood's favorite venue."
  },
  {
    title: "Orbit 312",
    genre: "Sci-Fi",
    year: 2025,
    rating: "TV-PG",
    match: 86,
    colors: ["#073763", "#3d85c6"],
    blurb: "Chicago's first space station crew learns that the hardest part is the commute."
  },
  {
    title: "Block Party",
    genre: "Reality",
    year: 2026,
    rating: "TV-G",
    match: 82,
    colors: ["#38761d", "#93c47d"],
    blurb: "Neighbors have one week to throw the best block party in the city."
  },
  {
    title: "Second City Kids",
    genre: "Comedy",
    year: 2023,
    rating: "TV-G",
    match: 90,
    colors: ["#4c1130", "#c27ba0"],
    blurb: "A middle school improv team takes on the citywide championship."
  }
];
