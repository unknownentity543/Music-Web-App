const homeNavButton = document.getElementById('home-nav-button');
const musicNavButton = document.getElementById('music-nav-button');
const aboutNavButton = document.getElementById('about-nav-button');
const helpNavButton = document.getElementById('help-nav-button'); // New reference

const homePage = document.getElementById('home-page');
const musicPage = document.getElementById('music-page');
const aboutPage = document.getElementById('about-page');
const helpPage = document.getElementById('help-page'); // New reference

const musicTrackCards = document.querySelectorAll('.music-track-card');
const musicSelectionSection = document.getElementById('music-selection');
const musicPlayerSection = document.getElementById('music-player');
const trackTitleDisplay = document.getElementById('track-title');
const artistNameDisplay = document.getElementById('artist-name');
const trackDurationDisplay = document.getElementById('track-duration'); // Reference to the new element
const playButton = document.getElementById('play-button');
const pauseButton = document.getElementById('pause-button');
const exitPlayerButton = document.getElementById('exit-player-button');
const progressSlider = document.getElementById('progress-slider'); // Reference to the new slider
const currentTimeDisplay = document.getElementById('current-time'); // New reference for current time display
const totalTimeDisplay = document.getElementById('total-time');     // New reference for total time display

const loadingScreen = document.getElementById('loading-screen');
const errorMessage = document.getElementById('error-message');

// New references for menu functionality
const mainMenuButton = document.getElementById('main-menu-button');
const dropdownMenu = document.getElementById('dropdown-menu');
const menuContainer = document.querySelector('.menu-container'); // Reference to the menu container

let lastScrollY = window.scrollY; // Keep track of the last scroll position
let currentTimeInSeconds = 0; // Tracks the current position in the simulated song
let intervalId = null;        // Stores the ID of the setInterval, allows clearing it

// Function to hide all pages and other main screens
const hideAllScreens = () => {
  homePage.style.display = 'none';
  musicPage.style.display = 'none';
  aboutPage.style.display = 'none';
  helpPage.style.display = 'none'; // Hide the new help page
  loadingScreen.style.display = 'none';
  errorMessage.style.display = 'none';
};

// Function to show a specific page
const showPage = (pageElement) => {
  hideAllScreens();
  pageElement.style.display = 'block';
};

// Show the home page by default when the app loads
const initializePage = () => {
  showPage(homePage);
  // Initialize player display times
  currentTimeDisplay.textContent = '0:00';
  totalTimeDisplay.textContent = '0:00'; // Default until a song is selected
};

// Event listener for the main menu button to toggle dropdown visibility
mainMenuButton.addEventListener('click', (event) => {
  dropdownMenu.classList.toggle('show');
  event.stopPropagation(); // Prevent the window click listener from immediately closing it
});

// Close the dropdown if the user clicks outside of it
window.addEventListener('click', (event) => {
  if (!event.target.matches('#main-menu-button')) {
    if (dropdownMenu.classList.contains('show')) {
      dropdownMenu.classList.remove('show');
    }
  }
});

// Event listener to hide/show menu on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > lastScrollY) {
    // Scrolling down
    menuContainer.classList.add('hidden');
  } else {
    // Scrolling up
    menuContainer.classList.remove('hidden');
  }
  lastScrollY = window.scrollY;
});

// Event listeners for navigation buttons (updated to close dropdown)
homeNavButton.addEventListener('click', () => {
  showPage(homePage);
  dropdownMenu.classList.remove('show'); // Close dropdown after selection
});

musicNavButton.addEventListener('click', () => {
  showPage(musicPage);
  musicSelectionSection.style.display = 'block';
  musicPlayerSection.style.display = 'none';
  dropdownMenu.classList.remove('show'); // Close dropdown after selection
});

aboutNavButton.addEventListener('click', () => {
  showPage(aboutPage);
  dropdownMenu.classList.remove('show'); // Close dropdown after selection
});

// New event listener for 'How Can You Help?' button
helpNavButton.addEventListener('click', () => {
  showPage(helpPage);
  dropdownMenu.classList.remove('show'); // Close dropdown after selection
});

// Helper function to format duration from seconds to minutes:seconds
const formatDuration = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60); // Use Math.floor for seconds too
  const formattedSeconds = seconds < 10 ? '0' + seconds : seconds;
  return `${minutes}:${formattedSeconds}`;
};

// Event listeners for music track cards
musicTrackCards.forEach(card => {
  card.addEventListener('click', () => {
    const title = card.dataset.title;
    const artist = card.dataset.artist;
    const image = card.dataset.image;
    const duration = card.dataset.duration; // Get the duration from the dataset
    const durationInSeconds = parseInt(duration);

    // Log the image path to the console for debugging
    console.log('Attempting to load image:', image);

    // Update player information
    trackTitleDisplay.textContent = title;
    artistNameDisplay.textContent = artist;
    // Update the duration display paragraph
    trackDurationDisplay.textContent = `Duration: ${formatDuration(durationInSeconds)}`;

    // Clear any existing interval when a new song is selected
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }

    // Reset and display times for the slider
    currentTimeInSeconds = 0;
    currentTimeDisplay.textContent = '0:00';
    totalTimeDisplay.textContent = formatDuration(durationInSeconds);

    // Set background image using template literal with quotes around the image path
    musicPlayerSection.style.backgroundImage = `url('${image}')`; 

    // Set the max value of the slider to the song's duration and reset its current value
    progressSlider.max = durationInSeconds;
    progressSlider.value = 0;

    // Hide music selection and show music player
    musicSelectionSection.style.display = 'none';
    musicPlayerSection.style.display = 'block';

    // Remove 'playing' class when a new song is selected and not yet played
    progressSlider.classList.remove('playing');
  });
});

// Event listener for the exit player button
exitPlayerButton.addEventListener('click', () => {
  musicPlayerSection.style.display = 'none';
  musicSelectionSection.style.display = 'block';
  // Stop any playing interval when exiting the player
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  currentTimeInSeconds = 0;
  currentTimeDisplay.textContent = '0:00';
  progressSlider.value = 0;
  progressSlider.classList.remove('playing'); // Ensure class is removed on exit
});

// Event listener for the play button
playButton.addEventListener('click', () => {
  console.log('Play button clicked');
  // Only start interval if not already running and a song is selected (max value is set)
  if (!intervalId && progressSlider.max > 0) {
    intervalId = setInterval(() => {
      currentTimeInSeconds++;
      progressSlider.value = currentTimeInSeconds;
      currentTimeDisplay.textContent = formatDuration(currentTimeInSeconds);

      if (currentTimeInSeconds >= progressSlider.max) {
        clearInterval(intervalId);
        intervalId = null;
        currentTimeInSeconds = 0;
        progressSlider.value = 0;
        currentTimeDisplay.textContent = '0:00';
        progressSlider.classList.remove('playing'); // Remove class when song ends
        console.log('Song finished, reset to start');
      }
    }, 1000); // Update every second
    progressSlider.classList.add('playing'); // Add class when playing
  }
});

// Event listener for the pause button
pauseButton.addEventListener('click', () => {
  console.log('Pause button clicked');
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
    progressSlider.classList.remove('playing'); // Remove class when paused
  }
});

// Event listener for user dragging the progress slider
progressSlider.addEventListener('input', () => {
  currentTimeInSeconds = parseInt(progressSlider.value);
  currentTimeDisplay.textContent = formatDuration(currentTimeInSeconds);
});

// Call initializePage when the script loads
initializePage();

