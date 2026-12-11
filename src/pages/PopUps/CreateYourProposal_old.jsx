// import React from 'react'
// import Button from '@mui/material/Button';
// import { IoMdClose } from "react-icons/io";
// import ImageComponent from '../../components/ImageComponent/ImageComponent';
// import { Link } from 'react-router-dom';
// import { CgSearch } from "react-icons/cg";
// import Select from 'react-select';

// const parameterChange = [
//     { value: 'Defi Protocol', label: 'Defi Protocol' },
//     { value: 'Infrastructure', label: 'Infrastructure' },
//     { value: 'NFT / Gaming', label: 'NFT / Gaming' },
//     { value: 'DAO Tooling', label: 'DAO Tooling' },
//     { value: 'AI / ML', label: 'AI / ML' },
//     { value: 'Real World Asset', label: 'Real World Asset' },
//     { value: 'Others', label: 'Others' },
// ]

// const CreateYourProposal = ({ closeStatus }) => {
//   return (
//                 <div className='cmmn_form_popWrp'>
//                 <div className='cmmn_form_popHead'>
//                     <div className='cmmn_form_popHeadCnt'>
//                         <h6>Create Your Proposal</h6>
//                         <p>Basic Information </p>
//                     </div>
//                     <span className='cmmn_popup_close formPopup_cls' onClick={closeStatus} >
//                         <IoMdClose />
//                     </span>
//                 </div>
//                 <form className='cmmn_form_popBody'>
//                     <div className='cmmn_form_inputRow mt-0'>
//                        <div className='cmmn_form_input'>
//                             <label>Project Name <span>*</span></label>
//                             <input type="text" placeholder='Enter project name' />
//                     </div>
//                         <div className='cmmn_form_input cmmn_form_slt '>
//                         <label>Category <span>*</span></label>
//                         <Select
//                             className="cmmn_form_select"
//                             placeholder={"Select Category"}
//                             options={parameterChange}
//                         />
//                     </div>
//                     </div>
//                     <div className='cmmn_form_input cmmn_form_inputLg'>
//                             <label>Funding Amount (frxUSD) <span>*</span></label>
//                             <input type="number" placeholder='Enter the amount' />
//                     </div>
//                     <div className='cmmn_form_input cmmn_form_inputLg'>
//                             <label>Discription </label>
//                             <textarea name="" id="" placeholder='detailed proposal description including rationale, amounts and terms'></textarea>
//                         </div>
//                     <div className='cmmn_form_SubmiWrp'>
//                         <button type='button' className='submit_btn'>
//                             Create Proposal
//                         </button>
//                         <button type='button' className='cancel_btn'>
//                             Cancel
//                         </button>
//                     </div>
//                 </form>
//             </div>
//   )
// }

// export default CreateYourProposal


import React, { useState } from 'react'
import { IoMdClose } from "react-icons/io";
import ImageComponent from '../../components/ImageComponent/ImageComponent';
import Select from 'react-select';
import { ethers } from 'ethers';
import { wagmiConfig } from '../../wagmiConfig';
import { writeContract, waitForTransactionReceipt, getConnections, getConnectorClient } from "@wagmi/core";
import { getPublicClient } from "@wagmi/core";
import { decodeEventLog } from "viem";
import { encodeAbiParameters, parseUnits } from "viem";
import { toast } from "react-toastify";
import { getMethod, postMethod } from "../../core/service/common.api";
import apiService from "../../core/service/detail";

const categoryOptions = [
    { value: 'Defi Protocol', label: 'Defi Protocol' },
    { value: 'Infrastructure', label: 'Infrastructure' },
    { value: 'NFT / Gaming', label: 'NFT / Gaming' },
    { value: 'DAO Tooling', label: 'DAO Tooling' },
    { value: 'AI / ML', label: 'AI / ML' },
    { value: 'Real World Asset', label: 'Real World Asset' },
    { value: 'Others', label: 'Others' },
]

const GOVERNOR_ADDRESS = "0x5A404a7b8f6B676CE9FE3EFC705F5645966D189c"
const PROJECT_FACTORY = "0x2e669Ee1E4aafE7274ac0179C8D479451BCc424d"

const GOVERNOR_ABI = [
  "function propose(uint8,address,uint256,string,bytes) returns(uint256)"
]

const publicClient = getPublicClient(wagmiConfig)

