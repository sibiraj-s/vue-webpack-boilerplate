module.exports = {
  presets: [
    [
      // Latest stable ECMAScript features
      '@babel/preset-env',
      {
        // Do not transform modules to CJS
        modules: false,
        // Exclude transforms that make all code slower
        exclude: ['transform-typeof-symbol'],
      },
    ],
  ],
  plugins: [
    // include required plugins here
  ],
};
