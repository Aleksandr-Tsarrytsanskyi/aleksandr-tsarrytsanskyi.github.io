
const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
    // Корень исходных файлов
    context: path.resolve(__dirname, "public"),

    mode: "development",
    devtool: false,

    entry: {
        main: path.resolve(__dirname, "public/javascripts/main.js"),
    },

    output: {
        filename: "javascripts/[name].[contenthash:8].js",
        path: path.resolve(__dirname, "dist"),
        clean: true,
    },

    optimization: {
        minimize: true,
    },

    devServer: {
        static: {
            directory: path.resolve(__dirname, "dist"),
        },
        port: 3000,
        open: true,
        hot: true,
    },

    module: {
        rules: [

            // HTML
            {
  test: /\.html$/i,
  loader: "html-loader",
  options: {
    sources: {
      list: [
        {
          tag: "img",
          attribute: "src",
          type: "src"
        },
        {
          tag: "img",
          attribute: "srcset",
          type: "srcset"
        }
      ]
    }
  }
},

            // CSS
            {
                test: /\.css$/i,
                use: [
                    MiniCssExtractPlugin.loader,
                    "css-loader",
                    "postcss-loader",
                ],
            },

            // JPG, JPEG, PNG -> WEBP
            {
                test: /\.(jpe?g|png)$/i,

                include: path.resolve(__dirname, "public/images"),

                type: "asset/resource",

                use: [
                    {
                        loader: path.resolve(__dirname, "webp-loader.js"),
                    },
                ],

                generator: {
                    filename: "[path][name].[contenthash:8].webp",
                },
            },

            // WEBP, SVG, GIF, AVIF, ICO
            {
                test: /\.(webp|svg|gif|avif|ico)$/i,

                include: path.resolve(__dirname, "public/images"),

                type: "asset/resource",

                generator: {
                    filename: "[path][name].[contenthash:8][ext]",
                },
            },

            // FONTS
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
      new CopyPlugin({
    patterns: [
        {
            from: path.resolve(__dirname, "site.webmanifest"),
            to: "site.webmanifest",
        },
        {
            from: path.resolve(__dirname, "favicon.svg"),
            to: "favicon.svg",
        },
        {
            from: path.resolve(__dirname, "apple-touch-icon.png"),
            to: "apple-touch-icon.png",
        },
    ],
}),
        // CSS
        new MiniCssExtractPlugin({
            filename: "styles.css",
        }),

        // Главная страница
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, "public/index.html"),
            filename: "index.html",
            scriptLoading: "defer",
            minify: true,
        }),

        // Страница платформ
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, "public/platforms.html"),
            filename: "platforms.html",
            scriptLoading: "defer",
            minify: true,
        }),

    ],
};
