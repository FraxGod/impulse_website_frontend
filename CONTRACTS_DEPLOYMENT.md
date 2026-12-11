# Impulse DAO Contracts Deployment Guide

This guide explains how to deploy the Impulse DAO smart contracts with Hardhat, in the right order,
and how to wire the dApp (this repo), the admin panel and the backend to the new addresses.

> **Where is the Solidity code?** None of the three Impulse repositories contains the `.sol` files.
> This repo only holds the ABIs (`src/Contracts/`) and hard-coded addresses. The current production
> contracts are **verified on Fraxscan**, so the source code can be downloaded from the
> "Contract → Code" tab of each address listed in [Current deployment](#current-deployment-fraxtal-mainnet).
> Constructor arguments, contract names and deployment order in this guide were taken from those
> verified sources.

---

## Network

| Network | Chain ID | RPC | Explorer |
|---|---|---|---|
| Fraxtal mainnet (used today) | 252 | `https://rpc.frax.com` | https://fraxscan.com |
| Fraxtal testnet | 2523 | `https://rpc.testnet.frax.com` | https://holesky.fraxscan.com |

Gas is paid in **frxETH**. The fundraising currency is **frxUSD**
(`0xFc00000000000000000000000000000000000001` on Fraxtal mainnet).

---

## Contracts Included

| Source file (as verified on Fraxscan) | Contract name | Purpose |
|---|---|---|
| `Impulse/IMP_updated.sol` | `IMP` | Governance token "Impulse DAO Token" (IMP), max supply 1,000,000,000, vote delegation, owner-only mint |
| `Impulse/Timelock.sol` | `IMPTimelock` | Delays and executes the actions approved by governance |
| `Impulse/Treasury.sol` | `DAOTreasury` | Holds the DAO funds; withdrawals only through the Timelock |
| `Impulse/POLCreator.sol` | `POLCreatorV3` | Creates protocol-owned liquidity (Uniswap V2 style pair IMP/frxUSD) |
| `Impulse/FundingPool_updated.sol` | `FundingPool` | Genesis fundraising round: users deposit frxUSD and claim IMP |
| `Impulse/ProjectRegistry.sol` | `ProjectRegistry` | On-chain list of the projects created by the DAO |
| `Impulse/ProjectFactory.sol` | `ProjectFactory` | Creates one `ProjectFundingPool` per approved project |
| `Impulse/ProjectFundingPool.sol` | `ProjectFundingPool` | Fundraising pool of a single project (deployed by the factory, **not** by you) |
| `Impulse/Governor.sol` | `IMPGovernor` | Proposals and voting (Investment, Parameter, Liquidation) |

### How the contracts relate

```
                    holders of IMP vote
                           │
                    ┌──────▼──────┐  queue/execute   ┌─────────────┐  withdraw   ┌─────────────┐
                    │ IMPGovernor ├─────────────────►│ IMPTimelock ├────────────►│ DAOTreasury │
                    └──────┬──────┘                  └──────┬──────┘             └─────────────┘
       Investment proposal │ target = PROJECT_FACTORY       │ createProject(...)
                           ▼                                ▼
                    ┌────────────────┐   addProject   ┌─────────────────┐
                    │ ProjectFactory ├───────────────►│ ProjectRegistry │
                    └──────┬─────────┘                └─────────────────┘
                           │ new
                           ▼
                    ProjectFundingPool (one per project, users contribute frxUSD, claim IMP)

  Genesis round:  users ──frxUSD──► FundingPool ──mint──► IMP (FundingPool is IMP owner)
                                         └──createPOL──► POLCreatorV3 ──► IMP/frxUSD liquidity
```

---

## Deployment Order

Because some contracts depend on each other, deploy them in this order:

1. IMP Token
2. Temporary Timelock (deployer acts as governor)
3. DAO Treasury
4. POL Creator
5. Funding Pool
6. Project Registry (no factory yet)
7. Project Factory
8. Link Registry → Factory
9. Governor
10. Update Timelock Governor
11. Hand over ownerships (IMP → FundingPool, POL Creator → FundingPool, optional Treasury admin → Safe)

---

## 1. Install Hardhat

### Create project

```bash
mkdir impulse-dao
cd impulse-dao
npm init -y
```

### Install dependencies

The commands below use **Hardhat 2** (same flow as the original SmartFund guide):

```bash
npm install --save-dev hardhat@^2.22.0 @nomicfoundation/hardhat-toolbox@^5.0.0 dotenv
```

### Initialize hardhat

```bash
npx hardhat init
```

Choose:

```
Create a JavaScript project
```

---

## 2. Project Structure

Download each verified source from Fraxscan (Contract → Code) and place all Solidity files inside:

```
/contracts
```

Example:

```
contracts/
├── IMP_updated.sol
├── Timelock.sol
├── Treasury.sol
├── POLCreator.sol
├── FundingPool_updated.sol
├── ProjectRegistry.sol
├── ProjectFactory.sol
├── ProjectFundingPool.sol
└── Governor.sol
```

> `ProjectFactory.sol` imports `ProjectRegistry.sol` and `ProjectFundingPool.sol`. Keep the import
> paths exactly as they appear in the verified source (adjust them if you flatten the folders).

Create:

```
/scripts/deploy.js
```

---

## 3. Hardhat Config

Update `hardhat.config.js`:

```js
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: {
    version: "0.8.20",
    // Use the same optimizer settings shown on Fraxscan ("settings.json")
    // if you want byte-identical verification.
    settings: { optimizer: { enabled: true, runs: 200 } }
  },
  networks: {
    fraxtal: {
      url: process.env.RPC_URL,
      chainId: 252,
      accounts: [process.env.PRIVATE_KEY]
    },
    fraxtalTestnet: {
      url: process.env.RPC_URL_TESTNET || "https://rpc.testnet.frax.com",
      chainId: 2523,
      accounts: [process.env.PRIVATE_KEY]
    }
  },
  etherscan: {
    // One Etherscan V2 key works for Fraxscan too
    apiKey: process.env.ETHERSCAN_API_KEY,
    customChains: [
      {
        network: "fraxtal",
        chainId: 252,
        urls: {
          apiURL: "https://api.etherscan.io/v2/api?chainid=252",
          browserURL: "https://fraxscan.com"
        }
      }
    ]
  }
};
```

---

## 4. Environment Variables

Create `.env` (never commit it):

```bash
PRIVATE_KEY=YOUR_DEPLOYER_PRIVATE_KEY
RPC_URL=https://rpc.frax.com
ETHERSCAN_API_KEY=YOUR_ETHERSCAN_V2_API_KEY

FRXUSD=0xFc00000000000000000000000000000000000001
VAULT=0xYourERC4626Vault
SAFE_MULTISIG=0xYourSafeMultisig
PLATFORM_TREASURY=0xYourPlatformFeeTreasury

UNISWAP_FACTORY=0xYourUniswapV2Factory
UNISWAP_ROUTER=0xYourUniswapV2Router
```

| Variable | Meaning |
|---|---|
| `PRIVATE_KEY` | Deployer wallet. It needs frxETH for gas. Use a fresh wallet, never a personal one. |
| `FRXUSD` | Fundraising stablecoin. |
| `VAULT` | ERC-4626 vault where the FundingPool parks frxUSD (production uses `0xbfC4D34Db83553725eC6c768da71D2D9c1456B55`). |
| `SAFE_MULTISIG` | Team Safe. The Governor uses it as `SAFE_MULTISIG`; the dApp excludes it from voting supply. |
| `PLATFORM_TREASURY` | Receives the 1% platform fee of every `ProjectFundingPool`. |
| `UNISWAP_FACTORY` / `UNISWAP_ROUTER` | Uniswap V2 compatible DEX on Fraxtal used by `POLCreatorV3`. |

---

## 5. Full Deployment Script

Create:

```
scripts/deploy.js
```

Paste this:

```js
const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("====================================");
  console.log("Deploying Impulse Contracts");
  console.log("Deployer:", deployer.address);
  console.log("====================================");

  /* =====================================================
     CONFIG
  ===================================================== */

  const FRXUSD = process.env.FRXUSD;
  const VAULT = process.env.VAULT;
  const SAFE_MULTISIG = process.env.SAFE_MULTISIG;
  const PLATFORM_TREASURY = process.env.PLATFORM_TREASURY;

  const FACTORY = process.env.UNISWAP_FACTORY;
  const ROUTER = process.env.UNISWAP_ROUTER;

  // Timelock delay in seconds. Allowed range in IMPTimelock: 60 .. 30 days.
  // Keep it <= the Governor executionDelay (120 s), because the Governor queues
  // transactions with eta = now + 120 s.
  const TIMELOCK_DELAY = 120;

  // Genesis Funding Pool values (production used: 1,000 / 1,500 / 50 frxUSD, 12 days)
  const SOFT_CAP = hre.ethers.parseUnits("1000", 18);
  const HARD_CAP = hre.ethers.parseUnits("1500", 18);
  const MAX_PER_WALLET = hre.ethers.parseUnits("50", 18);

  const now = Math.floor(Date.now() / 1000);

  const FUNDING_START = now + 300;
  const FUNDING_END = now + (12 * 24 * 60 * 60);

  /* =====================================================
     1. DEPLOY IMP TOKEN
  ===================================================== */

  console.log("\nDeploying IMP Token...");

  const IMP = await hre.ethers.getContractFactory("IMP");
  const imp = await IMP.deploy();

  await imp.waitForDeployment();

  const impAddress = await imp.getAddress();

  console.log("IMP Token:", impAddress);

  /* =====================================================
     2. DEPLOY TEMPORARY TIMELOCK
  ===================================================== */

  // Deploy with deployer as temporary governor
  // Later we switch governor to the actual Governor contract

  console.log("\nDeploying Timelock...");

  const Timelock = await hre.ethers.getContractFactory("IMPTimelock");

  const timelock = await Timelock.deploy(
    deployer.address,
    TIMELOCK_DELAY
  );

  await timelock.waitForDeployment();

  const timelockAddress = await timelock.getAddress();

  console.log("Timelock:", timelockAddress);

  /* =====================================================
     3. DEPLOY DAO TREASURY
  ===================================================== */

  // The deployer becomes the Treasury admin; only the Timelock can withdraw.

  console.log("\nDeploying DAO Treasury...");

  const Treasury = await hre.ethers.getContractFactory("DAOTreasury");

  const treasury = await Treasury.deploy(
    timelockAddress
  );

  await treasury.waitForDeployment();

  const treasuryAddress = await treasury.getAddress();

  console.log("Treasury:", treasuryAddress);

  /* =====================================================
     4. DEPLOY POL CREATOR
  ===================================================== */

  console.log("\nDeploying POL Creator...");

  const POLCreator = await hre.ethers.getContractFactory("POLCreatorV3");

  const polCreator = await POLCreator.deploy(
    FACTORY,
    ROUTER
  );

  await polCreator.waitForDeployment();

  const polAddress = await polCreator.getAddress();

  console.log("POL Creator:", polAddress);

  /* =====================================================
     5. DEPLOY FUNDING POOL (genesis round)
  ===================================================== */

  console.log("\nDeploying Funding Pool...");

  const FundingPool = await hre.ethers.getContractFactory("FundingPool");

  const fundingPool = await FundingPool.deploy(
    FRXUSD,
    VAULT,
    impAddress,
    polAddress,
    treasuryAddress,
    SOFT_CAP,
    HARD_CAP,
    MAX_PER_WALLET,
    FUNDING_START,
    FUNDING_END
  );

  await fundingPool.waitForDeployment();

  const fundingPoolAddress = await fundingPool.getAddress();

  console.log("Funding Pool:", fundingPoolAddress);

  /* =====================================================
     6. DEPLOY PROJECT REGISTRY
  ===================================================== */

  // Deployed with factory = address(0); setFactory() is allowed once while it is zero.

  console.log("\nDeploying Project Registry...");

  const Registry = await hre.ethers.getContractFactory("ProjectRegistry");

  const registry = await Registry.deploy(hre.ethers.ZeroAddress);

  await registry.waitForDeployment();

  const registryAddress = await registry.getAddress();

  console.log("Project Registry:", registryAddress);

  /* =====================================================
     7. DEPLOY PROJECT FACTORY
  ===================================================== */

  console.log("\nDeploying Project Factory...");

  const ProjectFactory = await hre.ethers.getContractFactory("ProjectFactory");

  const projectFactory = await ProjectFactory.deploy(
    timelockAddress,
    registryAddress,
    FRXUSD,
    impAddress,          // reward token paid by every ProjectFundingPool
    PLATFORM_TREASURY
  );

  await projectFactory.waitForDeployment();

  const projectFactoryAddress = await projectFactory.getAddress();

  console.log("Project Factory:", projectFactoryAddress);

  /* =====================================================
     8. LINK REGISTRY -> FACTORY
  ===================================================== */

  console.log("\nLinking Registry to Factory...");

  const tx1 = await registry.setFactory(projectFactoryAddress);
  await tx1.wait();

  console.log("Registry factory set");

  /* =====================================================
     9. DEPLOY GOVERNOR
  ===================================================== */

  console.log("\nDeploying Governor...");

  const Governor = await hre.ethers.getContractFactory("IMPGovernor");

  const governor = await Governor.deploy(
    impAddress,
    treasuryAddress,
    FRXUSD,
    timelockAddress,
    SAFE_MULTISIG,
    projectFactoryAddress
  );

  await governor.waitForDeployment();

  const governorAddress = await governor.getAddress();

  console.log("Governor:", governorAddress);

  /* =====================================================
     10. UPDATE TIMELOCK GOVERNOR
  ===================================================== */

  console.log("\nUpdating Timelock Governor...");

  const tx2 = await timelock.setGovernor(governorAddress);
  await tx2.wait();

  console.log("Timelock governor updated");

  // Optional and IRREVERSIBLE: forbid any future governor change
  // await (await timelock.lockGovernor()).wait();

  /* =====================================================
     11. TRANSFER OWNERSHIPS
  ===================================================== */

  // IMP: the FundingPool mints IMP when investors claim
  console.log("\nTransferring IMP ownership...");

  const tx3 = await imp.transferOwnership(fundingPoolAddress);
  await tx3.wait();

  console.log("IMP ownership transferred to FundingPool");

  // POL Creator uses 2-step ownership: transfer, then the FundingPool accepts
  console.log("\nTransferring POL Creator ownership...");

  const tx4 = await polCreator.transferOwnership(fundingPoolAddress);
  await tx4.wait();

  const tx5 = await fundingPool.acceptPOLCreatorOwnership();
  await tx5.wait();

  console.log("POL Creator ownership accepted by FundingPool");

  // Optional: move Treasury admin to the Safe
  // await (await treasury.transferAdmin(SAFE_MULTISIG)).wait();

  /* =====================================================
     COMPLETE
  ===================================================== */

  console.log("\n====================================");
  console.log("DEPLOYMENT COMPLETE");
  console.log("====================================");

  console.log("IMP Token:", impAddress);
  console.log("Timelock:", timelockAddress);
  console.log("Treasury:", treasuryAddress);
  console.log("POL Creator:", polAddress);
  console.log("Funding Pool:", fundingPoolAddress);
  console.log("Project Registry:", registryAddress);
  console.log("Project Factory:", projectFactoryAddress);
  console.log("Governor:", governorAddress);

  console.log("====================================");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

---

## 6. Compile Contracts

```bash
npx hardhat compile
```

---

## 7. Deploy Contracts

Try it first on testnet (`--network fraxtalTestnet`, with testnet addresses for frxUSD, vault and DEX),
then on mainnet:

```bash
npx hardhat run scripts/deploy.js --network fraxtal
```

Save the addresses printed at the end: you need them for verification and for the apps.

---

## 8. Verify Contracts

Example:

```bash
npx hardhat verify --network fraxtal CONTRACT_ADDRESS constructor_arg1 constructor_arg2
```

### IMP Token Verification (no constructor arguments)

```bash
npx hardhat verify --network fraxtal \
  IMP_ADDRESS
```

### Timelock Verification

```bash
npx hardhat verify --network fraxtal \
  TIMELOCK_ADDRESS \
  DEPLOYER_ADDRESS \
  120
```

### Treasury Verification

```bash
npx hardhat verify --network fraxtal \
  TREASURY_ADDRESS \
  TIMELOCK_ADDRESS
```

### POL Creator Verification

```bash
npx hardhat verify --network fraxtal \
  POL_CREATOR_ADDRESS \
  UNISWAP_FACTORY \
  UNISWAP_ROUTER
```

### Funding Pool Verification

`FUNDING_START` and `FUNDING_END` are the exact timestamps used by the script (read them with
`fundingStart()` / `fundingEnd()` on Fraxscan). Caps are in wei (18 decimals).

```bash
npx hardhat verify --network fraxtal \
  FUNDING_POOL_ADDRESS \
  FRXUSD_ADDRESS \
  VAULT_ADDRESS \
  IMP_ADDRESS \
  POL_CREATOR_ADDRESS \
  TREASURY_ADDRESS \
  1000000000000000000000 \
  1500000000000000000000 \
  50000000000000000000 \
  FUNDING_START \
  FUNDING_END
```

### Project Registry Verification

```bash
npx hardhat verify --network fraxtal \
  REGISTRY_ADDRESS \
  0x0000000000000000000000000000000000000000
```

### Project Factory Verification

```bash
npx hardhat verify --network fraxtal \
  PROJECT_FACTORY_ADDRESS \
  TIMELOCK_ADDRESS \
  REGISTRY_ADDRESS \
  FRXUSD_ADDRESS \
  IMP_ADDRESS \
  PLATFORM_TREASURY
```

### Governor Verification

```bash
npx hardhat verify --network fraxtal \
  GOVERNOR_ADDRESS \
  IMP_ADDRESS \
  TREASURY_ADDRESS \
  FRXUSD_ADDRESS \
  TIMELOCK_ADDRESS \
  SAFE_MULTISIG \
  PROJECT_FACTORY_ADDRESS
```

---

## 9. Post-Deployment: Update the Apps

The addresses are **hard-coded** in the apps. After a new deployment, replace them here:

| Contract | File (repo) | Constant |
|---|---|---|
| IMP Token | `src/pages/Governance/Governance.jsx` (frontend) | `IMP_TOKEN` |
| IMP Token | `src/pages/Dashboard/Dashboard.jsx` (frontend) | `IMP_ADDRESS` |
| IMP Token | `src/pages/PopUps/FundingRound.jsx` (frontend) | `IMP_ADDRESS` |
| Safe multisig | `src/pages/Governance/Governance.jsx` (frontend) | `TEAM_SAFE_WALLETS` |
| Funding Pool | `src/pages/Funding/Funding.jsx`, `src/pages/Funding/FundingData.jsx` (frontend) | `CONTRACT_ADDRESS` |
| Governor | `src/pages/PopUps/CreateYourProposal.jsx`, `ParameterChange.jsx`, `LiquidationDetails.jsx`, `VotingDetail.jsx`, `src/hooks/useGovernanceData.js`, `src/hooks/useGovernanceHistory.js` (frontend) | `GOVERNOR_ADDRESS` / `GOVERNOR` |
| Project Factory | `src/pages/PopUps/CreateYourProposal.jsx` (frontend) | `PROJECT_FACTORY` |
| Treasury | `src/pages/PopUps/LiquidationDetails.jsx` (frontend) | `TREASURY_ADDRESS` |
| frxUSD | `Funding.jsx`, `LiquidationDetails.jsx`, `ProjectLive.jsx` (frontend) | `FRXUSD_*` |
| Funding Pool | `src/pages/AdminContract_Funding.js` (admin) | `CONTRACT_ADDRESS` |
| Governor | `src/pages/AdminProposals.js` (admin) | `GOVERNOR_ADDRESS` |
| IMP / Treasury | backend `.env` | `IMP_TOKEN`, `TREASURY` |

Also check:

- The network: `src/wagmiConfig.js` uses `Frax` (mainnet). For testnet switch to `fraxTestnet`
  (`src/Chains/FraxTestnet.js`). The admin panel switches MetaMask to chain `0xFC` (252) in
  `AdminProposals.js` / `AdminContract_Funding.js`.
- The ABI in `src/Contracts/Funding.js` was generated from an **older** FundingPool version
  (its constructor has an extra `_team` argument and a `teamMultisig()` getter that the deployed
  contract does not have). Regenerate it from `artifacts/contracts/FundingPool_updated.sol/FundingPool.json`
  after compiling.

---

## 10. How It Works After Deployment

1. **Genesis round** – users approve frxUSD and call `FundingPool.deposit()` inside the funding window
   (respecting `maxPerWallet` and `hardCap`).
2. **Close** – the owner calls `closeFunding()`. If `softCap` was reached the round is successful.
3. **Claim** – each investor calls `claim()`: receives IMP (minted by the FundingPool) and any refund
   above their effective contribution. 80% of the raise goes to the DAO Treasury.
4. **Liquidity** – the owner calls `createPOL()` so `POLCreatorV3` builds the IMP/frxUSD pool.
5. **Governance** – IMP holders `delegate()` to themselves (or another address) to activate voting
   power. Proposal types: `0 = Investment`, `1 = Parameter`, `2 = Liquidation`.
   Rules in `IMPGovernor`: proposal threshold 2% of supply, quorum 60%, majority 51%,
   voting delay 5 blocks, voting period 72,000 blocks, execution delay 120 s, proposer cooldown 200 blocks.
6. **New projects** – an approved Investment proposal is queued in the Timelock and executed:
   the Timelock calls `ProjectFactory.createProject(name, category, projectSafe, cfg)`, which deploys a
   `ProjectFundingPool` and registers it. Users then `contribute()` frxUSD, and after closing either
   `claimTokens()` (success; the pool must hold enough IMP: `contribution × tokenPerUSD`) or `refund()` (failed).

---

## Current Deployment (Fraxtal mainnet)

| Contract | Address |
|---|---|
| IMP Token | [`0x0f7A4fE78B34763220dE7FeECF02F17c6941dcB3`](https://fraxscan.com/address/0x0f7A4fE78B34763220dE7FeECF02F17c6941dcB3#code) |
| IMPTimelock | [`0x626666Bd0fd4dC702e43Cb14b8909AefEB9688ba`](https://fraxscan.com/address/0x626666Bd0fd4dC702e43Cb14b8909AefEB9688ba#code) |
| DAOTreasury | [`0x16613B609f62a8a465BBfc33461a976D6CEB770F`](https://fraxscan.com/address/0x16613B609f62a8a465BBfc33461a976D6CEB770F#code) |
| POLCreatorV3 | [`0x064A3785488BCDFa20017e36c9B453F3EC497d40`](https://fraxscan.com/address/0x064a3785488bcdfa20017e36c9b453f3ec497d40#code) |
| FundingPool | [`0x87f16f9E4b4A0dcBc7cDd8219977A44f4ff6339b`](https://fraxscan.com/address/0x87f16f9E4b4A0dcBc7cDd8219977A44f4ff6339b#code) |
| ProjectRegistry | [`0x238558A8954ED7Cf1685ce7bb5D58e7CeA70a349`](https://fraxscan.com/address/0x238558a8954ed7cf1685ce7bb5d58e7cea70a349#code) |
| ProjectFactory | [`0x2e669Ee1E4aafE7274ac0179C8D479451BCc424d`](https://fraxscan.com/address/0x2e669Ee1E4aafE7274ac0179C8D479451BCc424d#code) |
| IMPGovernor | [`0x5A404a7b8f6B676CE9FE3EFC705F5645966D189c`](https://fraxscan.com/address/0x5A404a7b8f6B676CE9FE3EFC705F5645966D189c#code) |
| frxUSD | `0xFc00000000000000000000000000000000000001` |
| Team Safe | `0x4dB8c864f3A534B926840Da2833A6F54e90ec3d6` |
| Platform fee treasury | `0x9D06cdC03C1B10A56C62c664c4FbAcE320F8e1A4` |
| ERC-4626 vault | `0xbfC4D34Db83553725eC6c768da71D2D9c1456B55` |

---

## Security Notes

- Never commit `.env` or a private key. Use a dedicated deployer wallet and move admin roles to the Safe.
- `timelock.lockGovernor()` and `imp.disableMintForever()` are **irreversible**.
- In the verified `ProjectFactory`, `createProject()` has no caller restriction (anyone can create a pool
  and register it without a governance vote). If that is not intended, add a `require(msg.sender == timelock)`
  before the next deployment.
- Review and audit the contracts before using them with real funds.
