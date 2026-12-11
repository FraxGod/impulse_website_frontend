// import React from 'react'
// import Button from '@mui/material/Button';
// import { IoMdClose } from "react-icons/io";
// import ImageComponent from '../../components/ImageComponent/ImageComponent';
// import { Link } from 'react-router-dom';
// import { CgSearch } from "react-icons/cg";
// import Select from 'react-select';

// const parameterChange = [
//     { value: 'Defi yield Aggregator', label: 'Defi yield Aggregator' },
//     { value: 'RWA Tokenization platform', label: 'RWA Tokenization platform' },
//     { value: 'AI Infrastructure protocol', label: 'AI Infrastructure protocol' },
// ]

// const LiquidationDetails = ({ closeStatus }) => {
//   return (
//             <div className='cmmn_form_popWrp'>
//             <div className='cmmn_form_popHead'>
//                 <div className='cmmn_form_popHeadCnt'>
//                     <h6>Liquidation Details</h6>
//                     <p>Requirement: ≥2% GVT + 1 Year </p>
//                 </div>
//                 <span className='cmmn_popup_close formPopup_cls' onClick={closeStatus} >
//                     <IoMdClose />
//                 </span>
//             </div>
//             <form className='cmmn_form_popBody'>
//                 <div className='cmmn_form_input cmmn_form_slt '>
//                     <label>Target Project <span>*</span></label>
//                     <Select
//                         className="cmmn_form_select"
//                         placeholder={"Select funded project"}
//                         options={parameterChange}
//                     />
//                 </div>
//                 <div className='cmmn_form_input cmmn_form_inputLg'>
//                         <label>Liquidation Amount (frxUSD) <span>*</span></label>
//                         <input type="number" placeholder='Amount to recover' />
//                 </div>
//                 <div className='cmmn_form_inputRow'>
//                     <div className='cmmn_form_input'>
//                         <label>Reason for Liquidation <span>*</span></label>
//                         <textarea name="" id="" placeholder='Provide detailed reason why this project should be liquidate'></textarea>
//                     </div>
//                     <div className='cmmn_form_input'>
//                         <label>Supporting Evidence <span>*</span></label>
//                         <textarea name="" id="" placeholder='Provide links to documentation support for this liquidation'></textarea>
//                     </div>
//                 </div>
//                 <div className='cmmn_form_SubmiWrp'>
//                     <button type='button' className='submit_btn'>
//                         Submit Proposal
//                     </button>
//                     <button type='button' className='cancel_btn'>
//                         Cancel
//                     </button>
//                 </div>
//             </form>
//         </div>
//   )
// }

// export default LiquidationDetails

import React, { useState, useEffect } from 'react'
import { IoMdClose } from "react-icons/io";
import Select from 'react-select';
import { ethers } from 'ethers';

import { getConnections, getConnectorClient } from "@wagmi/core";
import { wagmiConfig } from '../../wagmiConfig';

import { decodeEventLog } from "viem";
import { encodeAbiParameters, parseUnits } from "viem";

import { toast } from "react-toastify";

import { getMethod, postMethod } from "../../core/service/common.api";
import apiService from "../../core/service/detail";

const GOVERNOR_ADDRESS = "0x5A404a7b8f6B676CE9FE3EFC705F5645966D189c"
const TREASURY_ADDRESS = "0x16613B609f62a8a465BBfc33461a976D6CEB770F"
const FRXUSD_ADDRESS = "0xFc00000000000000000000000000000000000001"

const GOVERNOR_ABI = [
 "function propose(uint8,address,uint256,string,bytes) returns(uint256)"
]

