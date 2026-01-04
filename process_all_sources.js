const fs = require('fs');

console.log('Processing 5 different word frequency lists...\n');

// 1. Google 10k (already processed) - just copy it
fs.copyFileSync('word_frequency_list.csv', 'source1_google10k.csv');
console.log('✓ Source 1: Google 10k - 9,884 words (already processed)');

// 2. COCA - Process the CSV
const cocaData = fs.readFileSync('/tmp/coca_raw.csv', 'utf-8');
const cocaLines = cocaData.trim().split('\n');
let cocaCsv = 'rank,word\n';
for (let i = 1; i < Math.min(cocaLines.length, 5001); i++) {
  const parts = cocaLines[i].split(',');
  const rank = parts[0];
  const word = parts[1]; // lemma column
  if (word && word.length > 0) {
    cocaCsv += `${rank},${word}\n`;
  }
}
fs.writeFileSync('source2_coca5k.csv', cocaCsv);
console.log('✓ Source 2: COCA (Corpus of Contemporary American English) - 5,000 words');

// 3. HermitDave FrequencyWords - Process word frequency format
const hermitData = fs.readFileSync('/tmp/hermit_50k.txt', 'utf-8');
const hermitLines = hermitData.trim().split('\n');
let hermitCsv = 'rank,word\n';
for (let i = 0; i < Math.min(hermitLines.length, 5000); i++) {
  const parts = hermitLines[i].split(' ');
  const word = parts[0];
  if (word && word.length > 0 && !word.includes("'")) { // exclude contractions for cleaner list
    hermitCsv += `${i + 1},${word}\n`;
  }
}
fs.writeFileSync('source3_hermitdave_subtitles.csv', hermitCsv);
console.log('✓ Source 3: HermitDave (Movie Subtitles Corpus) - filtered to ~5,000 words');

// 4. BartMassey (Norvig/Google) - This is alphabetical, not frequency ordered
// Let's note this in the output
const bartData = fs.readFileSync('/tmp/bart_freq.txt', 'utf-8');
const bartLines = bartData.trim().split('\n').slice(0, 5000);
let bartCsv = 'rank,word\n';
bartLines.forEach((word, index) => {
  if (word && word.length > 0) {
    bartCsv += `${index + 1},${word}\n`;
  }
});
fs.writeFileSync('source4_norvig_alphabetical.csv', bartCsv);
console.log('✓ Source 4: Norvig/Google (Alphabetical, not frequency-ordered) - 5,000 words');

// 5. Oxford 5000 - Process CSV (it has headers)
const oxfordData = fs.readFileSync('/tmp/oxford_5000.csv', 'utf-8');
const oxfordLines = oxfordData.trim().split('\n');
let oxfordCsv = 'rank,word\n';
const seenWords = new Set();
let rank = 1;
for (let i = 1; i < oxfordLines.length; i++) {
  const parts = oxfordLines[i].split(',');
  const word = parts[0];
  // Oxford list has duplicate words for different parts of speech
  if (word && !seenWords.has(word)) {
    oxfordCsv += `${rank},${word}\n`;
    seenWords.add(word);
    rank++;
  }
}
fs.writeFileSync('source5_oxford5k.csv', oxfordCsv);
console.log('✓ Source 5: Oxford 5000 - ' + (rank - 1) + ' unique words');

console.log('\n✅ All 5 sources processed and saved as CSV files!');
console.log('\nSource comparison:');
console.log('  source1_google10k.csv           - Frequency-ordered (Google Trillion Word Corpus)');
console.log('  source2_coca5k.csv              - Frequency-ordered (Contemporary American English)');
console.log('  source3_hermitdave_subtitles.csv - Frequency-ordered (Movie Subtitles)');
console.log('  source4_norvig_alphabetical.csv - Alphabetical order (not frequency)');
console.log('  source5_oxford5k.csv            - Learning priority order (Oxford)');
