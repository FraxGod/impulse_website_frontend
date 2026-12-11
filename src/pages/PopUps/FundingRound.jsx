import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button'
import { IoMdClose } from "react-icons/io"
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link } from 'react-router-dom'
import { CgSearch } from "react-icons/cg"

import { readContract, writeContract, waitForTransactionReceipt } from "@wagmi/core"
import { wagmiConfig } from "../../wagmiConfig"

import { toast } from "react-toastify"

const IMP_ADDRESS = "0x0f7A4fE78B34763220dE7FeECF02F17c6941dcB3"

const IMP_ABI = [
  {
    name: "delegate",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "delegatee", type: "address" }
    ],
    outputs: []
  },
  {
    name: "delegates",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "account", type: "address" }
    ],
    outputs: [
      { name: "", type: "address" }
    ]
  },
  {
    name: "getVotes",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "account", type: "address" }
    ],
    outputs: [
      { name: "", type: "uint256" }
    ]
  },
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "account", type: "address" }
    ],
    outputs: [
      { name: "", type: "uint256" }
    ]
  }
]

const FundingRound = ({ closeStatus }) => {

  const [wallet,setWallet] = useState("")
  const [delegateAddress,setDelegateAddress] = useState("")
  const [loading,setLoading] = useState(false)

  const [leaderboard,setLeaderboard] = useState([])

  useEffect(()=>{

    const stored = localStorage.getItem("walletDetails")

    if(stored){

      const w = JSON.parse(stored)

      setWallet(w.address)

      setDelegateAddress(w.address)

    }

    loadLeaderboard()

  },[])

  /* -----------------------------------------
  LOAD DELEGATION LEADERBOARD
  ----------------------------------------- */

  
  
  const loadLeaderboard = async ()=>{
  
    try{
  
      setLoading(true)
  
      const response = await getMethod({
        apiUrl: apiService.dashboard
      })
  
      if(response){
  
        setLeaderboard(response.delegationLeaderboard || [])
  
      }
  
    }catch(err){
  
      console.log(err)
  
    }
  
  }

  /* -----------------------------------------
  DELEGATE FUNCTION
  ----------------------------------------- */

  const handleDelegate = async(address)=>{

  try{

    setLoading(true)

    const tx = await writeContract(wagmiConfig,{
      address: IMP_ADDRESS,
      abi: IMP_ABI,
      functionName:"delegate",
      args:[address]
    })

    await waitForTransactionReceipt(wagmiConfig,{hash:tx})

    toast.success("Delegation successful")

    setLoading(false)

    closeStatus()

  }catch(err){

    console.log(err)

    toast.error("Delegation failed")

    setLoading(false)

  }

}

  return (
    <div className='cmn_popup_wrp fundRunf_wrp_popup'>

      <div className='cmmn_popup_header fundRund_hdr'>

        <h3>Delegate Voting Power</h3>

        <span className='cmmn_popup_close fundRund_cls' onClick={closeStatus}>
          <IoMdClose />
        </span>

      </div>

      <div className='cmmn_popup_body fundRund_bdy'>

        {/* TAB NAV */}

        <ul class="nav nav-pills fundRnd_navtab mb-3">

          <li class="nav-item fundRnd_navItem">

            <button class="nav-link active fundRnd_navLink"
              data-bs-toggle="pill"
              data-bs-target="#pills-Delegate">
              Delegate to Myself
            </button>

          </li>

          <li class="nav-item fundRnd_navItem">

            <button class="nav-link fundRnd_navLink"
              data-bs-toggle="pill"
              data-bs-target="#pills-Leaderboard">
              Choose from Leaderboard
            </button>

          </li>

          <li class="nav-item fundRnd_navItem">

            <button class="nav-link fundRnd_navLink"
              data-bs-toggle="pill"
              data-bs-target="#pills-Address">
              Enter any Address
            </button>

          </li>

        </ul>

        <div class="tab-content fundRnd_tabCnt_wrp">

          {/* TAB 1 SELF DELEGATE */}

          <div class="tab-pane fade show active fundRnd_tabPan_wrp" id="pills-Delegate">

            <div className='fundRnd_tabOne_main'>

              <ImageComponent imgPic={'fundRnd_tabOne_img.webp'} />

              <h6>Delegate to Yourself</h6>

              <p>You will vote directly on proposals.</p>

              <button
              className="fundRnd_tabOne_btn"
              onClick={()=>handleDelegate(wallet)}
              >

                <span>Delegate to Myself</span>

                <ImageComponent imgPic={'arrow_img2.webp'} />

              </button>

            </div>

          </div>

          {/* TAB 2 LEADERBOARD */}

          <div class="tab-pane fade fundRnd_tabPan_wrp" id="pills-Leaderboard">

            <div className='fundRnd_tabTwo_main'>

              <div  className={`tabCnt_tab2_rowResp ${
    leaderboard.length === 0 ? "empty-center" : ""
  }`}>

                <div className='tabCnt_tab2_row'>

                  { leaderboard.length > 0 ? 
                  leaderboard.map((item,index)=>{

                    return(

                      <div className='tabCnt_tab2_col' key={index}>

                        <div className='tab_tab2_colAddr'>

                          <h5><span>#{index+1}</span> {item.name}</h5>

                          <p>{item.address}</p>

                        </div>

                        <ul className='tab_tab2_colLst'>

                          <li className='tab_tab2_colItm'>
                            <h6>Delegated IMP</h6>
                            <p>{item.delegated}</p>
                          </li>

                          <li className='tab_tab2_colItm'>
                            <h6>% of Total</h6>
                            <p>{item.percent}%</p>
                          </li>

                        </ul>

                        <button
                        className='tab_tab2_colBtn'
                        onClick={()=>handleDelegate(item.address)}
                        >

                          Delegate

                          <ImageComponent imgPic={'arrow_img2.webp'} />

                        </button>

                      </div>

                    )

                  })
                  : 
                  <div className='cmmn_tbl_noData'>No data Found</div>

                 }

                </div>

              </div>

            </div>

          </div>

          {/* TAB 3 CUSTOM ADDRESS */}

          <div class="tab-pane fade fundRnd_tabPan_wrp" id="pills-Address">

            <div className='fundRnd_tabThree_main'>

              <h6>Enter Delegate Address</h6>

              <input
              value={delegateAddress}
              onChange={(e)=>setDelegateAddress(e.target.value)}
              placeholder='Enter wallet address'
              />

              <button
              className="fundRnd_tabThree_btn"
              onClick={()=>handleDelegate(delegateAddress)}
              >

                <span>Delegate</span>

                <ImageComponent imgPic={'arrow_img2.webp'} />

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default FundingRound