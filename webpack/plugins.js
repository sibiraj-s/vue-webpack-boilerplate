import { VueLoaderPlugin } from 'vue-loader';
import PkgJsonPlugin from 'pkg.json-webpack-plugin';
import webpack from 'webpack';

const { ProgressPlugin, DefinePlugin } = webpack;

const plugins = [
  new VueLoaderPlugin(),
  new PkgJsonPlugin(),
  new ProgressPlugin(),
  new DefinePlugin({
    __VUE_OPTIONS_API__: 'true',
    __VUE_PROD_DEVTOOLS__: 'false',
  }),
];

export default plugins;
