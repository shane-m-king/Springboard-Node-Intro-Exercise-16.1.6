const fs = require("fs");

const cat = (path) => {
  fs.readFile(path, (err, data) => {
    if (err) {
      console.log(err);
      process.exit(1);
    }
    console.log(data.toString());
  });
};

if (process.argv.length !== 3) {
  throw new Error("Must provide exactly one file to read.");
}

const path = `./${process.argv[2]}`;
cat(path);
