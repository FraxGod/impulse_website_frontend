import React, { useState } from 'react'
import { IoMdClose } from "react-icons/io";
import Select from 'react-select';
import { ethers } from 'ethers';
import { wagmiConfig } from '../../wagmiConfig';

import {
  getConnections,
  getConnectorClient
} from "@wagmi/core";

import { decodeEventLog } from "viem";
import { encodeAbiParameters } from "viem";

import { toast } from "react-toastify";

import { postMethod } from "../../core/service/common.api";
import apiService from "../../core/service/detail";

const parameterOptions = [
  { value: 'quorumPercent', label: 'Quorum requirement' },
  { value: 'maxFunding', label: 'Maximum funding per proposal' },
  { value: 'proposalThreshold', label: 'Minimum GVT to create proposal' },
  { value: 'delegationThreshold', label: 'Delegation Threshold' },
  { value: 'executionDelay', label: 'Execution delay' },
]

const GOVERNOR_ADDRESS = "0x5A404a7b8f6B676CE9FE3EFC705F5645966D189c"

const GOVERNOR_ABI = [
  "function propose(uint8,address,uint256,string,bytes) returns(uint256)"
]

const ParameterChange = ({ closeStatus }) => {

  const [parameter, setParameter] = useState(null)
  const [currentValue, setCurrentValue] = useState('')
  const [proposedValue, setProposedValue] = useState('')
  const [rationale, setRationale] = useState('')
  const [impact, setImpact] = useState('')
  const [loading, setLoading] = useState(false)

  /* ----------------------------------------------------
  GET SIGNER (same as your Investment proposal)
  ---------------------------------------------------- */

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

  /* ----------------------------------------------------
  SUBMIT PROPOSAL
  ---------------------------------------------------- */

  const handleSubmit = async () => {

    try {

      if (!parameter || !currentValue || !proposedValue) {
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

      /* ----------------------------------
      Encode parameter change data
      ---------------------------------- */

      const encodedData = encodeAbiParameters(
        [
          { type: "string" },
          { type: "string" }
        ],
        [
          parameter.value,
          proposedValue
        ]
      )

      const tx = await governor.propose(
        1,
        GOVERNOR_ADDRESS,
        0,
        "setParameter(string,string)",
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

      /* ----------------------------------
      Backend payload
      ---------------------------------- */

      const payload = {

        proposalId: proposalId,

        proposer: walletAddress,

        proposalType: "Parameter",

        title: `Change ${parameter.label}`,

        description: rationale,

        status: "Pending",

        txHash: receipt.hash,

        details: {

          parameterName: parameter.label,

          parameterKey: parameter.value,

          currentValue: currentValue,

          proposedValue: proposedValue,

          rationale: rationale,

          impact: impact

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
          <h6>Parameter Change</h6>
          <p>Requirement: ≥2% GVT Required</p>
        </div>

        <span
          className='cmmn_popup_close formPopup_cls'
          onClick={closeStatus}
        >
          <IoMdClose />
        </span>

      </div>

      <form className='cmmn_form_popBody'>

        <div className='cmmn_form_input cmmn_form_slt'>

          <label>Parameter Name <span>*</span></label>

          <Select
            className="cmmn_form_select"
            placeholder="Select Parameter"
            options={parameterOptions}
            onChange={setParameter}
          />

        </div>

        <div className='cmmn_form_inputRow'>

          <div className='cmmn_form_input'>
            <label>Current Value <span>*</span></label>
            <input
              type="text"
              placeholder='eg., 60%'
              onChange={(e)=>setCurrentValue(e.target.value)}
            />
          </div>

          <div className='cmmn_form_input'>
            <label>Proposed Value <span>*</span></label>
            <input
              type="text"
              placeholder='eg., 65%'
              onChange={(e)=>setProposedValue(e.target.value)}
            />
          </div>

        </div>

        <div className='cmmn_form_inputRow'>

          <div className='cmmn_form_input'>
            <label>Rationale</label>
            <textarea
              placeholder='Explain why this change is necessary'
              onChange={(e)=>setRationale(e.target.value)}
            />
          </div>

          <div className='cmmn_form_input'>
            <label>Impact Analysis</label>
            <textarea
              placeholder='Describe expected impact'
              onChange={(e)=>setImpact(e.target.value)}
            />
          </div>

        </div>

        <div className='cmmn_form_SubmiWrp'>

          <button
            type='button'
            className='submit_btn'
            onClick={handleSubmit}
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

export default ParameterChange