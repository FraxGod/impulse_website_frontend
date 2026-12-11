import React, { useState } from 'react'
import './projects.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link, useNavigate } from 'react-router-dom'
import Select from 'react-select';
import { CgSearch } from "react-icons/cg";

const sectorFilter = [
  { value: 'Defi', label: 'Defi' },
  { value: 'Infrastructure', label: 'Infrastructure' },
  { value: 'RWA', label: 'RWA' },
  { value: 'AI / ML', label: 'AI / ML' },
  { value: 'NFT / Gaming', label: 'NFT / Gaming' },
  { value: 'DAO Tooling', label: 'DAO Tooling' },
]

const stageFilter = [
  { value: 'Idea', label: 'Idea' },
  { value: 'MVP', label: 'MVP' },
  { value: 'Growth', label: 'Growth' },
]

const statusFilter = [
  { value: 'Active', label: 'Active' },
  { value: 'Rising', label: 'Rising' },
  { value: 'Completed', label: 'Completed' },
  { value: 'Exited', label: 'Exited' },
  { value: 'Distressed', label: 'Distressed' },
]

const sortByFilter = [
  { value: 'Funding Date', label: 'Funding Date' },
  { value: 'Amount Funded', label: 'Amount Funded' },
]

const cardDetail = [
  {
    id: 1,
    heading: `DeFi Yield Aggregator`,
    description: `Next-generation yield optimization protocol`,
    status: `Rising`,
    sector: `Defi`,
    stages: `MVP`,
    fundAmount: `$250,000`,
    date: `2025-11-15`,
    uploadDate: `2025-12-01`,
  },
  {
    id: 2,
    heading: `RWA Tokenization Platform`,
    description: `Real-world asset tokenization infrastructure`,
    status: `Active`,
    sector: `RWA`,
    stages: `MVP`,
    fundAmount: `$400,000`,
    date: `2025-10-28`,
    uploadDate: `2025-11-28`,
  },
  {
    id: 3,
    heading: `AI Infrastructure Protocol`,
    description: `Decentralized AI computation network`,
    status: `Active`,
    sector: `AI`,
    stages: `Growth  `,
    fundAmount: `$350,000`,
    date: `2025-10-10`,
    uploadDate: `2025-11-25`,
  },
  {
    id: 4,
    heading: `Cross-Chain Bridge`,
    description: `Secure cross-chain asset transfer protocol`,
    status: `Active`,
    sector: `Infrastructure`,
    stages: `MVP`,
    fundAmount: `$300,000`,
    date: `2025-09-20`,
    uploadDate: `2025-11-22`,
  },
  {
    id: 5,
    heading: `DAO Tooling Suite`,
    description: `Comprehensive governance and treasury tools`,
    status: `Active`,
    sector: `Tooling`,
    stages: `Idea`,
    fundAmount: `$200,000`,
    date: `2025-09-05`,
    uploadDate: `2025-11-20`,
  },
  {
    id: 6,
    heading: `On-Chain Gaming Platform`,
    description: `Fully on-chain gaming ecosystem`,
    status: `Active`,
    sector: `Gaming`,
    stages: `Idea`,
    fundAmount: `$180,000`,
    date: `2025-08-15`,
    uploadDate: `2025-11-18`,
  },
  {
    id: 7,
    heading: `Liquidity Management Protocol`,
    description: `Advanced liquidity optimization for AMMs`,
    status: `Completed`,
    sector: `Defi`,
    stages: `MVP`,
    fundAmount: `$220,000`,
    date: `2025-07-20`,
    uploadDate: `2025-11-15`,
  },
  {
    id: 8,
    heading: `Decentralized Identity`,
    description: `Privacy-preserving identity verification`,
    status: `Active`,
    sector: `Infrastructure`,
    stages: `Idea`,
    fundAmount: `$200,000`,
    date: `2025-07-01`,
    uploadDate: `2025-11-10`,
  },
]

