import React, { useEffect, useState } from 'react'
import './projectDetail.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { TiArrowBack } from "react-icons/ti"
import Skeleton from '@mui/material/Skeleton'
import { ethers } from "ethers"

import { getMethod, postMethod } from "../../core/service/common.api"
import apiService from "../../core/service/detail"

// const RPC = "https://rpc.testnet.frax.com"

const RPC = "https://rpc.frax.com"

const FUNDING_POOL_ABI = [

"function totalRaised() view returns(uint256)",
"function investorCount() view returns(uint256)",
"function softCap() view returns(uint256)",
"function hardCap() view returns(uint256)",
"function projectSafe() view returns(address)",
"function platformTreasury() view returns(address)",
"function fundingStart() view returns(uint256)",
"function fundingEnd() view returns(uint256)",
"function status() view returns(uint8)"

]

const ProjectDetail = () => {

  const navigation = useNavigate()
  const { poolAddress } = useParams()

  const [project,setProject] = useState(null)
  const [funding,setFunding] = useState(null)
  const [loading,setLoading] = useState(true)

  const provider = new ethers.JsonRpcProvider(RPC)

  const handleGoBack = () => {
    navigation(-1)
  }

  /* ---------------- LOAD PROJECT FROM DB ---------------- */

  const loadProject = async ()=>{

    try{

      let payload = {
        "fundingAddress": poolAddress
      }
      const res = await postMethod({
        apiUrl:`${apiService.project_detail}`,
        payload: payload
      })

      if(res.status){

        setProject(res.data)

      }

    }catch(err){
      console.error(err)
    }

  }

  /* ---------------- LOAD BLOCKCHAIN DATA ---------------- */

  const loadFunding = async()=>{

    try{

      const pool = new ethers.Contract(
        poolAddress,
        FUNDING_POOL_ABI,
        provider
      )

      const totalRaised = await pool.totalRaised()
      const investors = await pool.investorCount()

      const treasury = await pool.platformTreasury()
      const safe = await pool.projectSafe()

      setFunding({

        totalRaised:Number(ethers.formatUnits(totalRaised,18)),
        investors:Number(investors),
        treasury,
        safe

      })

    }catch(err){

      console.log("Funding read error",err)

    }

  }

  useEffect(()=>{

    const init = async()=>{

      setLoading(true)

      await loadProject()
      await loadFunding()

      setLoading(false)

    }

    init()

  },[poolAddress])

  if(loading){

    return(
      <div className='common_page_main'>
        <Header/>
        <div style={{padding:"40px"}}>
          <Skeleton height={60}/>
          <Skeleton height={200}/>
          <Skeleton height={200}/>
        </div>
        <Footer/>
      </div>
    )

  }

  if(!project) return null

  const details = project.details || {}
  const milestones = details.milestones || []

  const completed = milestones.filter(
    m=>m.status?.toLowerCase()==="completed"
  ).length

  const progress =
    milestones.length === 0
    ? 0
    : (completed / milestones.length) * 100

  return (

<div className='common_page_main'>

<Header/>

<div className='common_page_cntWrp all_page_cntWrp pjct_pageWrp'>

{/* BACK */}

<section className='back_sct all_cmmn_sct'>
<div className='back_cont all_cmmn_cont'>
<div className='back_wrp all_cmmn_wrp all_head_wrp'>

<div className='cmmn_top_backBtn' onClick={handleGoBack}>
<span><TiArrowBack/></span>
Back to projects
</div>

</div>
</div>
</section>

{/* HEADER */}

<section className='pjctDtl_head_sct all_cmmn_sct'>
<div className='pjctDtl_head_cont all_cmmn_cont'>
<div className='pjctDtl_head_wrp all_cmmn_wrp all_head_wrp'>

<div>

<h1 className='all_cmmn_head'>
{project.projectName}
</h1>

<p className='all_cmmn_para'>
{project.description}
</p>

<div className='pjctDtl_btmCrd_bdgwrp'>

<span className='pjctDtl_btmCrd_bdg'>
{project.status}
</span>

<span className='pjct_btmCrd_bdg'>
{project.category}
</span>

<span className='pjct_btmCrd_bdg'>
{project.stage}
</span>

</div>

</div>

<div className='pjctDtl_btnwrp'>

<button
className='pjctDtl_btn_btn1'
onClick={()=>navigation(`/project-live/${poolAddress}`)}
>

View Live Funding Round

<ImageComponent imgPic={'arrow_img2.webp'} />

</button>



<button className='pjctDtl_btn_btn2' onClick={() => window.open(details.website, "_blank")}>

website

{/* <a href={details.website} target="_blank" rel="noreferrer"> */}
<ImageComponent imgPic={'arrow_img1.webp'} />
{/* </a> */}


</button>

</div>

</div>
</div>
</section>

{/* OVERVIEW */}

<section className='pjctDtl_ovrRsmg_sct all_cmmn_sct'>
<div className='pjctDtl_ovrRsmg_cont all_cmmn_cont'>
<div className='pjctDtl_ovrRsmg_wrp all_cmmn_wrp'>
<div className='pjctDtl_ovrRsmg_row'>

<div className='pjctDtl_ovr_lft'>

<h6 className='pjctDtl_sub_head'>Overview</h6>

<p>{details.overview}</p>

<div className='pjctDtl_ovr_lftLnk'>

<a href={details.documentation} target="_blank">
<ImageComponent imgPic={'documentaion_img.webp'} />
Documentation
</a>

<a href={details.github} target="_blank">
<ImageComponent imgPic={'git_img.webp'} />
Github
</a>

<a href={details.twitter} target="_blank">
<ImageComponent imgPic={'twitter_img.webp'} />
Twitter
</a>

</div>

</div>

<div className='pjctDtl_rsk_lft'>

<h6 className='pjctDtl_sub_head'>Risk Assessment</h6>

<h5>
<ImageComponent imgPic={'alertSerch_img.webp'} />
{details.riskLevel}
</h5>

<p>{details.riskDescription}</p>

<p className='pjctDtl_rsk_parLiItl'>
This risk classification is based on project stage, market conditions, and technology maturity.
</p>

</div>

</div>
</div>
</div>
</section>

{/* FUNDING TERMS */}

<section className='pjctDtl_tmsDao_sct all_cmmn_sct'>
<div className='pjctDtl_tmsDao_cont all_cmmn_cont'>
<div className='pjctDtl_tmsDao_wrp all_cmmn_wrp'>

<div className='pjctDtl_tmsDao_row'>

<div className='pjctDtl_tmsDao_lftCl'>

<h6 className='pjctDtl_sub_head'>
Funding Terms with the DAO
</h6>

<div className='pjctDtl_tmsDao_lftrow'>

<div className='pjctDtl_tmsDao_lftCol'>
<h6>${project.amount}</h6>
<p>Amount Funded</p>
</div>

<div className='pjctDtl_tmsDao_lftCol'>
<h6>
{new Date(project.createdAt).toLocaleDateString()}
</h6>
<p>Funding Date</p>
</div>

</div>

<p>Project Safe Address</p>

<a
href={`https://fraxscan.com/address/${details.projectSafe}`}
target="_blank"
>

{details.projectSafe}

<ImageComponent imgPic={'arrow_img1.webp'} />

</a>

</div>

{/* DEAL STRUCTURE */}

<div className='pjctDtl_tmsDao_rgtCl'>

<h6 className='pjctDtl_sub_head'>
Deal Structure
</h6>

<div className='pjctDtl_tmsDao_rgtRow'>

<div className='pjctDtl_tmsDao_rgtCol'>
<label>Type</label>
<h6>{details.dealStructure?.type}</h6>
</div>

<div className='pjctDtl_tmsDao_rgtCol'>
<label>Token Allocation</label>
<h6>{details.dealStructure?.tokenAllocation}</h6>
</div>

<div className='pjctDtl_tmsDao_rgtCol'>
<label>Vesting Terms</label>
<h6>{details.dealStructure?.vestingTerms}</h6>
</div>

<div className='pjctDtl_tmsDao_rgtCol'>
<label>Revenue Share</label>
<h6>{details.dealStructure?.revenueShare}</h6>
</div>

<div className='pjctDtl_tmsDao_rgtCol'>
<label>Platform Fee</label>
<h6 className='colyellowTxtcl'>
1% of total frxUSD raised
</h6>
</div>

<div className='pjctDtl_tmsDao_rgtCol'>
<label>Trading Fee Share</label>
<h6 className='colyellowTxtcl'>
20% of project token/frxUSD pool trading fees
</h6>
</div>

</div>

</div>

</div>

</div>
</div>
</section>

<section className='pjctDtl_hsty_sct all_cmmn_sct'>
  <div className='pjctDtl_hsty_cont all_cmmn_cont'>
    <div className='pjctDtl_hsty_wrp all_cmmn_wrp'>
      <div className='pjctDtl_hsty_row'>
        <div className='pjctDtl_hsty_col pjctDtl_hsty_govr_col'>
          <h6 className='pjctDtl_sub_head'>Governance & History</h6>
          <div className='pjctDtl_hsty_tpWrp'>
            <h6>Approval Proposal</h6>
            <Link>#{project.proposalId} <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" /></Link>
          </div>
          <div className='pjctDtl_hsty_btmRow'>
            <div className='pjctDtl_hsty_btmCol pjctDtl_hsty_Colsm'>
              <h6>Quorum</h6>
              <h5>{project.quorumPercentage || 0}%</h5>
            </div>
            <div className='pjctDtl_hsty_btmCol pjctDtl_hsty_Colsm'>
              <h6>Majority</h6>
              <h5>{ project.votesFor + project.votesAgainst > 0 ? ((project.votesFor / (project.votesFor + project.votesAgainst)) * 100).toFixed(1) : 0}%</h5>
            </div>
            <div className='pjctDtl_hsty_btmCol pjctDtl_hsty_Collg'>
              <h6>Voter Turnout</h6>
              <h5>{ (project.votesFor + project.votesAgainst) > 0 ? project.votesFor + project.votesAgainst : 0}</h5>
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
              <h5>${project.amount}</h5>
            </div>
            <div className='pjctDtl_quck_col'>
              <h6>
                <ImageComponent imgClass="" imgPic={'progress_img.webp'} alt="progress_img" />
                Progress
              </h6>
              <h5>{progress.toFixed(0)}%</h5>
            </div>
            <div className='pjctDtl_quck_col'>
              <h6>
                Funded
              </h6>
              <h5>{new Date(project.createdAt).toLocaleDateString()}</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  </section>

   <section className='pjctDtl_mileStn_sct all_cmmn_sct'>
          <div className='pjctDtl_mileStn_cont all_cmmn_cont'>
            <div className='pjctDtl_mileStn_wrp all_cmmn_wrp'>
              <div className='pjctDtl_mileStn_row'>
                <div className='pjctDtl_mileStn_col pjctDtl_milests_col'>
                  <div className='pjctDtl_milests_wrp'>
                    <div className='pjctDtl_mil_tp'>
                      <h6 className='pjctDtl_sub_head'>Milestones & Status</h6>
                      <p>{completed} of {milestones.length} completed</p>
                    </div>
                    <div className='pjctDtl_mil_line'>
                      <span style={{width:`${progress}%`}}></span>
                    </div>
                    <span className='pjctDtl_mil_perTxt'>{progress.toFixed(0)}% Complete</span>
                  </div>
                  <div className='pjctDtl_mil_row'>
                    {
                      milestones.map((item, index) => {
                        return (
                          <div key={index} className='pjctDtl_mil_col'>
                            <div className='pjctDtl_mil_crdcnt'>
                              <h6>{item.title}</h6>
                              <p> <ImageComponent imgClass="" imgPic={'calendar_img.webp'} alt="calendar_img" /> Target: {item.targetDate}</p>
                            </div>
                            {/* <span
                              className={`pjctDtl_mil_stscnt
                                  ${
                                    item.status.toLocaleLowerCase() == 'completed' ? 'pjctDtl_complBdg' : 
                                    item.status.toLocaleLowerCase() == 'in progress' ? 'pjctDtl_inprogrBdg' : 
                                    item.status.toLocaleLowerCase() == 'pending' ? 'pjctDtl_pendBdg' : ''
                                  }
                              `}>
                              {item.status}
                            </span> */}
                             <span
                              className={`pjctDtl_mil_stscnt pjctDtl_pendBdg`}>
                              {item.status || "Pending"}
                            </span>
                          </div>
                        )
                      })
                    }
                  </div>
                </div>
                <div className='pjctDtl_mileStn_col pjctDtl_onchain_col'>
                  <div className='pjctDtl_onchain_wrp'>

                    <h6 className='pjctDtl_sub_head'>
                    On-Chain Activity
                    </h6>

                    <ul className='pjctDtl_onchain_lst'>

                    <li className='pjctDtl_onchain_lsItm'>

                    <p>Funding Transaction</p>

                    <a
                    href={`https://fraxscan.com/tx/${project.txHash}`}
                    target="_blank"
                    >

                    {project.txHash.slice(0,20)}...

                    <ImageComponent imgPic={'arrow_img1.webp'} />

                    </a>

                    </li>

                    <li className='pjctDtl_onchain_lsItm'>

                    <p>Treasury Address</p>

                    <a
                    href={`https://fraxscan.com/address/${funding?.treasury}`}
                    target="_blank"
                    >

                    {funding?.treasury}

                    <ImageComponent imgPic={'arrow_img1.webp'} />

                    </a>

                    </li>

                    <li className='pjctDtl_onchain_lsItm'>

                    <p>Funding Pool</p>

                    <a
                    href={`https://fraxscan.com/address/${poolAddress}`}
                    target="_blank"
                    >

                    {poolAddress}

                    <ImageComponent imgPic={'arrow_img1.webp'} />

                    </a>

                    </li>

                    </ul>

                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>

{/* MILESTONES */}

{/* <section className='pjctDtl_mileStn_sct all_cmmn_sct'>

<div className='pjctDtl_mil_tp'>
<h6 className='pjctDtl_sub_head'>Milestones & Status</h6>
<p>{completed} of {milestones.length} completed</p>
</div>

<div className='pjctDtl_mil_line'>
<span style={{width:`${progress}%`}}></span>
</div>

<span className='pjctDtl_mil_perTxt'>
{progress.toFixed(0)}% Complete
</span>

<div className='pjctDtl_mil_row'>

{milestones.map((item,index)=>{

const status = item.status?.toLowerCase()

return(

<div key={index} className='pjctDtl_mil_col'>

<div className='pjctDtl_mil_crdcnt'>
<h6>{item.title}</h6>

<p>
<ImageComponent imgPic={'calendar_img.webp'} />
Target: {item.targetDate}
</p>

</div>

<span
className={`pjctDtl_mil_stscnt
${status==="completed" ? "pjctDtl_complBdg" :
status==="in progress" ? "pjctDtl_inprogrBdg" :
"pjctDtl_pendBdg"}
`}
>

{item.status || "Pending"}

</span>

</div>

)

})}

</div>

</section> */}

</div>

<Footer/>

</div>

  )

}

export default ProjectDetail