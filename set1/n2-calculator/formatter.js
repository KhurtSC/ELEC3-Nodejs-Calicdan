// Full Name: Khurt S. Calicdan
// Section: IV-BSIT B
// Activity: N2 - Modular Calculator (formatter.js)
// Date: November 29, 2026


const symbols = {
  add: '+',
  subtract: '-',
  multiply: '*',
  divide: '/',
};


function formatResult(operation, numbers, result) {
  if (operation === 'average') {
    return `average of ${numbers.join(', ')} = ${result}`;
  }
  return `${numbers.join(` ${symbols[operation]} `)} = ${result}`;
}

module.exports = { formatResult };
