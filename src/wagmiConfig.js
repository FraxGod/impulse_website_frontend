import { createAppKit } from '@reown/appkit'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { mainnet, polygon } from 'wagmi/chains'


// import { fraxTestnet } from "./Chains/FraxTestnet";

import { Frax } from "./Chains/Frax";

export const projectId = import.meta.env.VITE_REOWN_PROJECT_ID

const metadata = {
  name: "Impulse",
  description: "Impulse Wallet Integration",
  url: "https://impulse.io",
  icons: [
    "https://res.cloudinary.com/dh1ovamew/image/upload/v1763724717/investment_dao_logo_1_dipyrw.webp"
  ]
}

const wagmiAdapter = new WagmiAdapter({
  projectId,
  // networks: [mainnet, polygon,fraxTestnet],
  // networks: [fraxTestnet],
  networks: [Frax],
  metadata,
  ssr: false,

  features: {
    auth: {
      enabled: false   
    }
  }
})

export const wagmiConfig = wagmiAdapter.wagmiConfig

createAppKit({
  projectId,
  adapters: [wagmiAdapter],
  // networks: [mainnet, polygon, fraxTestnet],
  // networks: [fraxTestnet],
  networks: [Frax],

  themeMode: 'light',
  
  themeVariables: {
    '--w3m-accent': '#0E978C'
  },

  features: {
    auth: {
      enabled: false   
    }
  }
})
