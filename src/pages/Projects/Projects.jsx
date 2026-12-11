import React, { useState, useEffect } from 'react'
import './projects.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link, useNavigate } from 'react-router-dom'
import Select from 'react-select'
import { CgSearch } from "react-icons/cg"
import Skeleton from '@mui/material/Skeleton'
import { ethers } from "ethers"

import { getMethod } from "../../core/service/common.api"
import apiService from "../../core/service/detail"
import { FUNDING_POOL_ABI } from "../../Contracts/fundingPool"

const sectorFilter = [
//   { value: 'Defi', label: 'Defi' },
//   { value: 'Infrastructure', label: 'Infrastructure' },
//   { value: 'Real World Asset', label: 'RWA' },
//   { value: 'AI / ML', label: 'AI / ML' },
//   { value: 'NFT / Gaming', label: 'NFT / Gaming' },
//   { value: 'DAO Tooling', label: 'DAO Tooling' },

 { value: "Defi Protocol", label: "Defi Protocol" },
  { value: "Infrastructure", label: "Infrastructure" },
  { value: "NFT / Gaming", label: "NFT / Gaming" },
  { value: "DAO Tooling", label: "DAO Tooling" },
  { value: "AI / ML", label: "AI / ML" },
  { value: "Real World Asset", label: "Real World Asset" }
]

const stageFilter = [
  { value: 'Idea', label: 'Idea' },
  { value: 'MVP', label: 'MVP' },
  { value: 'Growth', label: 'Growth' },
]

const statusFilter = [
  { value: 'Active', label: 'Active' },
  { value: 'Completed', label: 'Completed' },
  { value: 'Exited', label: 'Exited' },
  { value: 'Distressed', label: 'Distressed' },
]

const sortByFilter = [
  { value: 'Funding Date', label: 'Funding Date' },
  { value: 'Amount Funded', label: 'Amount Funded' },
]

// const RPC = "https://rpc.testnet.frax.com"

const RPC = "https://rpc.frax.com"

