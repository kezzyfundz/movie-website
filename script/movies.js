// movies.js - for movies.html (all movies page)
fetch('movies.json')
  .then(response => response.json())
  .then(data => {
    const movieContainer = document.getElementById('movie-container');
    if (!movieContainer) return;
    data.forEach(movie => {
      const movieElement = document.createElement('div');
      movieElement.classList.add('movie');
      movieElement.innerHTML = `
        <a href="movie.html?title=${encodeURIComponent(movie.title)}">
          <img src="${movie.poster ? movie.poster : './images/default.jpg'}" alt="${movie.title} Poster">
          <h3>${movie.title}</h3>
        </a>
        <p>Year: ${movie.year}</p>
        <p>Genre: ${(Array.isArray(movie.genre) ? movie.genre.join(', ') : 'N/A')}</p>
        <p>Director: ${movie.director}</p>
        <p>Rating: ${movie.rating}</p>
        <a href="${movie.download}" class="btn btn-primary">Download</a>
      `;
      movieContainer.appendChild(movieElement);
    });
  });
