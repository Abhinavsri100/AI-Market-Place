/** @format */

// SDK initialization

var ImageKit = require("imagekit");
require("dotenv").config();

var client = new ImageKit({
  publicKey: process.env["IMAGEKIT_PUBLIC_KEY"],
  privateKey: process.env["IMAGEKIT_PRIVATE_KEY"],
  urlEndpoint: "https://ik.imagekit.io/iv4dvvlwm",
});

async function uploadFile(buffer, filename) {
  if (process.env.NODE_ENV === "test") {
    const tempDir = path.join(__dirname, "..", "..", "tmp_uploads");
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);

    const filePath = path.join(tempDir, `${uuidv4()}-${filename}`);
    fs.writeFileSync(filePath, buffer);

    return {
      url: `local-test://${path.basename(filePath)}`,
      thumbnail: `local-test://${path.basename(filePath)}`,
      id: uuidv4(),
    };
  }
  const { v4: uuidv4 } = await import("uuid");
  try {
    const response = await client.upload({
      file: buffer,
      fileName: uuidv4(),
    });
    return {
      url: response.url,
      thumbnail: response.thumbnailUrl || response.url,
      id: response.fileId,
    };
  } catch (e) {
    console.log(e);
  }
}
module.exports = { uploadFile };
