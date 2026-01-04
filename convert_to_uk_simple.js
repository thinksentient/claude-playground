const fs = require('fs');

// Common US to UK spelling mappings for high-frequency words
const usToUk = {
  'color': 'colour',
  'colors': 'colours',
  'colored': 'coloured',
  'coloring': 'colouring',
  'favor': 'favour',
  'favors': 'favours',
  'favorite': 'favourite',
  'favorites': 'favourites',
  'honor': 'honour',
  'honors': 'honours',
  'honored': 'honoured',
  'labor': 'labour',
  'labors': 'labours',
  'neighbor': 'neighbour',
  'neighbors': 'neighbours',
  'center': 'centre',
  'centers': 'centres',
  'centered': 'centred',
  'theater': 'theatre',
  'theaters': 'theatres',
  'fiber': 'fibre',
  'fibers': 'fibres',
  'meter': 'metre',
  'meters': 'metres',
  'liter': 'litre',
  'liters': 'litres',
  'defense': 'defence',
  'license': 'licence',
  'offense': 'offence',
  'pretense': 'pretence',
  'organize': 'organise',
  'organized': 'organised',
  'organizes': 'organises',
  'organizing': 'organising',
  'organization': 'organisation',
  'organizations': 'organisations',
  'realize': 'realise',
  'realized': 'realised',
  'realizes': 'realises',
  'realizing': 'realising',
  'recognize': 'recognise',
  'recognized': 'recognised',
  'recognizes': 'recognises',
  'recognizing': 'recognising',
  'analyze': 'analyse',
  'analyzed': 'analysed',
  'analyzes': 'analyses',
  'analyzing': 'analysing',
  'analysis': 'analysis',
  'catalog': 'catalogue',
  'catalogs': 'catalogues',
  'dialog': 'dialogue',
  'dialogs': 'dialogues',
  'traveling': 'travelling',
  'traveled': 'travelled',
  'traveler': 'traveller',
  'travelers': 'travellers',
  'canceled': 'cancelled',
  'canceling': 'cancelling',
  'labeled': 'labelled',
  'labeling': 'labelling',
  'modeling': 'modelling',
  'modeled': 'modelled',
  'program': 'programme',
  'programs': 'programmes',
  'programed': 'programmed',
  'programming': 'programming',
  'gray': 'grey',
  'check': 'cheque',
  'tire': 'tyre',
  'tires': 'tyres',
  'pajamas': 'pyjamas',
  'aluminum': 'aluminium',
  'esthetic': 'aesthetic',
  'esthetics': 'aesthetics',
  'aging': 'ageing',
  'mold': 'mould',
  'molds': 'moulds',
  'molded': 'moulded',
  'skeptic': 'sceptic',
  'skeptics': 'sceptics',
  'skeptical': 'sceptical',
  'draft': 'draught',
  'drafts': 'draughts',
  'fulfill': 'fulfil',
  'fulfills': 'fulfils',
  'fulfilled': 'fulfilled',
  'fulfilling': 'fulfilling',
  'enrollment': 'enrolment',
  'enrollment': 'enrolment',
  'practice': 'practise'
};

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

  // Convert to UK spelling if mapping exists
  const ukWord = usToUk[word.toLowerCase()] || word;

  return `${rank},${ukWord}`;
});

// Write to new file
fs.writeFileSync('word_frequency_top1500_uk.csv', ukLines.join('\n'));
console.log('UK spelling conversion completed!');
console.log(`Total words processed: ${lines.length - 1}`);

// Show conversions that were made
console.log('\nConversions made:');
let conversions = 0;
for (let i = 1; i < lines.length; i++) {
  const [rank, usWord] = lines[i].split(',');
  const ukWord = usToUk[usWord.toLowerCase()];
  if (ukWord && ukWord !== usWord) {
    console.log(`  ${rank}. ${usWord} -> ${ukWord}`);
    conversions++;
  }
}
console.log(`\nTotal conversions: ${conversions}`);
