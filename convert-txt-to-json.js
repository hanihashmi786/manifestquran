const fs = require('fs');
const path = require('path');

const inputFilePath = path.join(__dirname, 'quran.txt');
const outputFilePath = path.join(__dirname, 'quran.json');

const surahs = [];
const verses = fs.readFileSync(inputFilePath, 'utf-8').split('\n').filter(line => line.trim() !== '');

// Initialize counters
let currentSurah = 1;
let verseCount = 0;

// Process each verse
verses.forEach((verse, index) => {
    // Handle Bismillah for the first verse of each Surah
    if (verseCount === 0) {
        // Add Bismillah before the first verse
        surahs.push({
            number: `${currentSurah}`,
            text: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ",
        });
    }

    verseCount++;

    // Generate the verse number
    const verseNumber = verseCount === 1 && currentSurah > 1 ? `${currentSurah}` : `${currentSurah}-${verseCount}`;

    // Add the current verse
    surahs.push({
        number: verseNumber,
        text: verse.trim(),
    });

    // Check if it's time to increment the Surah counter
    if (verseCount >= 7) { // Adjust this to fit the actual number of verses for each Surah
        currentSurah++; // Increment Surah
        verseCount = 0; // Reset verse count for the new Surah
    }
});

// Write to output JSON file
fs.writeFileSync(outputFilePath, JSON.stringify(surahs, null, 2), 'utf-8');

console.log('Quran verses have been successfully converted to JSON format!');