const LiquidationDetails = ({ closeStatus }) => {

 const [projects,setProjects] = useState([])
 const [selectedProject,setSelectedProject] = useState(null)
 const [amount,setAmount] = useState('')
 const [reason,setReason] = useState('')
 const [evidence,setEvidence] = useState('')
 const [loading,setLoading] = useState(false)

 /* ----------------------------------------------------
 LOAD FUNDED PROJECTS
 ---------------------------------------------------- */

 useEffect(()=>{

   const fetchProjects = async ()=>{

     try{

       const response = await getMethod({
         apiUrl: apiService.project_funded_list
       })

       if(response.status){

         const options = response.data.map(p => ({
           value: p.projectName,
           label: p.projectName,
           safe: p.details.projectSafe,
           amount: p.amount
         }))

         setProjects(options)

       }

     }catch(err){

       console.error("Project load error",err)

     }

   }

   fetchProjects()

 },[])

 /* ----------------------------------------------------
 GET SIGNER
 ---------------------------------------------------- */

 const getSigner = async () => {

   const connections = getConnections(wagmiConfig)

   if (!connections || connections.length === 0) {
     throw new Error("Wallet not connected")
   }

   const connection = connections[0]

   const client = await getConnectorClient(wagmiConfig,{
     connector:connection.connector
   })

   const provider = new ethers.BrowserProvider(client.transport)

   return provider.getSigner()
 }

 /* ----------------------------------------------------
 SUBMIT LIQUIDATION
 ---------------------------------------------------- */

 const submitLiquidation = async ()=>{

   try{

     if(!selectedProject || !amount || !reason){
       toast.error("Fill required fields")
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

     const withdrawAmount = parseUnits(amount.toString(),18)

     /* ----------------------------------
     Encode treasury withdraw
     ---------------------------------- */

     const encodedData = encodeAbiParameters(
       [
         { type:"address" },
         { type:"address" },
         { type:"uint256" }
       ],
       [
         FRXUSD_ADDRESS,
         walletAddress,
         withdrawAmount
       ]
     )

     const tx = await governor.propose(
       2,
       TREASURY_ADDRESS,
       0,
       "withdraw(address,address,uint256)",
       encodedData
     )

     const receipt = await tx.wait()

     let proposalId = null

     const proposalEventAbi = [{
       type:"event",
       name:"ProposalCreated",
       inputs:[
         { indexed:false,name:"id",type:"uint256" },
         { indexed:false,name:"proposalType",type:"uint8" },
         { indexed:false,name:"proposer",type:"address" }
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

       }catch(err){}
     }

     if(!proposalId){
       throw new Error("ProposalId not found")
     }

     /* ----------------------------------
     Backend payload
     ---------------------------------- */

     const payload = {

       proposalId: proposalId,

       proposer: walletAddress,

       proposalType: "Liquidation",

       title:`Liquidate ${selectedProject.label}`,

       description: reason,

       projectName:selectedProject.label,

       status:"Distressed",

       amount:Number(amount),

       txHash: receipt.hash,

       details:{
         targetProject:selectedProject.label,
         projectSafe:selectedProject.safe,
         amount:Number(amount),
         reason,
         evidence
       }

     }

     const data = {
       apiUrl: apiService.proposal_create,
       payload
     }

     const response = await postMethod(data)

     if(response.status){

       toast.success("Liquidation Proposal Created")

       closeStatus()

     }else{

       toast.error("Backend error")

     }

   }catch(err){

     console.error(err)

     toast.error(err.message || "Proposal Failed")

   }finally{

     setLoading(false)

   }

 }

 return(

 <div className='cmmn_form_popWrp'>

   <div className='cmmn_form_popHead'>

     <div className='cmmn_form_popHeadCnt'>
       <h6>Liquidation Details</h6>
       <p>Requirement: ≥2% GVT + 1 Year</p>
     </div>

     <span className='cmmn_popup_close formPopup_cls' onClick={closeStatus}>
       <IoMdClose/>
     </span>

   </div>

   <form className='cmmn_form_popBody'>

     <div className='cmmn_form_input cmmn_form_slt'>

       <label>Target Project</label>

       <Select
         className="cmmn_form_select"
         placeholder="Select funded project"
         options={projects}
         onChange={setSelectedProject}
       />

     </div>

     <div className='cmmn_form_input cmmn_form_inputLg'>

       <label>Liquidation Amount (frxUSD)</label>

       <input
         type="number"
         placeholder="Amount to recover"
         value={amount}
         onChange={(e)=>setAmount(e.target.value)}
       />

     </div>

     <div className='cmmn_form_inputRow'>

       <div className='cmmn_form_input'>

         <label>Reason for Liquidation</label>

         <textarea
           value={reason}
           onChange={(e)=>setReason(e.target.value)}
         />

       </div>

       <div className='cmmn_form_input'>

         <label>Supporting Evidence</label>

         <textarea
           value={evidence}
           onChange={(e)=>setEvidence(e.target.value)}
         />

       </div>

     </div>

     <div className='cmmn_form_SubmiWrp'>

       <button
         type='button'
         className='submit_btn'
         onClick={submitLiquidation}
         disabled={loading}
       >

         {loading ? "Processing..." : "Submit Proposal"}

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

export default LiquidationDetails