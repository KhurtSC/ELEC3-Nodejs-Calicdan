# ELEC 3 - Node.js

**Name:** [YOUR FIRST NAME M.] Calicdan
**Section:** IV-BSIT [A/B/C]
**Course:** ELEC 3 – Node.js
**Instructor:** Carl Gustaf Patrik B. Ferrer

## Activities

### Set 1

| Activity | Description | Folder |
|---|---|---|
| N1 | Project setup with npm, `package.json`, dependencies, and an npm start script | [set1/n1-setup](set1/n1-setup) |
| N2 | Modular calculator using `require()`, `module.exports`, and `process.argv` | [set1/n2-calculator](set1/n2-calculator) |
| N3 | File manager (create, read, update, delete, list) using `fs` and `path` | [set1/n3-file-manager](set1/n3-file-manager) |

### Set 2

Coming soon (N4, N5, N6).

## How to Run

### N1: Project Setup

```
cd set1/n1-setup
npm install
npm start
```

Written answers: [N1_answers](set1/n1-setup/N1_answers.pdf)

### N2: Modular Calculator

```
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
node index.js average 10 20 30
```

Error cases:

```
node index.js divide 5 0
node index.js power 2 3
```

### N3: File Manager

```
cd set1/n3-file-manager
node index.js create notes.txt "Hello"
node index.js read notes.txt
node index.js update notes.txt "Second line"
node index.js delete notes.txt
node index.js list
```

All files are stored in the `files` folder.

## Screenshots

### N1: Project Setup

Version check:

![N1 version check](set1/n1-setup/screenshots/version-check.png)

package.json:

![N1 package.json](set1/n1-setup/screenshots/n1_package.png)

npm start output:

![N1 npm start](set1/n1-setup/screenshots/n1_start.png)

### N2: Modular Calculator

![N2 calculator](set1/n2-calculator/screenshots/screenshot.png)

### N3: File Manager

![N3 file manager](set1/n3-file-manager/screenshots/screenshot.png)
