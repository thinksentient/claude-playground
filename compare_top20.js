const fs = require('fs');

const sources = [
  { file: 'source1_google10k.csv', name: 'Google 10k' },
  { file: 'source2_coca5k.csv', name: 'COCA' },
  { file: 'source3_hermitdave_subtitles.csv', name: 'Subtitles' },
  { file: 'source5_oxford5k.csv', name: 'Oxford' }
];

console.log('='.repeat(80));
console.log('TOP 20 WORDS COMPARISON ACROSS SOURCES');
console.log('='.repeat(80));

sources.forEach(source => {
  const data = fs.readFileSync(source.file, 'utf-8');
  const lines = data.trim().split('\n').slice(1, 21); // Skip header, get first 20
  const words = lines.map(line => {
    const parts = line.split(',');
    return parts[1];
  });

  console.log(`\n${source.name}:`);
  console.log(words.join(', '));
});

console.log('\n' + '='.repeat(80));