const Projects = () => {

  const navigate = useNavigate()

  const [projects,setProjects] = useState([])
  const [loading,setLoading] = useState(true)

  const [showFilter,setShowFilter] = useState(true)

  const [search,setSearch] = useState("")
  const [sector,setSector] = useState(null)
  const [stage,setStage] = useState(null)
  const [status,setStatus] = useState(null)
  const [sort,setSort] = useState(null)

  const provider = new ethers.JsonRpcProvider(RPC)

  /* ---------------- LOAD PROJECTS ---------------- */

  const loadProjects = async () => {

    try{

      setLoading(true)

      const res = await getMethod({
        apiUrl: apiService.projects
      })

      if(!res?.status){
        setProjects([])
        setLoading(false)
        return
      }

      const list = res.data || []

      console.log("project list",list)

      const enriched = await Promise.all(

        list.map(async(p)=>{

          const poolAddress = p.details?.fundingPoolAddress

          console.log("poolAddress",poolAddress)

          if(!poolAddress) return p

          try{

            const pool = new ethers.Contract(
              poolAddress,
              FUNDING_POOL_ABI,
              provider
            )

            const totalRaised = await pool.totalRaised()
            const investors = await pool.investorCount()

            return {

              ...p,

              live:{
                totalRaised:Number(ethers.formatUnits(totalRaised,18)),
                investors:Number(investors)
              }

            }

          }catch(err){
            return p
          }

        })

      )
      console.log("enriched",enriched)
      setProjects(enriched)

    }catch(err){
      console.error(err)
    }

    setLoading(false)

  }

  useEffect(()=>{
    loadProjects()
  },[])

  /* ---------------- FILTER LOGIC ---------------- */

  const filteredProjects = projects.filter(p => {

    const name = p.projectName || ""

    if(search && !name.toLowerCase().includes(search.toLowerCase()))
      return false

    if(sector && p.category !== sector.value)
      return false

    if(stage && p.stage !== stage.value)
      return false

    if(status && p.status !== status.value)
      return false

    return true

  })

  /* ---------------- SORT ---------------- */

  if(sort?.value === "Amount Funded"){

    filteredProjects.sort((a,b)=>
      (b.live?.totalRaised || b.amount) - (a.live?.totalRaised || a.amount)
    )

  }

  if(sort?.value === "Funding Date"){

    filteredProjects.sort((a,b)=>
      new Date(b.createdAt) - new Date(a.createdAt)
    )

  }

  /* ---------------- LIVE FUNDING ---------------- */

  const isLiveFunding = (project) => {

    const now = Date.now()

    const start = new Date(project.details?.fundingStart).getTime()
    const end = new Date(project.details?.fundingEnd).getTime()

    return start && end && now >= start && now <= end
  }

  /* ---------------- STATS ---------------- */

  const totalFunded = filteredProjects.reduce(
    (sum,p)=>sum+(p.live?.totalRaised || p.amount || 0),0
  )

  const activeProjects = filteredProjects.filter(
    p => p.status === "Active"
  ).length

  const liveFunding = filteredProjects.filter(
    p => isLiveFunding(p)
  ).length

  return (

<div className='common_page_main'>

<Header />

<div className='common_page_cntWrp all_page_cntWrp pjct_pageWrp'>

{/* SECTION 1 */}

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

{/* SECTION 2 */}

<section className='pjct_vlue_sct all_cmmn_sct'>
<div className='pjct_vlue_cont all_cmmn_cont'>
<div className='pjct_vlue_wrp all_cmmn_wrp'>
<div className='pjct_vlue_row'>

<div className='pjct_vlue_col'>
<h6>{filteredProjects.length}</h6>
<p>Total Projects</p>
</div>

<div className='pjct_vlue_col'>
<h6>${totalFunded.toLocaleString()}</h6>
<p>Total Deployed</p>
</div>

<div className='pjct_vlue_col'>
<h6 className='colGreenTxtcl'>{activeProjects}</h6>
<p>Active Projects</p>
</div>

<div className='pjct_vlue_col'>
<h6>{liveFunding}</h6>
<p>Live Funding Rounds</p>
</div>

</div>
</div>
</div>
</section>

{/* SECTION 3 */}

<section className='pjct_srcjh_sct all_cmmn_sct'>
<div className='pjct_srcjh_cont all_cmmn_cont'>
<div className='pjct_srcjh_wrp all_cmmn_wrp'>

<div className='pjct_tabcnt_ser'>
<span><CgSearch /></span>
<input
type='text'
placeholder='Search by name'
className='serch_input'
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>
</div>

<div className={`pjct_tabcnt_seletWrp`}>

<div className={`${showFilter ? 'pjct_tabcnt_seletActve' : 'pjct_tabcnt_seletUnAct'} pjct_tabcnt_seletMain`}>

<div className='pjct_tabcnt_slt'>
<label>Sector</label>
<Select options={sectorFilter} onChange={setSector} />
</div>

<div className='pjct_tabcnt_slt'>
<label>Stage</label>
<Select options={stageFilter} onChange={setStage} />
</div>

{/* <div className='pjct_tabcnt_slt'>
<label>Status</label>
<Select options={statusFilter} onChange={setStatus} />
</div> */}

<div className='pjct_tabcnt_slt'>
<label>Short by</label>
<Select options={sortByFilter} onChange={setSort} />
</div>

</div>

<div
className={`filter_img2 ${showFilter ? 'filter_Show' : 'filter_notShow'}`}
onClick={()=>setShowFilter(!showFilter)}
>
<ImageComponent imgPic={'filter_img2.webp'} />
</div>

</div>

</div>
</div>
</section>

{/* SECTION 4 */}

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

            // const isLiveFunding =
            //   fundingStart &&
            //   fundingEnd &&
            //   now >= fundingStart &&
            //   now <= fundingEnd

            return (

              <div key={index} className='pjct_btmCrd_crd'>

                <div
                    onClick={() => navigate(`/project-detail/${item.details?.fundingPoolAddress}`)}
                    className='pjct_btmCrd_crdIns'
                >

                    <h6>{item.projectName}</h6>

                    <p>{item.description}</p>

                    <div className='pjct_btmCrd_bdgwrp'>

                    <span className='pjct_btmCrd_bdg'>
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
                        <ImageComponent imgPic={'circle_dollar_Img.webp'} />
                        Funded
                        </p>
                        <h6>${fundedAmount}</h6>
                    </li>

                    <li className='pjct_btmCrd_dteItm'>
                        <p>
                        <ImageComponent imgPic={'dateIcn_img.webp'} />
                        Date
                        </p>
                        <h6>{new Date(item.createdAt).toLocaleDateString()}</h6>
                    </li>

                    <li className='pjct_btmCrd_dteItm'>
                        <p>
                        <ImageComponent imgPic={'change_icon.webp'} />
                        Updated
                        </p>
                        <h6>{new Date(item.updatedAt).toLocaleDateString()}</h6>
                    </li>

                    </ul>
{isLiveFunding(item) && (

                    <div className='pjct_btmCrd_btm'>

                    <Link to={`/project-live/${item._id}`}>

                        Live Funding

                        <ImageComponent
                        imgPic={'arrow_img2.webp'}
                        alt="arrow_img2"
                        />

                    </Link>

                    </div>

                )}

                </div>

                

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