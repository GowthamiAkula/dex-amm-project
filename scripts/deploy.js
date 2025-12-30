async function main() {
  console.log("DEX deployment script ready!");
  console.log("TokenA, TokenB, DEX contracts ready for deployment");
  console.log("Run: npx hardhat run scripts/deploy.js");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
