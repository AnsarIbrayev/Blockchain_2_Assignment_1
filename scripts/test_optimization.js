const hre = require("hardhat");

async function main() {
  const GasTest = await hre.ethers.getContractFactory("GasTest");
  const gasTest = await GasTest.deploy();
  await gasTest.waitForDeployment();

  const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const tx1 = await gasTest.expensiveSum(data);
  const receipt1 = await tx1.wait();
  console.log("Газ для ExpensiveSum:", receipt1.gasUsed.toString());

  const tx2 = await gasTest.optimizedSum(data);
  const receipt2 = await tx2.wait();
  console.log("Газ для OptimizedSum:", receipt2.gasUsed.toString());
  
  const saving = receipt1.gasUsed - receipt2.gasUsed;
  console.log(`Экономия: ${saving} единиц газа!`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});