const Projects = () => {

  const [showFilter, setShowFilter] = useState(true)
  const navigate = useNavigate()
  return (
    <div className='common_page_main'>
      <Header />
      <div className='common_page_cntWrp all_page_cntWrp pjct_pageWrp'>

        {/* section 1  */}
        <section className='pjct_head_sct all_cmmn_sct'>
          <div className='pjct_head_cont all_cmmn_cont'>
            <div className='pjct_head_wrp all_cmmn_wrp all_head_wrp'>
              <h1 className='all_cmmn_head'>Funded Projects</h1>
              <p className='all_cmmn_para'>
                Transparent view of all projects funded by the DAO with detailed information and performance tracking
              </p>
            </div>
          </div>
        </section>

        {/* section 2 */}
        <section className='pjct_vlue_sct all_cmmn_sct'>
          <div className='pjct_vlue_cont all_cmmn_cont'>
            <div className='pjct_vlue_wrp all_cmmn_wrp'>
              <div className='pjct_vlue_row'>
                <div className='pjct_vlue_col'>
                  <h6>8</h6>
                  <p>Total Projects</p>
                </div>
                <div className='pjct_vlue_col'>
                  <h6>$2.10M</h6>
                  <p>Total Deployed</p>
                </div>
                <div className='pjct_vlue_col'>
                  <h6 className='colGreenTxtcl'>06</h6>
                  <p>Active Projects</p>
                </div>
                <div className='pjct_vlue_col'>
                  <h6>1</h6>
                  <p>Live Funding Rounds</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 3 */}
        <section className='pjct_srcjh_sct all_cmmn_sct'>
          <div className='pjct_srcjh_cont all_cmmn_cont'>
            <div className='pjct_srcjh_wrp all_cmmn_wrp'>

              <div className='pjct_tabcnt_ser'>
                <span><CgSearch /></span>
                <input type='text' placeholder='Search by name' className='serch_input' />
              </div>


              <div className={`pjct_tabcnt_seletWrp`}>
                <div className={`${showFilter ? 'pjct_tabcnt_seletActve' : 'pjct_tabcnt_seletUnAct'} pjct_tabcnt_seletMain`}>
                  <div className='pjct_tabcnt_slt pjct_tabcnt_sltSts'>
                  <label>Sector</label>
                  <Select
                    className="lnd_frmSlect"
                    placeholder={"All Sectors"}
                    options={sectorFilter}
                  />
                </div>
                <div className='pjct_tabcnt_slt pjct_tabcnt_sltTyp pjct_tabcnt_stgeTyp'>
                  <label>Stage</label>
                  <Select
                    className="lnd_frmSlect"
                    placeholder={"All Stages"}
                    options={stageFilter}
                  />
                </div>
                <div className='pjct_tabcnt_slt pjct_tabcnt_sltTyp pjct_tabcnt_ststsTyp'>
                  <label>Status</label>
                  <Select
                    className="lnd_frmSlect"
                    placeholder={"All Status"}
                    options={statusFilter}
                  />
                </div>
                <div className='pjct_tabcnt_slt pjct_tabcnt_sltTyp'>
                  <label>Short by</label>
                  <Select
                    className="lnd_frmSlect"
                    placeholder={"Funding Date"}
                    options={sortByFilter}
                  />
                </div>
                </div>
                
                <div className={`filter_img2 ${showFilter ? 'filter_Show' : 'filter_notShow'}`} onClick={() => {setShowFilter(!showFilter)}}>
                  {
                    showFilter ? <ImageComponent imgClass="" imgPic={'filter_img2.webp'} alt="filter_img2" /> : 
                    <ImageComponent imgClass="" imgPic={'filter_img.webp'} alt="filter_img" />
                  }
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 4 */}
        <section className='pjct_btmCrd_sct all_cmmn_sct'>
          <div className='pjct_btmCrd_cont all_cmmn_cont'>
            <div className='pjct_btmCrd_wrp all_cmmn_wrp'>
              <div className='pjct_btmCrd_row'>

                {loading ? (

                  Array.from({ length: 6 }).map((_, index) => (

                    <div key={index} className='pjct_btmCrd_crd'>
                      <Skeleton variant="rectangular" height={200} />
                    </div>

                  ))

                ) : (

                  filteredProjects.map((item, index) => {

                    const fundedAmount = item.live?.totalRaised || item.amount || 0

                    const fundingStart = new Date(item.details?.fundingStart).getTime()
                    const fundingEnd = new Date(item.details?.fundingEnd).getTime()
                    const now = Date.now()

                    const isLiveFunding =
                      fundingStart &&
                      fundingEnd &&
                      now >= fundingStart &&
                      now <= fundingEnd

                    return (

                      <div key={index} className='pjct_btmCrd_crd'>

                        <div
                          onClick={() => navigate(`/project-detail/${item._id}`)}
                          className='pjct_btmCrd_crdIns'
                        >

                          <h6>{item.projectName}</h6>

                          <p>{item.description}</p>

                          <div className='pjct_btmCrd_bdgwrp'>

                            <span
                              className={`pjct_btmCrd_bdg 
                              ${item.status?.toLowerCase() === 'rising' ? 'bdeRtngTxtcl' :
                                item.status?.toLowerCase() === 'active' ? 'bdeActvTxtcl' :
                                  item.status?.toLowerCase() === 'completed' ? 'bdeCmplTxtcl' :
                                    item.status?.toLowerCase() === 'exited' ? 'bdeExtdTxtcl' :
                                      item.status?.toLowerCase() === 'distressed' ? 'bdeDistTxtcl' : ''
                                }`}
                            >

                              {item.status}

                            </span>

                            <span className='pjct_btmCrd_bdg'>
                              {item.category}
                            </span>

                            <span className='pjct_btmCrd_bdg'>
                              {item.stage}
                            </span>

                          </div>

                          <ul className='pjct_btmCrd_dteWrp'>

                            <li className='pjct_btmCrd_dteItm'>
                              <p>
                                <ImageComponent imgPic={'circle_dollar_Img.webp'} alt="circle_dollar_Img" />
                                Funded
                              </p>
                              <h6>${fundedAmount}</h6>
                            </li>

                            <li className='pjct_btmCrd_dteItm'>
                              <p>
                                <ImageComponent imgPic={'dateIcn_img.webp'} alt="dateIcn_img" />
                                Date
                              </p>
                              <h6>
                                {new Date(item.createdAt).toLocaleDateString()}
                              </h6>
                            </li>

                            <li className='pjct_btmCrd_dteItm'>
                              <p>
                                <ImageComponent imgPic={'change_icon.webp'} alt="change_icon" />
                                Updated
                              </p>
                              <h6>
                                {new Date(item.updatedAt).toLocaleDateString()}
                              </h6>
                            </li>

                          </ul>

                        </div>

                        {isLiveFunding && (

                          <button className='pjct_btmCrd_btm'>

                            <Link to={`/project-live/${item._id}`}>

                              Live Funding

                              <ImageComponent
                                imgPic={'arrow_img2.webp'}
                                alt="arrow_img2"
                              />

                            </Link>

                          </button>

                        )}

                      </div>

                    )

                  })

                )}

              </div>
            </div>
          </div>
        </section>
        

      </div>
      <Footer />
    </div>
  )
}

export default Projects