export const Frax = {
  id: 252,                                 // Frax Testnet Chain ID
  name: "Frax",
  network: "frax",
  nativeCurrency: {
    decimals: 18,
    name: "Frax Ether",
    symbol: "frxETH",
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.frax.com"],
    },
    public: {
      http: ["https://rpc.frax.com"],
    },
  },
  blockExplorers: {
    default: { name: "Fraxscan", url: "https://fraxscan.com" },
  },
  testnet: false,
};