import React, { useState } from 'react'
import './landing.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link, useNavigate } from 'react-router-dom'
import { livePlanCard, overviewCard } from './data'
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import FundingRound from '../PopUps/FundingRound';
import Skeleton from '@mui/material/Skeleton';
import { useFundingData } from "../Funding/FundingData";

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

const Landing = () => {

  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const navigate = useNavigate();

  const nav_page = async(link) => {
      navigate(link);
  }

  const {data,loading} = useFundingData();

  return (
    <div className='common_page_main'>
      <Header />
      <div className='common_page_cntWrp'>

        {/* section 1  */}
        <section className='lnd_hro_sct lnd_cmmn_sct'>
          <div className='lnd_hro_cont lnd_cmmn_cont'>
            <div className='lnd_hro_wrp lnd_cmmn_wrp'>
              <div className='lnd_hro_cnt_main'>
                <ImageComponent imgClass="lnd_logo_img" imgPic={'lnd_logo_img.webp'} alt="getStrt_optLst_img" />
                <h1>Decentralized Crowdfunding for Next-Gen Projects</h1>
                <p>A DAO-governed platform for sophisticated investors seeking curated exposure to early-stage projects through transparent, on-chain funding mechanisms</p>

                <ul className='lnd_list_wrp'>
                  <li onClick={() => nav_page('projects')}>
                    <h6>Explore Funded Projects</h6>
                    <span className='lnd_list_img'>
                      <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="getStrt_optLst_img" />
                    </span>
                  </li>
                  <li onClick={() => nav_page('dashboard')}>
                    <h6>View Platform Dashboard</h6>
                    <span className='lnd_list_img'>
                      <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="getStrt_optLst_img" />
                    </span>
                  </li>
                </ul>

                <button className='lnd_hero_btn'>
                  {/* <Link onClick={handleOpen} >Participate in Initial Funding Round</Link> */}
                  <Link to="/funding" >Participate in Initial Funding Round</Link>
                  <ImageComponent imgClass="" imgPic={'arrow_img2.webp'} alt="getStrt_optLst_img" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* section 2 */}
        <section className='lnd_overvw_sct lnd_cmmn_sct'>
          <div className='lnd_overvw_cont lnd_cmmn_cont'>
            <div className='lnd_overvw_wrp lnd_cmmn_wrp'>
              <h4 className='lnd_cmmn_head'>Platform Overview</h4>
              <div className='lnd_overvw_row'>
                {
                  overviewCard.map((item, index) => {
                    return (
                      <div key={index} className='lnd_overvw_col'>
                        <div className='lnd_ovrvw_img'>
                          <ImageComponent imgClass="" imgPic={item.img} alt="getStrt_optLst_img" />
                        </div>
                        <h5>{item.heading}</h5>
                        <p>{item.description}</p>
                      </div>
                    )
                  })
                }
              </div>
            </div>
          </div>
        </section>

        {/* section 3 */}
        <section className='lnd_economy_sct lnd_cmmn_sct'>
          <div className='lnd_economy_cont lnd_cmmn_cont'>
            <div className='lnd_economy_wrp lnd_cmmn_wrp'>
              <h4 className='lnd_cmmn_head'>Built on Frax Finance Ecosystem</h4>
              <p className='lnd_cmmn_para'>
              This Crowdfunding Platform is built on top of the Frax Finance ecosystem, 
              leveraging its stablecoin, yield and liquidity infrastructure
              </p>

              <div className='lnd_economy_row'>
                <div className='lnd_economy_col'>
                  <ImageComponent imgClass="lnd_ecnmy_colImg" imgPic={'lnd_ecnmy_colImg1.webp'} alt="lnd_ecnmy_colImg" />
                  <h5>$440M</h5>
                  <p>Frax Finance TVL</p>
                </div>
                <div className='lnd_economy_col'>
                  <ImageComponent imgClass="lnd_ecnmy_colImg" imgPic={'lnd_ecnmy_colImg2.webp'} alt="lnd_ecnmy_colImg" />
                  <h5>$11M</h5>
                  <p>Annualized Protocol Fees</p>
                </div>
                <div className='lnd_economy_col'>
                  <ImageComponent imgClass="lnd_ecnmy_colImg" imgPic={'lnd_ecnmy_colImg3.webp'} alt="lnd_ecnmy_colImg" />
                  <h5>$125M</h5>
                  <p>frxUSD Circulating Supply</p>
                </div>
              </div>

              <div className='lnd_deplyd_wrp'>
                <div className='lnd_deplyd_head'>
                  <span> <ImageComponent imgClass="lnd_deplyd_img" imgPic={'lnd_deplyd_img.webp'} alt="lnd_deplyd_img" /> Fraxtal L1</span>
                  <h5>Deployed on Fraxtal Blockchain Network</h5>
                </div>
                <p className='lnd_deplyd_para'>Fraxtal provides low-cost, high-throughput settlement optimized for on-chain funding and governance. A modular rollup network built by Frax Finance.</p>
              </div>
            </div>
          </div>
        </section>

        {/* section 4 */}
        <section className='lnd_livePlft_sct lnd_cmmn_sct'>
          <div className='lnd_livePlft_cont lnd_cmmn_cont'>
            <div className='lnd_livePlft_wrp lnd_cmmn_wrp'>
              <h4 className='lnd_cmmn_head'>Live Platform Metrics</h4>
              {/* <div className='lnd_livePlft_row'>
                {
                  livePlanCard.map((item, index) => {
                    return (
                      <div key={index} className={`lnd_livePlft_col`}>
                        <h5 className={`${index == 1 ? 'colGreenTxtcl' : ''}`} >{item.value}</h5>
                        <p>{item.description}</p>
                        {
                          (index === 1 || index === 3) ? (
                            <span className='lnd_livePlft_dots'>
                              <span></span>
                            </span>
                          ) : null
                        }
                      </div>
                    )
                  })
                }
              </div> */}

              <div class="lnd_livePlft_row">
                <div class="lnd_livePlft_col">
                  {/* <h5 class="">$4.2M</h5> */}
                  {loading ? <Skeleton /> : <h5>${data.totalRaised.toLocaleString('de-DE')}</h5> }
                  <p>Capital Raised for Platform</p>
                </div>
                <div class="lnd_livePlft_col">
                  {/* <h5 class="colGreenTxtcl">84%</h5> */}
                   {loading ? <Skeleton /> : <h5 class="colGreenTxtcl">{data.soft_raised_percent}%</h5> }
                  <p>Soft Cap reached</p>
                  <span class="lnd_livePlft_dots"><span>
                    </span></span>
                </div>
                <div class="lnd_livePlft_col">
                  {/* <h5 class="">1,247</h5> */}
                  {loading ? <Skeleton /> : <h5 class="">{data.investorCount}</h5> }
                  <p>Participating Wallets</p>
                </div>
                <div class="lnd_livePlft_col">
                  <h5 class="">Funding</h5><p>Platform Status</p>
                  <span class="lnd_livePlft_dots"><span>
                    </span>
                    </span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* section 5 */}
        <section className='lnd_map_sct lnd_cmmn_sct'>
          <div className='lnd_map_cont lnd_cmmn_cont'>
            <div className='lnd_map_wrp lnd_cmmn_wrp'>
              {/* <ImageComponent imgClass="lnd_map_img" imgPic={'lnd_map_img.webp'} alt="lnd_map_img" /> */}
              <ImageComponent imgClass="lnd_map_img1" imgPic={'lnd_map_img1.webp'} alt="lnd_map_img" />
              <ImageComponent imgClass="lnd_map_img2" imgPic={'lnd_map_img2.webp'} alt="lnd_map_img" />
              <div className='lnd_map_cnt'>
                <h6>Designed for Sophisticated Investors</h6>
                <p className='lnd_cmmn_para'>
                  Built for professional and sophisticated investors who want curated exposure to early-stage projects 
                  through a DAO-governed platform with transparent on-chain mechanisms
                </p>
                <button className='lnd_map_btn'>
                  <Link to="/funding">Participate Now</Link>
                  <ImageComponent imgClass="arrow_img2" imgPic={'arrow_img2.webp'} alt="arrow_img2" />
                </button>
              </div>
            </div>
          </div>
        </section>

      </div>
      <Footer />

      {/* modal Funding Round Ends In */}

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

export default Landing