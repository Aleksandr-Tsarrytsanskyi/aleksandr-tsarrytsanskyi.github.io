
const sharp = require("sharp");

class ImageOptimizerPlugin {
    apply(compiler) {
        const pluginName = "ImageOptimizerPlugin";

        compiler.hooks.thisCompilation.tap(
            pluginName,
            (compilation) => {
                compilation.hooks.processAssets.tapPromise(
                    {
                        name: pluginName,
                        stage:
                            compiler.webpack.Compilation
                                .PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE,
                    },
                    async () => {
                        const assets = compilation.getAssets();

                        for (const asset of assets) {
                            const filename = asset.name;

                            // Только изображения из images и подпапок
                            if (
                                !/^images\/.*\.(jpe?g|png)$/i.test(filename)
                            ) {
                                continue;
                            }

                            try {
                                const buffer = Buffer.from(
                                    asset.source.buffer()
                                );

                                const webpBuffer = await sharp(buffer)
                                    .rotate()
                                    .webp({
                                        quality: 82,
                                        effort: 5,
                                    })
                                    .toBuffer();

                                const webpFilename = filename.replace(
                                    /\.(jpe?g|png)$/i,
                                    ".webp"
                                );

                                const existing = compilation.getAsset(
                                    webpFilename
                                );

                                // Если WebP уже существует, используем его
                                if (!existing) {
                                    compilation.emitAsset(
                                        webpFilename,
                                        new compiler.webpack.sources.RawSource(
                                            webpBuffer
                                        )
                                    );
                                }

                                // Удаляем исходный JPG или PNG из dist
                                compilation.deleteAsset(filename);

                            } catch (error) {
                                compilation.errors.push(
                                    new Error(
                                        `Image optimization failed: ${filename}\n${error.message}`
                                    )
                                );
                            }
                        }

                        // Автоматически меняем ссылки в HTML и CSS
                        const outputAssets = compilation.getAssets();

                        for (const asset of outputAssets) {
                            if (!/\.(html|css)$/i.test(asset.name)) {
                                continue;
                            }

                            let content = asset.source.source().toString();

                            content = content.replace(
                                /((?:\/|\.\/)?images\/[^"'()\s?#]+)\.(?:jpe?g|png)(?=([?#][^"'()\s]*)?)/gi,
                                "$1.webp"
                            );

                            compilation.updateAsset(
                                asset.name,
                                new compiler.webpack.sources.RawSource(content)
                            );
                        }
                    }
                );
            }
        );
    }
}

module.exports = ImageOptimizerPlugin;
