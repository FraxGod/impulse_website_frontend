# Impulse – Public dApp (website)

Public website and decentralised app of **Impulse**, an investment DAO on the **Fraxtal** blockchain.
Users connect their wallet to:

- join the **genesis funding round** (deposit frxUSD, later claim IMP tokens),
- **delegate** their IMP voting power,
- **create and vote proposals** (invest in a project, change a parameter, liquidate assets),
- browse and **fund approved projects**,
- read research, documents and FAQs published from the admin panel.

The Impulse system is made of three repositories:

| Repo | What it is | Local URL |
|---|---|---|
| **`impulse_website_frontend`** (this repo) | Public dApp (React + Vite + wagmi) | http://localhost:3001 |
| `impulse_website_admin` | Admin panel (React, Create React App) | http://localhost:3000/impulse_admin |
| `impulse_website_backend` | REST API (Node.js + Express + MongoDB) | http://localhost:3033 |

The smart contracts and how to deploy them are described in
[`CONTRACTS_DEPLOYMENT.md`](./CONTRACTS_DEPLOYMENT.md).

---

## Tech stack

- **React 19** + **Vite 7** (`rolldown-vite`)
- **wagmi 2 + viem** and **Reown AppKit** (WalletConnect modal) – wallet connection and contract calls
- **ethers v6** – read-only calls through `https://rpc.frax.com`
- **React Router 7**, **Bootstrap 5**, **MUI 7**, **ApexCharts**
- **Pinata** – uploads proposal documents to IPFS (`src/utils/ipfs.js`)
- **Axios** – calls to the backend API (`src/core/service`)

---

## Architecture

```
                          ┌───────────────────────────────┐
                          │   Browser  (localhost:3001)   │
                          │  React pages  +  Reown modal  │
                          └──────┬──────────────┬─────────┘
             REST (axios)        │              │  wagmi / ethers
                                 ▼              ▼
     ┌───────────────────────────────┐   ┌─────────────────────────────────────────┐
     │ impulse_website_backend       │   │ Fraxtal mainnet (chain 252)             │
     │  /governance  proposals,      │   │  IMP token        balance, delegate     │
     │               votes, projects,│   │  FundingPool      deposit, claim        │
     │               dashboard stats │   │  IMPGovernor      propose, castVote     │
     │  /users       blog, FAQ, docs │   │  ProjectFundingPool  contribute, claim  │
     └───────────────────────────────┘   │  frxUSD (ERC-20)  approve               │
                                         └─────────────────────────────────────────┘
                         Pinata / IPFS ◄── proposal documents
```

**Rule of thumb:** money and votes happen **on-chain** (the wallet signs); texts, images and lists
come from the **backend**, which the admin panel fills.

### Folder structure

```
index.html, vite.config.js   Vite entry; dev server on port 3001
src/
  main.jsx                   Providers: WagmiProvider + React Query
  App.jsx                    Routes
  wagmiConfig.js             Reown AppKit + wagmi config (network: Frax mainnet)
  Chains/                    Fraxtal mainnet (252) and testnet (2523) definitions
  Contracts/                 ABIs: Funding.js (FundingPool), SFDToken.js (IMP token ABI), fundingPool.js
  pages/                     One folder per screen (files ending in _old are unused)
  components/                Header, Footer, DatePicker, ImageComponent
  hooks/                     useGovernanceData, useGovernanceHistory (read Governor on-chain)
  core/service/              axios client, endpoint list (v1/index.js), envconfig.js (.env values)
  core/redux/                legacy state store
  utils/ipfs.js              Pinata upload helpers
CONTRACTS_DEPLOYMENT.md      Smart-contract deployment guide
```

### Screens

| Route | Page | What it does |
|---|---|---|
| `/` | Landing | Presentation of the DAO |
| `/funding` | Funding | Genesis round: approve frxUSD → `deposit()`; countdown; after close `claim()` IMP + refund |
| `/dashboard` | Dashboard | Voting power, delegation (`delegate()`), treasury / NAV charts from the backend |
| `/governance` | Governance | Proposal list and creation (Investment, Parameter Change, Liquidation) |
| `/governance-history` | GovernanceHistory | Past proposals and results |
| `/create-proposal` | CreateProposal | Full proposal form |
| `/projects` | Projects | Projects approved by the DAO (backend data + on-chain pool numbers) |
| `/project-detail/:poolAddress` | ProjectDetail | Project information and its funding pool |
| `/project-live/:poolAddress` | ProjectLive | Contribute frxUSD to a project pool, claim tokens or refund |
| `/research`, `/research-detailed`, `/:id` | Research | Articles published from the admin panel |
| `/documents` | Documents | Document library |

### Main flows

**Connect wallet** – the Reown (WalletConnect) modal opened from the header. Only Fraxtal mainnet is
enabled (`src/wagmiConfig.js`). A Reown project id is required.

