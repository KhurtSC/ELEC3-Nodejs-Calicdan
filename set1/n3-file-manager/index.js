// Full Name: Khurt S. Calicdan
// Section: IV-BSIT B
// Activity: N3 - File Manager with fs and path
// Date: November 29, 2026

const fs = require('fs');
const path = require('path');

// All managed files live in the "files" subfolder, built with path.join()
const FILES_DIR = path.join(__dirname, 'files');

// Make sure the files folder exists before doing anything
if (!fs.existsSync(FILES_DIR)) {
  fs.mkdirSync(FILES_DIR);
}

// Build a file path inside the files folder.
// path.basename() strips any folder parts so users can't escape "files".
function getFilePath(fileName) {
  return path.join(FILES_DIR, path.basename(fileName));
}

// CREATE: write a new file with the given content
function createFile(fileName, content) {
  const filePath = getFilePath(fileName);
  try {
    // flag 'wx' = write, but fail if the file already exists
    fs.writeFileSync(filePath, content, { flag: 'wx' });
    console.log(`Created: ${filePath}`);
  } catch (err) {
    if (err.code === 'EEXIST') {
      console.log(`Error: "${fileName}" already exists. Use "update" to add text.`);
    } else {
      console.log(`Error creating file: ${err.message}`);
    }
  }
}

// READ: display the contents of a file
function readFile(fileName) {
  const filePath = getFilePath(fileName);
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    console.log(`--- ${path.basename(filePath)} ---`);
    console.log(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.log(`Error: "${fileName}" does not exist.`);
    } else {
      console.log(`Error reading file: ${err.message}`);
    }
  }
}

// UPDATE: append text to an existing file
function updateFile(fileName, content) {
  const filePath = getFilePath(fileName);
  if (!fs.existsSync(filePath)) {
    console.log(`Error: "${fileName}" does not exist. Create it first.`);
    return;
  }
  try {
    fs.appendFileSync(filePath, '\n' + content);
    console.log(`Updated: ${path.basename(filePath)}`);
  } catch (err) {
    console.log(`Error updating file: ${err.message}`);
  }
}

// DELETE: remove a file
function deleteFile(fileName) {
  const filePath = getFilePath(fileName);
  try {
    fs.unlinkSync(filePath);
    console.log(`Deleted: ${path.basename(filePath)}`);
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.log(`Error: "${fileName}" does not exist.`);
    } else {
      console.log(`Error deleting file: ${err.message}`);
    }
  }
}

// LIST: show full path, name, extension, and contents of every file
function listFiles() {
  const names = fs.readdirSync(FILES_DIR);
  if (names.length === 0) {
    console.log('The files folder is empty.');
    return;
  }
  names.forEach((name) => {
    const filePath = path.join(FILES_DIR, name);
    console.log('-----------------------------');
    console.log('Full path :', filePath);
    console.log('File name :', path.basename(filePath));
    console.log('Extension :', path.extname(filePath));
    console.log('Contents  :', fs.readFileSync(filePath, 'utf8'));
  });
  console.log('-----------------------------');
  console.log(`Total files: ${names.length}`);
}

function showUsage() {
  console.log('Usage:');
  console.log('  node index.js create <filename> "<content>"');
  console.log('  node index.js read <filename>');
  console.log('  node index.js update <filename> "<text to append>"');
  console.log('  node index.js delete <filename>');
  console.log('  node index.js list');
}

// ---- Main: read the command from the terminal ----
const [command, fileName, ...rest] = process.argv.slice(2);
const content = rest.join(' ');

switch (command) {
  case 'create':
    if (!fileName) showUsage();
    else createFile(fileName, content);
    break;
  case 'read':
    if (!fileName) showUsage();
    else readFile(fileName);
    break;
  case 'update':
    if (!fileName || !content) showUsage();
    else updateFile(fileName, content);
    break;
  case 'delete':
    if (!fileName) showUsage();
    else deleteFile(fileName);
    break;
  case 'list':
    listFiles();
    break;
  default:
    showUsage();
}