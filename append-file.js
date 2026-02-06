const fs = require('fs');

// fs.writeFileSync('./output/app.log','Application Started \n');
// console.log('file created');

logEntry1 = `\n ${new Date().toISOString()} - User logged in \n`;
fs.appendFileSync('./output/app.log',logEntry1);
console.log('first log appended');

logEntry2 = `\n ${new Date().toISOString()} - data fetched  \n`;

fs.appendFileSync('./output/app.log', logEntry2);

console.log('task completed')