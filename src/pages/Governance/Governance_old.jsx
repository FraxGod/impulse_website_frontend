import React, { useState } from 'react'
import './governance.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link } from 'react-router-dom'
import { CgSearch } from "react-icons/cg";
import Select from 'react-select';
import { TbCircleDotFilled } from "react-icons/tb";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoIosCloseCircle } from "react-icons/io";
import { GoPerson } from "react-icons/go";
import { GrAlert } from "react-icons/gr";
import { VscAdd } from "react-icons/vsc";
import ParameterChange from '../PopUps/ParameterChange'
import LiquidationDetails from '../PopUps/LiquidationDetails'
import CreateYourProposal from '../PopUps/CreateYourProposal'
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import FundingRound from '../PopUps/FundingRound'
import VotingDetail from '../PopUps/VotingDetail'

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

const statusFilter = [
  { value: 'active', label: 'Active' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'executed', label: 'Executed' },
]

const typeFilter = [
  { value: 'Project Funding', label: 'Project Funding' },
  { value: 'Parameter Change', label: 'Parameter Change' },
  { value: 'Liquidation', label: 'Liquidation' },
]

const Governance = () => {

    const [votingOpen, setVotingOpen] = useState(false);
  const handleOpenVoting = () => {
    setVotingOpen(true);
  };
  const handleCloseVoting = () => {
    setVotingOpen(false);
  };

  const [parameterChange, setParameterChange] = useState(false);
  const [liquidityDetail, setLiquidityDetail] = useState(false);
  const [createProposal, setCreateProposal] = useState(false);

  const handleOpen = () => {
    setParameterChange(true);
  };
  const handleOpen2 = () => {
    setLiquidityDetail(true);
  };
  const handleOpen3 = () => {
    setCreateProposal(true);
  };

  const handleClose = () => {
    setParameterChange(false);
    setLiquidityDetail(false);
    setCreateProposal(false);
  };

  const goveranaceData = [
    {
      id: 1,
      heading: `Fund DeFi Yield Aggregator - $250,000`,
      description: `Proposal to fund an innovative DeFi yield aggregator that optimizes returns across multiple protocols.`,
      proposedBy: `Team Safe | Voting: 2025-12-01 - 2025-12-08`,
      status: `Active`,
      type: `Project Funding`,
      quorumPecentage: `63.0`,
      votesFor: `5,200,000 (82.5%)`,
      votesAgainst: `1,100,000 (17.5%)`,
    },
    {
      id: 2,
      heading: `Increase Quorum Requirement to 65%`,
      description: `Proposal to increase the quorum requirement from 60% to 65% for enhanced security.`,
      proposedBy: `0x1234...5678 | Voting: 2025-11-28 - 2025-12-05`,
      status: `Active`,
      type: `Parameter Change`,
      quorumPecentage: `47.0`,
      votesFor: `3,800,000 (80.9%)`,
      votesAgainst: `900,000 (19.1%)`,
    },
    {
      id: 3,
      heading: `Fund RWA Tokenization Platform - $400,000`,
      description: `Proposal to fund a real-world asset tokenization platform.`,
      proposedBy: `Team Safe | Voting: 2025-11-15 - 2025-11-22`,
      status: `Approved`,
      type: `Project Funding`,
      quorumPecentage: `74.5`,
      votesFor: `3,800,000 (80.9%)`,
      votesAgainst: `900,000 (19.1%)`,
    },
    {
      id: 4,
      heading: `Reduce Per-Wallet Funding Limit to $200,000`,
      description: `Proposal to reduce the per-wallet limit in future funding rounds.`,
      proposedBy: `0x8765...4321 | Voting: 2025-11-10 - 2025-11-17`,
      status: `Rejected`,
      type: `Parameter Change`,
      quorumPecentage: `20.0`,
      votesFor: `3,800,000 (80.9%)`,
      votesAgainst: `900,000 (19.1%)`,
    },
    {
      id: 5,
      heading: `Fund AI Infrastructure Protocol - $350,000`,
      description: `Proposal to fund a decentralized AI infrastructure protocol.`,
      proposedBy: `0er5448..5646 | Voting: 2025-11-09 - 2025-11-20`,
      status: `Executed`,
      type: `Project Funding`,
      quorumPecentage: `73.6`,
      votesFor: `6,800,000(91.9%)`,
      votesAgainst: `600,000(8.1%)`,
    },
  ]

  const governanceHistory = [
    {
      id: 1,
      heading: `Fund AI Infrastructure Protocol - $350,000`,
      description: `Executed via Timelock on 2025-10-28`,
      type: ` Project Funding`,
      amount: `$350,000 frxUSD`,
      votes: `91.9% approval`,
      proposalId:`5`,
      changeStatus:false,
    },
    {
      id: 2,
      heading: `Fund RWA Tokenization Platform - $400,000`,
      description: `Executed via Timelock on 2025-11-23`,
      type: ` Project Funding`,
      amount: `$400,000 frxUSD`,
      votes: `89.0% approval`,
      proposalId:`3`,
      changeStatus:false,
    },
    {
      id: 3,
      heading: `Extend Voting Period to 7 Days`,
      description: `Executed via Timelock on 2025-10-15`,
      type: `Parameter Change`,
      changeDate: `5 days → 7 days`,
      votes: `78.3% approval`,
      proposalId:`8`,
      changeStatus:true,
    },
  ]

  return (
    <div className='common_page_main'>
      <Header />
      <div className='common_page_cntWrp all_page_cntWrp govr_pageWrp'>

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
                  <h4>12,450 IMP</h4>
                </div>
              </div>
              <div className='govr_votng_btnWrp'>
                <button className='govr_votng_DelegtBtn'>Manage Deligate</button>
              </div>
            </div>
          </div>
        </section>

        {/* section 3 */}
        <section className='govr_tab_sct all_cmmn_sct'>
          <div className='govr_tab_cont all_cmmn_cont'>
            <div className='govr_tab_wrp all_cmmn_wrp'>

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

              <div className="tab-content govr_tab_maincnt" id="pills-tabContent">

                {/* tab - 1 */}
                <div className="tab-pane fade govr_tabcnt_main show active" id="pills-governance" role="tabpanel" aria-labelledby="pills-governance-tab" tabindex="0">
                  <div className='govr_tabcnt_serWrp'>
                    <div className='govr_tabcnt_ser'>
                      <span><CgSearch /></span>
                      <input type='text' placeholder='Search by name' className='serch_input' />
                    </div>

                    <div className='govr_tabcnt_seletWrp'>
                      <div className='govr_tabcnt_slt govr_tabcnt_sltSts'>
                        <label>Filter by Status</label>
                        <Select
                          className="lnd_frmSlect"
                          placeholder={"All Status"}
                          options={statusFilter}
                        />
                      </div>
                      <div className='govr_tabcnt_slt govr_tabcnt_sltTyp'>
                        <label>Filter by Type</label>
                        <Select
                          className="lnd_frmSlect"
                          placeholder={"All Type"}
                          options={typeFilter}
                        />
                      </div>
                    </div>
                    
                  </div>

                  <div className='govr_tabcnt_row'>
                    {
                      goveranaceData.map((item, index) => {
                        return (
                          <div key={index} className='govr_tabcnt_col' onClick={handleOpenVoting} >
                            <div className='govr_tabcnt_itmTop'>
                              <h6>{item.heading}</h6>
                              <div className='govr_tabcnt_itmTopBdg'>
                                <span 
                                className={`govr_tabcnt_stsBdg ${
                                  item.status.toLocaleLowerCase() === 'active' ? 'govr_tb_actStsBdg' : 
                                  item.status.toLocaleLowerCase() === 'approved' ? 'govr_tb_apprStsBdg' : 
                                  item.status.toLocaleLowerCase() === 'rejected' ? 'govr_tb_rejtStsBdg' : 
                                  item.status.toLocaleLowerCase() === 'executed' ? 'govr_tb_exctStsBdg' : ''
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
                      })
                    }
                  </div>
                </div>

                {/* tab - 2 */}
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
                          Eligibility not met
                        </span>
                      </div>
                      <div className='prpsl_psnlTpRow'>
                        <div className='prpsl_psnlTpCol'>
                          <h6>
                            <ImageComponent imgClass="" imgPic={'prpsl_psnlTpColImg1.webp'} alt="prpsl_psnlTpColImg" />
                            Team Safe
                          </h6>
                          <ImageComponent imgClass="notMember_img" imgPic={'notMember_img.webp'} alt="notMember_img" />
                          <h5>Not a member</h5>
                        </div>
                        <div className='prpsl_psnlTpCol'>
                          <h6>
                            <ImageComponent imgClass="" imgPic={'prpsl_psnlTpColImg2.webp'} alt="prpsl_psnlTpColImg" />
                            IMP Ownership
                          </h6>
                          <h5>0.12% of supply</h5>
                        </div>
                        <div className='prpsl_psnlTpCol'>
                          <h6>
                            <ImageComponent imgClass="" imgPic={'prpsl_psnlTpColImg3.webp'} alt="prpsl_psnlTpColImg" />
                            Holding Period
                          </h6>
                          <h5>124 days</h5>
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

                {/* tab - 3 */}
                <div className="tab-pane fade hstr_tabcnt_main" id="pills-history" role="tabpanel" aria-labelledby="pills-history-tab" tabindex="0">
                  <div className='hstr_tabcnt_wrp'>
                    <div className='hstr_tab_srchWrp'>
                      <h6>Governance History</h6>
                      <div className='hstr_tab_srchRgt'>
                        <div className='hstr_tab_srch'>
                        <span><CgSearch /></span>
                        <input type='text' placeholder='Search by name' className='serch_input' />
                      </div>
                      <ImageComponent imgClass="" imgPic={'filter_img.webp'} alt="filter_img" />
                      </div>
                    </div>
                    <p>Complete log of all executed governance decisions and treasury movements via Timelock</p>

                    <div className='hstr_tab_dtlRow'>
                      {
                        governanceHistory.map((item, index) => {
                          return (
                            <div key={index} className='hstr_tab_dtlCol'>
                              <div className='hstr_tab_dtlTpwrp'>
                                <div className='hstr_tab_dtlTpLft'>
                                  <h5>{item.heading} <span>Executed</span></h5>
                                  <p>Proposal #{item.proposalId} • {item.description}</p>
                                </div>
                                <div className='hstr_tab_dtlTpRgt'>
                                  <div className='hstr_tab_dtlTpRgtItm'>
                                    <span><ImageComponent imgClass="" imgPic={'type_icon.webp'} alt="type_icon" /> Type</span>
                                    <h6>{item.type}</h6>
                                  </div>

                                  {
                                    item.changeStatus ? (
                                      <div className='hstr_tab_dtlTpRgtItm'>
                                        <span><ImageComponent imgClass="" imgPic={'change_icon.webp'} alt="change_icon" /> Changed</span>
                                        <h6>{item.changeDate}</h6>
                                      </div>
                                    ) : (
                                      <div className='hstr_tab_dtlTpRgtItm'>
                                        <span><ImageComponent imgClass="" imgPic={'currency_icon.webp'} alt="currency_icon" /> Amount</span>
                                        <h6>{item.amount}</h6>
                                      </div>
                                    )
                                  }
                                  
                                  <div className='hstr_tab_dtlTpRgtItm'>
                                    <span><ImageComponent imgClass="" imgPic={'votes_icon.webp'} alt="votes_icon" /> Votes</span>
                                    <h6>{item.votes}</h6>
                                  </div>
                                </div>
                              </div>
                              <div className='hstr_tab_dtlBtmWrp'>
                                <button>
                                  <Link>
                                    View Project
                                    <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                                  </Link>
                                </button>
                                {
                                  !item.changeStatus ? (
                                    <button>
                                      <Link>
                                        Timelock TX
                                        <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                                      </Link>
                                    </button>
                                  ) : null
                                }
                                <button>
                                  <Link>
                                    Treasury TX
                                    <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                                  </Link>
                                </button>
                              </div>
                            </div>
                          )
                        })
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

      {/* modal Parameter Change */}

      <Modal
        open={parameterChange}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
        className="cmmn_popup_modal"
      >
        <Box className="cmmn_popup_box">
          <ParameterChange closeStatus={handleClose} />
        </Box>
      </Modal>


      {/* modal Liquidation Details */}

      <Modal
        open={liquidityDetail}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
        className="cmmn_popup_modal"
      >
        <Box className="cmmn_popup_box">
          <LiquidationDetails closeStatus={handleClose} />
        </Box>
      </Modal>

      {/* modal Create Your Proposal */}

      <Modal
        open={createProposal}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
        className="cmmn_popup_modal"
      >
        <Box className="cmmn_popup_box">
          <CreateYourProposal closeStatus={handleClose} />
        </Box>
      </Modal>

      {/* modal Create Your Proposal */}

      <Modal
        open={votingOpen}
        onClose={handleCloseVoting}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
        className="cmmn_popup_modal"
      >
        <Box className="cmmn_popup_box">
          <VotingDetail closeStatus={handleCloseVoting} />
        </Box>
      </Modal>


    </div>
  )
}

export default Governance