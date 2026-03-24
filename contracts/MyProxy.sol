// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// Импортируем обновленные пути для версии 5.x
import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";

contract LogicV1 is Initializable, OwnableUpgradeable, UUPSUpgradeable {
    uint256 public value;

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers();
    }

    function initialize() public initializer {
        __Ownable_init(msg.sender);
        // В версии 5.x вызов __UUPSUpgradeable_init() часто не требуется, 
        // так как он пустой, но мы оставляем структуру для совместимости.
    }

    function setValue(uint256 _value) public {
        value = _value;
    }

    // Обязательная функция для UUPS (кто может обновлять контракт)
    function _authorizeUpgrade(address newImplementation) internal override onlyOwner {}
}

contract LogicV2 is LogicV1 {
    // Новая функция, которая появится после апгрейда
    function multiplyValue(uint256 factor) public {
        value = value * factor;
    }
}