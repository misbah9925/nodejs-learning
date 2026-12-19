const { readFile, writeFile } = require("fs");
console.log("start");

readFile("./content/frist.txt", "utf8", (err, frist) => {
  if (err) {
    console.log(err);
    return;
  }

  readFile("./content/second.txt", "utf8", (err, second) => {
    if (err) {
      console.log(err);
      return;
    }

    const output = `here is the result: ${frist}, ${second}`;

    writeFile("./content/result-async.txt", output, (err) => {
      if (err) {
        console.log(err);
        return;
      }
      console.log("done with this task");
    });
  });
});
console.log("starting next one");
