// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Child {
    string public name;
    constructor(string memory _name) {
        name = _name;
    }
}

contract Factory {
    Child[] public children;

    // Обычный способ создания (CREATE)
    function createChild(string memory _name) external {
        Child newChild = new Child(_name);
        children.push(newChild);
    }

    // Продвинутый способ (CREATE2 - детерминированный адрес)
    function create2Child(string memory _name, uint256 _salt) external {
        Child newChild = new Child{salt: bytes32(_salt)}(_name);
        children.push(newChild);
    }
}