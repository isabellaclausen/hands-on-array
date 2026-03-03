"use strict"; 


// Liste (array)
let movies = ["Underverden", "Legenden", "Rita", "Klassefesten", "Alle for en"];

let isaFavoriteMovieList = ["Underverden", "Legenden", "Rita", "Klassefesten", "Alle for en"];

// Popup med første film
alert(`Her er Isabellas yndlingsfilm: ${movies[0]}`);

// Popup med hele listen
alert(`Her er bordgruppens favorit filmliste: ${isaFavoriteMovieList.join(", ")}`);

// Finder ul i HTML
const movieList = document.querySelector(".moviesContainer");

// Laver én film ad gangen i punktform
isaFavoriteMovieList.forEach(movie => {

    let content = "";
    content += `<li>${movie}</li>`;

    movieList.innerHTML += content;

});