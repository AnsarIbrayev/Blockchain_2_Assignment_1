// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract GasTest {
    uint256 public total;

    // Вариант 1: Обычный цикл (Дорогой)
    function expensiveSum(uint256[] memory data) public {
        total = 0;
        for (uint256 i = 0; i < data.length; i++) {
            total += data[i];
        }
    }

    // Вариант 2: Оптимизированный цикл (Дешевый)
    function optimizedSum(uint256[] memory data) public {
        uint256 tempTotal = 0;
        uint256 len = data.length; // Кешируем длину массива
        
        for (uint256 i = 0; i < len; ) {
            tempTotal += data[i];
            unchecked { ++i; } // Инкремент без проверки на переполнение
        }
        total = tempTotal;
    }
}