const path = require('path');
const webpack = require('webpack');
const htmlWebpackPlugin = require('html-webpack-plugin');

const SOURCE = path.resolve(__dirname, 'src');
const PROD = path.resolve(__dirname, 'dist');

module.exports = {
  context: SOURCE,
  mode: 'development',
  entry: [
    './index.ts'
  ],
  output: {
    filename: '[name].bundle.js',
    path: PROD
  },
  watch: true,
  resolve: {
    extensions: ['.ts', '.js', '.html', '.scss'],
    modules: [
      SOURCE,
      'node_modules'
    ]
  },
  module: {
    rules: [{
        enforce: 'pre',
        test: /\.js$/,
        use: 'source-map-loader'
      },
      {
        enforce: 'pre',
        test: /\.ts$/,
        exclude: /node_modules/,
        use: 'tslint-loader'
      },

      {
        test: /\.ts$/,
        exclude: [/node_modules/],
        use: 'awesome-typescript-loader'
      },
      {
        test: /.html$/,
        use: 'raw-loader'
      },
      {
        test: /\.(woff|woff2|ttf|svg|eot)$/,
        loader: 'url-loader'
      },
      {
        test: /\.(scss)$/,
        use: [{
          loader: 'style-loader', // inject CSS to page
        }, {
          loader: 'css-loader', // translates CSS into CommonJS modules
          options: {
            sourceMap: true
          }
        }, {
          loader: 'postcss-loader', // Run post css actions
          options: {
            plugins: function () { // post css plugins, can be exported to postcss.config.js
              return [
                require('precss'),
                require('autoprefixer')
              ];
            }
          }
        },
        {
          loader: 'resolve-url-loader'
        }, 
        {
          loader: 'sass-loader' // compiles Sass to CSS
        }]
      }
    ]
  },
  devtool: 'cheap-module-source-map',
  externals: {
    bootstrap: {
      jQuery: 'jquery',
      $: 'jquery',
      Util: 'Util',
      Alert: 'Alert',
      Button: 'Button',
      Carousel: 'Carousel',
      Collapse: 'Collapse',
      Dropdown: 'Dropdown',
      Modal: 'Modal',
      Popover: 'Popover',
      Scrollspy: 'Scrollspy',
      Tab: 'Tab',
      Tooltip: 'Tooltip'
    }
  },
  devServer: {
    contentBase: SOURCE,
    watchContentBase: true
  },
  plugins: [
    new htmlWebpackPlugin({
      template: './index.html'
    })
  ]
};