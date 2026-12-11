import React, { useState, useEffect } from 'react'
import './funding.css';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link } from 'react-router-dom'
import { FiAlertTriangle } from "react-icons/fi";
import { FaRegCheckCircle } from "react-icons/fa";
import Delegation from '../PopUps/Delegation'
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import FundingRound from '../PopUps/FundingRound';

import { ethers } from "ethers";
import { useFundingData } from "./FundingData";
import { toast } from "react-toastify";
import { getConnections, getConnectorClient, getPublicClient, getWalletClient,  readContract, writeContract, waitForTransactionReceipt } from '@wagmi/core';
import { parseUnits, formatUnits } from "viem";
import Countdown from "react-countdown";
import { wagmiConfig } from '../../wagmiConfig';
import { Funding_api } from "../../Contracts/Funding";

import { getMethod, postMethod } from "../../core/service/common.api";
import apiService from "../../core/service/detail";
import { useNavigate } from 'react-router-dom';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  pt: 2,
  px: 4,
  pb: 3,
};

  // --- frxUSD ERC20 ABI minimal ---
const ERC20_ABI = [
  {
    "constant": true,
    "inputs": [{"name": "_owner","type": "address"}],
    "name": "balanceOf",
    "outputs": [{"name": "balance","type": "uint256"}],
    "type": "function",
    "stateMutability": "view"
  },
  {
    "constant": true,
    "inputs": [
      {"name": "_owner","type":"address"},
      {"name": "_spender","type":"address"}
    ],
    "name":"allowance",
    "outputs":[{"name":"","type":"uint256"}],
    "type":"function",
    "stateMutability":"view"
  },
  {
    "constant": false,
    "inputs": [
      {"name":"_spender","type":"address"},
      {"name":"_value","type":"uint256"}
    ],
    "name":"approve",
    "outputs":[{"name":"","type":"bool"}],
    "type":"function",
    "stateMutability":"nonpayable"
  }
];

let provider;
if (typeof window !== "undefined" && window.ethereum) {
  provider = new ethers.BrowserProvider(window.ethereum);
}


const CONTRACT_ADDRESS = "0x87f16f9E4b4A0dcBc7cDd8219977A44f4ff6339b";

const FRXUSD_CONTRACT_ADDRESS = "0xFc00000000000000000000000000000000000001";

