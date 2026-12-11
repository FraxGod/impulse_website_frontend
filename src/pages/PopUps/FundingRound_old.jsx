import React from 'react'
import Button from '@mui/material/Button';
import { IoMdClose } from "react-icons/io";
import ImageComponent from '../../components/ImageComponent/ImageComponent';
import { Link } from 'react-router-dom';
import { CgSearch } from "react-icons/cg";

const FundingRound = ({closeStatus}) => {

    const leaderboardData = [
        {
            id: 1,
            name: `@fraxforce.frax`,
            address: `0x1234...5678`,
            delegatedGVT: `485,000`,
            totalPercentage: `12.5%`,
            votingHistory: `98%`,
            delegateStatus: true,
        },
        {
            id: 2,
            name: `@daowhale.frax`,
            address: `0x8765...4321`,
            delegatedGVT: `392,000`,
            totalPercentage: `10.1%`,
            votingHistory: `95%`,
            delegateStatus: false,
        },
        {
            id: 3,
            name: `@goverator.frax`,
            address: `0xabcd...e2356`,
            delegatedGVT: `275,000`,
            totalPercentage: `7.1%`,
            votingHistory: `92%`,
            delegateStatus: true,
        },
        {
            id: 5,
            name: `@cryptovc.frax`,
            address: `0x9999...1111`,
            delegatedGVT: `198,000`,
            totalPercentage: `5.1%`,
            votingHistory: `88%`,
            delegateStatus: true,
        },
        {
            id: 5,
            name: `@protocol.frax`,
            address: `0x2222...3333`,
            delegatedGVT: `156,000`,
            totalPercentage: `4%`,
            votingHistory: `90%`,
            delegateStatus: true,
        },
    ]

  return (
    <div className='cmn_popup_wrp fundRunf_wrp_popup'>
        <div className='cmmn_popup_header fundRund_hdr'>
            <h3>Funding Round Ends In</h3>
            <span className='cmmn_popup_close fundRund_cls' onClick={closeStatus} >
                <IoMdClose />
            </span>
        </div>
        <div className='cmmn_popup_body fundRund_bdy'>
              <ul class="nav nav-pills fundRnd_navtab mb-3" id="pills-tab" role="tablist">
                  <li class="nav-item fundRnd_navItem" role="presentation">
                      <button class="nav-link active fundRnd_navLink" id="pills-Delegate-tab" data-bs-toggle="pill" data-bs-target="#pills-Delegate" type="button" role="tab" aria-controls="pills-Delegate" aria-selected="true">Delegate to Myself</button>
                  </li>
                  <li class="nav-item fundRnd_navItem" role="presentation">
                      <button class="nav-link fundRnd_navLink" id="pills-Leaderboard-tab" data-bs-toggle="pill" data-bs-target="#pills-Leaderboard" type="button" role="tab" aria-controls="pills-Leaderboard" aria-selected="false">Choose from Leaderboard</button>
                  </li>
                  <li class="nav-item fundRnd_navItem" role="presentation">
                      <button class="nav-link fundRnd_navLink" id="pills-Address-tab" data-bs-toggle="pill" data-bs-target="#pills-Address" type="button" role="tab" aria-controls="pills-Address" aria-selected="false">Enter any Address</button>
                  </li>
              </ul>
              <div class="tab-content fundRnd_tabCnt_wrp" id="pills-tabContent">
                  <div class="tab-pane fade show active fundRnd_tabPan_wrp" id="pills-Delegate" role="tabpanel" aria-labelledby="pills-Delegate-tab" tabindex="0">
                    <div className='fundRnd_tabOne_main'>
                        <ImageComponent imgClass={''} imgPic={'fundRnd_tabOne_img.webp'} alt={'fundRnd_tabOne_img'} />
                        <h6>Delegate to Yourself</h6>
                        <p>You will be able to vote directly on all proposals. This is the default option and requires only one transaction.</p>
                        <Link className="fundRnd_tabOne_btn">
                            <span>Delegate to Myself (Glasses)</span>
                            <ImageComponent imgClass={''} imgPic={'arrow_img2.webp'} alt={'arrow_img2'} />
                        </Link>
                    </div>
                  </div>
                  <div class="tab-pane fade fundRnd_tabPan_wrp" id="pills-Leaderboard" role="tabpanel" aria-labelledby="pills-Leaderboard-tab" tabindex="0">
                    <div className='fundRnd_tabTwo_main'>
                          <div className='tabCnt_serch'>
                              <span><CgSearch /></span>
                              <input type='text' placeholder='Search by name or address' className='serch_input' />
                          </div>
                          <div className='tabCnt_tab2_rowResp'>
                              <div className='tabCnt_tab2_row'>
                                  {
                                      leaderboardData.map((item, index) => {
                                          return (
                                              <div className='tabCnt_tab2_col'>
                                                  <div className='tab_tab2_colAddr'>
                                                      <h5><span>#{index + 1}</span> {item.name}</h5>
                                                      <p>{item.address}</p>
                                                  </div>
                                                  <ul className='tab_tab2_colLst'>
                                                      <li className='tab_tab2_colItm'>
                                                          <h6>Delegated GVT</h6>
                                                          <p>{item.delegatedGVT}</p>
                                                      </li>
                                                      <li className='tab_tab2_colItm'>
                                                          <h6>% of Total</h6>
                                                          <p>{item.totalPercentage}</p>
                                                      </li>
                                                      <li className='tab_tab2_colItm'>
                                                          <h6>Voting History</h6>
                                                          <p>{item.votingHistory}</p>
                                                      </li>
                                                  </ul>
                                                  {
                                                      item.delegateStatus ? (
                                                          <button className='tab_tab2_colBtn'>
                                                              Delegate
                                                              <ImageComponent imgClass={''} imgPic={'arrow_img2.webp'} alt={'arrow_img2  '} />
                                                          </button>
                                                      ) :
                                                          (
                                                              <button className='tab_tab2_colBtn'>
                                                                  Delegate to Myself (Glasses)
                                                                  <ImageComponent imgClass={''} imgPic={'arrow_img2.webp'} alt={'arrow_img2  '} />
                                                              </button>
                                                          )
                                                  }
                                              </div>
                                          )
                                      })
                                  }
                              </div>
                          </div>
                    </div>
                  </div>
                  <div class="tab-pane fade fundRnd_tabPan_wrp" id="pills-Address" role="tabpanel" aria-labelledby="pills-Address-tab" tabindex="0">
                    <div className='fundRnd_tabThree_main'>
                        <h6>Enter Delegate Address</h6>
                        <input type='' placeholder='Enter the wallet address here' />
                        <Link className="fundRnd_tabThree_btn">
                            <span>Delegate to Myself (Glasses)</span>
                            <ImageComponent imgClass={''} imgPic={'arrow_img2.webp'} alt={'arrow_img'} />
                        </Link>
                        <p>
                            <ImageComponent imgClass={''} imgPic={'informat_icon.webp'} alt={'informat_icon'} />
                            Make sure you trust the address you're delegating to. You can change your delegation at any time.
                        </p>
                    </div>
                  </div>
              </div>
        </div>
    </div>
  )
}

export default FundingRound