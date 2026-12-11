import React, { useState, useEffect } from 'react';
import './projectLive.css';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ImageComponent from '../../components/ImageComponent/ImageComponent';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { TiArrowBack } from "react-icons/ti";
import { FiAlertTriangle } from "react-icons/fi";
import { FaRegCheckCircle } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";

import { toast } from 'react-toastify';
import { formatUnits, parseUnits } from "viem";
import { ethers } from "ethers";

// wagmi core actions
import {
  readContract,
  writeContract,
  waitForTransactionReceipt,
  getConnections,
  getConnectorClient,
} from '@wagmi/core';
import { wagmiConfig } from '../../wagmiConfig';

import { getMethod, postMethod } from "../../core/service/common.api";
import apiService from "../../core/service/detail";

// ────────────────────────────────────────────────
// Custom Hook for Countdown
// ────────────────────────────────────────────────
function useCountdown(endTimestamp) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    if (!endTimestamp || endTimestamp <= 0) {
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      return;
    }

    const interval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      let diff = Number(endTimestamp) - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(interval);
        return;
      }

      const days    = Math.floor(diff / 86400);
      diff -= days * 86400;
      const hours   = Math.floor(diff / 3600);
      diff -= hours * 3600;
      const minutes = Math.floor(diff / 60);
      const seconds = diff % 60;

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, [endTimestamp]);

  return timeLeft;
}

// ────────────────────────────────────────────────
// ABIs
// ────────────────────────────────────────────────
// const Funding_api = [
//   "function softCap() view returns(uint256)",
//   "function hardCap() view returns(uint256)",
//   "function perWalletLimit() view returns(uint256)",
//   "function fundingStart() view returns(uint256)",
//   "function fundingEnd() view returns(uint256)",
//   "function totalRaised() view returns(uint256)",
//   "function platformFeeCollected() view returns(uint256)",
//   "function investorCount() view returns(uint256)",
//   "function tokenPerUSD() view returns(uint256)",
//   "function contributions(address) view returns(uint256)",
//   "function getInvestors() view returns(address[])",
//   "function status() view returns(uint8)",
//   "function contribute(uint256)",
//   "function claimTokens()"
// ];

const Funding_api = [{"inputs":[{"internalType":"address","name":"_frxUSD","type":"address"},{"internalType":"address","name":"_rewardToken","type":"address"},{"internalType":"address","name":"_projectSafe","type":"address"},{"internalType":"address","name":"_platformTreasury","type":"address"},{"internalType":"uint256","name":"_softCap","type":"uint256"},{"internalType":"uint256","name":"_hardCap","type":"uint256"},{"internalType":"uint256","name":"_perWalletLimit","type":"uint256"},{"internalType":"uint256","name":"_tokenPerUSD","type":"uint256"},{"internalType":"uint256","name":"_start","type":"uint256"},{"internalType":"uint256","name":"_end","type":"uint256"}],"stateMutability":"nonpayable","type":"constructor"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"investor","type":"address"},{"indexed":false,"internalType":"uint256","name":"amount","type":"uint256"}],"name":"Contributed","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint256","name":"totalRaised","type":"uint256"}],"name":"FundingClosed","type":"event"},{"anonymous":false,"inputs":[],"name":"FundingOpened","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"user","type":"address"},{"indexed":false,"internalType":"uint256","name":"amount","type":"uint256"}],"name":"Refunded","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"user","type":"address"},{"indexed":false,"internalType":"uint256","name":"amount","type":"uint256"}],"name":"TokensClaimed","type":"event"},{"inputs":[],"name":"claimTokens","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"","type":"address"}],"name":"claimed","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"closeFunding","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"uint256","name":"amount","type":"uint256"}],"name":"contribute","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"","type":"address"}],"name":"contributions","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"frxUSD","outputs":[{"internalType":"contract IERC20","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"fundingEnd","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"fundingStart","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"getInvestors","outputs":[{"internalType":"address[]","name":"","type":"address[]"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"hardCap","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"investorCount","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"uint256","name":"","type":"uint256"}],"name":"investors","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"perWalletLimit","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"platformFeeCollected","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"platformFeePercent","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"platformTreasury","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"projectSafe","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"refund","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"rewardToken","outputs":[{"internalType":"contract IERC20","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"softCap","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"status","outputs":[{"internalType":"enum ProjectFundingPool.FundingStatus","name":"","type":"uint8"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"tokenPerUSD","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"totalRaised","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"}]

