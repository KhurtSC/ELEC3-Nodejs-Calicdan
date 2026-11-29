// Full Name: Khurt S. Calicdan
// Section: IV-BSIT B
// Activity: N2 - Modular Calculator (formatter.js)
// Date: November 29, 2026

const os = require('os'); 
const operations = require('./operations');
const { formatResult } = require('./formatter'); 


const [operation, ...args] = process.argv.slice(2);
const numbers = args.map(Number);

function showUsage() {
  console.log('Usage: node index.js <operation> <numbers...>');
  console.log('Operations: add, subtract, multiply, divide (2 numbers), average (1 or more)');
  console.log('Example: node index.js add 12 8');
}

function run() {
  if (!operation) {
    showUsage();
    return;
  }


  if (!Object.keys(operations).includes(operation)) {
    console.log(`Error: unknown operation "${operation}".`);
    showUsage();
    return;
  }


  if (numbers.length === 0 || numbers.some(Number.isNaN)) {
    console.log('Error: please provide valid numbers.');
    return;
  }
  if (operation !== 'average' && numbers.length !== 2) {
    console.log(`Error: "${operation}" needs exactly 2 numbers.`);
    return;
  }

  try {
    const result =
      operation === 'average'
        ? operations.average(numbers)
        : operations[operation](numbers[0], numbers[1]);
    console.log(formatResult(operation, numbers, result));
  
    console.log(`(calculated by ${os.userInfo().username} on ${os.platform()})`);
  } catch (err) {
    console.log(`Error: ${err.message}`);
  }
}

run();
