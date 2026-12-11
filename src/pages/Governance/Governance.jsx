import React, { useEffect, useState } from 'react'
import './governance.css'
import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { CgSearch } from "react-icons/cg";
import Select from 'react-select';
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";
import { GoPerson } from "react-icons/go";
import { GrAlert } from "react-icons/gr";
import { VscAdd } from "react-icons/vsc";
import ParameterChange from '../PopUps/ParameterChange'
import LiquidationDetails from '../PopUps/LiquidationDetails'
import CreateYourProposal from '../PopUps/CreateYourProposal'
import VotingDetail from '../PopUps/VotingDetail'
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import { parseUnits, formatUnits } from "viem";
import { ethers } from "ethers";
import { getMethod, postMethod } from "../../core/service/common.api";
import apiService from "../../core/service/detail";
import useGovernanceData from "../../hooks/useGovernanceData";
import useGovernanceHistory from "../../hooks/useGovernanceHistory"


const statusFilter = [
  { value: 'active', label: 'Active' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'executed', label: 'Executed' },
]

const typeFilter = [
  { value: 'Project Funding', label: 'Project Funding' },
  { value: 'Parameter Change', label: 'Parameter Change' },
  { value: 'Liquidation', label: 'Liquidation' },
]

const IMP_TOKEN = "0x0f7A4fE78B34763220dE7FeECF02F17c6941dcB3";

const ERC20_ABI = [
  "function balanceOf(address) view returns (uint256)",
  "function totalSupply() view returns (uint256)"
];

// manually define admin wallets
const TEAM_SAFE_WALLETS = [
  "0x4dB8c864f3A534B926840Da2833A6F54e90ec3d6"
];

// const RPC_URL = "https://rpc.testnet.frax.com";
const RPC_URL = "https://rpc.frax.com"
const provider = new ethers.JsonRpcProvider(RPC_URL);


