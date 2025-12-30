module.exports = {
  solidity: {
    compilers: [
      {
        version: "0.8.20",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200
          }
        }
      },
      {
        version: "0.8.0"
      }
    ]
  },
  paths: {
    sources: "./contracts",
    tests: "./test"
  }
};
