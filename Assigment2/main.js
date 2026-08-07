const path = require("path");
const fs = require("fs/promises");
const fsSync = require("fs");
const EventEmitter = require("events");
const os = require("os");
const zlib = require("zlib");
const { pipeline } = require("stream");
const event = new EventEmitter();

// Q1 Write a function that logs the current file path and directory
function fileDirPath() { 
  const folderPath = __dirname;
  const filePath = __filename;

  console.log(folderPath);
  console.log(filePath);
}
// fileDirPath();

//Q2 Write a function that takes a file path and returns its file name
const filePath = __filename;
function fileName(filePath) {
  return path.parse(filePath).base;
}
// console.log(fileName(filePath));

//Q3 Write a function that builds a file pathw from an object
function PathBuilder() { 
  return path.normalize( // to remove any redundent segments
    path.format({
      root: "/",
      dir: "/folder",
      name: "app",
      ext: ".js",
    }),
  );
}
// console.log(PathBuilder());

//Q4 Write a function that returns the file extension from a given file path
function fileExt(filePath) {
  return path.parse(filePath).ext;
}
// console.log(fileExt(filePath));

//Q5 Write a function that parses a given path and returns its name and ext
function fileNameExt(filePath) {
  const fileParse = path.parse(filePath);
  return {
    Name: fileParse.name,
    Ext: fileParse.ext,
  };
}
// console.log(fileNameExt(filePath));

//Q6 Write a function that checks if a given path is absolute
function isAbsolute(filePath) {
  return path.isAbsolute(filePath);
}
// console.log(isAbsolute(filePath));

//Q7 Write a function that joins multipleص segments
function joinSegments() {
  return path.join("src", "components", "App.js");
}
// console.log(joinSegments());

//Q8 Write a function that resolves a relative path to an absolute one
const relativePath = "main.js";
function absolutePath(relativePath) {
  return path.resolve(relativePath);
}
// console.log(absolutePath(relativePath));

//Q9 Write a function that joins two paths
const path1 = "/folder1";
const path2 = "folder2/file.txt";
function joinPaths(...paths) {
  // lsbb ma (path.normalize) msh 3ayz esht8l hna
  return path.join(...paths);
}
// console.log(path.normalize(joinPaths(path1, path2)));

//Q10 Write a function that deletes a file asynchronousl
const deleteFilePath = "../txtFile/file.txt";
async function deleteFileAsync(filePath) {
  try { // delete file
    await fs.rm(filePath);
    console.log(`${filePath} Deleted`);
  } catch (err) {
    console.log("file has been deleted or not found");
  }
}
// deleteFileAsync(deleteFilePath);

//Q11 Write a function that creates a folder synchronously
function createFileSync() { //
  try {
    fs.mkdirSync("./omarftxt");
    console.log("Success");
  } catch (err) {
    console.log(err);
  }
}
// createFileSync();

//Q12 Create an event emitter that listens for a "start" event and logs a welcome message
event.on("welcome", () => {
  console.log("Welcome event triggered!");
});
// event.emit("welcome");

//Q13 Emit a custom "login" event with a username parameter
event.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

// event.emit("login", "Omar abdelazim");

//Q14 Read a file synchronously and log its contents
const readPath = "../txtFile/file.txt";
async function readFileSync(filePath) {
  const content = fsSync.readFileSync(filePath, "utf-8");
  console.log(`the file content =>  ${content}`);
}
// readFileSync(readPath);

//Q15 Write asynchronously to a file
const writePath = "../txtFile/file.txt";
async function writeFileAsync(writePath) {
  await fs.writeFile(writePath, "Async Save\n", {
    encoding: "utf-8",
    flag: "a",
  });
}
// writeFileAsync(writePath);

//Q16 Check if a directory exists
function isExist(dirPath) {
  return fsSync.existsSync(dirPath); 
}
// console.log(isExist("C:\\Users\\omar\\Desktop\\Route\\Assigment2"));

//Q17 Write a function that returns the OS platform and CPU architecturw
function OS() {
  return {
    Platform: os.platform(),
    CPUArch: os.arch(),
  };
}
// console.log(OS());

//Q18 Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)
const chunkFile = "../txtFile/big.txt";
function printchunks() {
  let result = "";
  let readingStream = fsSync.createReadStream(chunkFile, {
    encoding: "utf-8",
  });
  readingStream.on("data", (data) => {
    result += data;
    console.log(data);
  });
}
// printchunks();

//Q19 Use readable and writable streams to copy content from one file to another. (0.5 Grade)
const readfile = "../txtFile/source.txt";
const writefile = "../txtFile/dest.txt";
function readWriteStream() {
  const readStream = fsSync.createReadStream(readfile);
  const writeStream = fsSync.createWriteStream(writefile);

  readStream.pipe(writeStream);
}
// readWriteStream();

//Q20 Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
const readStream = fsSync.createReadStream("./txtFile/data.txt");
const writeStream = fsSync.createWriteStream("./txtFile/data.txt.gz");
const gzip = zlib.createGzip();
function compressing() {
  pipeline(readStream, gzip, writeStream, (err) => {
    if (err) {
      console.log(err.message);
    } else {
      console.log("Completed");
    }
  });
}
// compressing();
