# Blockchain Technology 2 - Assignment 1
# Ibrayev Ansar
# SE - 2424

This project implements advanced Solidity patterns: Factory, Proxy (UUPS), and Gas Optimization techniques using the Hardhat framework.

## Task 1: Factory Pattern
- **Objective:** Deploy contracts using `CREATE` and `CREATE2` opcodes and compare gas costs.
- **Result:** - `CREATE` gas: 233,374
  - `CREATE2` gas: 216,941
- **Conclusion:** `CREATE2` allows for deterministic address generation and, in this environment, showed slightly better gas efficiency.

## Task 2: Proxy Pattern (UUPS)
- **Objective:** Implement an upgradeable contract using the UUPS (Universal Upgradeable Proxy Standard).
- **Logic:**
  1. Deployed `LogicV1` with `setValue` function.
  2. Upgraded to `LogicV2` adding `multiplyValue` function.
  3. Verified that state (`value`) is preserved after the upgrade.
- **Result:** Successfully upgraded. Initial value 42 was multiplied to 84 using the new logic.



## Task 3: Gas Optimization
- **Objective:** Compare a standard loop with an optimized version.
- **Techniques used:**
  1. Caching array length in memory.
  2. Using `unchecked { ++i }` for loop increments.
  3. Minimizing `storage` writes by using a local `memory` variable for intermediate calculations.
- **Comparison:**
  - Standard Loop: 53,275 gas
  - Optimized Loop: 31,145 gas
  - **Savings:** 22,130 gas (~41% reduction).



## How to Run
1. Install dependencies:
   ```bash
   npm install
Compile contracts:

Bash
npx hardhat compile
Run Task 1 (Factory):

Bash
npx hardhat run scripts/check_gas.js
Run Task 2 (Proxy):

Bash
npx hardhat run scripts/deploy_uups.js
Run Task 3 (Optimization):

Bash
npx hardhat run scripts/test_optimization.js