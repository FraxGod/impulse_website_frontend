import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import Select from "react-select";
import { ethers } from "ethers";
import { wagmiConfig } from "../../wagmiConfig";
import { getConnections, getConnectorClient } from "@wagmi/core";
import { decodeEventLog, encodeAbiParameters, parseUnits } from "viem";
import { toast } from "react-toastify";
import { postMethod } from "../../core/service/common.api";
import apiService from "../../core/service/detail";

const GOVERNOR_ADDRESS = "0x5A404a7b8f6B676CE9FE3EFC705F5645966D189c";
const PROJECT_FACTORY = "0x2e669Ee1E4aafE7274ac0179C8D479451BCc424d";

const GOVERNOR_ABI = [
  "function propose(uint8,address,uint256,string,bytes) returns(uint256)"
];

const categoryOptions = [
  { value: "Defi Protocol", label: "Defi Protocol" },
  { value: "Infrastructure", label: "Infrastructure" },
  { value: "NFT / Gaming", label: "NFT / Gaming" },
  { value: "DAO Tooling", label: "DAO Tooling" },
  { value: "AI / ML", label: "AI / ML" },
  { value: "Real World Asset", label: "Real World Asset" }
];

const stageOptions = [
  { value: "Idea", label: "Idea" },
  { value: "MVP", label: "MVP" },
  { value: "Growth", label: "Growth" }
];

const riskOptions = [
  { value: "Low Risk", label: "Low Risk" },
  { value: "Moderate Risk", label: "Moderate Risk" },
  { value: "Early-Stage / Higher Risk", label: "Early-Stage / Higher Risk" }
];

