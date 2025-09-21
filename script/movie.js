// Get the movie title from the URL
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

const movieTitle = getQueryParam('title');

fetch('movies.json')
  .then(response => response.json())
  .then(movies => {
    const movie = movies.find(m => m.title === movieTitle);
    const container = document.getElementById('movie-details');
    if (!movie) {
      container.innerHTML = '<p>Movie not found.</p>';
      return;
    }
    container.innerHTML = `
    <div class="data-item">
      

      <img src="${movie.poster}" class="item" alt="${movie.title} Poster" style="max-width:100%; height:75vh; display: inline-block; ">
      <h1>Movie Tittle: The ${movie.title}</h1>
      <p><strong>Year:</strong> ${movie.year}</p>
      <p><strong>Genre:</strong> ${movie.genre.join(', ')}</p>
      <p><strong>Director:</strong> ${movie.director}</p>
      <p><strong>Rating:</strong> ${movie.rating}</p>
      <p id="container">Download your latest movie now "${movie.title}" with movieflix</p>
    <p>Select download Option:</p>
    <select name="" id="download-option"> 
        <option value="hd">HD  (1080p)</option>
        <option value="hd">SD  (720p)</option>
    </select>
      <a href="${movie.download}" class="btn btn-primary button">Download</a>
      <br><br>
      <a href="index.html" class="back">Back to all movies</a>
    </div>
    `;
  });
  $(document).ready(function() {
  $('.owl-carousel4').owlCarousel({
    items: 1,
    loop: true,
    autoplay: true,
    autoplayTimeout: 4000,
     autoplayHoverPause: true,
    dots: true,
    nav: false,
    animateOut: 'fadeOut',
    animateIn: 'fadeIn'
  });
  });

  