const CreateYourProposal = ({ closeStatus }) => {

  const [projectName, setProjectName] = useState('')
  const [category, setCategory] = useState(null)
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false);

  const getSigner = async () => {

    const connections = getConnections(wagmiConfig)

    if (!connections || connections.length === 0) {
      throw new Error("Wallet not connected")
    }

    const connection = connections[0]

    const client = await getConnectorClient(wagmiConfig, {
      connector: connection.connector
    })

    const provider = new ethers.BrowserProvider(client.transport)

    return provider.getSigner()
  }

  const handleSubmit = async () => {

  try {

    if (!projectName || !category || !amount) {
      toast.error("Please fill required fields")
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

    const projectSafe = walletAddress
    const targetAmount = parseUnits(amount.toString(), 18)

    const encodedData = encodeAbiParameters(
      [
        { type: "string" },
        { type: "string" },
        { type: "address" },
        { type: "uint256" },
        { type: "uint256" },
        { type: "uint256" }
      ],
      [
        projectName,
        category.value,
        projectSafe,
        targetAmount,
        0,
        0
      ]
    )

    const tx = await governor.propose(
      0,
      PROJECT_FACTORY,
      0,
      "createProject(string,string,address,uint256,uint256,uint256)",
      encodedData
    )

    const receipt = await tx.wait()

    let proposalId = null

    const proposalEventAbi = [{
      type: "event",
      name: "ProposalCreated",
      inputs: [
        { indexed: false, name: "id", type: "uint256" },
        { indexed: false, name: "proposalType", type: "uint8" },
        { indexed: false, name: "proposer", type: "address" }
      ]
    }]

    for (const log of receipt.logs) {

      try {

        const decoded = decodeEventLog({
          abi: proposalEventAbi,
          data: log.data,
          topics: log.topics
        })

        if (decoded.eventName === "ProposalCreated") {
          proposalId = Number(decoded.args.id)
          break
        }

      } catch (err) {}

    }

    if (!proposalId) {
      throw new Error("Unable to fetch proposalId from transaction")
    }

    const payload = {

      proposalId: proposalId,

      proposer: walletAddress,

      proposalType: "Investment",

      title: `${projectName} - $${amount}`,

      description: description,

      projectName: projectName,

      category: category.value,

      stage: "Idea",

      status: "Pending",

      amount: Number(amount),

      txHash: receipt.hash,
      details: {
      "projectSafe": walletAddress,
      "fundingStart": null,
      "fundingEnd": null
     }

    }

    const data = {
      apiUrl: apiService.proposal_create,
      payload: payload
    }

    const response = await postMethod(data)

    if (response.status) {

      toast.success("Proposal Created Successfully")
      closeStatus()

    } else {

      toast.error("Backend error")

    }

  } catch (err) {

    console.error("Proposal error:", err)
    toast.error(err.message || "Proposal Failed")

  } finally {

    setLoading(false)

  }
}

  return (
    <div className='cmmn_form_popWrp'>
      <div className='cmmn_form_popHead'>
        <div className='cmmn_form_popHeadCnt'>
          <h6>Create Your Proposal</h6>
          <p>Basic Information</p>
        </div>
        <span className='cmmn_popup_close formPopup_cls' onClick={closeStatus}>
          <IoMdClose />
        </span>
      </div>

      <form className='cmmn_form_popBody'>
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

          <div className='cmmn_form_input cmmn_form_slt'>
            <label>Category <span>*</span></label>
            <Select
              className="cmmn_form_select"
              placeholder="Select Category"
              options={categoryOptions}
              onChange={setCategory}
            />
          </div>
        </div>

        <div className='cmmn_form_input cmmn_form_inputLg'>
          <label>Funding Amount (frxUSD) <span>*</span></label>
          <input
            type="number"
            placeholder='Enter the amount'
            value={amount}
            onChange={(e)=>setAmount(e.target.value)}
          />
        </div>

        <div className='cmmn_form_input cmmn_form_inputLg'>
          <label>Description</label>
          <textarea
            placeholder='Detailed proposal description'
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
          />
        </div>

        <div className='cmmn_form_SubmiWrp'>
          <button type='button' className='submit_btn' onClick={handleSubmit} disabled={loading}>
            {loading ? "Processing..." : "Create Proposal"}
          </button>
          <button type='button' className='cancel_btn' onClick={closeStatus}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateYourProposal