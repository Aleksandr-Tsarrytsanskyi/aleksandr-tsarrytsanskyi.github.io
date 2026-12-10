
const path = require("path");

const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CopyPlugin = require("copy-webpack-plugin");

const ImageOptimizerPlugin = require("./image-optimizer");

const publicPath = path.resolve(__dirname, "public");
const distPath = path.resolve(__dirname, "dist");

module.exports = {
    context: publicPath,

    mode: "production",
    devtool: false,

    entry: {
        main: path.resolve(publicPath, "javascripts/main.js"),
    },

    output: {
        filename: "javascripts/[name].[contenthash:8].js",
        path: distPath,
        clean: true,
    },

    optimization: {
        minimize: true,
    },

    devServer: {
        static: {
            directory: distPath,
        },
        port: 3000,
        open: true,
        hot: true,
    },

    module: {
        rules: [
            // CSS
            {
                test: /\.css$/i,
                use: [
                    MiniCssExtractPlugin.loader,
                    "css-loader",
                    "postcss-loader",
                ],
            },

            // WEBP / SVG / GIF / AVIF / ICO
            {
                test: /\.(webp|svg|gif|avif|ico)$/i,

                include: path.resolve(publicPath, "images"),

                type: "asset/resource",

                generator: {
                    filename: "images/[name].[contenthash:8][ext]",
                },
            },

            // Шрифты
            {
                test: /\.(woff2?|ttf|otf|eot)$/i,

                type: "asset/resource",

                generator: {
                    filename: "fonts/[name][ext]",
                },
            },
        ],
    },

    plugins: [
        // Копирование всей папки images
        new CopyPlugin({
            patterns: [
                {
                    from: path.resolve(publicPath, "images"),
                    to: "images",
                    noErrorOnMissing: true,
                },

                {
                    from: path.resolve(__dirname, "site.webmanifest"),
                    to: "site.webmanifest",
                    noErrorOnMissing: true,
                },

                {
                    from: path.resolve(__dirname, "favicon.svg"),
                    to: "favicon.svg",
                    noErrorOnMissing: true,
                },

                {
                    from: path.resolve(__dirname, "apple-touch-icon.png"),
                    to: "apple-touch-icon.png",
                    noErrorOnMissing: true,
                },
            ],
        }),

        // Автоматическая конвертация и оптимизация изображений
        new ImageOptimizerPlugin(),

        // CSS
        new MiniCssExtractPlugin({
            filename: "styles.css",
        }),

        // Главная страница
        new HtmlWebpackPlugin({
            template: path.resolve(publicPath, "index.html"),
            filename: "index.html",
            scriptLoading: "defer",
            minify: true,
        }),

        // Страница платформ
        new HtmlWebpackPlugin({
            template: path.resolve(publicPath, "platforms.html"),
            filename: "platforms.html",
            scriptLoading: "defer",
            minify: true,
        }),
    ],
};
