const fs = require('fs');

const data = JSON.parse(fs.readFileSync('countries.json', 'utf8'));

function parseCountryRawData(c) {
    const commonName = typeof c.name === 'object' ? c.name.common : c.name;
    const officialName = typeof c.name === 'object' ? c.name.official : (c.nativeName || c.name);
    const code = c.cca3 || c.alpha3Code || '';
    const alpha2 = c.cca2 || c.alpha2Code || '';
    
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

    let capital = 'N/A';
    if (c.capital) {
        capital = Array.isArray(c.capital) ? c.capital[0] : c.capital;
    }

    let currenciesList = 'N/A';
    if (c.currencies) {
        if (Array.isArray(c.currencies)) {
            currenciesList = c.currencies.map(curr => `${curr.name} (${curr.symbol || ''})`).join(', ');
        } else if (typeof c.currencies === 'object') {
            currenciesList = Object.values(c.currencies).map(curr => `${curr.name} (${curr.symbol || ''})`).join(', ');
        }
    }

    let languagesList = 'N/A';
    if (c.languages) {
        if (Array.isArray(c.languages)) {
            languagesList = c.languages.map(l => l.name).join(', ');
        } else if (typeof c.languages === 'object') {
            languagesList = Object.values(c.languages).join(', ');
        }
    }

    const latlng = c.latlng || [0, 0];
    const capitalLatlng = c.capitalInfo?.latlng || latlng;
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

console.log("Validating all 250 countries parsing...");
try {
    const parsed = data.map(parseCountryRawData);
    console.log("Parsed countries count:", parsed.length);
    console.log("Sample parsed country (index 10):", parsed[10]);
    console.log("Sample parsed country (index 20):", parsed[20]);
    console.log("Sample parsed country (index 150):", parsed[150]);
    console.log("Validation SUCCESS!");
} catch (err) {
    console.error("Validation FAILED:", err);
}