**Genesis funding round** (`pages/Funding`)
1. Reads `fundingStart`, `fundingEnd`, the user's frxUSD balance and contribution from the FundingPool.
2. Deposit = `frxUSD.approve(FundingPool, amount)` then `FundingPool.deposit(amount)`.
3. After the round is closed by the admin, `FundingPool.claim()` sends the user IMP (and any refund).

**Create a proposal** (`pages/PopUps/CreateYourProposal.jsx`, `ParameterChange.jsx`, `LiquidationDetails.jsx`)
1. Optional document is uploaded to IPFS through Pinata.
2. The wallet calls `IMPGovernor.propose(type, target, value, signature, data)`.
   For an **Investment** proposal the target is the `ProjectFactory` and the action is
   `createProject(name, category, projectSafe, {softCap, hardCap, perWalletLimit, tokenPerUSD, fundingStart, fundingEnd})`.
3. The `ProposalCreated` event gives the on-chain id; the page then saves the metadata with
   `POST /governance/proposal`.

**Vote** (`pages/PopUps/VotingDetail.jsx`) – `IMPGovernor.castVote(id, support)` signed by the wallet,
then mirrored with `POST /governance/vote`. Voting power comes from delegated IMP (`Dashboard` → delegate).

**Fund a project** (`pages/ProjectLive`) – `frxUSD.approve` + `ProjectFundingPool.contribute(amount)`;
after closing, `claimTokens()` if successful or `refund()` if it failed.

---

## Run it locally (step by step)

### 1. Prerequisites

- **Node.js 20.19 or newer** (required by Vite 7) – https://nodejs.org
- The **backend** running on http://localhost:3033 (see `impulse_website_backend/README.md`).
  Without it the pages load but lists, proposals and dashboard data stay empty.
- A browser wallet (MetaMask, Rabby, ...) with the **Fraxtal** network, and a little **frxETH** for gas
  if you want to send transactions. Read-only browsing works without a wallet.
- A free **Reown project id** from https://cloud.reown.com (add `http://localhost:3001` to its allowed domains).

### 2. Install dependencies

```powershell
cd impulse_website_frontend
```

```powershell
npm install
```

### 3. Configure environment variables

```powershell
Copy-Item .env.example .env
```

| Variable | Local value | What it is |
|---|---|---|
| `VITE_API_HOST` | `http://localhost:3033/` | Backend URL (keep the final `/`) |
| `VITE_FRONT_URL`, `VITE_SITE_URL` | `http://localhost:3001/` | Own URL (share links) |
| `VITE_REOWN_PROJECT_ID` | your Reown id | **Required** for the wallet modal |
| `VITE_PINATA_API_KEY`, `VITE_PINATA_SECRET_KEY`, `VITE_PINATA_JWT` | your Pinata account | Needed to attach documents to proposals |
| `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET` | your Cloudinary account | Image uploads |
| `VITE_RECAPTCHA_KEY`, `VITE_RECAPTCHA_V3_KEY` | optional | Google reCAPTCHA site keys |

Only variables that start with `VITE_` reach the app. Restart the dev server after editing `.env`.

### 4. Start the dev server

```powershell
npm run dev
```

The site opens at **http://localhost:3001** (port set in `vite.config.js`).

### 5. Other commands

| Command | What it does |
|---|---|
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | ESLint |

---

## Using a different deployment or testnet

Contract addresses are **hard-coded** in the pages (for example `GOVERNOR_ADDRESS`, `IMP_ADDRESS`,
`CONTRACT_ADDRESS`). The full list of files to change is in
[`CONTRACTS_DEPLOYMENT.md` → Post-Deployment](./CONTRACTS_DEPLOYMENT.md#9-post-deployment-update-the-apps).
To use Fraxtal testnet, replace `Frax` with `fraxTestnet` in `src/wagmiConfig.js` and the RPC URL
`https://rpc.frax.com` used by the ethers providers in the pages.

---

## Troubleshooting

| Problem | Cause / fix |
|---|---|
| Wallet modal does not open / "Invalid projectId" | `VITE_REOWN_PROJECT_ID` missing, or `localhost:3001` not allowed in the Reown dashboard. |
| Proposals / projects empty | Backend not running or `VITE_API_HOST` wrong. |
| CORS error | Backend whitelist (`config/key.js`) must include `http://localhost:3001` (it does by default). |
| Transaction rejected "wrong network" | Switch the wallet to Fraxtal (chain id 252). |
| IPFS upload fails | Missing or invalid Pinata keys. |

---

## Security notes

- Every `VITE_*` value is embedded in the JavaScript sent to visitors. The Pinata secret/JWT are
  therefore public once deployed: use a scoped, limited Pinata key or move uploads to the backend.
- Keys that were previously hard-coded in this repo remain in the Git history: rotate them.
