import React, { useState, useEffect } from 'react'
import './dashboard.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link } from 'react-router-dom'
import { FiAlertCircle } from "react-icons/fi"
import { GoArrowUpRight } from "react-icons/go"
import DatePicker from '../../components/DatePicker'
import { BsThreeDots } from "react-icons/bs"
import Skeleton from "react-loading-skeleton"
import "react-loading-skeleton/dist/skeleton.css";
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';

import { ethers } from "ethers";

import { getMethod } from "../../core/service/common.api"
import apiService from "../../core/service/detail";
import { getConnections, getConnectorClient, getPublicClient, getWalletClient,  readContract, writeContract, waitForTransactionReceipt } from '@wagmi/core';
import { parseUnits, formatUnits } from "viem";
import { wagmiConfig } from '../../wagmiConfig';
import FundingRound from '../PopUps/FundingRound';
import NavChart from './NavChart'
import Chart from "react-apexcharts"



const IMP_ADDRESS = "0x0f7A4fE78B34763220dE7FeECF02F17c6941dcB3"

const IMP_ABI = [
  "function getVotes(address account) view returns(uint256)",
  "function delegates(address account) view returns(address)",
  "function delegate(address delegatee)"
]

const RPC_URL = "https://rpc.frax.com"
const provider = new ethers.JsonRpcProvider(RPC_URL);

