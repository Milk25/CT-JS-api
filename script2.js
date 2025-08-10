document.addEventListener('DOMContentLoaded', () => {
    // Select buttons and containers
    const singleDogButton = document.getElementById('single-dog-button');
    const multipleDogButton = document.getElementById('multiple-dog-button');
    const singleDogContainer = document.getElementById('single-dog-container');
    const multipleDogContainer = document.getElementById('multiple-dog-container');
    const singleCatButton = document.getElementById('single-cat-button');
    const multipleCatButton = document.getElementById('multiple-cat-button');
    const singleCatContainer = document.getElementById('single-cat-container');
    const multipleCatContainer = document.getElementById('multiple-cat-container');
    const singleWeatherButton = document.getElementById('single-weather-button');
    const singleWeatherContainer = document.getElementById('single-weather-container');
    const singleCurrencyButton = document.getElementById('single-currency-button');
    const singleCurrencyContainer = document.getElementById('single-currency-container');
    const singleMovieButton = document.getElementById('single-movie-button');
    const singleMovieContainer = document.getElementById('single-movie-container');
    const multipleMovieButton = document.getElementById('multiple-movie-button');
    multipleMovieButton?.addEventListener('click',getMultipleMovieImages);
    const githubUserButton = document.getElementById('githubUser-button');
    const githubUserContainer = document.getElementById('githubUser-container');
    const jokeAPIButton = document.getElementById('joke-api-button');
    const jokeAPIContainer = document.getElementById('joke-api-container');
    const publicAPIButton = document.getElementById('public-api-button');
    const publicAPIContainer = document.getElementById('public-api-container');

    



    // DOG
    async function getSingleDogImage() {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        const data = await response.json();

        singleDogContainer.innerHTML = '';
        const img = document.createElement('img');
        img.src = data.message;
        singleDogContainer.appendChild(img);
    }

    async function getMultipleDogImages() {
        const response = await fetch('https://dog.ceo/api/breeds/image/random/3');
        const data = await response.json();

        multipleDogContainer.innerHTML = '';
        data.message.forEach((url) => {
            const img = document.createElement('img');
            img.src = url;
            multipleDogContainer.appendChild(img);
        });
    }

    // CAT
    async function getSingleCatImage() {
        const response = await fetch('https://api.thecatapi.com/v1/images/search');
        const data = await response.json();

        singleCatContainer.innerHTML = '';
        const img = document.createElement('img');
        img.src = data[0].url;
        singleCatContainer.appendChild(img);
    }

    async function getMultipleCatImages() {
        const response = await fetch('https://api.thecatapi.com/v1/images/search?limit=3');
        const data = await response.json();

        multipleCatContainer.innerHTML = '';
        data.forEach((cat) => {
            const img = document.createElement('img');
            img.src = cat.url;
            multipleCatContainer.appendChild(img);
        });
    }

    // WEATHER
    async function getSingleWeatherImage() {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=35&longitude=139&current_weather=true');
        const data = await response.json();

        singleWeatherContainer.innerHTML = '';
        const weatherInfo = document.createElement('p');
        weatherInfo.textContent = `Current Temperature: ${data.current_weather.temperature}°C`;
        singleWeatherContainer.appendChild(weatherInfo);
    }

    // CURRENCY
    async function getSingleCurrencyImage() {
        const response = await fetch('https://v6.exchangerate-api.com/v6/25c6ab83c393664d0c6d2bd1/latest/USD');
        const data = await response.json();
        console.log(data);
        singleCurrencyContainer.innerHTML = '';
        const currencyInfo = document.createElement('p');
        currencyInfo.textContent = `1 EUR = ${data.conversion_rates.USD} USD`;
        singleCurrencyContainer.appendChild(currencyInfo);
    }

    // MOVIE
    async function getSingleMovieImage() {
        const singleMovieContainer = document.getElementById('single-movie-container');
        const url = 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1';
    
        const options = {
            method: 'GET',
            headers: {
                'accept': 'application/json',
                'Authorization': 'Bearer YOUR_RAPIDAPI_KEY' // Replace with your actual key or use x-rapidapi-key format if needed
            }
        };
    
        try {
            const response = await fetch(url, options);
            const data = await response.json();
    
            singleMovieContainer.innerHTML = '';
    
            const movie = data.results[0];
            if (movie && movie.poster_path) {
                const img = document.createElement('img');
                img.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
                img.alt = movie.title;
                img.style.maxWidth = '300px';
                img.style.margin = '10px';
                singleMovieContainer.appendChild(img);
            } else {
                singleMovieContainer.textContent = 'Movie not found.';
            }
        } catch (error) {
            console.error('Error fetching movie:', error);
            singleMovieContainer.textContent = 'Failed to load movie.';
        }
    }
    
async function getMultipleMovieImages() {
    const apiKey = 'c629d891';
    const imdbIDs = [
        'tt0111161', // The Shawshank Redemption
        'tt0068646', // The Godfather
        'tt0071562', // The Godfather: Part II
        'tt0468569', // The Dark Knight
        'tt0050083'  // 12 Angry Men
    ];

    const multipleMovieContainer = document.getElementById('multiple-movie-container');
    multipleMovieContainer.innerHTML = '';

    for (const id of imdbIDs) {
        const response = await fetch(`http://www.omdbapi.com/?i=${id}&apikey=${apiKey}`);
        const data = await response.json();

        if (data.Poster && data.Poster !== 'N/A') {
            const img = document.createElement('img');
            img.src = data.Poster;
            img.alt = data.Title;
            img.style.maxWidth = '200px';
            img.style.margin = '10px';
            multipleMovieContainer.appendChild(img);
        }
    }
}



    async function getGitHubUser() {
        const response = await fetch('https://api.github.com/users/octocat');
        const data = await response.json();
    
        githubUserContainer.innerHTML = '';
        const img = document.createElement('img');
        img.src = data.avatar_url;
        img.alt = data.login;
        const username = document.createElement('p');
        username.textContent = `Username: ${data.login}`;
    
        githubUserContainer.appendChild(img);
        githubUserContainer.appendChild(username);
    }
    
    async function getJoke() {
        const response = await fetch('https://icanhazdadjoke.com/', {
            headers: { Accept: 'application/json' }
        });
        const data = await response.json();
    
        jokeAPIContainer.innerHTML = '';
        const joke = document.createElement('p');
        joke.textContent = data.joke;
        jokeAPIContainer.appendChild(joke);
    }
    
    jokeAPIButton?.addEventListener('click', getJoke);

    async function getPublicAPIs() {
        const publicAPIContainer = document.getElementById('public-api-container');
        const response = await fetch('https://bible-api.com/John+3:16');
        const data = await response.json();
    
        publicAPIContainer.innerHTML = data.text;
        const list = document.createElement('ul');
    
    
        publicAPIContainer.appendChild(list);
    }
    
    publicAPIButton?.addEventListener('click', getPublicAPIs);
    

    // Event Listeners
    singleDogButton?.addEventListener('click', getSingleDogImage);
    multipleDogButton?.addEventListener('click', getMultipleDogImages);
    singleCatButton?.addEventListener('click', getSingleCatImage);
    multipleCatButton?.addEventListener('click', getMultipleCatImages);
    singleWeatherButton?.addEventListener('click', getSingleWeatherImage);
    singleCurrencyButton?.addEventListener('click', getSingleCurrencyImage);
    singleMovieButton?.addEventListener('click', getSingleMovieImage);
    githubUserButton?.addEventListener('click', getGitHubUser);
    jokeAPIButton?.addEventListener('click', getJoke);
    publicAPIButton?.addEventListener('click', getPublicAPIs);

    // Optional: add checks for undefined buttons if needed for future API buttons
});