const ERC20_ABI = [
  {
    constant: true,
    inputs: [{ name: "_owner", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "balance", type: "uint256" }],
    type: "function",
    stateMutability: "view"
  },
  {
    constant: true,
    inputs: [
      { name: "_owner", type: "address" },
      { name: "_spender", type: "address" }
    ],
    name: "allowance",
    outputs: [{ name: "", type: "uint256" }],
    type: "function",
    stateMutability: "view"
  },
  {
    constant: false,
    inputs: [
      { name: "_spender", type: "address" },
      { name: "_value", type: "uint256" }
    ],
    name: "approve",
    outputs: [{ name: "", type: "bool" }],
    type: "function",
    stateMutability: "nonpayable"
  }
];

const FRXUSD_ADDRESS = "0xFc00000000000000000000000000000000000001";

const ProjectLive = () => {
  const { poolAddress } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  const [wallet, setWallet] = useState("");
  const [amount, setAmount] = useState("");
  const [estimatedTokens, setEstimatedTokens] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  const [totalRaised, setTotalRaised] = useState(0);
  const [softCap, setSoftCap] = useState(0);
  const [hardCap, setHardCap] = useState(0);
  const [perWalletLimit, setPerWalletLimit] = useState(0);
  const [userContribution, setUserContribution] = useState(0);
  const [userFrxBalance, setUserFrxBalance] = useState(0);
  const [tokenPerUSD, setTokenPerUSD] = useState(0);
  const [fundingEnd, setFundingEnd] = useState(0);
  const [status, setStatus] = useState("Pending");
  const [investorCount, setInvestorCount] = useState(0);
  const [topContributors, setTopContributors] = useState([]);
  const [claimableTokens, setClaimableTokens] = useState(0);
  const [alreadyClaimed, setAlreadyClaimed] = useState(false);

  const [submitLoading, setSubmitLoading] = useState(false);
  const [claimLoading, setClaimLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  const isValidAddress = ethers.isAddress(poolAddress);

  // Countdown hook – called at top level
  const countdown = useCountdown(fundingEnd);

  // Get connected wallet
  useEffect(() => {
    const stored = localStorage.getItem("walletDetails");
    if (stored) {
      const details = JSON.parse(stored);
      setWallet(details.address || "");
    }
  }, []);

  // Load project metadata from backend
  useEffect(() => {
    const loadProject = async () => {
      if (!isValidAddress) return;

      try {
        setLoading(true);
        const payload = { fundingAddress: poolAddress };
        const res = await postMethod({
          apiUrl: `${apiService.project_detail}`,
          payload,
        });

        if (res.status) {
          setProject(res.data);
        } else {
          toast.error("Failed to load project details");
        }
      } catch (err) {
        console.error("Project load error:", err);
        toast.error("Could not fetch project information");
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [poolAddress, isValidAddress]);

  // Load blockchain data
  useEffect(() => {
    if (!isValidAddress) {
      toast.error("Invalid pool address in URL");
      setLoadingData(false);
      return;
    }

    const loadData = async () => {
      try {
        setLoadingData(true);

        const [
          totalRaisedRaw,
          softRaw,
          hardRaw,
          limitRaw,
          endRaw,
          statusRaw,
          tokenRateRaw,
          countRaw,
        ] = await Promise.all([
          readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "totalRaised" }),
          readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "softCap" }),
          readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "hardCap" }),
          readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "perWalletLimit" }),
          readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "fundingEnd" }),
          readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "status" }),
          readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "tokenPerUSD" }),
          readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "investorCount" }),
        ]);

        setTotalRaised(Number(formatUnits(totalRaisedRaw || 0n, 18)));
        setSoftCap(Number(formatUnits(softRaw || 0n, 18)));
        setHardCap(Number(formatUnits(hardRaw || 0n, 18)));
        setPerWalletLimit(Number(formatUnits(limitRaw || 0n, 18)));
        setFundingEnd(Number(endRaw || 0));
        setTokenPerUSD(Number(formatUnits(tokenRateRaw || 0n, 18)));

        const statusMap = ["Pending", "Open", "Successful", "Failed"];
        setStatus(statusMap[Number(statusRaw ?? 0)] || "Unknown");

        setInvestorCount(Number(countRaw || 0));

        if (wallet && ethers.isAddress(wallet)) {
          const [contribRaw, claimedRaw, balanceRaw] = await Promise.all([
            readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "contributions", args: [wallet] }),
            readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "claimed", args: [wallet] }),
            readContract(wagmiConfig, { address: FRXUSD_ADDRESS, abi: ERC20_ABI, functionName: "balanceOf", args: [wallet] }),
          ]);

          // const [contribRaw, balanceRaw] = await Promise.all([
          //   readContract(wagmiConfig, { address: poolAddress, abi: Funding_api, functionName: "contributions", args: [wallet] }),
          //   readContract(wagmiConfig, { address: FRXUSD_ADDRESS, abi: ERC20_ABI, functionName: "balanceOf", args: [wallet] }),
          // ]);


          setAlreadyClaimed(!!claimedRaw);

          const contribValue = Number(formatUnits(contribRaw || 0n, 18));
          setUserContribution(contribValue);
          setUserFrxBalance(Number(formatUnits(balanceRaw || 0n, 18)));

          setClaimableTokens(contribValue * Number(formatUnits(tokenRateRaw || 0n, 18)));
        }

        // Top contributors
        const investorsRaw = await readContract(wagmiConfig, {
          address: poolAddress,
          abi: Funding_api,
          functionName: "getInvestors",
        });

        const investors = Array.isArray(investorsRaw) ? investorsRaw : [];

        const contribPromises = investors.map(async (addr) => {
          try {
            const amt = await readContract(wagmiConfig, {
              address: poolAddress,
              abi: Funding_api,
              functionName: "contributions",
              args: [addr],
            });
            return {
              address: addr,
              amount: Number(formatUnits(amt || 0n, 18)),
            };
          } catch {
            return { address: addr, amount: 0 };
          }
        });

        const contribs = (await Promise.all(contribPromises)).filter(c => c.amount > 0);
        const sorted = contribs.sort((a, b) => b.amount - a.amount).slice(0, 18);
        setTopContributors(sorted);
      } catch (err) {
        console.error("Data load error:", err);
        toast.error("Failed to load project funding data");
      } finally {
        setLoadingData(false);
      }
    };

    loadData();

    const interval = setInterval(loadData, 20000);
    return () => clearInterval(interval);
  }, [poolAddress, wallet, isValidAddress]);

  // Estimate tokens when amount or rate changes
  useEffect(() => {
    if (!amount || isNaN(Number(amount))) {
      setEstimatedTokens(0);
      return;
    }
    setEstimatedTokens(Number(amount) * tokenPerUSD);
  }, [amount, tokenPerUSD]);

  const handleMax = () => {
    const remaining = perWalletLimit - userContribution;
    const maxPossible = Math.min(userFrxBalance, remaining);
    setAmount(maxPossible > 0 ? maxPossible.toFixed(6) : "0");
  };

  const handleContribute = async () => {
    if (!wallet) return toast.warn("Please connect wallet");
    if (!isValidAddress) return toast.error("Invalid pool address");
    setErrorMsg("");

    const value = Number(amount);
    if (isNaN(value) || value <= 0) return setErrorMsg("Enter a valid amount");
    if (value > perWalletLimit - userContribution) return setErrorMsg("Exceeds per-wallet limit");
    if (value > userFrxBalance) return setErrorMsg("Insufficient frxUSD balance");

    setSubmitLoading(true);

    try {
      const depositWei = parseUnits(value.toString(), 18);

      const allowance = await readContract(wagmiConfig, {
        address: FRXUSD_ADDRESS,
        abi: ERC20_ABI,
        functionName: "allowance",
        args: [wallet, poolAddress],
      });

      if (allowance < depositWei) {
        toast.info("Approving frxUSD...");
        const approveHash = await writeContract(wagmiConfig, {
          address: FRXUSD_ADDRESS,
          abi: ERC20_ABI,
          functionName: "approve",
          args: [poolAddress, depositWei],
        });
        await waitForTransactionReceipt(wagmiConfig, { hash: approveHash });
        toast.success("Approval confirmed");
      }

      toast.info("Sending contribution...");
      const txHash = await writeContract(wagmiConfig, {
        address: poolAddress,
        abi: Funding_api,
        functionName: "contribute",
        args: [depositWei],
      });

      await waitForTransactionReceipt(wagmiConfig, { hash: txHash });
      toast.success("Contribution successful!");

      setAmount("");
      window.location.reload();
    } catch (err) {
      console.error(err);
      toast.error(err?.shortMessage || err?.message || "Transaction failed");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleClaim = async () => {
    if (!wallet) return toast.warn("Connect wallet");
    if (!isValidAddress) return toast.error("Invalid pool address");
    if (alreadyClaimed) return toast.info("Already claimed");
    if (status !== "Successful") return toast.warn("Funding not successful yet");

    setClaimLoading(true);

    try {
      const tx = await writeContract(wagmiConfig, {
        address: poolAddress,
        abi: Funding_api,
        functionName: "claimTokens",
      });

      await waitForTransactionReceipt(wagmiConfig, { hash: tx });
      toast.success("IMP tokens claimed!");
      setAlreadyClaimed(true);
    } catch (err) {
      toast.error(err?.shortMessage || "Claim failed");
    } finally {
      setClaimLoading(false);
    }
  };

  const softPercent = softCap > 0 ? ((totalRaised / softCap) * 100).toFixed(1) : 0;
  const hardPercent = hardCap > 0 ? ((totalRaised / hardCap) * 100).toFixed(1) : 0;
  const remainingWalletLimit = perWalletLimit - userContribution;

  if (!isValidAddress) {
    return (
      <div className='common_page_main'>
        <Header />
        <div style={{ padding: '40px', textAlign: 'center', color: '#ff4444' }}>
          <h2>Invalid Pool Address</h2>
          <p>The URL does not contain a valid Ethereum address for the funding pool.</p>
          <p>Example: /project-live/0x1234...abcd</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className='common_page_main'>
      <Header />
      <div className='common_page_cntWrp all_page_cntWrp pjct_pageWrp'>

        <section className='back_sct all_cmmn_sct'>
          <div className='back_cont all_cmmn_cont'>
            <div className='back_wrp all_cmmn_wrp all_head_wrp'>
              <div className='cmmn_top_backBtn' onClick={() => navigate(-1)}>
                <span><TiArrowBack /></span>
                Back to projects
              </div>
            </div>
          </div>
        </section>

        {/* Header section */}
        <section className='pjctLve_head_sct all_cmmn_sct'>
          <div className='pjctLve_head_cont all_cmmn_cont'>
            <div className='pjctLve_head_wrp all_cmmn_wrp all_head_wrp'>
              <div>
                <div className='pjctLve_headmain_cnt'>
                  <h1 className='all_cmmn_head'>
                    {loading ? "Loading..." : (project?.projectName || "Project")}
                  </h1>
                  <span className='all_cmmn_headSpan'>
                    {loadingData ? "Loading..." : status}
                  </span>
                </div>
                <p className='all_cmmn_para'>
                  {loading ? "Loading..." : (project?.description || "Project description not available")}
                </p>
              </div>
              <div className='pjctLve_btnwrp'>
                <button className='pjctLve_btn_btn2'>
                  View Full details
                  <ImageComponent imgClass="" imgPic={'arrow_img2.webp'} alt="arrow_img2" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Revenue model */}
        <section className='pjctLve_reveMdl_sct all_cmmn_sct'>
          <div className='pjctLve_reveMdl_cont all_cmmn_cont'>
            <div className='pjctLve_reveMdl_wrp all_cmmn_wrp'>
              <h5>Platform Revenue Model</h5>
              <div className='pjctLve_reveMdl_row'>
                <div className='pjctLve_reveMdl_col'>
                  <ImageComponent imgClass="" imgPic={'dllr_lvPjc_img.webp'} alt="dllr_lvPjc_img" />
                  <div className='pjctLve_reveMdl_colCnt'>
                    <h6>1% Platform Fee:</h6>
                    <p>1% of total frxUSD raised goes to the Crowdfunding Platform's Treasury</p>
                  </div>
                </div>
                <div className='pjctLve_reveMdl_col'>
                  <ImageComponent imgClass="" imgPic={'trend_lvPjc_img.webp'} alt="trend_lvPjc_img" />
                  <div className='pjctLve_reveMdl_colCnt'>
                    <h6>20% Trading Fee Share:</h6>
                    <p>20% of YLD/frxUSD pool trading fees accrue to the Platform Treasury</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Countdown */}
        <section className='pjctLve_rudcrd_sct all_cmmn_sct'>
          <div className='pjctLve_rudcrd_cont all_cmmn_cont'>
            <div className='pjctLve_rudcrd_wrp all_cmmn_wrp'>
              <h4 className='all_cmmn_subhead'>Funding Round Ends In</h4>
              <div className='pjctLve_rudcrd_row'>
                <div className='pjctLve_rudcrd_col'>
                  <h6>{countdown.days}</h6>
                  <p>Days</p>
                </div>
                <div className='pjctLve_rudcrd_col'>
                  <h6>{countdown.hours.toString().padStart(2, '0')}</h6>
                  <p>Hours</p>
                </div>
                <div className='pjctLve_rudcrd_col'>
                  <h6>{countdown.minutes.toString().padStart(2, '0')}</h6>
                  <p>Minutes</p>
                </div>
                <div className='pjctLve_rudcrd_col'>
                  <h6>{countdown.seconds.toString().padStart(2, '0')}</h6>
                  <p>Seconds</p>
                </div>
              </div>
              <span className='pjctLv_clock_img'>
                <ImageComponent imgClass="" imgPic={'clock_img.webp'} alt="clock_img" />
              </span>
            </div>
          </div>
        </section>

        {/* Main content */}
        <section className='pjctLve_metric_sct all_cmmn_sct'>
          <div className='pjctLve_metric_cont all_cmmn_cont'>
            <div className='pjctLve_metric_wrp pjctLve_metric_wrp4 all_cmmn_wrp'>
              <div className='pjctLve_metric_lft'>

                {/* Round Parameters */}
                <div className='pjctLve_prmtrs_wrp pjctLve_rundprmtrs_wrp'>
                  <h4 className='all_cmmn_subhead'>Round Parameters</h4>
                  <div className='pjctLve_prmtrs_row'>
                    <div className='pjctLve_prmtrs_col'>
                      <label>Soft Cap</label>
                      <h6>${softCap.toLocaleString()}</h6>
                    </div>
                    <div className='pjctLve_prmtrs_col'>
                      <label>Hard Cap</label>
                      <h6>${hardCap.toLocaleString()}</h6>
                    </div>
                    <div className='pjctLve_prmtrs_col'>
                      <label>Per-Wallet Limit</label>
                      <h6>${perWalletLimit.toLocaleString()}</h6>
                    </div>
                    <div className='pjctLve_prmtrs_col'>
                      <label>Status</label>
                      <h6 className={status === 'Open' ? 'colGreenTxtcl' : ''}>{status}</h6>
                    </div>
                  </div>
                  <span className='pjctLve_prmtrs_allct'>
                    Treasury Allocation: 80% to sfrxUSD vault for yield generation, 20% to Protocol-Owned Liquidity (POL)
                  </span>
                </div>

                {/* Contribute */}
                <div className='pjctLve_prmtrs_wrp pjctLve_round_wrp'>
                  <h4 className='all_cmmn_subhead'>Fund {loading ? "Loading..." : (project?.projectName || "Project")}</h4>

                  <div className='pjctLve_rnd_inptWrp'>
                    <div className='pjctLve_rnd_intLbl'>
                      <label>Amount in frxUSD</label>
                      <h6>Balance: {userFrxBalance.toLocaleString()} frxUSD</h6>
                    </div>
                    <div className='pjctLve_rnd_inptMain'>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        // disabled={status !== "Open" || loadingData || !wallet}
                        placeholder="0.00"
                      />
                      {/* <button onClick={handleMax} disabled={status !== "Open" || loadingData}>Max</button> */}
                      <button onClick={handleMax} disabled={loadingData}>Max</button>
                    </div>
                    {errorMsg && <p style={{ color: '#ff4444', marginTop: 8 }}>{errorMsg}</p>}
                    <h5 className='pjctLve_rnd_inptxt'>
                      You will receive approximately {estimatedTokens.toLocaleString()} IMP tokens
                    </h5>

                    {submitLoading ? (
                      <button className='pjctLve_rnd_inpBtn'>Processing...</button>
                    ) : (
                      <button
                        className='pjctLve_rnd_inpBtn'
                        onClick={handleContribute}
                        // disabled={status !== "Open" || loadingData || !wallet || !amount || Number(amount) <= 0}
                        disabled={loadingData || !wallet || !amount || Number(amount) <= 0}
                      >
                        Fund Project
                      </button>
                    )}
                  </div>

                  <div className='pjctLve_round_btWrp'>
                    <h5><span><FaRegCheckCircle /></span> Your Contribution</h5>
                    <p>You have contributed ${userContribution.toLocaleString()} frxUSD</p>
                    <p>Remaining limit: ${remainingWalletLimit.toLocaleString()} frxUSD</p>
                  </div>
                </div>

                {/* Claim */}
                <div className='pjctLve_prmtrs_wrp pjctLve_tkon_wrp'>
                  <h4 className='all_cmmn_subhead'>IMP Token Claim</h4>
                  <p className='all_cmmn_para'>
                    Once the funding round closes successfully (Soft Cap reached), 
                    you will be able to claim your IMP governance tokens here.
                  </p>

                  <div className='pjctLve_tkon_row'>
                    <div className='pjctLve_tkon_col'>
                      <p>Your Contribution</p>
                      <h5>${userContribution.toLocaleString()}</h5>
                    </div>
                    <div className='pjctLve_tkon_col'>
                      <p>IMP to Claim</p>
                      <h5>{claimableTokens.toLocaleString()}</h5>
                    </div>
                  </div>

                  {claimLoading ? (
                    <button className='pjctLve_tkon_btn'>Processing...</button>
                  ) : (
                    <button
                      className='pjctLve_tkon_btn'
                      onClick={handleClaim}
                      disabled={status !== "Successful" || alreadyClaimed || userContribution <= 0 || !wallet || loadingData}
                    >
                      {alreadyClaimed ? "Already Claimed" : "Claim IMP"}
                    </button>
                  )}

                  <div className='pjctLve_tkon_not'>
                    <p>After successful funding: YLD/frxUSD liquidity pool will be created. You can view the pool and track trading fees <Link to="">here</Link>.</p>
                  </div>
                </div>

              </div>

              {/* Right side – metrics + top contributors */}
              <div className='pjctLve_metric_rgt'>
                <div className='pjctLve_lvmetric_rgt'>
                  <div className='pjctLve_live_wrp'>
                    <h4 className='all_cmmn_subhead'>Live Metrics</h4>
                    <div className='pjctLve_live_lnwrp'>
                      <div className='pjctLve_live_lnlbl'>
                        <label>Total Raised</label>
                        <span>${totalRaised.toLocaleString()}</span>
                      </div>
                      <div className='pjctLve_live_lnmain'>
                        <span style={{ width: `${Math.min(hardPercent, 100)}%` }} />
                      </div>
                      <div className='pjctLve_live_lnlbl pjctLve_live_lnl_2'>
                        <label>Soft: {softPercent}%</label>
                        <span>Hard: {hardPercent}%</span>
                      </div>
                    </div>

                    <div className='pjctLve_live_btmWrp'>
                      <div className='pjctLve_live_btmItm'>
                        <ImageComponent imgClass="" imgPic={'fundg_live_btimg1.webp'} alt="" />
                        <div className='pjctLve_live_btmcnt'>
                          <p>Participating Wallets</p>
                          <h5>{investorCount}</h5>
                        </div>
                      </div>
                      <div className='pjctLve_live_btmItm'>
                        <ImageComponent imgClass="" imgPic={'fundg_live_btimg2.webp'} alt="" />
                        <div className='pjctLve_live_btmcnt'>
                          <p>% of Soft Cap</p>
                          <h5>{softPercent}%</h5>
                        </div>
                      </div>
                      <div className='pjctLve_live_btmItm'>
                        <ImageComponent imgClass="" imgPic={'fundg_live_btimg3.webp'} alt="" />
                        <div className='pjctLve_live_btmcnt'>
                          <p>Platform Fee Collection</p>
                          <h5>${(totalRaised * 0.01).toLocaleString()}</h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='pjctLve_third_sec_right'>
                  <div className='pjctLve_third_sec_head'>
                    <h4 className='all_cmmn_subhead'>Top Contributors</h4>
                    <div className='pjclvlar_contribute_div'>
                      {topContributors.length === 0 ? (
                        <p>No contributions yet</p>
                      ) : (
                        topContributors.map((item, i) => (
                          <div key={i} className='pjcLvwall_address_list'>
                            <h6>#{i + 1}</h6>
                            <h4>{`${item.address.slice(0, 8)}...${item.address.slice(-4)}`}</h4>
                            <h5>${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h5>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                <div className='pjctLve_imprnts_wrp'>
                  <h5><span><FiAlertTriangle /></span> Important Information</h5>
                  <p>If Soft Cap is NOT reached: All funds will be automatically returned to contributors.</p>
                  <p>If Soft Cap is reached: The round is successful and IMP tokens become claimable.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Links */}
        <section className='pjctLve_onchain_sct all_cmmn_sct'>
          <div className='pjctLve_onchain_cont all_cmmn_cont'>
            <div className='pjctLve_onchain_wrp all_cmmn_wrp'>
              <h4 className='all_cmmn_subhead'>Project Links</h4>
              <div className='pjctLve_onchain_row'>
                <div className='pjctLve_onchain_col'>
                  <h6>Project Contract</h6>
                  <span><GoArrowUpRight /></span>
                </div>
                <div className='pjctLve_onchain_col'>
                  <h6>YLD/frxUSD Pool</h6>
                  <span><GoArrowUpRight /></span>
                </div>
                <div className='pjctLve_onchain_col'>
                  <h6>Full Project Details</h6>
                  <span><GoArrowUpRight /></span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </div>
  );
};

export default ProjectLive;