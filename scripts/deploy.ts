import { ignition } from "hardhat";
import { formatEther, getAddress } from "viem";
import { Wallet } from "ethers";
import YKATokenModule from "../ignition/modules/YKAToken";

// Get deployer's address from PRIVATE_KEY
const getDeployerAddress = () => {
  const privateKey = process.env.PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("PRIVATE_KEY environment variable is not set");
  }
  const formattedPrivateKey = privateKey.startsWith('0x') ? privateKey : `0x${privateKey}`;
  const wallet = new Wallet(formattedPrivateKey);
  return wallet.address;
};

async function main() {
  // Use an explicitly configured owner when supplied; default to the deployer.
  const deployerAddress = getDeployerAddress();
  const initialOwner = getAddress(process.env.INITIAL_OWNER || deployerAddress);

  console.log(`Deploying YKAToken with:`);
  console.log(`  Initial Supply: 1000000 YKA`);
  console.log(`  Initial Owner: ${initialOwner}`);
  console.log("----------------------------------------------------");

  // Deploy using Ignition
  const { token } = await ignition.deploy(YKATokenModule, {
    parameters: {
      YKATokenModule: {
        initialOwner
      }
    }
  });

  console.log("----------------------------------------------------");
  // Ignition resolves the future to a deployed contract at runtime; its current
  // declaration exposes this result as `never` without generated typechain types.
  const deployedToken = token as unknown as { address: string };
  console.log(`YKAToken deployed to: ${getAddress(deployedToken.address)}`);
  console.log("----------------------------------------------------");
}

main().catch((error) => {
  console.error("Deployment failed:", error);
  process.exitCode = 1;
});
