const { File } = require("../models/file.js");
const fs = require("fs");

async function uploadFile(img) {
    let file = fs.readFileSync(img.path);

    const fileobj = {
        filename: img.path.split("-")[2],
        fileUniqueName: img.path.split("\\")[1],
        contentType: img.path.split("-")[2].split(".")[1],
        data: file,
      };
    const save = await File.create(fileobj);
    return save;
}

module.exports = {
    uploadFile
}