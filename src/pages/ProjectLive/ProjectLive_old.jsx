import React, { useState } from 'react'
import './projectLive.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link, useNavigate } from 'react-router-dom'
import { TiArrowBack } from "react-icons/ti";
import { FiAlertTriangle } from "react-icons/fi";
import { FaRegCheckCircle } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";

const ProjectLive = () => {

  const [ status, setStatus] = useState('Rising')
  const navigation = useNavigate()

  const handleGoBack = () => {
    navigation(-1)
  }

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
  ]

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
        <section className='pjctLve_head_sct all_cmmn_sct'>
          <div className='pjctLve_head_cont all_cmmn_cont'>
            <div className='pjctLve_head_wrp all_cmmn_wrp all_head_wrp'>
              <div>
                <div className='pjctLve_headmain_cnt'>
                  <h1 className='all_cmmn_head'>DeFi Yield Aggregator</h1>
                  <span className='all_cmmn_headSpan'>Live Funding</span>
                </div>
                <p className='all_cmmn_para'>
                  Next-generation yield optimization protocol across multiple DeFi protocols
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

        {/* section 2 */}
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
                    <p>20% of YLD/frxUSD pool trading fees accrue to the Platform Treasury</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 3 */}
        <section className='pjctLve_rudcrd_sct all_cmmn_sct'>
          <div className='pjctLve_rudcrd_cont all_cmmn_cont'>
            <div className='pjctLve_rudcrd_wrp all_cmmn_wrp'>
              <h4 className='all_cmmn_subhead'>Funding Round Ends In</h4>
              <div className='pjctLve_rudcrd_row'>
                <div className='pjctLve_rudcrd_col'>
                  <h6>7</h6>
                  <p>Days</p>
                </div>
                <div className='pjctLve_rudcrd_col'>
                  <h6>14</h6>
                  <p>Hours</p>
                </div>
                <div className='pjctLve_rudcrd_col'>
                  <h6>10</h6>
                  <p>Minutes</p>
                </div>
                <div className='pjctLve_rudcrd_col'>
                  <h6>48</h6>
                  <p>Seconds</p>
                </div>
              </div>
              <span className='pjctLv_clock_img'>
                <ImageComponent imgClass="" imgPic={'clock_img.webp'} alt="clock_img" />
              </span>
            </div>
          </div>
        </section>

        {/* section 4 */}
        <section className='pjctLve_metric_sct all_cmmn_sct'>
          <div className='pjctLve_metric_cont all_cmmn_cont'>
            <div className='pjctLve_metric_wrp pjctLve_metric_wrp4 all_cmmn_wrp'>
              <div className='pjctLve_metric_lft'>

                <div className='pjctLve_prmtrs_wrp pjctLve_rundprmtrs_wrp'>
                  <h4 className='all_cmmn_subhead'>Round Parameters</h4>
                  <div className='pjctLve_prmtrs_row'>
                    <div className='pjctLve_prmtrs_col'>
                      <label>Soft Cap</label>
                      <h6>$5,000,000 frxUSD</h6>
                    </div>
                    <div className='pjctLve_prmtrs_col'>
                      <label>Hard Cap</label>
                      <h6>$10,000,000 frxUSD</h6>
                    </div>
                    <div className='pjctLve_prmtrs_col'>
                      <label>Per-Wallet Limit</label>
                      <h6>$250,000 frxUSD</h6>
                    </div>
                    <div className='pjctLve_prmtrs_col'>
                      <label>Status</label>
                      <h6 className='colGreenTxtcl'>Open</h6>
                    </div>
                  </div>
                  <span className='pjctLve_prmtrs_allct'>
                    Treasury Allocation: 80% to sfrxUSD vault for yield generation, 20% to Protocol-Owned Liquidity (POL)
                  </span>
                </div>

                <div className='pjctLve_prmtrs_wrp pjctLve_round_wrp'>
                  <h4 className='all_cmmn_subhead'>Fund Defi Yield Aggregator Project</h4>

                  <div className='pjctLve_rnd_inptWrp'>
                    <div className='pjctLve_rnd_intLbl'>
                      <label htmlFor="">Amount in frxUSD</label>
                      <h6>Balance: 50,000 frxUSD</h6>
                    </div>
                    <div className='pjctLve_rnd_inptMain'>
                      <input type='number' />
                      <button>Max</button>
                    </div>
                    <h5 className='pjctLve_rnd_inptxt'>You will receive approximately 80,000 IMP tokens</h5>
                    <button className='pjctLve_rnd_inpBtn' >Fund Defi Yield Aggregator Project</button>
                  </div>

                  <div className='pjctLve_round_btWrp'>
                    <h5><span><FaRegCheckCircle /></span> Your Contribution</h5>
                    <p>You have contributed $15,000 frxUSD</p>
                    <p>Remaining limit: $235,000 frxUSD</p>
                  </div>

                </div>

                <div className='pjctLve_prmtrs_wrp pjctLve_tkon_wrp'>
                  <h4 className='all_cmmn_subhead'>IMP Token Claim</h4>
                  <p className='all_cmmn_para'>
                    Once the funding round closes successfully (Soft Cap reached), 
                    you will be able to claim your IMP governance tokens here.
                  </p>

                  <div className='pjctLve_tkon_row'>
                    <div className='pjctLve_tkon_col'>
                      <p>Your Contribution</p>
                      <h5>$15,000</h5>
                    </div>
                    <div className='pjctLve_tkon_col'>
                      <p>IMP to Claim</p>
                      <h5>24,000</h5>
                    </div>
                  </div>
                  <button className='pjctLve_tkon_btn'>
                    Claim IMP (Available after round closes) 
                  </button>

                  <div className='pjctLve_tkon_not'><p>After successful funding: YLD/frxUSD liquidity pool will be created. You can view the pool and track trading fees <Link to="">here</Link>.</p> </div>

                </div>

              </div>
              <div className='pjctLve_metric_rgt'>

                <div className='pjctLve_lvmetric_rgt'>

                <div className='pjctLve_live_wrp'>
                  <h4 className='all_cmmn_subhead'>Live Metrics</h4>
                  <div className='pjctLve_live_lnwrp'>
                    <div className='pjctLve_live_lnlbl'>
                      <label>Total Raised</label>
                      <span>$4,200,000</span>
                    </div>
                    <div className='pjctLve_live_lnmain'>
                      <span></span>
                    </div>
                    <div className='pjctLve_live_lnlbl pjctLve_live_lnl_2'>
                      <label>Soft: 84.0%</label>
                      <span>Hard: 42.0%</span>
                    </div>
                  </div>
                  <div className='pjctLve_live_btmWrp'>
                    <div className='pjctLve_live_btmItm'>
                      <ImageComponent imgClass="" imgPic={'fundg_live_btimg1.webp'} alt="fundg_live_img" />
                      <div className='pjctLve_live_btmcnt'>
                        <p>Participating Wallets</p>
                        <h5>1,247</h5>
                      </div>
                    </div>
                    <div className='pjctLve_live_btmItm'>
                      <ImageComponent imgClass="" imgPic={'fundg_live_btimg2.webp'} alt="fundg_live_img" />
                      <div className='pjctLve_live_btmcnt'>
                        <p>% of Soft Cap</p>
                        <h5>84.0%</h5>
                      </div>
                    </div>
                    <div className='pjctLve_live_btmItm'>
                      <ImageComponent imgClass="" imgPic={'fundg_live_btimg3.webp'} alt="fundg_live_img" />
                      <div className='pjctLve_live_btmcnt'>
                        <p>Platform Fee Collection</p>
                        <h5>$3,850</h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

                <div className='pjctLve_third_sec_right'>
                  <div className='pjctLve_third_sec_head'>
                    <h4 className='all_cmmn_subhead'>Top 10 Contributors</h4>
                    <div className='pjclvlar_contribute_div'>
                      {
                        topTenContributors.map((item, index) => {
                          return (
                            <div className='pjcLvwall_address_list'>
                              <h6>#{index+1}</h6>
                              <h4>{item.address}</h4>
                              <h5>{item.amount}</h5>
                            </div>
                          )
                        })
                      }
                    </div>
                  </div>
                </div>

                <div className='pjctLve_imprnts_wrp'>
                  <h5> <span><FiAlertTriangle /></span> Important Information</h5>
                  <p>If Soft Cap is NOT reached: All funds will be automatically returned to contributors.</p>
                  <p>If Soft Cap is reached: The round is successful and IMP tokens become claimable.</p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* section 5  */}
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
  )
}

export default ProjectLive