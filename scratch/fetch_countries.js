const fs = require('fs');

async function run() {
    try {
        console.log("Fetching from GitHub Countries database...");
        const response = await fetch('https://raw.githubusercontent.com/mledoze/countries/master/dist/countries.json');
        console.log("Response status:", response.status);
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        const data = await response.json();
        console.log("Sample country keys:", Object.keys(data[0]));
        console.log("Sample country names:", data[0].name);
        console.log("Sample country flag field:", data[0].flag);
        console.log("Sample country flags field:", data[0].flags);
        console.log("Sample country capital field:", data[0].capital);
        console.log("Sample country capitalInfo field:", data[0].capitalInfo);
        
        // Let's filter the data so it contains only what we need
        const filtered = data.map(c => ({
            name: {
                common: c.name?.common || '',
                official: c.name?.official || ''
            },
            cca3: c.cca3 || '',
            flags: {
                svg: c.flags?.svg || c.flags?.png || '',
                png: c.flags?.png || c.flags?.svg || ''
            },
            capital: c.capital || [],
            region: c.region || '',
            subregion: c.subregion || '',
            population: c.population || 0,
            languages: c.languages || {},
            currencies: c.currencies || {},
            area: c.area || 0,
            latlng: c.latlng || [0, 0],
            capitalInfo: {
                latlng: c.capitalInfo?.latlng || c.latlng || [0, 0]
            },
            borders: c.borders || [],
            maps: {
                googleMaps: c.maps?.googleMaps || ''
            }
        }));

        console.log("Writing to countries.json...");
        fs.writeFileSync('countries.json', JSON.stringify(filtered, null, 2));
        console.log("Successfully wrote countries.json");
    } catch (err) {
        console.error("Fetch failed:", err);
    }
}

run();
