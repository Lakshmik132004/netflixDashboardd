// Add event listeners to images
document.querySelectorAll('.col img').forEach(image => {
    image.addEventListener('click', () => {
        const modal = document.getElementById('modal');
        const movieTitle = image.parentElement.querySelector('h3').textContent;
        const movieDescription = 'This is a movie description.';
        document.getElementById('movie-title').textContent = movieTitle;
        document.getElementById('movie-description').textContent = movieDescription;
        modal.style.display = 'block';
    });
});

// Add event listener to close modal button
document.getElementById('close-modal').addEventListener('click', () => {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
});

// Add event listener to search button
document.querySelector('.search-bar button').addEventListener('click', () => {
    const searchInput = document.querySelector('.search-bar input');
    const searchQuery = searchInput.value;
    console.log('Search query:', searchQuery);
    // Add search logic here
});