const Dashboard = () => {

  const [date, setDate] = useState("")
  const [loading, setLoading] = useState(true)

  const [data,setData] = useState({})
  const [leaderboard,setLeaderboard] = useState([])

  const[activePercent,setactivePercent] = useState(0)
  
  const [wallet,setWallet] = useState("")
  const [votingPower,setvotingPower] = useState(0)
  const [delegated,setDelegated] = useState(false)

  const [open, setOpen] = useState(false)

  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  const [stageData,setStageData] = useState({
  early:0,
  mvp:0,
  growth:0
})

const [stageChartSeries,setStageChartSeries] = useState([])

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

  useEffect(() => {
    const loadTime = async () => {
      const stored = localStorage.getItem("walletDetails");
      if (stored) {
        let wallet_details = JSON.parse(stored);
        setWallet(wallet_details.address);
      }
    };
    loadTime();
    }, []);



useEffect(()=>{

  loadDashboard()

  loadStage()

  if(wallet){

    loadVotingPower()

  }

},[wallet])


const loadDashboard = async ()=>{

  try{

    setLoading(true)

    const response = await getMethod({
      apiUrl: apiService.dashboard
    })

    if(response){

      setData(response)

      setLeaderboard(response.delegationLeaderboard || [])

      let percent = response.totalProjects
        ? ((response.activeProjects / response.totalProjects) * 100).toFixed(1)
        : 0

      setactivePercent(percent)

    }

    setLoading(false)

  }catch(err){

    console.log(err)

    setLoading(false)

  }

}


const loadStage = async ()=>{

  try{

    setLoading(true)

    const response = await getMethod({
      apiUrl: apiService.stageDistribution
    })

    console.log("response===",response)

    if(response){

      setStageData({
        early: response.early || 0,
        mvp: response.mvp || 0,
        growth: response.growth || 0
      })

      setStageChartSeries([
        response.early || 0,
        response.mvp || 0,
        response.growth || 0
      ])

    }

    setLoading(false)

  }catch(err){

    console.log(err)

    setLoading(false)

  }

}


/* ---------------- LOAD VOTING POWER ---------------- */

const loadVotingPower = async ()=>{

  try{

    if(!provider) return

    const contract = new ethers.Contract(
      IMP_ADDRESS,
      IMP_ABI,
      provider
    )

    const votes = await contract.getVotes(wallet)

    const delegateAddress = await contract.delegates(wallet)

     const votingPower = Number(
      ethers.formatUnits(votes, 18)
    )

    const delegatedStatus =
      delegateAddress.toLowerCase() === wallet.toLowerCase()

    setvotingPower(votingPower);
    setDelegated(delegatedStatus);

    // setData(prev => ({
    //   ...prev,
    //   votingPower,
    //   delegated: delegatedStatus
    // }))

  }catch(err){

    console.log(err)

  }

}


/* ---------------- DELEGATE ---------------- */

const handleDelegate = async ()=>{

  try{

    if(!provider) return

    const signer = await getSigner()

    const contract = new ethers.Contract(
      IMP_ADDRESS,
      IMP_ABI,
      signer
    )

    const tx = await contract.delegate(wallet)

    await tx.wait()

    loadVotingPower()

    loadDashboard()

  }catch(err){

    console.log(err)

  }

}


/* ---------------- UNDELEGATE ---------------- */

const handleUndelegate = async ()=>{

  try{

    if(!provider) return

    const signer = await getSigner()

    const contract = new ethers.Contract(
      IMP_ADDRESS,
      IMP_ABI,
      signer
    )

    const tx = await contract.delegate(wallet)

    await tx.wait()

    loadVotingPower()

    loadDashboard()

  }catch(err){

    console.log(err)

  }

}

const stageChartOptions = {

  chart:{
    type:"donut",
    background:"transparent"
  },

  colors:[
    "#1EC8F2",
    "#1E8AF2",
    "#38D46A"
  ],

  stroke:{
    width:6,
    colors:["#2a2a2a"]
  },

  legend:{
    show:false
  },

  dataLabels:{
    enabled:false
  },

  plotOptions:{
    pie:{
      donut:{
        size:"100%",
        labels:{
          show:true,
          total:{
            show:true,
            label:"Avg Stage",
            fontSize:"22px",
            color:"#fff"
          }
        }
      }
    }
  }

}

  return (
    <div className='common_page_main'>

      <Header />

      <div className='common_page_cntWrp all_page_cntWrp dash_pageWrp'>

        {/* SECTION 1 */}

        <section className='dash_head_sct all_cmmn_sct'>
          <div className='dash_head_cont all_cmmn_cont'>
            <div className='dash_head_wrp all_cmmn_wrp all_head_wrp'>
              <h1 className='all_cmmn_head'>Platform Dashboard</h1>
              <p className='all_cmmn_para'>
                Transparent, real-time view of the Crowdfunding DAO's financial status and operational metrics
              </p>
            </div>
          </div>
        </section>


        {/* SECTION 2 */}

        <section className='dash_votng_sct all_cmmn_sct'>

          <div className='dash_votng_cont all_cmmn_cont'>

            <div className='dash_votng_wrp all_cmmn_wrp'>

              <div className='dash_votng_lftCnt'>

                <div className='dash_votng_lftItm'>
                  <h6>
                    <ImageComponent imgPic={'dash_votng_itmImg1.webp'} />
                    Your Voting Power
                  </h6>

                  {loading
                  ? <Skeleton width={120}/>
                  : <h4>{votingPower?.toLocaleString() || 0} IMP</h4>
                  }

                </div>

                <div className='dash_votng_lftItm'>
                  <h6>
                    <ImageComponent imgPic={'dash_votng_itmImg2.webp'} />
                    Delegation Status
                  </h6>

                  {loading
                  ? <Skeleton width={120}/>
                  : <h4 className={delegated ? "colGreenTxtcl":"colRedTxtcl"}>
                    {delegated ? "Delegated":"Not delegated"}
                    </h4>
                  }

                </div>

              </div>

              <div className='dash_votng_btnWrp'>
                {/* <button className='dash_votng_DelegtBtn'>Delegate</button>
                <button className='dash_votng_UnDeleBtn'>Un-delegate</button>
                <button className='dash_votng_vwLderBrd'>View Leaderboard</button> */}

                <button className='dash_votng_DelegtBtn' onClick={handleOpen}>Delegate</button>
                {/* <button className='dash_votng_UnDeleBtn' onClick={handleUndelegate}>Un-delegate</button> */}
                <button className='dash_votng_vwLderBrd' onClick={handleOpen}>View Leaderboard</button>
              </div>

            </div>

          </div>

        </section>


        {/* SECTION 3 */}

        <section className='dash_topCrd_sct all_cmmn_sct'>

          <div className='dash_topCrd_cont all_cmmn_cont'>

            <div className='dash_topCrd_wrp all_cmmn_wrp'>

              <div className='dash_topCrd_row'>

                <div className='dash_topCrd_col'>

                  <span>
                    <ImageComponent imgPic="dollar_img.webp" />
                    Total Platform NAV
                  </span>

                  {loading
                  ? <Skeleton width={150}/>
                  : <h5>${data.nav?.toLocaleString()}</h5>
                  }

                  <p className='colGreenTxtcl'>
                    {data.navGrowth || "0%"} since inception
                  </p>

                </div>


                <div className='dash_topCrd_col'>

                  <span>
                    <ImageComponent imgPic="trend_img.webp" />
                    NAV per IMP
                  </span>

                  {loading
                  ? <Skeleton width={100}/>
                  : <h5>${parseFloat(data.navPerToken).toFixed(2)}</h5>
                  }

                  <p className='colGreenTxtcl'>{data.navGrowth || "0%"} from initial</p>

                </div>


                <div className='dash_topCrd_col'>

                  <span>
                    <ImageComponent imgPic="capital_circleImg.webp" />
                    Capital Allocated
                  </span>

                  {loading
                  ? <Skeleton width={140}/>
                  : <h5>${data.capitalAllocated?.toLocaleString()}</h5>
                  }

                  <p>To {data.totalProjects} projects</p>

                </div>


                <div className='dash_topCrd_col'>

                  <span>
                    <ImageComponent imgPic="vault_img.webp" />
                    Treasury Liquidity
                  </span>

                  {loading
                  ? <Skeleton width={140}/>
                  : <h5>${data.treasuryLiquidity?.toLocaleString()}</h5>
                  }

                  <p>frxUSD + sfrxUSD</p>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* SECTION 4 */}

        <section className='dash_chrt_sct all_cmmn_sct'>

          <div className='dash_chrt_cont all_cmmn_cont'>

            <div className='dash_chrt_wrp all_cmmn_wrp'>

              <div className='dash_chrt_main'>

                <div className='dash_chrt_topWrp'>

                  <h5>
                    NAV per IMP History
                    <span><FiAlertCircle /></span>
                  </h5>

                  <div className='dash_chrt_dateWrp'>

                    <DatePicker
                      placeholder="MM-YYYY"
                      onSearch={(date)=>setDate(date)}
                    />

                    <span className='dash_chrt_dotsWrp'>
                      <BsThreeDots/>
                    </span>

                  </div>

                </div>

                <div className='dash_chrt_img'>

                  {/* Replace later with ApexChart */}

                  <NavChart date={date} />

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* SECTION 6 PROJECT METRICS */}

        <section className='dash_projct_sct all_cmmn_sct'>

          <div className='dash_projct_cont all_cmmn_cont'>

            <div className='dash_projct_wrp all_cmmn_wrp'>

              <h4 className='all_cmmn_subhead'>Funded Projects Metrics</h4>

              <div className='dash_projct_row'>

                <div className='dash_projct_col dash_proj_col1'>

                  <div className='dash_proj_col1Itm'>
                    {loading
                    ? <Skeleton width={60}/>
                    : <h5>{data.totalProjects}</h5>
                    }
                    <p>Total Project</p>
                  </div>

                  <div className='dash_proj_col1Itm'>
                    {loading
                    ? <Skeleton width={120}/>
                    : <h5>${data.totalDeployed?.toLocaleString()}</h5>
                    }
                    <p>Total Deployed</p>
                  </div>

                </div>

                <div className='dash_projct_col dash_proj_col2'>
                  <ImageComponent imgPic="dash_pieChrt.webp"/>
                </div>

                {/* <div className='dash_projct_col dash_proj_col2'>

                  <div className="avg_stage_chart">

                    <Chart
                      options={stageChartOptions}
                      series={[
        stageData.early || 0,
        stageData.mvp || 0,
        stageData.growth || 0
      ]}
                      type="donut"
                      height={50}
                    />

                    <div className="avg_stage_legend">

                      <div className="stage_item">
                        <span className="stage_color early"></span>
                        <p>Early</p>
                        <h4>{stageData.early}%</h4>
                      </div>

                      <div className="stage_item">
                        <span className="stage_color mvp"></span>
                        <p>MVP</p>
                        <h4>{stageData.mvp}%</h4>
                      </div>

                      <div className="stage_item">
                        <span className="stage_color growth"></span>
                        <p>Growth</p>
                        <h4>{stageData.growth}%</h4>
                      </div>

                    </div>

                  </div>

                </div> */}

                <div className='dash_projct_col dash_proj_col3'>

                    <div className="votRslt_itm">

                        <div
                        className="progress-bar1 votRslt_prgrss"
                        style={{
                            background: `radial-gradient(closest-side, #35363c 87%, transparent 88% 100%),
                            conic-gradient(#00D4FF ${activePercent}%, rgba(0,212,255,30%) 0)`
                        }}
                        >

                        <progress
                            min="0"
                            max="100"
                            value={activePercent}
                            style={{ visibility: 'hidden', height: 0, width: 0 }}
                        />

                        <div className="inner-text votRslt_insideTxt">

                            <h6>{activePercent}%</h6>

                            <p>Active Revenue Share</p>

                            <span>
                            {data.activeProjects} of {data.totalProjects} projects
                            </span>

                        </div>

                        </div>

                    </div>

                    </div>

              </div>

            </div>

          </div>

        </section>


        {/* SECTION 7 LEADERBOARD */}


         <section className='dash_deleg_sct all_cmmn_sct'>
          <div className='dash_deleg_cont all_cmmn_cont'>
            <div className='dash_deleg_wrp all_cmmn_wrp'>
              <h4 className='all_cmmn_subhead'>Delegation Leaderboard</h4>
              
              <div className='cmmn_tbl_resp'>
                <div className='cmmn_tbl_main'>
                  <div className='cmmn_tbl_thead'>
                    <div className='cmmn_tbl_th' style={{width:'10%'}}>Rank</div>
                    <div className='cmmn_tbl_th' style={{width:'25%'}}>Delegate</div>
                    <div className='cmmn_tbl_th' style={{width:'25%'}}>Address</div>
                    <div className='cmmn_tbl_th' style={{width:'25%'}}>Total Delegated IMP</div>
                    <div className='cmmn_tbl_th' style={{width:'20%'}}>% of Total Votes</div>
                  </div>
                  <div className='cmmn_tbl_tbody'>
                    {loading
                    ? <Skeleton count={5}/> :
                      leaderboard.length > 0 ? (
                        leaderboard.map((item, index) => {
                        return (
                          <div className='cmmn_tbl_tr'>
                            <div className='cmmn_tbl_td' style={{ width: '10%' }}>#{index + 1}</div>
                            <div className='cmmn_tbl_td colAccntTxtcl' style={{ width: '25%' }}>{item.delegate}</div>
                            <div className='cmmn_tbl_td colOpatyTxtcl' style={{ width: '25%' }}> {item.address.slice(0,6)}...{item.address.slice(-4)}</div>
                            <div className='cmmn_tbl_td' style={{ width: '25%' }}>{item.totalGVT}</div>
                            <div className='cmmn_tbl_td' style={{ width: '20%' }}>{item.totalVotes}</div>
                          </div>
                        )
                      })
                      ) : <div className='cmmn_tbl_noData'>No data</div>
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* SECTION 8 GOVERNANCE */}

        <section className='dash_govrnc_sct all_cmmn_sct'>

          <div className='dash_govrnc_cont all_cmmn_cont'>

            <div className='dash_govrnc_wrp all_cmmn_wrp'>

              <h4 className='all_cmmn_subhead'>Governance Snapshot</h4>

              <div className='dash_govrnc_row'>

                <div className='dash_govrnc_col'>
                  <h6>{data.governance?.total}</h6>
                  <p>Total Proposals</p>
                </div>

                <div className='dash_govrnc_col'>
                  <h6 className='colGreenTxtcl'>{data.governance?.approved}</h6>
                  <p>Approved Proposals</p>
                </div>

                <div className='dash_govrnc_col'>
                  <h6 className='colRedTxtcl'>{data.governance?.rejected}</h6>
                  <p>Rejected Proposals</p>
                </div>

                <div className='dash_govrnc_col'>
                  <h6>60%</h6>
                  <p>Quorum Requirement</p>
                </div>

                <div className='dash_govrnc_col'>
                  <h6>51%</h6>
                  <p>Majority Requirement</p>
                </div>

                <div className='dash_govrnc_col'>
                  <h6>2%</h6>
                  <p>Min to Propose</p>
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* SECTION 9 */}

        <section className='dash_onchain_sct all_cmmn_sct'>

          <div className='dash_onchain_cont all_cmmn_cont'>

            <div className='dash_onchain_wrp all_cmmn_wrp'>

              <h4 className='all_cmmn_subhead'>On-Chain Transparency</h4>

              <div className='dash_onchain_row'>

                <div className='dash_onchain_col'>
                  <h6>IMP Smart Contract</h6>
                  <span><GoArrowUpRight /></span>
                </div>

                <div className='dash_onchain_col'>
                  <h6>Treasury DAO</h6>
                  <span><GoArrowUpRight /></span>
                </div>

                <div className='dash_onchain_col'>
                  <h6>Funding Pool</h6>
                  <span><GoArrowUpRight /></span>
                </div>

                <div className='dash_onchain_col'>
                  <h6>IMP/frxUSD FraxSwap Pool</h6>
                  <span><GoArrowUpRight /></span>
                </div>

                <div className='dash_onchain_col'>
                  <h6>sfrxUSD Vault</h6>
                  <span><GoArrowUpRight /></span>
                </div>

                <div className='dash_onchain_col'>
                  <h6>Time lock Contract</h6>
                  <span><GoArrowUpRight /></span>
                </div>

              </div>

            </div>

          </div>

        </section>

      </div>

      <Footer />


       <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
        className="cmmn_popup_modal"
      >
        <Box className="cmmn_popup_box">
          <FundingRound closeStatus={handleClose} />
        </Box>
      </Modal>

    </div>
  )

}

export default Dashboard