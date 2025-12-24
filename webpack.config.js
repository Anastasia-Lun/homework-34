const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

module.exports = {
  context: path.resolve(__dirname, "src"),
  mode: "development",

  entry: {
    main: "./main.js",
    stat: "./statistics.js",
  },

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "js/[name].[contenthash].js", // ✅ хеширование JS
    assetModuleFilename: "assets/[hash][ext][query]",
  },

  optimization: {
    splitChunks: {
      chunks: "all", // ✅ оптимизация + вынос общих модулей (lodash уйдет отдельно)
    },
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: "./index.html", // src/index.html
    }),
    new CleanWebpackPlugin(), // ✅ чистит dist перед сборкой
  ],

  module: {
    rules: [
      // ✅ CSS
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },

      // ✅ картинки
      {
        test: /\.(png|jpg|jpeg|gif|svg|webp)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/images/[name].[hash][ext]",
        },
      },

      // ✅ локальные шрифты
      {
        test: /\.(woff|woff2|ttf|eot)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/fonts/[name].[hash][ext]",
        },
      },
    ],
  },
};
