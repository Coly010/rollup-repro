const { withNx } = require('@nx/rollup/with-nx');

module.exports = withNx(
  {
    main: './src/index.ts',
    outputPath: './dist',
    tsConfig: './tsconfig.lib.json',
    compiler: 'tsc',
    format: ['esm'],
    buildLibsFromSource: false, // This should trigger the buildable libs logic
  },
  {
    // Provide additional rollup configuration here. See: https://rollupjs.org/configuration-options
  }
);
