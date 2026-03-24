const { ethers, upgrades } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Деплоим от имени:", deployer.address);

  // 1. Деплоим V1
  const LogicV1 = await ethers.getContractFactory("LogicV1");
  const proxy = await upgrades.deployProxy(LogicV1, [], { kind: 'uups' });
  await proxy.waitForDeployment();
  const proxyAddress = await proxy.getAddress();
  console.log("Прокси развернут по адресу:", proxyAddress);

  // Устанавливаем значение в V1
  await proxy.setValue(42);
  console.log("Значение в V1:", (await proxy.value()).toString());

  // 2. Апгрейдим до V2
  console.log("Обновление до V2...");
  const LogicV2 = await ethers.getContractFactory("LogicV2");
  await upgrades.upgradeProxy(proxyAddress, LogicV2);
  console.log("Контракт успешно обновлен!");

  // 3. ВАЖНО: Подключаем новый интерфейс к тому же адресу
  const proxyV2 = LogicV2.attach(proxyAddress);

  // 4. Теперь вызываем новую функцию
  await proxyV2.multiplyValue(2);
  const finalValue = await proxyV2.value();
  console.log("Значение в V2 (42 * 2):", finalValue.toString());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});