const fs = require('fs');
const translator = require('american-british-english-translator');

// Read the CSV file
const csvContent = fs.readFileSync('word_frequency_top1500.csv', 'utf-8');
const lines = csvContent.trim().split('\n');

// Process each line
const ukLines = lines.map((line, index) => {
  if (index === 0) {
    // Keep the header as is
    return line;
  }

  const [rank, word] = line.split(',');

  // Convert to UK spelling
  const ukWord = translator.americanTobritish(word) || word;

  return `${rank},${ukWord}`;
});

// Write to new file
fs.writeFileSync('word_frequency_top1500_uk.csv', ukLines.join('\n'));
console.log('UK spelling conversion completed!');
console.log(`Total words processed: ${lines.length - 1}`);

// Show some examples of conversions
console.log('\nSample conversions:');
let examples = 0;
for (let i = 1; i < lines.length && examples < 10; i++) {
  const [rank, usWord] = lines[i].split(',');
  const ukWord = translator.americanTobritish(usWord);
  if (ukWord && ukWord !== usWord) {
    console.log(`  ${rank}. ${usWord} -> ${ukWord}`);
    examples++;
  }
}