const Funding = () => {

    const [open, setOpen] = useState(false);

    const handleOpen = () => {
      setOpen(true);
    };
    const handleClose = () => {
      setOpen(false);
    };

    const topTenContributors = [
    {
      id:1,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:2,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:3,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:4,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:5,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:6,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:7,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:8,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:9,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:10,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:11,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:12,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:13,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:14,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:15,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:16,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:17,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
    {
      id:18,
      address: `0xada76f01...6037`,
      amount: `$241,340`,
    },
  ];

  const [wallet, setWallet] = useState("");

  const {data,loading} = useFundingData();

  console.log("loading",loading);
  console.log("data",data);

  const [timeLoader, settimeLoader] = useState(false);
  const [startTime, setstartTime] = useState(0);
  const [endTime, setendTime] = useState(0);

  const [topContributors, setTopContributors] = useState([]);
  const [walletBalance, setWalletBalance] = useState(0);
  const [depositBalance, setDepositBalance] = useState(0);
  const [SFDClaimable, setSFDClaimable] = useState(0);

  const [amount, setAmount] = useState("");
  const [gvtamount, setgvtAmount] = useState("");
  const [error, setError] = useState("");
  const [txStatus, setTxStatus] = useState("");

  const [submitLoader, setsubmitLoader] = useState(false);
  const [claimLoader, setclaimLoader] = useState(false);

const renderer = ({ days, hours, minutes, seconds, completed }) => {
    console.log("days==",days);
    console.log("hours==",hours);
    console.log("minutes==",minutes);
  if (completed) {
    return <span>Expired</span>;
  }

  return (
<>
 <div className='fundg_rudcrd_row'>
 <div className='fundg_rudcrd_col'>
        <h6>{String(days).padStart(2, "0")}</h6>
        <p>Days</p>
      </div>
      <div className='fundg_rudcrd_col'>
        <h6>{String(hours).padStart(2, "0")}</h6>
        <p>Hours</p>
      </div>
      <div className='fundg_rudcrd_col'>
        <h6>{String(minutes).padStart(2, "0")}</h6>
        <p>Minutes</p>
      </div>
      <div className='fundg_rudcrd_col'>
        <h6>{String(seconds).padStart(2, "0")}</h6>
        <p>Seconds</p>
      </div>
 </div>
</>
      
  );
};

  const navigate =useNavigate();

  useEffect(() => {
  const loadTime = async () => {
    const stored = localStorage.getItem("walletDetails");
    if (stored) {
      let wallet_details = JSON.parse(stored);
      setWallet(wallet_details.address);
    }

    settimeLoader(true);
    const start_time = await readContract(wagmiConfig, {
    address: CONTRACT_ADDRESS,
    abi: Funding_api,
    functionName: "fundingStart"
  });

  console.log("start_time===",Number(start_time));

  const end_time = await readContract(wagmiConfig, {
    address: CONTRACT_ADDRESS,
    abi: Funding_api,
    functionName: "fundingEnd"
  });

  console.log("end_time===",Number(end_time));

    setstartTime(Number(start_time));
    setendTime(Number(end_time));
    settimeLoader(false);
  };
  loadTime();
  }, []);

  useEffect(() => {
    const fetchWalletBalance = async () => {
        if (!wallet) return;
        try {
          const balance = await readContract(wagmiConfig, {
            address: FRXUSD_CONTRACT_ADDRESS,
            abi: ERC20_ABI,
            functionName: "balanceOf",
            args: [wallet],
          });

          console.log("balance frxusd---",balance);

          setWalletBalance(Number(formatUnits(balance, 18)));

          const deposit_balance = await readContract(wagmiConfig, {
            address: CONTRACT_ADDRESS,
            abi: Funding_api,
            functionName: "contributionOf",
            args: [wallet],
          });

          console.log("deposit_balance frxusd---",deposit_balance);

          setDepositBalance(Number(formatUnits(deposit_balance, 18)));

          const sfd_balance = await readContract(wagmiConfig, {
            address: CONTRACT_ADDRESS,
            abi: Funding_api,
            functionName: "getUserSFD",
            args: [wallet],
          });

          console.log("sfd_balance sfd_balance---",sfd_balance);

          setSFDClaimable(Number(formatUnits(sfd_balance, 18)));

        } catch (err) {
          console.error("Failed to fetch wallet balance:", err);
        }
      };

      fetchWalletBalance();
  }, [wallet]);


  const set_max = async () => {

    if(!isNaN(walletBalance))
    {
      setAmount(walletBalance);
      let calc_value = +walletBalance * 0.8;
      setgvtAmount(calc_value);

    }
  }


  const set_amount = async (value) => {

    setAmount(value);
    let calc_value = +value * 0.8;
    setgvtAmount(calc_value);
 }

 const getSigner = async () => {
  // get all active connections (MetaMask / WalletConnect)
  const connections = getConnections(wagmiConfig)

  if (!connections || connections.length === 0) {
    throw new Error("Wallet not connected")
  }

  // get the first active connection
  const connection = connections[0]

  // get connector client for this wallet
  const client = await getConnectorClient(wagmiConfig, {
    connector: connection.connector
  })

  if (!client) {
    throw new Error("Unable to load wallet client")
  }

  // wrap wagmi's EIP-1193 provider into ethers v6 provider
  const provider = new ethers.BrowserProvider(client.transport)

  return provider.getSigner()
}

 const handleDeposit = async () => {
  try {
    
    setError("");
    setTxStatus("");
    // --- STEP 1: VALIDATION ---
    // if (!selectedTier) {
    //   settierError("Please select an investor tier.");
    //   return;
    // }
    // settierError("");
    const depositAmount = Number(amount);
    if (!depositAmount || depositAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }
    const maxDeposit = +data.maxPerWallet;
    const hardCapRemaining = +data.hardCap - +data.totalRaised;
    if (depositAmount > maxDeposit) {
      setError(`Maximum per-wallet deposit is ${maxDeposit} frxUSD.`);
      return;
    }
    if (depositAmount > hardCapRemaining) {
      setError(
        `Deposit exceeds remaining Hard Cap of ${hardCapRemaining} frxUSD.`
      );
      return;
    }
    if (data.isClosed === "Closed") {
      toast.error("Funding is closed.");
      return;
    }
    const signer = await getSigner();
    const walletAddress = await signer.getAddress();
    console.log("Wallet address:", walletAddress);
    const depositInWei = parseUnits(depositAmount.toString(), 18);
    // Fetch the correct frxUSD address from the contract
    const frxAddress = await readContract(wagmiConfig, {
      address: CONTRACT_ADDRESS,
      abi: Funding_api,
      functionName: "frxUSD",
    });
    // Check balance
    const balance = await readContract(wagmiConfig, {
      address: frxAddress,
      abi: ERC20_ABI,
      functionName: "balanceOf",
      args: [walletAddress],
    });
    if (balance < depositInWei) {
      toast.error("Insufficient frxUSD balance.");
      return;
    }
    setsubmitLoader(true);
    // --- STEP 4: ALLOWANCE CHECK ---
    let allowance = 0n;
    try {
      allowance = await readContract(wagmiConfig, {
        address: frxAddress,
        abi: ERC20_ABI,
        functionName: "allowance",
        args: [walletAddress, CONTRACT_ADDRESS],
      });
      console.log("Current allowance:", allowance.toString());
    } catch (err) {
      console.warn("Could not fetch allowance; assuming 0");
      allowance = 0n;
    }
    // --- STEP 4A: APPROVE IF NEEDED ---
    if (allowance < depositInWei) {
      setTxStatus("Approving frxUSD...");
      const approveHash = await writeContract(wagmiConfig,{
        address: frxAddress,
        abi: ERC20_ABI,
        functionName: "approve",
        args: [CONTRACT_ADDRESS, depositInWei],
        account: walletAddress,
        // gas: 120000n,
      });
      console.log("Approve TX Hash:", approveHash);
      // Wait for approval to confirm
      await waitForTransactionReceipt(wagmiConfig, { hash: approveHash });
      setTxStatus("Approval confirmed.");
    }
    // --- STEP 5: DEPOSIT ---
    setTxStatus("Depositing...");
    const depositHash = await writeContract(wagmiConfig,{
      address: CONTRACT_ADDRESS,
      abi: Funding_api,
      functionName: "deposit",
      args: [depositInWei],
      account: walletAddress,
      // gas: 200000n, // Increased gas limit for safety
    });
    console.log("Deposit TX:", depositHash);
    // Optionally wait for deposit confirmation
    await waitForTransactionReceipt(wagmiConfig, { hash: depositHash });
    toast.success("Deposit successful!");
    setTxStatus("Deposit successful!");
    setsubmitLoader(false);
    location.reload(true);
  } catch (err) {
    console.error("Deposit Error:", err);
    toast.error(err?.shortMessage || err?.message || "Transaction failed.");
    setsubmitLoader(false);
  }
};

const fetchInvestors = async () => {
  return await readContract(wagmiConfig, {
    address: CONTRACT_ADDRESS,
    abi: Funding_api,
    functionName: "getInvestors"
  });
}

const fetchContribution = async(address) => {
  return await readContract(wagmiConfig, {
    address: CONTRACT_ADDRESS,
    abi: Funding_api,
    functionName: "contributionOf",
    args: [address]
  });
}

const loadTopInvestors = async () => {
  const investors = await fetchInvestors();
  let result = [];

  for (let wallet of investors) {
    const amount = await fetchContribution(wallet);
    
    result.push({
      wallet,
      amount: Number(formatUnits(amount, 18))  // convert from wei
    });
  }

  console.log("result====",result);

  // sort high → low & return top 20
  result.sort((a,b)=> b.amount - a.amount).slice(0,20);

  setTopContributors(result);
}

useEffect(() => {
    loadTopInvestors();
}, []);


const claimIMP = async() => {

  try {
    setclaimLoader(true);
    const tx = await writeContract(wagmiConfig, {
      address: CONTRACT_ADDRESS,
      abi: Funding_api,
      functionName: "claim",
    });

    const receipt = await waitForTransactionReceipt(wagmiConfig, { hash: tx });
    console.log("Claimed Successfully:", receipt);
    if(receipt)
    {
      setclaimLoader(false);
      toast.success("IMP Claimed Successfully!");
    }
    else
    {
      setclaimLoader(false);
      toast.error("Claim failed");
    }
    
  } catch (err) {
    console.error(err);
    setclaimLoader(false);
    toast.error("Claim failed");
  }
}


  
  return (
    <div className='common_page_main'>
      <Header />
      <div className='common_page_cntWrp all_page_cntWrp fundg_pageWrp'>

        {/* section 1  */}
        <section className='fundg_head_sct all_cmmn_sct'>
          <div className='fundg_head_cont all_cmmn_cont'>
            <div className='fundg_head_wrp all_cmmn_wrp all_head_wrp'>
              <h1 className='all_cmmn_head'>Platform Initial Funding Round</h1>
              <p className='all_cmmn_para'>
                Participate in the initial funding round to receive IMP governance
                tokens and help launch the next generation of curated projects
              </p>
            </div>
          </div>
        </section>

        {/* section 2 */}
        
        { !loading  && 
        data.isClosed === "Open" ? 
        <section className='fundg_rudcrd_sct all_cmmn_sct'>
          <div className='fundg_rudcrd_cont all_cmmn_cont'>
            <div className='fundg_rudcrd_wrp all_cmmn_wrp'>
              <h4 className='all_cmmn_subhead'>Funding Round Ends In</h4>
              {/* <div className='fundg_rudcrd_row'>
                <div className='fundg_rudcrd_col'>
                  <h6>14</h6>
                  <p>Days</p>
                </div>
                <div className='fundg_rudcrd_col'>
                  <h6>8</h6>
                  <p>Hours</p>
                </div>
                <div className='fundg_rudcrd_col'>
                  <h6>26</h6>
                  <p>Minutes</p>
                </div>
                <div className='fundg_rudcrd_col'>
                  <h6>48</h6>
                  <p>Seconds</p>
                </div>
              </div> */}
               {timeLoader ? 
                <Skeleton />
                :
                  <Countdown
                    date={endTime * 1000}        // backend end time
                    renderer={renderer}   // custom renderer function
                  />
                }
              <span className='clock_img'>
                <ImageComponent imgClass="" imgPic={'clock_img.webp'} alt="clock_img" />
              </span>
            </div>
          </div>
        </section>
        : <Skeleton />}

        {/* section 3 */}
        <section className='fundg_metric_sct all_cmmn_sct'>
          <div className='fundg_metric_cont all_cmmn_cont'>
            <div className='fundg_metric_wrp fundg_metric_wrp3 all_cmmn_wrp'>
              <div className='fundg_metric_lft'>

                <div className='fundg_prmtrs_wrp'>
                  <h4 className='all_cmmn_subhead'>Round Parameters</h4>
                  <div className='fundg_prmtrs_row'>
                    <div className='fundg_prmtrs_col'>
                      {/* <label>Soft Cap</label>
                      <h6>$5,000,000 frxUSD</h6> */}
                      <label>Soft Cap</label>
                      {loading ? <Skeleton /> : <> <h6> ${data.softCap.toLocaleString('de-DE')}</h6></> }
                    </div>
                    <div className='fundg_prmtrs_col'>
                      {/* <label>Hard Cap</label>
                      <h6>$10,000,000 frxUSD</h6> */}
                      <label>Hard Cap</label>
                      {loading ? <Skeleton /> : <> <h6> ${data.hardCap.toLocaleString('de-DE')}</h6></> }
                    </div>
                    <div className='fundg_prmtrs_col'>
                      {/* <label>Per-Wallet Limit</label>
                      <h6>$250,000 frxUSD</h6> */}
                      <label>Per-Wallet Limit</label>
                      {loading ? <Skeleton /> : <> <h6> ${data.maxPerWallet.toLocaleString('de-DE')}</h6></> }
                    </div>
                    <div className='fundg_prmtrs_col'>
                      {/* <label>Status</label>
                      <h6 className='colGreenTxtcl'>Open</h6> */}
                      <label>Status</label>
                      { loading ? <Skeleton /> : <><h6 className='colGreenTxtcl'>{data.isClosed}</h6></> }
                    </div>
                  </div>
                  <span className='fundg_prmtrs_allct'>
                    Treasury Allocation: 80% to sfrxUSD vault for yield generation, 20% to Protocol-Owned Liquidity (POL)
                  </span>
                </div>

              </div>
              <div className='fundg_metric_rgt'>

                <div className='fundg_live_wrp'>
                  <h4 className='all_cmmn_subhead'>Live Metrics</h4>
                  <div className='fundg_live_lnwrp'>
                    <div className='fundg_live_lnlbl'>
                      {/* <label>Total Raised</label>
                      <span>$4,200,000</span> */}
                      <label>Total Raised</label>
                      {loading ? <Skeleton /> : <><span>${data.totalRaised.toLocaleString('de-DE')}</span></> }
                    </div>
                    <div className='fundg_live_lnmain'>
                       {loading ? <Skeleton /> :
                      <span style={{"width":data.soft_raised_percent+"%"}}></span>
                       }
                    </div>
                    <div className='fundg_live_lnlbl fundg_live_lnl_2'>
                      {/* <label>Soft: 84.0%</label>
                      <span>Hard: 42.0%</span> */}

                       {loading ? <Skeleton /> : <><label>Soft: {data.soft_raised_percent}%</label><span>Hard: {data.raised_percent}%</span></> }
                    </div>
                  </div>
                  <div className='fundg_live_btmWrp'>
                    <div className='fundg_live_btmItm'>
                      <ImageComponent imgClass="" imgPic={'fundg_live_btimg1.webp'} alt="fundg_live_img" />
                      <div className='fundg_live_btmcnt'>
                        <p>Participating Wallets</p>
                        {/* <h5>1,247</h5> */}
                         { loading ? <Skeleton /> : <h5>{data.investorCount}</h5> }
                      </div>
                    </div>
                    <div className='fundg_live_btmItm'>
                      <ImageComponent imgClass="" imgPic={'fundg_live_btimg2.webp'} alt="fundg_live_img" />
                      <div className='fundg_live_btmcnt'>
                        <p>% of Soft Cap</p>
                        {/* <h5>84.0%</h5> */}
                        { loading ? <Skeleton /> : <h5>{data.soft_raised_percent}%</h5> }
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 4 */}
        <section className='fundg_metric_sct all_cmmn_sct'>
          <div className='fundg_metric_cont all_cmmn_cont'>
            <div className='fundg_metric_wrp fundg_metric_wrp4 all_cmmn_wrp'>
              <div className='fundg_metric_lft'>

                <div className='fundg_prmtrs_wrp fundg_round_wrp'>
                  <h4 className='all_cmmn_subhead'>Participate in Funding Round</h4>

                  <div className='fundg_rnd_inptWrp'>
                    <div className='fundg_rnd_intLbl'>
                      <label htmlFor="">Amount in frxUSD</label>
                      {/* <h6>Balance: 50,000 frxUSD</h6> */}
                      <h6>Balance: {Number(walletBalance).toLocaleString('de-DE')} frxUSD</h6>
                      
                    </div>
                    <div className='fundg_rnd_inptMain'>
                      <input type='number' value={amount} onChange={(e) => set_amount(e.target.value)}/>
                      <button onClick={set_max}>Max</button>
                      {error && <p className="error_message">{error}</p>}
                    </div>
                    <h5 className='fundg_rnd_inptxt'>You will receive approximately {gvtamount} IMP tokens</h5>
                    {/* <button className='fundg_rnd_inpBtn' onClick={handleOpen}>Fund Platform</button> */}
                     {submitLoader ? (
                        <button className='fundg_rnd_inpBtn'>
                          Loading
                          </button>
                        ) : (
                          <button className='fundg_rnd_inpBtn' onClick={handleDeposit}>
                           Fund Platform
                            </button>
                        )}
                  </div>

                  <div className='fundg_round_btWrp'>
                    <h5><span><FaRegCheckCircle /></span> Your Contribution</h5>
                    {/* <p>You have contributed $15,000 frxUSD</p>
                    <p>Remaining limit: $235,000 frxUSD</p> */}
                     <p>You have contributed ${depositBalance.toLocaleString('de-DE')} frxUSD</p>
                     {loading ? 
                     <Skeleton/> : 
                     <p>Remaining limit: {(+data.maxPerWallet - +depositBalance).toLocaleString('de-DE')} frxUSD</p>
                     }
                  </div>

                </div>

                <div className='fundg_prmtrs_wrp fundg_tkon_wrp'>
                  <h4 className='all_cmmn_subhead'>IMP Token Claim</h4>
                  <p className='all_cmmn_para'>
                    Once the funding round closes successfully (Soft Cap reached), 
                    you will be able to claim your IMP governance tokens here.
                  </p>

                  <div className='fundg_tkon_row'>
                    <div className='fundg_tkon_col'>
                      <p>Your Contribution</p>
                      <h5>${depositBalance.toLocaleString('de-DE')}</h5>
                    </div>
                    <div className='fundg_tkon_col'>
                      <p>IMP to Claim</p>
                      <h5>{SFDClaimable.toLocaleString('de-DE')}</h5>
                    </div>
                  </div>
                  {/* <button className='fundg_tkon_btn'>
                    Claim IMP (Available after round closes) 
                  </button> */}

                   {SFDClaimable > 0 ? (
                      claimLoader ?
                      <button className='fundg_tkon_btn'>
                        Loading
                        </button>
                      :
                      <button className='fundg_rnd_inpBtn' onClick={claimIMP}>
                        Claim IMP (Available after round closes) 
                        </button>
                    )
                    : (
                      ""
                    )}

                  <div className='fundg_tkon_not'><p>After successful funding: YLD/frxUSD liquidity pool will be created. You can view the pool and track trading fees <Link to="">here</Link>.</p> </div>

                </div>

              </div>
              <div className='fundg_metric_rgt'>

                <div className='fund_third_sec_right'>
                  <div className='fund_third_sec_head'>
                    <h4 className='all_cmmn_subhead'>Top 10 Contributors</h4>
                    <div className='largest_contribute_div'>
                      {/* {
                        topTenContributors.map((item, index) => {
                          return (
                            <div className='wallet_address_list'>
                              <h6>#{index+1}</h6>
                              <h4>{item.address}</h4>
                              <h5>{item.amount}</h5>
                            </div>
                          )
                        })
                      } */}

                      {topContributors.length === 0 && <p><Skeleton/></p>}

                      {topContributors.map((user,i)=>(
                        <div className='wallet_address_list' key={i}>
                          <h6>#{i+1}</h6>
                          <h4>{user.wallet.slice(0,6)}...{user.wallet.slice(-4)}</h4>
                          <h5>${user.amount.toLocaleString('de-DE')}</h5>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className='fundg_imprnts_wrp'>
                  <h5> <span><FiAlertTriangle /></span> Important Information</h5>
                  <p>If Soft Cap is NOT reached: All funds will be automatically returned to contributors.</p>
                  <p>If Soft Cap is reached: The round is successful and IMP tokens become claimable.</p>
                </div>

              </div>
            </div>
          </div>
        </section>

      </div>
      <Footer />

      {/* modal Delegation Required to Participate */}

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
        className="cmmn_popup_modal"
      >
        <Box className="cmmn_popup_box">
          <Delegation closeStatus={handleClose} />
        </Box>
      </Modal>

    </div>
  )
}

export default Funding