// FundingData.jsx
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { Funding_api } from "../../Contracts/Funding";

const CONTRACT_ADDRESS = "0x87f16f9E4b4A0dcBc7cDd8219977A44f4ff6339b";
// const RPC_URL = "https://rpc.testnet.frax.com";
const RPC_URL = "https://rpc.frax.com"
const provider = new ethers.JsonRpcProvider(RPC_URL);

export function useFundingData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true); // <-- loading state

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // start loading
      try {
        // console.log("call 1");
        const contract = new ethers.Contract(CONTRACT_ADDRESS, Funding_api, provider);
        // console.log("call 2");

        // console.log("contract contract",contract);

        const [
          softCap,
          hardCap,
          maxPerWallet,
          totalRaised,
          investorCount,
          closed,
        ] = await Promise.all([
          contract.softCap(),
          contract.hardCap(),
          contract.maxPerWallet(),
          contract.totalRaised(),
          contract.investorCount(),
          contract.closed(),
        ]);

        let total_raised = Number(ethers.formatUnits(totalRaised, 18));
        let soft_cap = Number(ethers.formatUnits(softCap, 18));
        let hard_cap = Number(ethers.formatUnits(hardCap, 18));
        let raised_percent = +total_raised / +hard_cap;
        raised_percent = +raised_percent * 100;

        let soft_raised_percent = +total_raised / +soft_cap;
        soft_raised_percent = +soft_raised_percent * 100;

        setData({
          softCap: soft_cap,
          hardCap: Number(ethers.formatUnits(hardCap, 18)),
          maxPerWallet: Number(ethers.formatUnits(maxPerWallet, 18)),
          totalRaised: total_raised,
          investorCount: Number(investorCount),
          isClosed: closed ? "Closed" : "Open",
          raised_percent: parseFloat(raised_percent).toFixed(2),
          soft_raised_percent: parseFloat(soft_raised_percent).toFixed(2)
        });
      } catch (err) {
        console.error("Failed to fetch funding data:", err);
        setData(null);
      } finally {
        setLoading(false); // done loading
      }
    };

    fetchData();
  }, []);

  return { data, loading }; // <-- return both data and loading
}

