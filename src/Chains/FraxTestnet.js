export const fraxTestnet = {
  id: 2523,                                 // Frax Testnet Chain ID
  name: "Frax Testnet",
  network: "frax-testnet",
  nativeCurrency: {
    decimals: 18,
    name: "Frax Ether",
    symbol: "frxETH",
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.testnet.frax.com"],
    },
    public: {
      http: ["https://rpc.testnet.frax.com"],
    },
  },
  blockExplorers: {
    default: { name: "Fraxscan", url: "https://fraxscan.com" },
  },
  testnet: true,
};
