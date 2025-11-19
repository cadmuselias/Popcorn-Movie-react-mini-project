# usePopcorn

**usePopcorn** is a React application that allows users to search for movies, view detailed information about them, and maintain a personal watched list. Users can rate movies they've seen, and the app will keep track of their ratings and other statistics. This project was built to practice and demonstrate various React concepts, including custom hooks, component composition, and state management.

## Installation

1.  Clone the repository:

    ```bash
    git clone <repository-url>
    ```

2.  Install the dependencies:

    ```bash
    npm install
    ```

## Usage

1.  Start the development server:

    ```bash
    npm start
    ```

2.  Open your browser and navigate to `http://localhost:3000`.

## Features

- Search for movies by title
- View movie details
- View movie details, including:
  - Title
  - Year
  - Poster
  - Runtime
  - IMDb rating
  - Plot
  - Actors
  - Director
  - Genre
- Add movies to a watchlist
- Rate movies

## Technologies Used

- React
- useLocalStorageState hook
- useMovies hook
- useKey hook

## API Key

This application uses the OMDb API to fetch movie data. You will need to provide your own API key for the application to work correctly.

1.  Get a free API key from the [OMDb API website](http://www.omdbapi.com/apikey.aspx).
2.  In the project, open the `src/useMovies.js` and `src/App.js` files.
3.  Replace the placeholder value of the `KEY` variable with your own API key.

## License

MIT
