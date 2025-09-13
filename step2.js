const fs = require("fs");
const axios = require("axios");

const cat = (path) => {
  fs.readFile(path, (err, data) => {
    if (err) {
      console.log(err);
      process.exit(1);
    }
    console.log(data.toString());
  });
};

const webCat = async (url) => {
  await axios
    .get(url)
    .then((res) => {
      console.log(res.data);
    })
    .catch((err) => {
      console.error("Error fetching data: ", err);
    });
};

const isUrl = (arg) => {
  try {
    new URL(arg);
    return true;
  } catch {
    return false;
  }
};

if (process.argv.length !== 3) {
  throw new Error("Must provide exactly one file to read.");
}

const path = process.argv[2];

if (isUrl(path)) {
  webCat(path);
} else {
  cat(`./${path}`);
}
