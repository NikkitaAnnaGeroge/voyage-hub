/**
 * Travel Explorer Hub - Premium Web Application JS Engine
 * Handles REST Countries API, Open-Meteo Weather API, LocalStorage State,
 * Autocomplete, Keyboard Shortcuts, and Theme Switching.
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Local Fallback Country Dataset (Used if both local file & CDN fail)
    // ==========================================================================
    const FALLBACK_COUNTRIES = [
        {
            name: "Japan",
            alpha3Code: "JPN",
            alpha2Code: "JP",
            capital: "Tokyo",
            nativeName: "日本",
            population: 125800000,
            region: "Asia",
            subregion: "Eastern Asia",
            area: 377975,
            latlng: [36, 138],
            borders: [],
            flags: {
                svg: "https://flagcdn.com/jp.svg",
                png: "https://flagcdn.com/w320/jp.png"
            },
            currencies: [{ name: "Japanese yen", symbol: "¥" }],
            languages: [{ name: "Japanese" }]
        },
        {
            name: "Italy",
            alpha3Code: "ITA",
            alpha2Code: "IT",
            capital: "Rome",
            nativeName: "Italia",
            population: 59550000,
            region: "Europe",
            subregion: "Southern Europe",
            area: 301340,
            latlng: [42.833, 12.833],
            borders: ["AUT", "FRA", "SMR", "SVN", "CHE", "VAT"],
            flags: {
                svg: "https://flagcdn.com/it.svg",
                png: "https://flagcdn.com/w320/it.png"
            },
            currencies: [{ name: "Euro", symbol: "€" }],
            languages: [{ name: "Italian" }]
        },
        {
            name: "Brazil",
            alpha3Code: "BRA",
            alpha2Code: "BR",
            capital: "Brasília",
            nativeName: "Brasil",
            population: 212600000,
            region: "Americas",
            subregion: "South America",
            area: 8515767,
            latlng: [-10, -55],
            borders: ["ARG", "BOL", "COL", "GUF", "GUY", "PRY", "PER", "SUR", "URY", "VEN"],
            flags: {
                svg: "https://flagcdn.com/br.svg",
                png: "https://flagcdn.com/w320/br.png"
            },
            currencies: [{ name: "Brazilian real", symbol: "R$" }],
            languages: [{ name: "Portuguese" }]
        },
        {
            name: "Australia",
            alpha3Code: "AUS",
            alpha2Code: "AU",
            capital: "Canberra",
            nativeName: "Australia",
            population: 25690000,
            region: "Oceania",
            subregion: "Australia and New Zealand",
            area: 7692024,
            latlng: [-27, 133],
            borders: [],
            flags: {
                svg: "https://flagcdn.com/au.svg",
                png: "https://flagcdn.com/w320/au.png"
            },
            currencies: [{ name: "Australian dollar", symbol: "$" }],
            languages: [{ name: "English" }]
        },
        {
            name: "Egypt",
            alpha3Code: "EGY",
            alpha2Code: "EG",
            capital: "Cairo",
            nativeName: "مصر‎",
            population: 102300000,
            region: "Africa",
            subregion: "Northern Africa",
            area: 1002450,
            latlng: [27, 30],
            borders: ["ISR", "LBY", "SDN"],
            flags: {
                svg: "https://flagcdn.com/eg.svg",
                png: "https://flagcdn.com/w320/eg.png"
            },
            currencies: [{ name: "Egyptian pound", symbol: "E£" }],
            languages: [{ name: "Arabic" }]
        },
        {
            name: "Canada",
            alpha3Code: "CAN",
            alpha2Code: "CA",
            capital: "Ottawa",
            nativeName: "Canada",
            population: 38000000,
            region: "Americas",
            subregion: "North America",
            area: 9984670,
            latlng: [60, -95],
            borders: ["USA"],
            flags: {
                svg: "https://flagcdn.com/ca.svg",
                png: "https://flagcdn.com/w320/ca.png"
            },
            currencies: [{ name: "Canadian dollar", symbol: "$" }],
            languages: [{ name: "English" }, { name: "French" }]
        },
        {
            name: "United States",
            alpha3Code: "USA",
            alpha2Code: "US",
            capital: "Washington, D.C.",
            nativeName: "United States",
            population: 331000000,
            region: "Americas",
            subregion: "North America",
            area: 9833517,
            latlng: [38, -97],
            borders: ["CAN", "MEX"],
            flags: {
                svg: "https://flagcdn.com/us.svg",
                png: "https://flagcdn.com/w320/us.png"
            },
            currencies: [{ name: "United States dollar", symbol: "$" }],
            languages: [{ name: "English" }]
        },
        {
            name: "United Kingdom",
            alpha3Code: "GBR",
            alpha2Code: "GB",
            capital: "London",
            nativeName: "United Kingdom",
            population: 67200000,
            region: "Europe",
            subregion: "Northern Europe",
            area: 242900,
            latlng: [54, -2],
            borders: ["IRL"],
            flags: {
                svg: "https://flagcdn.com/gb.svg",
                png: "https://flagcdn.com/w320/gb.png"
            },
            currencies: [{ name: "British pound", symbol: "£" }],
            languages: [{ name: "English" }]
        },
        {
            name: "France",
            alpha3Code: "FRA",
            alpha2Code: "FR",
            capital: "Paris",
            nativeName: "France",
            population: 67390000,
            region: "Europe",
            subregion: "Western Europe",
            area: 640679,
            latlng: [46, 2],
            borders: ["AND", "BEL", "DEU", "ITA", "LUX", "MCCO", "ESP", "CHE"],
            flags: {
                svg: "https://flagcdn.com/fr.svg",
                png: "https://flagcdn.com/w320/fr.png"
            },
            currencies: [{ name: "Euro", symbol: "€" }],
            languages: [{ name: "French" }]
        },
        {
            name: "Germany",
            alpha3Code: "DEU",
            alpha2Code: "DE",
            capital: "Berlin",
            nativeName: "Deutschland",
            population: 83240000,
            region: "Europe",
            subregion: "Western Europe",
            area: 357114,
            latlng: [51, 9],
            borders: ["AUT", "BEL", "CZE", "DNK", "FRA", "LUX", "NLD", "POL", "CHE"],
            flags: {
                svg: "https://flagcdn.com/de.svg",
                png: "https://flagcdn.com/w320/de.png"
            },
            currencies: [{ name: "Euro", symbol: "€" }],
            languages: [{ name: "German" }]
        },
        {
            name: "Spain",
            alpha3Code: "ESP",
            alpha2Code: "ES",
            capital: "Madrid",
            nativeName: "España",
            population: 47350000,
            region: "Europe",
            subregion: "Southern Europe",
            area: 505992,
            latlng: [40, -4],
            borders: ["AND", "FRA", "GIB", "PRT", "MAR"],
            flags: {
                svg: "https://flagcdn.com/es.svg",
                png: "https://flagcdn.com/w320/es.png"
            },
            currencies: [{ name: "Euro", symbol: "€" }],
            languages: [{ name: "Spanish" }]
        },
        {
            name: "India",
            alpha3Code: "IND",
            alpha2Code: "IN",
            capital: "New Delhi",
            nativeName: "भारत",
            population: 1380000000,
            region: "Asia",
            subregion: "Southern Asia",
            area: 3287590,
            latlng: [20, 77],
            borders: ["BGD", "BTN", "MMR", "CHN", "NPL", "PAK"],
            flags: {
                svg: "https://flagcdn.com/in.svg",
                png: "https://flagcdn.com/w320/in.png"
            },
            currencies: [{ name: "Indian rupee", symbol: "₹" }],
            languages: [{ name: "Hindi" }, { name: "English" }]
        },
        {
            name: "China",
            alpha3Code: "CHN",
            alpha2Code: "CN",
            capital: "Beijing",
            nativeName: "中国",
            population: 1402000000,
            region: "Asia",
            subregion: "Eastern Asia",
            area: 9706961,
            latlng: [35, 105],
            borders: ["AFG", "BTN", "MMR", "HKG", "IND", "KAZ", "KGZ", "LAO", "MAC", "MNG", "NPL", "PRK", "PAK", "RUS", "TJK", "VNM"],
            flags: {
                svg: "https://flagcdn.com/cn.svg",
                png: "https://flagcdn.com/w320/cn.png"
            },
            currencies: [{ name: "Chinese yuan", symbol: "¥" }],
            languages: [{ name: "Mandarin" }]
        },
        {
            name: "South Africa",
            alpha3Code: "ZAF",
            alpha2Code: "ZA",
            capital: "Pretoria",
            nativeName: "South Africa",
            population: 59308000,
            region: "Africa",
            subregion: "Southern Africa",
            area: 1221037,
            latlng: [-29, 24],
            borders: ["BWA", "LSO", "MOZ", "NAM", "SWZ", "ZWE"],
            flags: {
                svg: "https://flagcdn.com/za.svg",
                png: "https://flagcdn.com/w320/za.png"
            },
            currencies: [{ name: "South African rand", symbol: "R" }],
            languages: [{ name: "English" }, { name: "Afrikaans" }, { name: "Zulu" }]
        },
        {
            name: "Mexico",
            alpha3Code: "MEX",
            alpha2Code: "MX",
            capital: "Mexico City",
            nativeName: "México",
            population: 128900000,
            region: "Americas",
            subregion: "North America",
            area: 1964375,
            latlng: [23, -102],
            borders: ["BLZ", "GTM", "USA"],
            flags: {
                svg: "https://flagcdn.com/mx.svg",
                png: "https://flagcdn.com/w320/mx.png"
            },
            currencies: [{ name: "Mexican peso", symbol: "$" }],
            languages: [{ name: "Spanish" }]
        },
        {
            name: "Argentina",
            alpha3Code: "ARG",
            alpha2Code: "AR",
            capital: "Buenos Aires",
            nativeName: "Argentina",
            population: 45380000,
            region: "Americas",
            subregion: "South America",
            area: 2780400,
            latlng: [-34, -64],
            borders: ["BOL", "BRA", "CHL", "PRY", "URY"],
            flags: {
                svg: "https://flagcdn.com/ar.svg",
                png: "https://flagcdn.com/w320/ar.png"
            },
            currencies: [{ name: "Argentine peso", symbol: "$" }],
            languages: [{ name: "Spanish" }]
        },
        {
            name: "Greece",
            alpha3Code: "GRC",
            alpha2Code: "GR",
            capital: "Athens",
            nativeName: "Ελλάδα",
            population: 10720000,
            region: "Europe",
            subregion: "Southern Europe",
            area: 131990,
            latlng: [39, 22],
            borders: ["ALB", "BGR", "MKD", "TUR"],
            flags: {
                svg: "https://flagcdn.com/gr.svg",
                png: "https://flagcdn.com/w320/gr.png"
            },
            currencies: [{ name: "Euro", symbol: "€" }],
            languages: [{ name: "Greek" }]
        },
        {
            name: "Singapore",
            alpha3Code: "SGP",
            alpha2Code: "SG",
            capital: "Singapore",
            nativeName: "Singapore",
            population: 5850000,
            region: "Asia",
            subregion: "Southeast Asia",
            area: 710,
            latlng: [1.3, 103.8],
            borders: [],
            flags: {
                svg: "https://flagcdn.com/sg.svg",
                png: "https://flagcdn.com/w320/sg.png"
            },
            currencies: [{ name: "Singapore dollar", symbol: "$" }],
            languages: [{ name: "English" }, { name: "Malay" }, { name: "Mandarin" }, { name: "Tamil" }]
        },
        {
            name: "Turkey",
            alpha3Code: "TUR",
            alpha2Code: "TR",
            capital: "Ankara",
            nativeName: "Türkiye",
            population: 84339000,
            region: "Europe",
            subregion: "Western Asia",
            area: 783562,
            latlng: [39, 35],
            borders: ["ARM", "AZE", "BGR", "GEO", "GRC", "IRN", "IRQ", "SYR"],
            flags: {
                svg: "https://flagcdn.com/tr.svg",
                png: "https://flagcdn.com/w320/tr.png"
            },
            currencies: [{ name: "Turkish lira", symbol: "₺" }],
            languages: [{ name: "Turkish" }]
        },
        {
            name: "Switzerland",
            alpha3Code: "CHE",
            alpha2Code: "CH",
            capital: "Bern",
            nativeName: "Schweiz",
            population: 8637000,
            region: "Europe",
            subregion: "Western Europe",
            area: 41284,
            latlng: [47, 8],
            borders: ["FRA", "DEU", "ITA", "LIE", "AUT"],
            flags: {
                svg: "https://flagcdn.com/ch.svg",
                png: "https://flagcdn.com/w320/ch.png"
            },
            currencies: [{ name: "Swiss franc", symbol: "CHF" }],
            languages: [{ name: "German" }, { name: "French" }, { name: "Italian" }, { name: "Romansh" }]
        }
    ];

    // ==========================================================================
    // State Management

    const state = {
        favorites: JSON.parse(localStorage.getItem('travel_explorer_favorites')) || [],
        recentSearches: JSON.parse(localStorage.getItem('travel_explorer_recents')) || [],
        searchedCountries: JSON.parse(localStorage.getItem('travel_explorer_searched_countries')) || [],
        theme: localStorage.getItem('travel_explorer_theme') || 'dark',
        allCountries: [], // Populated on load
        currentCountry: null, // Stores currently active country object
        autocompleteIndex: -1 // Current active suggestion index for keyboard navigation
    };


    // DOM Cache

    const elements = {
        html: document.documentElement,
        themeToggle: document.getElementById('theme-toggle'),
        searchInput: document.getElementById('search-input'),
        clearSearch: document.getElementById('clear-search'),
        autocompleteList: document.getElementById('autocomplete-list'),

        // Views
        welcomeView: document.getElementById('welcome-view'),
        loadingView: document.getElementById('loading-view'),
        errorView: document.getElementById('error-view'),
        explorerView: document.getElementById('explorer-view'),
        errorMessage: document.getElementById('error-message'),
        errorRetry: document.getElementById('error-retry'),

        // Stats
        statSearched: document.getElementById('stat-countries-searched'),
        statFavorites: document.getElementById('stat-favorites-count'),
        statRecents: document.getElementById('stat-recents-count'),
        favoritesBadge: document.getElementById('favorites-badge'),

        // Lists
        favoritesList: document.getElementById('favorites-list'),
        recentsList: document.getElementById('recents-list'),
        clearRecentsBtn: document.getElementById('clear-recents-btn'),

        // Explorer Card Details
        countryFlag: document.getElementById('country-flag'),
        countryName: document.getElementById('country-name'),
        countryOfficialName: document.getElementById('country-official-name'),
        countryRegion: document.getElementById('country-region'),
        toggleFavoriteBtn: document.getElementById('toggle-favorite-btn'),

        infoPopulation: document.getElementById('info-population'),
        infoLanguages: document.getElementById('info-languages'),
        infoCurrency: document.getElementById('info-currency'),
        infoSubregion: document.getElementById('info-subregion'),

        infoArea: document.getElementById('info-area'),
        infoCoordinates: document.getElementById('info-coordinates'),
        infoMap: document.getElementById('info-map'),
        infoBorders: document.getElementById('info-borders'),

        // Weather Details
        weatherCard: document.getElementById('weather-card-element'),
        weatherCapitalName: document.getElementById('weather-capital-name'),
        weatherIconContainer: document.getElementById('weather-icon-container'),
        weatherTemp: document.getElementById('weather-temp'),
        weatherDescription: document.getElementById('weather-description'),
        weatherHumidity: document.getElementById('weather-humidity'),
        weatherWind: document.getElementById('weather-wind'),
        weatherLoading: document.getElementById('weather-loading'),
        weatherError: document.getElementById('weather-error'),
        weatherContent: document.getElementById('weather-content')
    };


    // Core Application Initialization

    function init() {
        applyTheme(state.theme);
        updateStatsUI();
        renderFavorites();
        renderRecents();
        fetchAllCountriesForAutocomplete();
        setupEventListeners();

        // Focus search on loading if on desktop
        if (window.innerWidth > 768) {
            elements.searchInput.focus();
        }
    }


    // Theme Management

    function applyTheme(theme) {
        state.theme = theme;
        elements.html.setAttribute('data-theme', theme);
        localStorage.setItem('travel_explorer_theme', theme);
    }

    function toggleTheme() {
        const newTheme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    }

    // ==========================================================================
    // Parser & Data Converter
    // ==========================================================================
    function parseCountryRawData(c) {
        // Handle common name
        const commonName = typeof c.name === 'object' ? c.name.common : c.name;

        // Handle official name
        const officialName = typeof c.name === 'object' ? c.name.official : (c.nativeName || c.name);

        // Handle ISO codes
        const code = c.cca3 || c.alpha3Code || '';
        const alpha2 = c.cca2 || c.alpha2Code || '';

        // Handle flags
        let flagSvg = '';
        let flagPng = '';
        if (c.flags) {
            flagSvg = c.flags.svg || c.flags.png || '';
            flagPng = c.flags.png || c.flags.svg || '';
        }
        if (!flagSvg && alpha2) {
            flagSvg = `https://flagcdn.com/${alpha2.toLowerCase()}.svg`;
            flagPng = `https://flagcdn.com/w320/${alpha2.toLowerCase()}.png`;
        }

        // Handle capital
        let capital = 'N/A';
        if (c.capital) {
            capital = Array.isArray(c.capital) ? c.capital[0] : c.capital;
        }

        // Handle currencies
        let currenciesList = 'N/A';
        if (c.currencies) {
            if (Array.isArray(c.currencies)) {
                currenciesList = c.currencies.map(curr => `${curr.name} (${curr.symbol || ''})`).join(', ');
            } else if (typeof c.currencies === 'object') {
                currenciesList = Object.values(c.currencies).map(curr => `${curr.name} (${curr.symbol || ''})`).join(', ');
            }
        }

        // Handle languages
        let languagesList = 'N/A';
        if (c.languages) {
            if (Array.isArray(c.languages)) {
                languagesList = c.languages.map(l => l.name).join(', ');
            } else if (typeof c.languages === 'object') {
                languagesList = Object.values(c.languages).join(', ');
            }
        }

        // Handle coordinates
        const latlng = c.latlng || [0, 0];
        const capitalLatlng = c.capitalInfo?.latlng || latlng;

        // Handle maps link
        const mapLink = c.maps?.googleMaps || `https://www.google.com/maps/place/${encodeURIComponent(commonName)}`;

        return {
            name: commonName,
            officialName: officialName,
            code: code,
            flag: flagSvg || flagPng,
            flagPng: flagPng || flagSvg,
            capital: capital,
            region: c.region || 'N/A',
            subregion: c.subregion || 'N/A',
            population: c.population ? c.population.toLocaleString() : '0',
            languages: languagesList,
            currencies: currenciesList,
            area: c.area ? `${c.area.toLocaleString()} km²` : 'N/A',
            coordinates: latlng.length === 2 ? `${latlng[0].toFixed(2)}° N, ${latlng[1].toFixed(2)}° E` : 'N/A',
            latlng: latlng,
            capitalLatlng: capitalLatlng,
            mapLink: mapLink,
            borders: c.borders || []
        };
    }

    // ==========================================================================
    // Autocomplete & Pre-fetching Data
    // ==========================================================================
    async function fetchAllCountriesForAutocomplete() {
        console.log("Loading countries database...");
        try {
            // Step 1: Try local countries.json (served relative to same origin, no CORS)
            console.log("Fetching local countries.json...");
            let response = await fetch('./countries.json');

            // Step 2: If local file is missing/fails, fetch from reliable public GitHub CDN
            if (!response.ok) {
                console.warn("Local countries.json failed to load. Fetching from public GitHub CDN...");
                response = await fetch('https://raw.githubusercontent.com/jbrekalo/rest-countries-api/master/data.json');
            }

            if (!response.ok) {
                throw new Error(`Database connection failed: ${response.status}`);
            }

            const data = await response.json();
            console.log("Loaded raw countries data successfully, count:", data.length);

            // Format and sort alphabetically
            state.allCountries = data.map(c => parseCountryRawData(c)).sort((a, b) => a.name.localeCompare(b.name));
            console.log("Loaded formatted countries:", state.allCountries.length);
        } catch (error) {
            console.error("Network error loading country database:", error);
            console.log("Falling back to built-in local country dataset...");

            // Step 3: Fall back to static dataset of 20 popular countries
            state.allCountries = FALLBACK_COUNTRIES.map(c => parseCountryRawData(c)).sort((a, b) => a.name.localeCompare(b.name));
            console.log("Fallback database loaded, count:", state.allCountries.length);
        }
    }

    function renderAutocomplete(query) {
        elements.autocompleteList.innerHTML = '';
        state.autocompleteIndex = -1;

        if (!query.trim() || state.allCountries.length === 0) {
            elements.autocompleteList.classList.add('hidden');
            return;
        }

        const filtered = state.allCountries.filter(c =>
            c.name.toLowerCase().includes(query.toLowerCase()) ||
            c.capital.toLowerCase().includes(query.toLowerCase()) ||
            c.code.toLowerCase() === query.toLowerCase()
        ).slice(0, 8);

        if (filtered.length === 0) {
            elements.autocompleteList.classList.add('hidden');
            return;
        }

        filtered.forEach((country, index) => {
            const item = document.createElement('div');
            item.className = 'autocomplete-item';
            item.dataset.code = country.code;
            item.dataset.index = index;
            item.innerHTML = `
                <span class="autocomplete-item-flag"><img src="${country.flag}" alt="" style="width: 20px; height: 13px; object-fit: cover; border-radius: 2px;"></span>
                <span class="autocomplete-item-name">${country.name}</span>
                <span class="autocomplete-item-capital">${country.capital}</span>
            `;

            item.addEventListener('click', () => {
                elements.searchInput.value = country.name;
                elements.autocompleteList.classList.add('hidden');
                performSearch(country.code, true);
            });

            elements.autocompleteList.appendChild(item);
        });

        elements.autocompleteList.classList.remove('hidden');
    }


    // Fetching API Operations

    async function performSearch(query, isCode = false) {
        if (!query || !query.trim()) return;

        console.log("Searching:", query);
        showView('loading');
        elements.autocompleteList.classList.add('hidden');
        elements.clearSearch.style.display = 'flex';

        try {
            // Search locally inside the preloaded database (in-memory, instant, zero-CORS)
            const searchQuery = query.trim().toLowerCase();
            let country = null;

            if (isCode) {
                country = state.allCountries.find(c => c.code.toLowerCase() === searchQuery);
            } else {
                // Exact name lookup
                country = state.allCountries.find(c => c.name.toLowerCase() === searchQuery);
                // Partial name fallback
                if (!country) {
                    country = state.allCountries.find(c => c.name.toLowerCase().includes(searchQuery));
                }
            }

            if (!country) {
                throw new Error('Country not found. Please check spelling.');
            }

            console.log("Response:", country);
            state.currentCountry = country;

            // Record successful search
            recordSearch(state.currentCountry);

            // Render country details in HTML
            renderCountryUI(state.currentCountry);

            // Fetch current weather for the capital
            fetchWeather(state.currentCountry);

            showView('explorer');
        } catch (error) {
            console.error("Search Error:", error);
            elements.errorMessage.textContent = error.message;
            showView('error');
        }
    }

    async function fetchWeather(country) {
        elements.weatherLoading.classList.remove('hidden');
        elements.weatherContent.classList.add('hidden');
        elements.weatherError.classList.add('hidden');

        elements.weatherCapitalName.textContent = `${country.capital} Weather`;

        if (country.capital === 'N/A') {
            elements.weatherLoading.classList.add('hidden');
            elements.weatherError.textContent = 'Weather coordinates unavailable (No Capital).';
            elements.weatherError.classList.remove('hidden');
            return;
        }

        try {
            let lat = country.latlng[0];
            let lon = country.latlng[1];

            // Geocode the exact capital coordinates via Open-Meteo Geocoding (CORS-free, key-free)
            try {
                const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(country.capital)}&count=1&language=en&format=json`;
                const geoResponse = await fetch(geoUrl);
                if (geoResponse.ok) {
                    const geoData = await geoResponse.json();
                    if (geoData.results && geoData.results.length > 0) {
                        lat = geoData.results[0].latitude;
                        lon = geoData.results[0].longitude;
                        console.log(`Geocoded capital ${country.capital}: lat=${lat}, lon=${lon}`);
                    }
                }
            } catch (geoErr) {
                console.warn(`Geocoding failed for ${country.capital}, falling back to country coordinates:`, geoErr);
            }

            const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`);
            if (!response.ok) throw new Error('Weather forecast failed');

            const data = await response.json();
            const current = data.current;

            elements.weatherTemp.textContent = Math.round(current.temperature_2m);
            elements.weatherHumidity.textContent = `${current.relative_humidity_2m}%`;
            elements.weatherWind.textContent = `${current.wind_speed_10m} km/h`;

            const weatherDetail = getWeatherDetails(current.weather_code);
            elements.weatherDescription.textContent = weatherDetail.text;
            elements.weatherIconContainer.innerHTML = weatherDetail.iconSvg;

            // Set dynamic card highlights/colors based on weather types
            setWeatherCardTheme(weatherDetail.type);

            elements.weatherLoading.classList.add('hidden');
            elements.weatherContent.classList.remove('hidden');
        } catch (error) {
            console.error('Weather load error:', error);
            elements.weatherLoading.classList.add('hidden');
            elements.weatherError.classList.remove('hidden');
        }
    }

    // UI Renders & Layout Updates

    function showView(view) {
        elements.welcomeView.classList.add('hidden');
        elements.loadingView.classList.add('hidden');
        elements.errorView.classList.add('hidden');
        elements.explorerView.classList.add('hidden');

        if (view === 'welcome') elements.welcomeView.classList.remove('hidden');
        else if (view === 'loading') elements.loadingView.classList.remove('hidden');
        else if (view === 'error') elements.errorView.classList.remove('hidden');
        else if (view === 'explorer') elements.explorerView.classList.remove('hidden');
    }

    function renderCountryUI(country) {
        elements.countryFlag.src = country.flag;
        elements.countryFlag.alt = `${country.name} flag`;
        elements.countryName.textContent = country.name;
        elements.countryOfficialName.textContent = country.officialName;
        elements.countryRegion.textContent = country.region;

        // Dynamically update cover background based on region
        const heroBg = document.getElementById('country-hero-bg');
        if (heroBg) {
            const regionCovers = {
                'asia': 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
                'europe': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
                'americas': 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80',
                'africa': 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
                'oceania': 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
                'antarctic': 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=1200&q=80'
            };
            const reg = (country.region || '').toLowerCase().trim();
            const coverUrl = regionCovers[reg] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80';
            heroBg.style.backgroundImage = `url('${coverUrl}')`;
        }

        elements.infoPopulation.textContent = country.population;
        elements.infoLanguages.textContent = country.languages;
        elements.infoCurrency.textContent = country.currencies;
        elements.infoSubregion.textContent = country.subregion;

        elements.infoArea.textContent = country.area;
        elements.infoCoordinates.textContent = country.coordinates;
        elements.infoMap.href = country.mapLink;

        // Favorite button state
        const isFav = state.favorites.some(f => f.code === country.code);
        if (isFav) {
            elements.toggleFavoriteBtn.classList.add('active');
        } else {
            elements.toggleFavoriteBtn.classList.remove('active');
        }

        // Render borders
        elements.infoBorders.innerHTML = '';
        if (country.borders.length === 0) {
            elements.infoBorders.innerHTML = '<span class="value">None (Island)</span>';
        } else {
            country.borders.forEach(borderCode => {
                // Find name in preloaded database
                const borderCountry = state.allCountries.find(c => c.code === borderCode);
                const displayName = borderCountry ? borderCountry.name : borderCode;

                const btn = document.createElement('button');
                btn.className = 'border-badge';
                btn.textContent = displayName;
                btn.title = `Search for ${displayName}`;
                btn.addEventListener('click', () => {
                    elements.searchInput.value = displayName;
                    performSearch(borderCode, true);
                });
                elements.infoBorders.appendChild(btn);
            });
        }
    }


    // LocalStorage Actions & Calculations

    function recordSearch(country) {
        // Add to Searched unique set
        if (!state.searchedCountries.includes(country.code)) {
            state.searchedCountries.push(country.code);
            localStorage.setItem('travel_explorer_searched_countries', JSON.stringify(state.searchedCountries));
        }

        // Add to Recent searches list (push to front, unique, cap at 10 items)
        state.recentSearches = state.recentSearches.filter(name => name.toLowerCase() !== country.name.toLowerCase());
        state.recentSearches.unshift(country.name);
        state.recentSearches = state.recentSearches.slice(0, 10);

        localStorage.setItem('travel_explorer_recents', JSON.stringify(state.recentSearches));

        updateStatsUI();
        renderRecents();
    }

    function toggleFavorite() {
        if (!state.currentCountry) return;
        const country = state.currentCountry;

        const favIndex = state.favorites.findIndex(f => f.code === country.code);

        if (favIndex > -1) {
            // Remove
            state.favorites.splice(favIndex, 1);
            elements.toggleFavoriteBtn.classList.remove('active');
        } else {
            // Add
            state.favorites.push({
                name: country.name,
                code: country.code,
                flag: country.flag,
                capital: country.capital
            });
            elements.toggleFavoriteBtn.classList.add('active');
        }

        localStorage.setItem('travel_explorer_favorites', JSON.stringify(state.favorites));

        updateStatsUI();
        renderFavorites();
    }

    function removeFavoriteByCode(code) {
        state.favorites = state.favorites.filter(f => f.code !== code);
        localStorage.setItem('travel_explorer_favorites', JSON.stringify(state.favorites));

        if (state.currentCountry && state.currentCountry.code === code) {
            elements.toggleFavoriteBtn.classList.remove('active');
        }

        updateStatsUI();
        renderFavorites();
    }

    function clearRecents() {
        state.recentSearches = [];
        localStorage.removeItem('travel_explorer_recents');
        renderRecents();
        updateStatsUI();
    }

    function updateStatsUI() {
        elements.statSearched.textContent = state.searchedCountries.length;
        elements.statFavorites.textContent = state.favorites.length;
        elements.statRecents.textContent = state.recentSearches.length;

        elements.favoritesBadge.textContent = state.favorites.length;
    }

    function renderFavorites() {
        elements.favoritesList.innerHTML = '';

        if (state.favorites.length === 0) {
            elements.favoritesList.innerHTML = `
                <div class="list-empty-state">
                    <p>No favorites saved yet.</p>
                    <small>Click the star icon on any country card to add it to your favorites.</small>
                </div>
            `;
            return;
        }

        state.favorites.forEach(fav => {
            const card = document.createElement('div');
            card.className = 'favorite-item';

            // Check if flag is an emoji or URL
            const isUrl = fav.flag.startsWith('http') || fav.flag.startsWith('data');
            const flagHTML = isUrl
                ? `<span class="fav-flag"><img src="${fav.flag}" alt="" style="width: 22px; height: 15px; object-fit: cover; border-radius: 2px; display: block;"></span>`
                : `<span class="fav-flag">${fav.flag}</span>`;

            card.innerHTML = `
                ${flagHTML}
                <div class="fav-info">
                    <span class="fav-name">${fav.name}</span>
                    <span class="fav-capital">${fav.capital}</span>
                </div>
                <button class="remove-fav-btn" data-code="${fav.code}" title="Remove from favorites">
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;

            // Card click searches country
            card.addEventListener('click', (e) => {
                if (e.target.closest('.remove-fav-btn')) return;

                elements.searchInput.value = fav.name;
                performSearch(fav.code, true);
            });

            // Bin button removes favorite
            const binBtn = card.querySelector('.remove-fav-btn');
            binBtn.addEventListener('click', () => {
                removeFavoriteByCode(fav.code);
            });

            elements.favoritesList.appendChild(card);
        });
    }

    function renderRecents() {
        elements.recentsList.innerHTML = '';

        if (state.recentSearches.length === 0) {
            elements.recentsList.innerHTML = `
                <div class="list-empty-state">
                    <p>No search history.</p>
                </div>
            `;
            elements.clearRecentsBtn.style.display = 'none';
            return;
        }

        elements.clearRecentsBtn.style.display = 'inline-block';

        state.recentSearches.forEach(name => {
            const tag = document.createElement('button');
            tag.className = 'recent-tag';
            tag.textContent = name;

            tag.addEventListener('click', () => {
                elements.searchInput.value = name;
                performSearch(name, false);
            });

            elements.recentsList.appendChild(tag);
        });
    }


    // Event Listeners Mapping

    function setupEventListeners() {
        // Theme toggling
        elements.themeToggle.addEventListener('click', toggleTheme);

        // Search Input Changes
        elements.searchInput.addEventListener('input', (e) => {
            const val = e.target.value;
            elements.clearSearch.style.display = val ? 'flex' : 'none';
            renderAutocomplete(val);
        });

        // Search Autocomplete Keyboard Navigation
        elements.searchInput.addEventListener('keydown', (e) => {
            const listItems = elements.autocompleteList.querySelectorAll('.autocomplete-item');
            if (listItems.length === 0) return;

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                state.autocompleteIndex = (state.autocompleteIndex + 1) % listItems.length;
                updateAutocompleteFocus(listItems);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                state.autocompleteIndex = (state.autocompleteIndex - 1 + listItems.length) % listItems.length;
                updateAutocompleteFocus(listItems);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (state.autocompleteIndex > -1 && listItems[state.autocompleteIndex]) {
                    listItems[state.autocompleteIndex].click();
                } else {
                    performSearch(elements.searchInput.value, false);
                }
            } else if (e.key === 'Escape') {
                elements.autocompleteList.classList.add('hidden');
            }
        });

        // Clear Search Trigger
        elements.clearSearch.addEventListener('click', () => {
            elements.searchInput.value = '';
            elements.clearSearch.style.display = 'none';
            elements.autocompleteList.classList.add('hidden');
            elements.searchInput.focus();
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-wrapper')) {
                elements.autocompleteList.classList.add('hidden');
            }
        });

        // Clear History Handler
        elements.clearRecentsBtn.addEventListener('click', clearRecents);

        // Favorite Toggle Button Click
        elements.toggleFavoriteBtn.addEventListener('click', toggleFavorite);

        // Featured Recommended Cards click
        document.querySelectorAll('.featured-card').forEach(card => {
            card.addEventListener('click', () => {
                const country = card.dataset.country;
                elements.searchInput.value = country;
                performSearch(country, false);
            });
        });

        // Error view retry / Reset to welcome
        elements.errorRetry.addEventListener('click', () => {
            elements.searchInput.value = '';
            elements.clearSearch.style.display = 'none';
            showView('welcome');
            if (window.innerWidth > 768) elements.searchInput.focus();
        });

        // Keyboard Shortcut: '/' to focus search input
        document.addEventListener('keydown', (e) => {
            if (e.key === '/' && document.activeElement !== elements.searchInput) {
                e.preventDefault();
                elements.searchInput.focus();
                elements.searchInput.select();
            }
        });
    }

    function updateAutocompleteFocus(items) {
        items.forEach(item => item.classList.remove('active'));
        if (state.autocompleteIndex > -1 && items[state.autocompleteIndex]) {
            const focusedItem = items[state.autocompleteIndex];
            focusedItem.classList.add('active');
            elements.searchInput.value = focusedItem.querySelector('.autocomplete-item-name').textContent;
            focusedItem.scrollIntoView({ block: 'nearest' });
        }
    }


    // Weather Decoding Matrix

    function getWeatherDetails(code) {
        const icons = {
            sunny: `
                <svg viewBox="0 0 24 24" width="48" height="48" stroke="#fbbf24" stroke-width="2" fill="none" class="animate-spin-slow">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
            `,
            cloudy: `
                <svg viewBox="0 0 24 24" width="48" height="48" stroke="#9ca3af" stroke-width="2" fill="none">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
                </svg>
            `,
            partlyCloudy: `
                <svg viewBox="0 0 24 24" width="48" height="48" stroke="#60a5fa" stroke-width="2" fill="none">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5" stroke="#fbbf24"></path>
                </svg>
            `,
            fog: `
                <svg viewBox="0 0 24 24" width="48" height="48" stroke="#a1a1aa" stroke-width="2" fill="none">
                    <line x1="5" y1="9" x2="19" y2="9"></line>
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="5" y1="15" x2="19" y2="15"></line>
                    <line x1="8" y1="18" x2="16" y2="18"></line>
                </svg>
            `,
            rain: `
                <svg viewBox="0 0 24 24" width="48" height="48" stroke="#3b82f6" stroke-width="2" fill="none">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
                    <line x1="8" y1="22" x2="8" y2="24"></line>
                    <line x1="12" y1="22" x2="12" y2="24"></line>
                    <line x1="16" y1="22" x2="16" y2="24"></line>
                </svg>
            `,
            snow: `
                <svg viewBox="0 0 24 24" width="48" height="48" stroke="#38bdf8" stroke-width="2" fill="none">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5"></path>
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
            `,
            thunderstorm: `
                <svg viewBox="0 0 24 24" width="48" height="48" stroke="#a78bfa" stroke-width="2" fill="none">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
                    <polyline points="13 22 9 26 12 26 8 30" stroke="#f59e0b"></polyline>
                </svg>
            `
        };

        // WMO weather codes mapping
        if (code === 0) {
            return { text: 'Clear Sky', type: 'sunny', iconSvg: icons.sunny };
        } else if ([1, 2, 3].includes(code)) {
            return { text: 'Partly Cloudy', type: 'cloudy', iconSvg: icons.partlyCloudy };
        } else if ([45, 48].includes(code)) {
            return { text: 'Foggy Mist', type: 'fog', iconSvg: icons.fog };
        } else if ([51, 53, 55, 56, 57].includes(code)) {
            return { text: 'Drizzle Rain', type: 'rain', iconSvg: icons.rain };
        } else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
            return { text: 'Rain Showers', type: 'rain', iconSvg: icons.rain };
        } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
            return { text: 'Snow Flurries', type: 'snow', iconSvg: icons.snow };
        } else if ([95, 96, 99].includes(code)) {
            return { text: 'Thunderstorm', type: 'thunderstorm', iconSvg: icons.thunderstorm };
        }

        return { text: 'Cloudy Sky', type: 'cloudy', iconSvg: icons.cloudy };
    }

    function setWeatherCardTheme(weatherType) {
        elements.weatherCard.style.removeProperty('--card-bg');

        const themes = {
            sunny: 'linear-gradient(135deg, rgba(251, 191, 36, 0.08) 0%, var(--card-bg) 100%)',
            cloudy: 'linear-gradient(135deg, rgba(156, 163, 175, 0.08) 0%, var(--card-bg) 100%)',
            rain: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, var(--card-bg) 100%)',
            snow: 'linear-gradient(135deg, rgba(56, 189, 248, 0.08) 0%, var(--card-bg) 100%)',
            thunderstorm: 'linear-gradient(135deg, rgba(167, 139, 250, 0.08) 0%, var(--card-bg) 100%)'
        };

        if (themes[weatherType]) {
            elements.weatherCard.style.background = themes[weatherType];
        }
    }

    // Trigger application starting
    init();
});
