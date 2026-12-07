
const sharp = require('sharp');

module.exports = function (source) {
    const callback = this.async();

    sharp(source)
        .webp({
            quality: 82,
            effort: 5
        })
        .toBuffer()
        .then((output) => {
            callback(null, output);
        })
        .catch((error) => {
            callback(error);
        });
};

// Передаём изображение как Buffer
module.exports.raw = true;
