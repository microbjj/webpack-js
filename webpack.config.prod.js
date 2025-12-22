const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");

const {merge} = require('webpack-merge')
const commonConfig = require("./webpack.config.common")

module.exports = merge(commonConfig, {
    mode: "production",
    devtool: "source-map",
    optimization: {
        minimize: true,
        minimizer: [
            new CssMinimizerPlugin(), new TerserPlugin(),
        ],
        splitChunks: {
            chunks: 'all',
            cacheGroups: {
                defaultVendors: {
                    test: /[\\/]node_modules[\\/]/,
                    priority: -10,
                    reuseExistingChunk: true,
                },
                default: {
                    minChunks: 2,
                    priority: -20,
                    reuseExistingChunk: true,
                },
            },
        },
    },
})