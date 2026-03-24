const hre = require("hardhat");

async function main() {
  const Factory = await hre.ethers.getContractFactory("Factory");
  const factory = await Factory.deploy();
  await factory.waitForDeployment();

  console.log("Фабрика развернута по адресу:", await factory.getAddress());

  const tx1 = await factory.createChild("First");
  const receipt1 = await tx1.wait();
  console.log("Газ для CREATE:", receipt1.gasUsed.toString());

  const tx2 = await factory.create2Child("Second", 123);
  const receipt2 = await tx2.wait();
  console.log("Газ для CREATE2:", receipt2.gasUsed.toString());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});