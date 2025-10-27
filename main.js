const { program } = require('commander');
const fs = require('fs');
program
  .requiredOption('-i, --input <path>', 'path to input file')
  .option('-o, --output <path>', 'path to output file')
  .option('-d, --display', 'display results in console')
  .option('-v, --variety', 'display flower variety')
  .option('-l, --length <value>', 'filter by petal length greater than value', parseFloat);

program.parse(process.argv);
const options = program.opts();
if (!options.input) {
  console.error('Please, specify input file');
  process.exit(1);
}
if (!fs.existsSync(options.input)) {
  console.error('Cannot find input file');
  process.exit(1);
}
if (!options.output && !options.display) {
  process.exit(0);
}
try {
  const data = fs.readFileSync(options.input, 'utf8');
  const lines = data.trim().split('\n');
  const results = [];
  lines.forEach(line => {
    const item = JSON.parse(line);
    
    if (options.length && item['petal.length'] <= options.length) {
      return;
    }
    let output = `${item['petal.length']} ${item['petal.width']}`;
    
    if (options.variety) {
      output += ` ${item.variety}`;
    }
    
    results.push(output);
  });
  const resultText = results.join('\n');
  if (options.output) {
    fs.writeFileSync(options.output, resultText, 'utf8');
  }
  if (options.display) {
    console.log(resultText);
  }
} catch (error) {
  console.error('Error processing file:', error.message);
  process.exit(1);
}