const CreateYourProposal = ({ closeStatus }) => {

  const [loading,setLoading] = useState(false)

  const [projectName,setProjectName] = useState("")
  const [category,setCategory] = useState(null)
  const [stage,setStage] = useState(null)
  const [amount,setAmount] = useState("")
  const [description,setDescription] = useState("")
  const [overview,setOverview] = useState("")

  const [website,setWebsite] = useState("")
  const [github,setGithub] = useState("")
  const [twitter,setTwitter] = useState("")
  const [documentation,setDocumentation] = useState("")

  const [riskLevel,setRiskLevel] = useState(null)
  const [riskDescription,setRiskDescription] = useState("")

  const [dealType,setDealType] = useState("")
  const [tokenAllocation,setTokenAllocation] = useState("")
  const [vestingTerms,setVestingTerms] = useState("")
  const [revenueShare,setRevenueShare] = useState("")
  const [platformFee,setPlatformFee] = useState("")
  const [tradingFeeShare,setTradingFeeShare] = useState("")

  const [projectSafe,setProjectSafe] = useState("")

  const [milestones,setMilestones] = useState([
    {title:"",targetDate:""}
  ])

  const addMilestone = ()=>{
    setMilestones(prev => [...prev,{title:"",targetDate:""}])
  }

  const removeMilestone = (index)=>{
    const updated=[...milestones]
    updated.splice(index,1)
    setMilestones(updated.length ? updated : [{title:"",targetDate:""}])
  }

  const updateMilestone = (index,field,value)=>{
    const updated=[...milestones]
    updated[index]={...updated[index],[field]:value}
    setMilestones(updated)
  }

  const getSigner = async () => {

    const connections = getConnections(wagmiConfig)

    if(!connections.length) throw new Error("Wallet not connected")

    const client = await getConnectorClient(wagmiConfig,{
      connector:connections[0].connector
    })

    const provider = new ethers.BrowserProvider(client.transport)

    return provider.getSigner()
  }

  const handleSubmit = async () => {

    try{

      if(!projectName || !category || !amount){
        toast.error("Required fields missing")
        return
      }

      if(projectSafe && !ethers.isAddress(projectSafe)){
        toast.error("Invalid project safe address")
        return
      }

      setLoading(true)

      const signer = await getSigner()
      const walletAddress = await signer.getAddress()

      const governor = new ethers.Contract(
        GOVERNOR_ADDRESS,
        GOVERNOR_ABI,
        signer
      )

      const projectSafeAddress = projectSafe || walletAddress

      const now = Math.floor(Date.now()/1000)

      const fundingConfig = {
        softCap: parseUnits(amount.toString(),18),
        hardCap: parseUnits(amount.toString(),18),
        perWalletLimit: parseUnits("25",18),
        tokenPerUSD: parseUnits("1",18),
        fundingStart: now,
        fundingEnd: now + (10 * 24 * 60 * 60)
      }

      const encodedData = encodeAbiParameters(
        [
          { type:"string" },
          { type:"string" },
          { type:"address" },
          {
            type:"tuple",
            components:[
              {name:"softCap",type:"uint256"},
              {name:"hardCap",type:"uint256"},
              {name:"perWalletLimit",type:"uint256"},
              {name:"tokenPerUSD",type:"uint256"},
              {name:"fundingStart",type:"uint256"},
              {name:"fundingEnd",type:"uint256"}
            ]
          }
        ],
        [
          projectName,
          category.value,
          projectSafeAddress,
          fundingConfig
        ]
      )

      const tx = await governor.propose(
        0, // FIXED proposal type
        PROJECT_FACTORY,
        0,
        "createProject(string,string,address,(uint256,uint256,uint256,uint256,uint256,uint256))",
        encodedData
      )

      const receipt = await tx.wait()

      let proposalId = null

      const proposalEventAbi=[{
        type:"event",
        name:"ProposalCreated",
        inputs:[
          {indexed:false,name:"id",type:"uint256"},
          {indexed:false,name:"proposalType",type:"uint8"},
          {indexed:false,name:"proposer",type:"address"}
        ]
      }]

      for(const log of receipt.logs){

        try{

          const decoded = decodeEventLog({
            abi:proposalEventAbi,
            data:log.data,
            topics:log.topics
          })

          if(decoded.eventName==="ProposalCreated"){
            proposalId = Number(decoded.args.id)
            break
          }

        }catch{}
      }

      if(!proposalId) throw new Error("Proposal ID not found")

      const payload={
        proposalId,
        proposer:walletAddress,
        proposalType:"Investment",
        title:`${projectName} - $${amount}`,
        description,
        projectName,
        category:category.value,
        stage:stage?.value || "Idea",
        status:"Pending",
        amount:Number(amount),
        txHash:receipt.hash,

        details:{
          projectName,
          description,
          overview,
          category: category.value,
          stage:stage?.value || "Idea",
          amount:Number(amount),

          projectSafe: projectSafeAddress,

          website,
          github,
          twitter,
          documentation,

          riskLevel:riskLevel?.value,
          riskDescription,

          dealStructure:{
            type:dealType,
            tokenAllocation,
            vestingTerms,
            revenueShare,
            platformFee,
            tradingFeeShare
          },

          milestones,

          fundingPoolAddress:null,
          fundingStart:new Date(now*1000).toISOString(),
          fundingEnd:new Date((now+864000)*1000).toISOString()
        }

      }

      const response = await postMethod({
        apiUrl:apiService.proposal_create,
        payload
      })

      if(response.status){
        toast.success("Proposal Created Successfully")
        closeStatus()
      }else{
        toast.error("Backend error")
      }

    }catch(err){
      console.error(err)
      toast.error(err.reason || err.message)
    }finally{
      setLoading(false)
    }

  }

  return(

    <div className='cmmn_form_popWrp'>

<div className='cmmn_form_popHead'>
<div className='cmmn_form_popHeadCnt'>
<h6>Create Your Proposal</h6>
<p>Project Funding Proposal</p>
</div>

<span className='cmmn_popup_close formPopup_cls' onClick={closeStatus}>
<IoMdClose />
</span>

</div>

<form className='cmmn_form_popBody'>

{/* BASIC INFO */}

<div className='cmmn_form_inputRow mt-0'>

<div className='cmmn_form_input'>
<label>Project Name <span>*</span></label>
<input
type="text"
placeholder='Enter project name'
value={projectName}
onChange={(e)=>setProjectName(e.target.value)}
/>
</div>

<div className='cmmn_form_input'>
<label>Short Description <span>*</span></label>
<input
type="text"
placeholder='Enter short description'
value={description}
onChange={(e)=>setDescription(e.target.value)}
/>
</div>

</div>


<div className='cmmn_form_input cmmn_form_inputLg'>
<label>Overview of the project</label>
<textarea
placeholder='Detailed proposal description'
value={overview}
onChange={(e)=>setOverview(e.target.value)}
/>
</div>

<div className='cmmn_form_input cmmn_form_slt'>
<label>Category <span>*</span></label>
<Select
className="cmmn_form_select"
placeholder="Select Category"
options={categoryOptions}
onChange={setCategory}
/>
</div>

<div className='cmmn_form_inputRow'>

<div className='cmmn_form_input cmmn_form_slt'>
<label>Project Stage</label>
<Select
className="cmmn_form_select"
placeholder="Select Stage"
options={stageOptions}
onChange={setStage}
/>
</div>

<div className='cmmn_form_input'>
<label>Funding Amount (frxUSD)</label>
<input
type="number"
placeholder='Enter the amount'
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>
</div>

</div>

<div className='cmmn_form_inputRow'>
<div className='cmmn_form_input'>
<label>Project Treasury / Safe Address <span>*</span></label>
<input
type="text"
placeholder="0x..."
value={projectSafe}
onChange={(e)=>setProjectSafe(e.target.value)}
/>
</div>
</div>


{/* RISK ASSESSMENT */}

<h6 className='form_section_head'>Risk Assessment</h6>

<div className='cmmn_form_inputRow'>

<div className='cmmn_form_input cmmn_form_slt'>
<label>Risk Level</label>
<Select
className="cmmn_form_select"
options={riskOptions}
onChange={setRiskLevel}
/>
</div>

<div className='cmmn_form_input'>
<label>Risk Description</label>
<input
type="text"
placeholder='Example: Smart contract risk'
value={riskDescription}
onChange={(e)=>setRiskDescription(e.target.value)}
/>
</div>

</div>

{/* PROJECT LINKS */}

<div className='cmmn_form_inputRow'>

<div className='cmmn_form_input'>
<label>Website</label>
<input onChange={(e)=>setWebsite(e.target.value)} />
</div>

<div className='cmmn_form_input'>
<label>Github</label>
<input onChange={(e)=>setGithub(e.target.value)} />
</div>

</div>

<div className='cmmn_form_inputRow'>

<div className='cmmn_form_input'>
<label>Twitter</label>
<input onChange={(e)=>setTwitter(e.target.value)} />
</div>

<div className='cmmn_form_input'>
<label>Documentation</label>
<input onChange={(e)=>setDocumentation(e.target.value)} />
</div>

</div>

{/* DEAL STRUCTURE */}

<div className='cmmn_form_inputRow'>

<div className='cmmn_form_input'>
<label>Deal Type</label>
<input onChange={(e)=>setDealType(e.target.value)} />
</div>

<div className='cmmn_form_input'>
<label>Token Allocation</label>
<input onChange={(e)=>setTokenAllocation(e.target.value)} />
</div>

</div>

<div className='cmmn_form_inputRow'>

<div className='cmmn_form_input'>
<label>Vesting Terms</label>
<input onChange={(e)=>setVestingTerms(e.target.value)} />
</div>

<div className='cmmn_form_input'>
<label>Revenue Share</label>
<input onChange={(e)=>setRevenueShare(e.target.value)} />
</div>

</div>

{/* MILESTONES */}

<h6 className='form_section_head'>Milestones</h6>

{milestones.map((m,index)=>(

<div className='cmmn_form_inputRow milestone_row' key={index}>

<div className='cmmn_form_input'>
<label>Milestone</label>
<input
value={m.title}
onChange={(e)=>updateMilestone(index,"title",e.target.value)}
/>
</div>

<div className='cmmn_form_input'>
<label>Target Date</label>
<input
type="date"
value={m.targetDate}
onChange={(e)=>updateMilestone(index,"targetDate",e.target.value)}
/>
</div>

<div className='milestone_remove_btn'>
<button
type='button'
className='remove_btn'
onClick={()=>removeMilestone(index)}
>
Remove
</button>
</div>

</div>

))}

<div className="addMilestone_wrapper">

<button
type='button'
className='addMilestone_btn'
onClick={addMilestone}
>

+ Add Milestone

</button>

</div>

{/* SUBMIT */}

<div className='cmmn_form_SubmiWrp'>

<button
type='button'
className='submit_btn'
onClick={handleSubmit}
disabled={loading}
>

{loading ? "Processing..." : "Create Proposal"}

</button>

<button
type='button'
className='cancel_btn'
onClick={closeStatus}
>

Cancel

</button>

</div>

</form>

</div>

  )

}

export default CreateYourProposal