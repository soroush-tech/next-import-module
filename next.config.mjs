export default {
  turbopack: {
    root: process.cwd(),
    rules: {
      // Calls this.importModule() for a module that imports a .data file.
      '*.outer': { loaders: ['./loaders/outer.cjs'], as: '*.js' },
      // Runs inside that importModule().
      '*.data': { loaders: ['./loaders/inner.cjs'], as: '*.js' },
    },
  },
}
