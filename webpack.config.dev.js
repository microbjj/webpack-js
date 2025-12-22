const ESLintPlugin = require("eslint-webpack-plugin");
const commonConfig = require("./webpack.config.common")
const {merge} = require('webpack-merge')

module.exports = merge(commonConfig, {
    mode: "development",
    plugins: [new ESLintPlugin()],
    devtool: "inline-source-map",
    devServer: {
        port: 3000,
        hot: true,
        open: true,
    }
})