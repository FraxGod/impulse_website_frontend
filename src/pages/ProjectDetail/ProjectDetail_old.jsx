import React, { useState } from 'react'
import './projectDetail.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link, useNavigate } from 'react-router-dom'
import { TiArrowBack } from "react-icons/ti";

const ProjectDetail = () => {

  const [ status, setStatus] = useState('Rising')
  const navigation = useNavigate()
  
  const milestoneDetail = [
    {
      id:1,
      heading:`Smart Contract Audit`,
      description:`2025-12-15`,
      status:`Completed`,
    },
    {
      id:2,
      heading:`Mainnet Launch`,
      description:`2025-12-15`,
      status:`In progress`,
    },
    {
      id:3,
      heading:`Integration with 5 protocols`,
      description:`2026-02-01`,
      status:`Pending`,
    },
    {
      id:4,
      heading:`Mobile App Release`,
      description:`2026-03-15`,
      status:`Pending`,
    },
  ]

  const handleGoBack = () => {
    navigation(-1)
  }

  return (
    <div className='common_page_main'>
      <Header />
      <div className='common_page_cntWrp all_page_cntWrp pjct_pageWrp'>

        <section className='back_sct all_cmmn_sct'>
          <div className='back_cont all_cmmn_cont'>
            <div className='back_wrp all_cmmn_wrp all_head_wrp'>
              <div className='cmmn_top_backBtn' onClick={handleGoBack}>
                <span><TiArrowBack /></span>
                Back to projects
              </div>
            </div>
          </div>
        </section>

        {/* section 1  */}
        <section className='pjctDtl_head_sct all_cmmn_sct'>
          <div className='pjctDtl_head_cont all_cmmn_cont'>
            <div className='pjctDtl_head_wrp all_cmmn_wrp all_head_wrp'>
              <div>
                <h1 className='all_cmmn_head'>DeFi Yield Aggregator</h1>
                <p className='all_cmmn_para'>
                  Next-generation yield optimization protocol across multiple DeFi protocols
                </p>
                <div className='pjctDtl_btmCrd_bdgwrp'>
                  <span
                    className={`pjctDtl_btmCrd_bdg 
                          ${status.toLocaleLowerCase() === 'rising' ? 'DtlbdeRtngTxtcl' :
                        status.toLocaleLowerCase() === 'active' ? 'DtlbdeActvTxtcl' :
                          status.toLocaleLowerCase() === 'completed' ? 'DtlbdeCmplTxtcl' :
                            status.toLocaleLowerCase() === 'exited' ? 'DtlbdeExtdTxtcl' :
                              status.toLocaleLowerCase() === 'distressed' ? 'DtlbdeDistTxtcl' : ''
                      }  
                          `}
                  >
                    {status}
                  </span>
                  <span className='pjct_btmCrd_bdg'>Defi</span>
                  <span className='pjct_btmCrd_bdg'>MVP</span>
                </div>
              </div>
              <div className='pjctDtl_btnwrp'>
                <button className='pjctDtl_btn_btn1' onClick={() => navigation("/project-live")}>
                  View Live Funding Round
                  <ImageComponent imgClass="" imgPic={'arrow_img2.webp'} alt="arrow_img2" />
                </button>
                <button className='pjctDtl_btn_btn2'>
                  website
                  <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* section 2 */}
        <section className='pjctDtl_ovrRsmg_sct all_cmmn_sct'>
          <div className='pjctDtl_ovrRsmg_cont all_cmmn_cont'>
            <div className='pjctDtl_ovrRsmg_wrp all_cmmn_wrp'>
              <div className='pjctDtl_ovrRsmg_row'>
                <div className='pjctDtl_ovr_lft'>
                  <h6 className='pjctDtl_sub_head'>Overview</h6>
                  <p>
                    An innovative DeFi yield aggregator that automatically optimizes user returns by intelligently 
                    routing funds across the most profitable yield-generating protocols. The platform uses advanced 
                    algorithms to minimize gas costs while maximizing APY.
                  </p>
                  <div className='pjctDtl_ovr_lftLnk'>
                    <Link>
                      <ImageComponent imgClass="" imgPic={'documentaion_img.webp'} alt="documentaion_img" /> Documentation
                    </Link>
                    <Link>
                      <ImageComponent imgClass="" imgPic={'git_img.webp'} alt="git_img" /> Github
                    </Link>
                    <Link>
                      <ImageComponent imgClass="" imgPic={'twitter_img.webp'} alt="twitter_img" /> Twitter
                    </Link>
                  </div>
                </div>
                <div className='pjctDtl_rsk_lft'>
                  <h6 className='pjctDtl_sub_head'>Risk Assessment</h6>
                  <h5> <ImageComponent imgClass="" imgPic={'alertSerch_img.webp'} alt="alertSerch_img" />  Early-Stage / Higher Risk</h5>
                  <p>
                    Smart contract risk, market adoption uncertainty, competitive landscape
                  </p>
                  <p className='pjctDtl_rsk_parLiItl'>
                    This risk classification is based on project stage, market conditions, and technology maturity.
                  </p>
                  
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 3 */}
        <section className='pjctDtl_tmsDao_sct all_cmmn_sct'>
          <div className='pjctDtl_tmsDao_cont all_cmmn_cont'>
            <div className='pjctDtl_tmsDao_wrp all_cmmn_wrp'>
              <div className='pjctDtl_tmsDao_row'>
                <div className='pjctDtl_tmsDao_lftCl'>
                  <h6 className='pjctDtl_sub_head'>Funding Terms with the DAO</h6>
                  <div className='pjctDtl_tmsDao_lftrow'>
                    <div className='pjctDtl_tmsDao_lftCol'>
                      <h6>$250,000</h6>
                      <p>Amount Funded</p>
                    </div>
                    <div className='pjctDtl_tmsDao_lftCol'>
                      <h6>2025-11-15</h6>
                      <p>Funding Date</p>
                    </div>
                  </div>
                  <p>Project Safe Address</p>
                  <Link>
                    0x1234567890abcdef1234567890abcdef12345678 
                    <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                  </Link>
                </div>
                <div className='pjctDtl_tmsDao_rgtCl'>
                  <h6 className='pjctDtl_sub_head'>Deal Structure</h6>
                  <div className='pjctDtl_tmsDao_rgtRow'>
                    <div className='pjctDtl_tmsDao_rgtCol'>
                      <label>Type</label>
                      <h6>Hybrid: Token allocation + Revenue sharing</h6>
                    </div>
                    <div className='pjctDtl_tmsDao_rgtCol'>
                      <label>Token Allocation</label>
                      <h6>5% of total token supply</h6>
                    </div>
                    <div className='pjctDtl_tmsDao_rgtCol'>
                      <label>Vesting Terms</label>
                      <h6>1 year cliff, 3 year linear vesting</h6>
                    </div>
                    <div className='pjctDtl_tmsDao_rgtCol'>
                      <label>Revenue Share</label>
                      <h6>10% of protocol fees</h6>
                    </div>
                    <div className='pjctDtl_tmsDao_rgtCol'>
                      <label>Platform Fee</label>
                      <h6 className='colyellowTxtcl'>1% of total frxUSD raised</h6>
                    </div>
                    <div className='pjctDtl_tmsDao_rgtCol'>
                      <label>Trading Fee Share</label>
                      <h6 className='colyellowTxtcl'>20% of project token/frxUSD pool trading fees</h6>
                    </div>
                  </div>
                </div>
              </div>
              <p className='pjctDtl_tmsDao_btmCnt'>
                Platform Revenue: {`1% of total frxUSD raised + 20% of project token/frxUSD pool trading fees accrue to the Crowdfunding Platform's Treasury.`}
                <Link>Learn more</Link> 
              </p>
            </div>
          </div>
        </section>

        {/* section 4 */}
        <section className='pjctDtl_hsty_sct all_cmmn_sct'>
          <div className='pjctDtl_hsty_cont all_cmmn_cont'>
            <div className='pjctDtl_hsty_wrp all_cmmn_wrp'>
              <div className='pjctDtl_hsty_row'>
                <div className='pjctDtl_hsty_col pjctDtl_hsty_govr_col'>
                  <h6 className='pjctDtl_sub_head'>Governance & History</h6>
                  <div className='pjctDtl_hsty_tpWrp'>
                    <h6>Approval Proposal</h6>
                    <Link>Proposal #1 <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" /></Link>
                  </div>
                  <div className='pjctDtl_hsty_btmRow'>
                    <div className='pjctDtl_hsty_btmCol pjctDtl_hsty_Colsm'>
                      <h6>Quorum</h6>
                      <h5>63.2%</h5>
                    </div>
                    <div className='pjctDtl_hsty_btmCol pjctDtl_hsty_Colsm'>
                      <h6>Majority</h6>
                      <h5>82.5%</h5>
                    </div>
                    <div className='pjctDtl_hsty_btmCol pjctDtl_hsty_Collg'>
                      <h6>Voter Turnout</h6>
                      <h5>78.8%</h5>
                    </div>
                  </div>
                </div>
                <div className='pjctDtl_hsty_col'>
                  <h6 className='pjctDtl_sub_head'>Quick Stats</h6>
                  <div className='pjctDtl_quck_row'>
                    <div className='pjctDtl_quck_col'>
                      <h6>
                        <ImageComponent imgClass="" imgPic={'dao_invst_img.webp'} alt="dao_invst_img" />
                        DAO Investment
                      </h6>
                      <h5>$250,000</h5>
                    </div>
                    <div className='pjctDtl_quck_col'>
                      <h6>
                        <ImageComponent imgClass="" imgPic={'progress_img.webp'} alt="progress_img" />
                        Progress
                      </h6>
                      <h5>25%</h5>
                    </div>
                    <div className='pjctDtl_quck_col'>
                      <h6>
                        Funded
                      </h6>
                      <h5>2025-11-15</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 5 */}
        <section className='pjctDtl_mileStn_sct all_cmmn_sct'>
          <div className='pjctDtl_mileStn_cont all_cmmn_cont'>
            <div className='pjctDtl_mileStn_wrp all_cmmn_wrp'>
              <div className='pjctDtl_mileStn_row'>
                <div className='pjctDtl_mileStn_col pjctDtl_milests_col'>
                  <div className='pjctDtl_milests_wrp'>
                    <div className='pjctDtl_mil_tp'>
                      <h6 className='pjctDtl_sub_head'>Milestones & Status</h6>
                      <p>1 of 4 completed</p>
                    </div>
                    <div className='pjctDtl_mil_line'>
                      <span style={{width : `${25}%`}}></span>
                    </div>
                    <span className='pjctDtl_mil_perTxt'>25% Complete</span>
                  </div>
                  <div className='pjctDtl_mil_row'>
                    {
                      milestoneDetail.map((item, index) => {
                        return (
                          <div key={index} className='pjctDtl_mil_col'>
                            <div className='pjctDtl_mil_crdcnt'>
                              <h6>{item.heading}</h6>
                              <p> <ImageComponent imgClass="" imgPic={'calendar_img.webp'} alt="calendar_img" /> Target: {item.description}</p>
                            </div>
                            <span
                              className={`pjctDtl_mil_stscnt
                                  ${
                                    item.status.toLocaleLowerCase() == 'completed' ? 'pjctDtl_complBdg' : 
                                    item.status.toLocaleLowerCase() == 'in progress' ? 'pjctDtl_inprogrBdg' : 
                                    item.status.toLocaleLowerCase() == 'pending' ? 'pjctDtl_pendBdg' : ''
                                  }
                              `}>
                              {item.status}
                            </span>
                          </div>
                        )
                      })
                    }
                  </div>
                </div>
                <div className='pjctDtl_mileStn_col pjctDtl_onchain_col'>
                  <div className='pjctDtl_onchain_wrp'>
                    <h6 className='pjctDtl_sub_head'>On-Chain Activity</h6>
                    <ul className='pjctDtl_onchain_lst'>
                      <li className='pjctDtl_onchain_lsItm'>
                        <p>Funding Transaction</p>
                        <Link>
                          0xabcdef1234567890abcdef123456789..cdef1234567890abcdef1234567890
                          <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                        </Link>
                      </li>
                      <li className='pjctDtl_onchain_lsItm'>
                        <p>Treasury Address</p>
                        <Link>
                          0x9876543210fedcba9876543210fedcba98765432
                          <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                        </Link>
                      </li>
                      <li className='pjctDtl_onchain_lsItm'>
                        <p>Latest Revenue Share</p>
                        <Link>
                          0x1111222233334444555566667....90000aaaabbbbccccddddeeeeffff
                          <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


      </div>
      <Footer />
    </div>
  )
}

export default ProjectDetail