import React, { useState } from 'react'
import './dashboard.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link } from 'react-router-dom'
import { FiAlertCircle } from "react-icons/fi";
import { GoArrowUpRight } from "react-icons/go";
import DatePicker from '../../components/DatePicker'
import { BsThreeDots } from "react-icons/bs";

const Dashboard = () => {

  const [date, setDate] = useState("");

  const tableData = [
    {
      id: 1,
      delegate: `@fraxforce.frax`,
      address: `0x1234...5678`,
      totalGVT: `485,000`,
      totalVotes: `12.5%`,
    },
    {
      id: 2,
      delegate: `@daowhale.frax`,
      address: `0x8765...4321`,
      totalGVT: `392,000`,
      totalVotes: `10.1%`,
    },
    {
      id: 3,
      delegate: `@goverator.frax`,
      address: `0xabcd...egg`,
      totalGVT: `275,000`,
      totalVotes: `7.1%`,
    },
    {
      id: 4,
      delegate: `@cryptovc.frax`,
      address: `0x9999...1111`,
      totalGVT: `198,000`,
      totalVotes: `5.1%`,
    },
    {
      id: 5,
      delegate: `@protocol.frax`,
      address: `0x2222...3333`,
      totalGVT: `156,000`,
      totalVotes: `4%`,
    },
  ]

  return (
    <div className='common_page_main'>
      <Header />
      <div className='common_page_cntWrp all_page_cntWrp dash_pageWrp'>

        {/* section 1  */}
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

        {/* section 2 */}
        <section className='dash_votng_sct all_cmmn_sct'>
          <div className='dash_votng_cont all_cmmn_cont'>
            <div className='dash_votng_wrp all_cmmn_wrp'>
              <div className='dash_votng_lftCnt'>
                <div className='dash_votng_lftItm'>
                  <h6> <ImageComponent imgClass="" imgPic={'dash_votng_itmImg1.webp'} alt="dash_votng_itmImg" /> Your Voting Power </h6>
                  <h4>12,450 IMP</h4>
                </div>
                <div className='dash_votng_lftItm'>
                  <h6> <ImageComponent imgClass="" imgPic={'dash_votng_itmImg2.webp'} alt="dash_votng_itmImg" /> Your Voting Power </h6>
                  <h4 className='colRedTxtcl'>Not delegated</h4>
                </div>
              </div>
              <div className='dash_votng_btnWrp'>
                <button className='dash_votng_DelegtBtn'>Delegate</button>
                <button className='dash_votng_UnDeleBtn'>Un-delegate</button>
                <button className='dash_votng_vwLderBrd'>View Leaderboard</button>
              </div>
            </div>
          </div>
        </section>

        {/* section 3 */}
        <section className='dash_topCrd_sct all_cmmn_sct'>
          <div className='dash_topCrd_cont all_cmmn_cont'>
            <div className='dash_topCrd_wrp all_cmmn_wrp'>
              <div className='dash_topCrd_row'>
                <div className='dash_topCrd_col'>
                  <span> <ImageComponent imgPic="dollar_img.webp" alt="dollar_img" /> Total Platform NAV</span>
                  <h5>$4,850,000</h5>
                  <p className='colGreenTxtcl'>+18.2% since inception</p>
                </div>
                <div className='dash_topCrd_col'>
                  <span> <ImageComponent imgPic="trend_img.webp" alt="trend_img" /> NAV per IMP</span>
                  <h5>$1.18</h5>
                  <p className='colGreenTxtcl'>+18% from initial</p>
                </div>
                <div className='dash_topCrd_col'>
                  <span> <ImageComponent imgPic="capital_circleImg.webp" alt="capital_circleImg" /> Capital Allocated</span>
                  <h5>$2,100,000</h5>
                  <p>To 8 projects</p>
                </div>
                <div className='dash_topCrd_col'>
                  <span> <ImageComponent imgPic="vault_img.webp" alt="vault_img" /> Treasury Liquidity</span>
                  <h5>$2,750,000</h5>
                  <p>frxUSD + sfrxUSD</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 4 */}
        <section className='dash_chrt_sct all_cmmn_sct'>
          <div className='dash_chrt_cont all_cmmn_cont'>
            <div className='dash_chrt_wrp all_cmmn_wrp'>
              <div className='dash_chrt_main'>
                <div className='dash_chrt_topWrp'>
                  <h5>NAV per IMP History <span><FiAlertCircle /></span></h5>

                  <div className='dash_chrt_dateWrp'>
                    <DatePicker
                          placeholder="MM-YYYY"
                          onSearch={(date) => setDate(date)}
                        />

                        <span className='dash_chrt_dotsWrp'>
                          <BsThreeDots />
                        </span>
                  </div>
                </div>
                <div className='dash_chrt_img'>
                  <ImageComponent imgPic="dash_chrt_img.webp" alt="dash_chrt_img" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 5 */}
        <section className='dash_perfm_sct all_cmmn_sct'>
          <div className='dash_perfm_cont all_cmmn_cont'>
            <div className='dash_perfm_wrp all_cmmn_wrp'>

              <div className='dash_perfm_row'>

                <div className='dash_platfm_col'>
                  <h4 className='all_cmmn_subhead'>Platform Performance</h4>
                  <div className='dash_platfm_CntWrp'>
                    <div className='dash_platfm_CntItm'>
                      <p>Cumulative Return</p>
                      <h6 className='colGreenTxtcl'>+18.2%</h6>
                      <p>Since inception (90 days)</p>
                    </div>
                    <div className='dash_platfm_CntItm'>
                      <p>Annualized Return</p>
                      <h6 className='colGreenTxtcl'>+73.2%</h6>
                      <p>Extrapolated from current performance</p>
                    </div>
                  </div>
                </div>

                <div className='dash_tokn_col'>
                  <h4 className='all_cmmn_subhead'>Live Tokenomics</h4>
                  <div className='dash_tokn_CntWrp'>
                    <div className='dash_tokn_CntItm'>
                      <p>Total IMP Minted</p>
                      <h6>10,000,000</h6>
                    </div>
                    <div className='dash_tokn_CntItm'>
                      <p>IMP in Circulation</p>
                      <h6>8,000,000</h6>
                    </div>
                    <div className='dash_tokn_CntItm'>
                      <p>IMP in POL</p>
                      <h6>2,000,000</h6>
                    </div>
                    <div className='dash_tokn_CntItm'>
                      <p>IMP Repurchased</p>
                      <h6>0</h6>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* section 6 */}
        <section className='dash_projct_sct all_cmmn_sct'>
          <div className='dash_projct_cont all_cmmn_cont'>
            <div className='dash_projct_wrp all_cmmn_wrp'>
              <h4 className='all_cmmn_subhead'>Funded Projects Metrics</h4>

              <div className='dash_projct_row'>
                <div className='dash_projct_col dash_proj_col1'>
                  <div className='dash_proj_col1Itm'>
                    <h5>08</h5>
                    <p>Total Project</p>
                  </div>
                  <div className='dash_proj_col1Itm'>
                    <h5>$2.1M</h5>
                    <p>Total Deployed</p>
                  </div>
                </div>
                <div className='dash_projct_col dash_proj_col2'>
                   <ImageComponent imgPic="dash_pieChrt.webp" alt="dash_pieChrt" />
                </div>
                <div className='dash_projct_col dash_proj_col3'>
                  <div className="votRslt_itm">
                    <div class="progress-bar1 votRslt_prgrss "
                      style={{
                        background: "radial-gradient(closest-side, #35363c 87%, transparent 88% 100%),conic-gradient(#00D4FF 58%, rgba(0,212,255,30%) 0)"
                      }}
                    >
                      <progress min="0" max="100" style={{ visibility: 'hidden', height: 0, width: 0, }}>75%</progress>
                      <div class="inner-text votRslt_insideTxt">
                        <h6>62.5%</h6>
                        <p>Active Revenue Share</p>
                        <span>5 of 8 projects</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 7 */}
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
                    {
                      tableData.length > 0 ? (
                        tableData.map((item, index) => {
                        return (
                          <div className='cmmn_tbl_tr'>
                            <div className='cmmn_tbl_td' style={{ width: '10%' }}>#{index + 1}</div>
                            <div className='cmmn_tbl_td colAccntTxtcl' style={{ width: '25%' }}>{item.delegate}</div>
                            <div className='cmmn_tbl_td colOpatyTxtcl' style={{ width: '25%' }}>{item.address}</div>
                            <div className='cmmn_tbl_td' style={{ width: '25%' }}>{item.totalGVT}</div>
                            <div className='cmmn_tbl_td' style={{ width: '20%' }}>{item.totalVotes}</div>
                          </div>
                        )
                      })
                      ) : <div className='cmmn_tbl_noData'>No data Found</div>
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 8 */}
        <section className='dash_govrnc_sct all_cmmn_sct'>
          <div className='dash_govrnc_cont all_cmmn_cont'>
            <div className='dash_govrnc_wrp all_cmmn_wrp'>
              <h4 className='all_cmmn_subhead'>Governance Snapshot</h4>
              <div className='dash_govrnc_row'>
                <div className='dash_govrnc_col'>
                  <h6>24</h6>
                  <p>Total Proposals</p>
                </div>
                <div className='dash_govrnc_col'>
                  <h6 className='colGreenTxtcl'>18</h6>
                  <p>Approved Proposals</p>
                </div>
                <div className='dash_govrnc_col'>
                  <h6 className='colRedTxtcl'>6</h6>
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

        {/* section 9 */}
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
    </div>
  )
}

export default Dashboard