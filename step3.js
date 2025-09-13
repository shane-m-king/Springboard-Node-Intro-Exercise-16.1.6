const fs = require("fs");
const axios = require("axios");

const cat = (path, fileName = null) => {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading file:", err.message);
      process.exit(1);
    }
    if (fileName) {
      fs.writeFile(fileName, data, (err) => {
        if (err) {
          console.error("Error writing file:", err.message);
          process.exit(1);
        }
      });
    } else {
      console.log(data);
    }
  });
};

const webCat = async (url, fileName = null) => {
  try {
    const res = await axios.get(url);
    if (fileName) {
      fs.writeFile(fileName, res.data, (err) => {
        if (err) {
          console.error("Error writing file:", err.message);
          process.exit(1);
        }
      });
    } else {
      console.log(res.data);
    }
  } catch (err) {
    console.error("Error fetching data:", err.message);
    process.exit(1);
  }
};

const isUrl = (arg) => {
  try {
    new URL(arg);
    return true;
  } catch {
    return false;
  }
};

if (process.argv.length !== 3 && process.argv.length !== 5) {
  throw new Error("Invalid number of command-line arguments");
}

if (process.argv.length === 3) {
  const path = process.argv[2];
  isUrl(path) ? webCat(path) : cat(path);
} else {
  if (process.argv[2] !== "--out") {
    throw new Error("Use '--out' to specify an output file");
  }
  const fileName = process.argv[3];
  const path = process.argv[4];
  isUrl(path) ? webCat(path, fileName) : cat(path, fileName);
}