const Governance = () => {

  const [activeTab, setActiveTab] = useState("governance")
  const [proposals, setProposals] = useState([])

  
  const { data: goveranaceData, loading } = useGovernanceData()

  const [historysearch, sethistorySearch] = useState("")

  const { data: governanceHistory, historyloading } = useGovernanceHistory(historysearch)

  const [selectedProposal, setSelectedProposal] = useState(null)

  const [search, setSearch] = useState("")
  const [status, setStatus] = useState(null)
  const [type, setType] = useState(null)

  

  const [votingOpen, setVotingOpen] = useState(false)
  const [parameterChangeOpen, setParameterChangeOpen] = useState(false)
  const [liquidationOpen, setLiquidationOpen] = useState(false)
  const [createProposalOpen, setCreateProposalOpen] = useState(false)
  const [wallet, setWallet] = useState("");

  const [isTeamSafe, setIsTeamSafe] = useState(false);
  const [ownershipPercent, setOwnershipPercent] = useState(0);
  const [holdingDays, setHoldingDays] = useState(0);
  const [eligible, setEligible] = useState(false);
  const [votingBalance, setVotingBalance] = useState(0);

   const handleOpen = () => {
    setParameterChangeOpen(true);
  };
  const handleOpen2 = () => {
    setLiquidationOpen(true);
  };
  const handleOpen3 = () => {
    setCreateProposalOpen(true);
  };

  const handleClose = () => {
    setParameterChangeOpen(false);
    setLiquidationOpen(false);
    setCreateProposalOpen(false);
  };



   useEffect(() => {
    
    
    const loadData = async () => {

      const stored = localStorage.getItem("walletDetails");
      if (stored) {
        let wallet_details = JSON.parse(stored);
        console.log("wallet_details",wallet_details);
        setWallet(wallet_details.address);

         
      if (!wallet_details.address || !provider) return;


      const contract = new ethers.Contract(
        IMP_TOKEN,
        ERC20_ABI,
        provider
      );

      const balance = await contract.balanceOf(wallet_details.address);
      console.log("Imp balance===",balance)
      setVotingBalance(Number(formatUnits(balance, 18)));
      const totalSupply = await contract.totalSupply();

      const percent =
        (Number(balance) / Number(totalSupply)) * 100;

      setOwnershipPercent(percent.toFixed(2));

      // mock holding date (replace with real DB or event query)
      const firstReceivedTimestamp = 1700000000; // example
      const daysHeld = Math.floor(
        (Date.now() / 1000 - firstReceivedTimestamp) / 86400
      );

      setHoldingDays(daysHeld);

      const team = TEAM_SAFE_WALLETS.includes(wallet_details.address);
      setIsTeamSafe(team);

      const canCreate =
        team ||
        (percent >= 2 && daysHeld >= 365);

      setEligible(canCreate);
      }
     
    };

    loadData();
  }, []);



 const filteredData = goveranaceData.filter((item) => {

  const searchMatch =
    item.heading?.toLowerCase().includes(search.toLowerCase()) ||
    item.description?.toLowerCase().includes(search.toLowerCase())

  const statusMatch =
    !status ||
    item.status?.toLowerCase() === status.value.toLowerCase()

  const typeMatch =
    !type ||
    item.type?.toLowerCase() === type.value.toLowerCase()

  return searchMatch && statusMatch && typeMatch

})

  const calculateQuorum = (forVotes = 0, againstVotes = 0) => {
    const total = forVotes + againstVotes
    if (total === 0) return 0
    return ((forVotes / total) * 100).toFixed(1)
  }
  

  return (
    <div className='common_page_main'>
      <Header />

      <div className='common_page_cntWrp all_page_cntWrp govr_pageWrp'>

        {/* ================= HEADER ================= */}
          {/* section 1  */}
        <section className='govr_head_sct all_cmmn_sct'>
          <div className='govr_head_cont all_cmmn_cont'>
            <div className='govr_head_wrp all_cmmn_wrp all_head_wrp'>
              <h1 className='all_cmmn_head'>Governance</h1>
              <p className='all_cmmn_para'>
                On-chain governance for the Crowdfunding DAO. Create proposals and vote on platform decisions.
              </p>
            </div>
          </div>
        </section>

        {/* section 2 */}
        <section className='govr_votng_sct all_cmmn_sct'>
          <div className='govr_votng_cont all_cmmn_cont'>
            <div className='govr_votng_wrp all_cmmn_wrp'>
              <div className='govr_votng_lftCnt'>
                <div className='govr_votng_lftItm'>
                  <h6> <ImageComponent imgClass="" imgPic={'dash_votng_itmImg1.webp'} alt="dash_votng_itmImg" /> Your Voting Power </h6>
                  <h4>{votingBalance}</h4>
                </div>
              </div>
              <div className='govr_votng_btnWrp'>
                <button className='govr_votng_DelegtBtn'>Manage Deligate</button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TABS ================= */}
        <section className='govr_tab_sct all_cmmn_sct'>
          <div className='govr_tab_cont all_cmmn_cont'>
            <div className='govr_tab_wrp all_cmmn_wrp'>

              {/* TAB BUTTONS */}
               <ul className="nav nav-pills govr_tab_ul mb-3" id="pills-tab" role="tablist">
                <li className="nav-item govr_tab_itm" role="presentation">
                  <button className="nav-link govr_tab_itmLnk active" id="pills-governance-tab" data-bs-toggle="pill" data-bs-target="#pills-governance" type="button" role="tab" aria-controls="pills-governance" aria-selected="true">Governance</button>
                </li>
                <li className="nav-item govr_tab_itm" role="presentation">
                  <button className="nav-link govr_tab_itmLnk" id="pills-proposal-tab" data-bs-toggle="pill" data-bs-target="#pills-proposal" type="button" role="tab" aria-controls="pills-proposal" aria-selected="false">Create Proposal</button>
                </li>
                <li className="nav-item govr_tab_itm" role="presentation">
                  <button className="nav-link govr_tab_itmLnk" id="pills-history-tab" data-bs-toggle="pill" data-bs-target="#pills-history" type="button" role="tab" aria-controls="pills-history" aria-selected="false">Governance History</button>
                </li>
              </ul>

              {/* ================= GOVERNANCE TAB ================= */}
               <div className="tab-content govr_tab_maincnt" id="pills-tabContent">
                <div className="tab-pane fade govr_tabcnt_main show active" id="pills-governance" role="tabpanel" aria-labelledby="pills-governance-tab" tabindex="0">

                  {/* SEARCH + FILTER */}
                  <div className='govr_tabcnt_serWrp'>
                    <div className='govr_tabcnt_ser'>
                      <span><CgSearch /></span>
                      <input
                        type='text'
                        placeholder='Search by name'
                        className='serch_input'
                        value={search}
                        onChange={(e)=>setSearch(e.target.value)}
                      />
                    </div>

                    <div className='govr_tabcnt_seletWrp'>
                      <Select options={statusFilter} placeholder="All Status" onChange={setStatus}/>
                      <Select options={typeFilter} placeholder="All Type" onChange={setType}/>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className='govr_tabcnt_row'>

                    {loading && <div className="no_data_box">Loading...</div>}

                    {!loading && filteredData.length === 0 && (
                      <div className="no_data_box">
                        <h4>No Proposals Found</h4>
                      </div>
                    )}

                    {!loading && filteredData.map((item,index) => {

                      const forVotes = item.votes?.for || 0
                      const againstVotes = item.votes?.against || 0
                      const quorum = calculateQuorum(forVotes, againstVotes)

                      return (
                        <div key={index} className='govr_tabcnt_col' onClick={() => { setVotingOpen(true); setSelectedProposal(item);}} >
                        <div className='govr_tabcnt_itmTop'>
                          <h6>{item.heading}</h6>
                          <div className='govr_tabcnt_itmTopBdg'>
                            <span 
                            className={`govr_tabcnt_stsBdg ${
                              item.status.toLocaleLowerCase() === 'active' ? 'govr_tb_actStsBdg' : 
                              item.status.toLocaleLowerCase() === 'approved' || item.status.toLocaleLowerCase() === 'succeeded' ? 'govr_tb_apprStsBdg' : 
                              item.status.toLocaleLowerCase() === 'rejected' ? 'govr_tb_rejtStsBdg' : 
                              item.status.toLocaleLowerCase() === 'executed' || item.status.toLocaleLowerCase() === 'queued' ? 'govr_tb_exctStsBdg' : ''
                            }`}
                            >
                              { item.status.toLocaleLowerCase() === 'active' ? <span className='govr_tabcnt_stsBdgCrcl'>
                                <span className='govr_tabcnt_BdgCrcl1'></span>
                                <span className='govr_tabcnt_BdgCrcl2'></span>
                              </span> : null }
                              {item.status}
                            </span>
                            <span className='govr_tabcnt_typBdg'>{item.type}</span>
                          </div>
                        </div>
                        <div className='govr_tabcnt_itmMdl'>
                          <p className='govr_tabcnt_itmMdlPar1'>{item.description}</p>
                          <p className='govr_tabcnt_itmMdlPar2'>Proposed by: {item.proposedBy}</p>
                        </div>
                        <div className='govr_tabcnt_itmBtm'>
                          <div className='govr_tabcnt_QuoWrp'>
                            <label>Quorum</label>
                            <div className='govr_tabcnt_QuoLinWrp'>
                              <div className={` govr_tabcnt_QuoLin ${item.quorumPecentage < '25' ? 'below25PectBack' : item.quorumPecentage < '50' ? 'below50PectBack' : '' } `}>
                                <span 
                                style={{width: `${item.quorumPecentage}%` }}  
                                className={` ${item.quorumPecentage <= '25' ? 'below25Pect' : item.quorumPecentage < '50' ? 'below50Pect' : '' } `}
                                ></span>
                              </div> <span className='govr_tabcnt_QuoLinTxt'>{item.quorumPecentage}%</span>
                            </div>
                          </div>
                          <div className='govr_tabcnt_vots'>
                            <h6><span><IoIosCheckmarkCircle className='colGreTckTxtcl' /></span>Votes For</h6>
                            <h5>{item.votesFor}</h5>
                          </div>
                          <div className='govr_tabcnt_vots'>
                            <h6><span><IoIosCloseCircle className='colRedTckTxtcl' /></span>Votes Against</h6>
                            <h5>{item.votesAgainst}</h5>
                          </div>
                        </div>
                      </div>
                      )
                    })}

                  </div>
                </div>

              {/* ================= CREATE PROPOSAL TAB ================= */}
              
                 <div className="tab-pane fade prpsl_tabcnt_main" id="pills-proposal" role="tabpanel" aria-labelledby="pills-proposal-tab" tabindex="0">
                  <div className='prpsl_tabcnt_wrp'>
                    <h5>Create Proposal</h5>
                    <p> <ImageComponent imgClass="" imgPic={'informat_icon.webp'} alt="informat_icon" /> <span>Requirements: Team Safe can create funding proposals. Holders with ≥2% IMP can create parameter changes. Senior holders (≥2% + 1 year) can propose liquidations.</span></p>
                    
                    <div className='prpsl_tbct_psnlWrp'>
                      <div className='prpsl_tbct_psnlTp'>
                        <div className='prpsl_psnlTpLfr'>
                          <GoPerson />
                        <h6>Your Proposal Permissions</h6>
                        </div>
                        <span className='prpsl_psnlTpRgt'>
                          <GrAlert />
                          {eligible ? "Eligible" : "Eligibility not met"}
                        </span>
                      </div>
                      <div className='prpsl_psnlTpRow'>
                        <div className='prpsl_psnlTpCol'>
                          <h6>
                            <ImageComponent imgClass="" imgPic={'prpsl_psnlTpColImg1.webp'} alt="prpsl_psnlTpColImg" />
                            Team Safe
                          </h6>
                           {!isTeamSafe ? (
                            <>
                              <ImageComponent imgClass="notMember_img" imgPic={'notMember_img.webp'} />
                              <h5>Not a member</h5>
                            </>
                          ) : (
                            <h5>Member</h5>
                          )}
                        </div>
                        <div className='prpsl_psnlTpCol'>
                          <h6>
                            <ImageComponent imgClass="" imgPic={'prpsl_psnlTpColImg2.webp'} alt="prpsl_psnlTpColImg" />
                            IMP Ownership
                          </h6>
                          <h5>{ownershipPercent}% of supply</h5>
                        </div>
                        <div className='prpsl_psnlTpCol'>
                          <h6>
                            <ImageComponent imgClass="" imgPic={'prpsl_psnlTpColImg3.webp'} alt="prpsl_psnlTpColImg" />
                            Holding Period
                          </h6>
                          <h5>{holdingDays} days</h5>
                        </div>
                      </div>
                    </div>

                    <div className='prpsl_psnl_addrow'>
                      <div className='prpsl_psnl_addItm'onClick={handleOpen3}>
                        <h6>
                          <ImageComponent imgClass="" imgPic={'prpsl_psnl_ItmImg1.webp'} alt="prpsl_psnl_ItmImg" />
                          Project Funding
                        </h6>
                        <span>
                          <VscAdd />
                        </span>
                        <h5>Request funding from the DAO treasury</h5>
                        <p> <ImageComponent imgClass="" imgPic={'informat_icon.webp'} alt="informat_icon" /> Team Safe Only</p>
                      </div>
                      <div className='prpsl_psnl_addItm'onClick={handleOpen}>
                        <h6>
                          <ImageComponent imgClass="" imgPic={'prpsl_psnl_ItmImg2.webp'} alt="prpsl_psnl_ItmImg" />
                          Parameter Change
                        </h6>
                        <span>
                          <VscAdd />
                        </span>
                        <h5>Modify DAO governance parameters</h5>
                        <p> <ImageComponent imgClass="" imgPic={'informat_icon.webp'} alt="informat_icon" /> ≥2% IMP Required</p>
                      </div>
                      <div className='prpsl_psnl_addItm'onClick={handleOpen2}>
                        <h6>
                          <ImageComponent imgClass="" imgPic={'prpsl_psnl_ItmImg3.webp'} alt="prpsl_psnl_ItmImg" />
                          Liquidation
                        </h6>
                        <span>
                          <VscAdd />
                        </span>
                        <h5>Liquidate underperforming projects</h5>
                        <p> <ImageComponent imgClass="" imgPic={'informat_icon.webp'} alt="informat_icon" /> ≥2% IMP + 1 Year</p>
                      </div>
                    </div>
                  </div>
                </div>

              {/* ================= HISTORY TAB ================= */}
              

               <div className="tab-pane fade hstr_tabcnt_main" id="pills-history" role="tabpanel" aria-labelledby="pills-history-tab" tabindex="0">
                  <div className='hstr_tabcnt_wrp'>
                    <div className='hstr_tab_srchWrp'>
                      <h6>Governance History</h6>
                      <div className='hstr_tab_srchRgt'>
                        <div className='hstr_tab_srch'>
                        <span><CgSearch /></span>
                        <input type='text' placeholder='Search by name' className='serch_input' value={historysearch}
                        onChange={(e)=>sethistorySearch(e.target.value)} />
                      </div>
                      <ImageComponent imgClass="" imgPic={'filter_img.webp'} alt="filter_img" />
                      </div>
                    </div>
                    <p>Complete log of all executed governance decisions and treasury movements via Timelock</p>

                    <div className='hstr_tab_dtlRow'>

                    {
                    governanceHistory.length > 0 ?

                    governanceHistory.map((item,index)=>{

                    const pool = item?.details?.fundingPoolAddress

                    return(

                      <div key={index} className='hstr_tab_dtlCol'>

                      <div className='hstr_tab_dtlTpwrp'>

                      <div className='hstr_tab_dtlTpLft'>

                      <h5>

                      {item.heading}

                      <span>Executed</span>

                      </h5>

                      <p>

                      Proposal #{item.proposalId} • {item.description}

                      </p>

                      </div>

                      <div className='hstr_tab_dtlTpRgt'>

                      <div className='hstr_tab_dtlTpRgtItm'>

                      <span>
                      <ImageComponent imgClass="" imgPic={'type_icon.webp'} alt="type_icon" />
                      Type
                      </span>

                      <h6>{item.type}</h6>

                      </div>

                      <div className='hstr_tab_dtlTpRgtItm'>

                      <span>
                      <ImageComponent imgClass="" imgPic={'currency_icon.webp'} alt="currency_icon" />
                      Amount
                      </span>

                      <h6>${Number(item.amount).toLocaleString()}</h6>

                      </div>

                      <div className='hstr_tab_dtlTpRgtItm'>

                      <span>
                      <ImageComponent imgClass="" imgPic={'votes_icon.webp'} alt="votes_icon" />
                      Votes
                      </span>

                      <h6>{item.votes}</h6>

                      </div>

                      </div>

                      </div>

                      <div className='hstr_tab_dtlBtmWrp'>

                      {pool && (

                      <button>

                      <Link to={`/project/${pool}`}>

                      View Project

                      <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />

                      </Link>

                      </button>

                      )}

                      {item.txHash && (

                      <button>

                      <a
                      href={`https://hoodi.fraxscan.com/tx/${item.txHash}`}
                      target="_blank"
                      rel="noreferrer"
                      >

                      Timelock TX

                      <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />

                      </a>

                      </button>

                      )}

                      <button>

                      <a
                      href={`https://hoodi.fraxscan.com/address/${item.proposedBy}`}
                      target="_blank"
                      rel="noreferrer"
                      >

                      Treasury TX

                      <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />

                      </a>

                      </button>

                      </div>

                      </div>

                      )

                      })

                      :

                      <p>No executed governance found</p>

                    }
                    </div>

                    <p className='hstr_tab_btmTxt'>
                      All governance actions are executed through the Timelock contract for security and transparency
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

      </div>

      <Footer />

      {/* ================= MODALS ================= */}
      <Modal open={votingOpen} onClose={()=>setVotingOpen(false)} className="cmmn_popup_modal">
        <Box className="cmmn_popup_box">
          <VotingDetail proposal={selectedProposal} closeStatus={()=>setVotingOpen(false)} />
        </Box>
      </Modal>

      <Modal open={parameterChangeOpen} onClose={()=>setParameterChangeOpen(false)} className="cmmn_popup_modal">
        <Box className="cmmn_popup_box">
          <ParameterChange closeStatus={()=>setParameterChangeOpen(false)} />
        </Box>
      </Modal>

      <Modal open={liquidationOpen} onClose={()=>setLiquidationOpen(false)} className="cmmn_popup_modal">
        <Box className="cmmn_popup_box">
          <LiquidationDetails closeStatus={()=>setLiquidationOpen(false)} />
        </Box>
      </Modal>

      <Modal open={createProposalOpen} onClose={()=>setCreateProposalOpen(false)} className="cmmn_popup_modal">
        <Box className="cmmn_popup_box">
          <CreateYourProposal closeStatus={()=>setCreateProposalOpen(false)} />
        </Box>
      </Modal>

    </div>
  )
}

export default Governance