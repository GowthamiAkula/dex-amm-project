const { ethers } = require("hardhat");

module.exports = async ({ getNamedAccounts, deployments }) => {
  const { deploy, log } = deployments;
  const { deployer } = await getNamedAccounts();
  
  log("Deploying DEX...");
  
  const tokenA = await ethers.getContract("MockERC20_TKA");
  const tokenB = await ethers.getContract("MockERC20_TKB");
  
  const dex = await deploy("DEX", {
    from: deployer,
    args: [tokenA.address, tokenB.address],
    log: true,
  });
  
  log("DEX deployed at:", dex.address);
};

module.exports.tags = ["DEX", "full"];
