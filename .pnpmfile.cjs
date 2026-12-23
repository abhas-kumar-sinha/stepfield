/**
 * Keep the workspace on the latest TypeScript 7.x compiler while providing
 * the TypeScript 6.x programmatic API to typescript-eslint until upstream
 * TS 7 support lands (https://github.com/typescript-eslint/typescript-eslint/issues/10940).
 */
module.exports = {
  hooks: {
    readPackage(pkg) {
      if (
        pkg.name === "typescript-eslint" ||
        pkg.name.startsWith("@typescript-eslint/")
      ) {
        if (pkg.peerDependencies && "typescript" in pkg.peerDependencies) {
          delete pkg.peerDependencies.typescript;
        }
        pkg.dependencies = {
          ...pkg.dependencies,
          typescript: "^6.0.0",
        };
      }
      return pkg;
    },
  },
};
