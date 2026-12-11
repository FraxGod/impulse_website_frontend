// import React from 'react'
// import Button from '@mui/material/Button';
// import { IoMdClose } from "react-icons/io";
// import ImageComponent from '../../components/ImageComponent/ImageComponent';
// import { Link } from 'react-router-dom';
// import { CgSearch } from "react-icons/cg";

// const VotingDetail = ({closeStatus}) => {
//   return (
//         <div className='cmn_popup_wrp votng_popup_wrp'>
//             <div className='cmmn_popup_header voting_pop_hder'>
//                 <div className='cmmn_form_popHeadCnt '>
//                     <h6>Fund DeFi Yield Aggregator - $250,000</h6>
//                     <p>Project Funding | Proposed by Team Safe </p>
//                 </div>
//                 <span className='cmmn_popup_close votngPopup_cls' onClick={closeStatus} >
//                     <IoMdClose />
//                 </span>
//             </div>
//             <div className='cmmn_popup_body vtng_bdy_wrp'>
//                  <h6 className='vtng_bdy_decphead'>Description</h6>
//                  <p>Proposal to fund an innovative DeFi yield aggregator that optimizes returns across multiple protocols.</p>
//                  <h6>Voting Details</h6>

//                  <div className='vtng_bdy_row'>
//                     <div className='vtng_bdy_col'>
//                         <h6>
//                             <ImageComponent imgClass={''} imgPic={'res_caldeImg.webp'} alt={'res_caldeImg'} />
//                             Voting Period
//                         </h6>
//                         <h5><span>2025-12-01</span> - <span>2025-12-08</span></h5>
//                     </div>
//                     <div className='vtng_bdy_col'>
//                         <h6>
//                             <ImageComponent imgClass={''} imgPic={'quorum_img.webp'} alt={'quorum_img'} />
//                             Quorum Required
//                         </h6>
//                         <h5>
//                             <span>60% (6,000,000 votes)</span>
//                         </h5>
//                     </div>
//                  </div>

//                  <div className='vtng_bdy_lineWrp'>
//                     <div className='vtng_bdy_linecol for_votTxt'>
//                         <div className='vtng_bdy_linetop'>
//                             <h6>For</h6>
//                             <h5 className=''>5,200,000 (82.5%)</h5>
//                         </div>
//                         <div className='vtng_bdy_linemain'>
//                             <span></span>
//                         </div>
//                     </div>
//                     <div className='vtng_bdy_linecol agnst_votTxt'>
//                         <div className='vtng_bdy_linetop'>
//                             <h6>Against</h6>
//                             <h5 className=''>1,100,000 (17.5%)</h5>
//                         </div>
//                         <div className='vtng_bdy_linemain'>
//                             <span></span>
//                         </div>
//                     </div>
//                  </div>

//                  <div className='vots_decp_main'>
//                     <p>
//                         <ImageComponent imgClass={''} imgPic={'informat_icon.webp'} alt={'informat_icon'} />
//                         Your voting power on this proposal: 12,450 votes
//                     </p>
//                     <Link>
//                         View On-chain Transaction
//                         <ImageComponent imgClass={''} imgPic={'arrow_img1.webp'} alt={'arrow_img1'} />
//                     </Link>
//                  </div>

//                  <div className='vots_btnWrp'>
//                     <button className='vots_btn_itm vots_btn_vtfrYes'>
//                         Vote For
//                         <ImageComponent imgClass={''} imgPic={'vtfrYes_img.webp'} alt={'vtfrYes_img'} />
//                     </button>
//                     <button className='vots_btn_itm vots_btn_vtfrNo'>
//                         Vote For
//                         <ImageComponent imgClass={''} imgPic={'vtfrNo_img.webp'} alt={'vtfrNo_img'} />
//                     </button>
//                     <button className='vots_btn_itm vots_btn_novts'>
//                         Vote For
//                         <ImageComponent imgClass={''} imgPic={'novtng_img.webp'} alt={'novtng_img'} />
//                     </button>
//                  </div>

//             </div>
//         </div>
//   )
// }

// export default VotingDetail

import React, { useEffect, useState } from 'react'
import { IoMdClose } from "react-icons/io";
import ImageComponent from '../../components/ImageComponent/ImageComponent';
import { Link } from 'react-router-dom';

import { ethers } from 'ethers'
import { wagmiConfig } from '../../wagmiConfig'
import { getConnections, getConnectorClient } from "@wagmi/core"

import { toast } from "react-toastify"

import { postMethod } from "../../core/service/common.api"
import apiService from "../../core/service/detail"

const GOVERNOR_ADDRESS = "0x5A404a7b8f6B676CE9FE3EFC705F5645966D189c"

const GOVERNOR_ABI = [
"function castVote(uint256,bool)",
"function hasUserVoted(uint256,address) view returns(bool)",
"function action(uint256) view returns(address,uint256,string,bytes,uint256,uint256)",
]

const VotingDetail = ({ closeStatus, proposal }) => {

  console.log("proposal data====",proposal);

const [forVotes,setForVotes] = useState(0)
const [againstVotes,setAgainstVotes] = useState(0)

const [forPercent,setForPercent] = useState(0)
const [againstPercent,setAgainstPercent] = useState(0)

const [hasVoted,setHasVoted] = useState(false)
const [loading,setLoading] = useState(false)

const [voteStart,setVoteStart] = useState("")
const [voteEnd,setVoteEnd] = useState("")

// const RPC_URL = "https://rpc.testnet.frax.com"
const RPC_URL = "https://rpc.frax.com"
const provider = new ethers.JsonRpcProvider(RPC_URL)

/* ------------------------------------------------
Convert block-based voting → Date
------------------------------------------------ */

const calculateVotingDates = () => {

if(!proposal?.createdAt) return

const created = new Date(proposal.createdAt)

const BLOCK_TIME = 12
const VOTING_DELAY_BLOCKS = 5
const VOTING_PERIOD_BLOCKS = 300

const start = new Date(
created.getTime() + (VOTING_DELAY_BLOCKS * BLOCK_TIME * 1000)
)

const end = new Date(
start.getTime() + (VOTING_PERIOD_BLOCKS * BLOCK_TIME * 1000)
)

setVoteStart(start.toLocaleDateString())
setVoteEnd(end.toLocaleDateString())

}

/* ------------------------------------------------
Signer
------------------------------------------------ */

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

/* ------------------------------------------------
Load votes from contract
------------------------------------------------ */

const loadVotingData = async () => {

try {

const governor = new ethers.Contract(
GOVERNOR_ADDRESS,
GOVERNOR_ABI,
provider
)

const action = await governor.action(proposal.proposalId)

console.log("Votes from contract:", action)

const forVotesRaw = Number(action[4]) / 1e18
const againstVotesRaw = Number(action[5]) / 1e18

const total = forVotesRaw + againstVotesRaw

setForVotes(forVotesRaw)
setAgainstVotes(againstVotesRaw)

if(total > 0){

setForPercent((forVotesRaw / total) * 100)
setAgainstPercent((againstVotesRaw / total) * 100)

}else{

setForPercent(0)
setAgainstPercent(0)

}

}catch(err){

console.error("Voting load error",err)

}

}

/* ------------------------------------------------
Check if user already voted
------------------------------------------------ */

const checkUserVote = async()=>{

try{

const signer = await getSigner()
const wallet = await signer.getAddress()

const governor = new ethers.Contract(
GOVERNOR_ADDRESS,
GOVERNOR_ABI,
provider
)

const voted = await governor.hasUserVoted(
proposal.proposalId,
wallet
)

setHasVoted(voted)

}catch(err){

console.log(err)

}

}

/* ------------------------------------------------
Cast Vote
------------------------------------------------ */

const castVote = async (support)=>{

try{

if(hasVoted){

toast.error("You already voted")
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

const tx = await governor.castVote(
proposal.proposalId,
support
)

const receipt = await tx.wait()

/* Store vote in backend */

const payload = {

proposalId: proposal.proposalId,
voter: walletAddress,
support: support,
weight: "0",
txHash: receipt.hash

}

await postMethod({
apiUrl: apiService.proposal_vote,
payload
})

toast.success("Vote submitted successfully")

loadVotingData()
setHasVoted(true)

}catch(err){

console.log(err)
toast.error("Vote failed")

}finally{

setLoading(false)

}

}

/* ------------------------------------------------ */

useEffect(()=>{

if(proposal){

calculateVotingDates()
loadVotingData()
checkUserVote()

}

},[proposal])

/* ------------------------------------------------ */

return (

<div className='cmn_popup_wrp votng_popup_wrp'>

<div className='cmmn_popup_header voting_pop_hder'>

<div className='cmmn_form_popHeadCnt'>

<h6>{proposal?.title}</h6>
<p>{proposal?.proposalType} | Proposed by {proposal?.proposer}</p>

</div>

<span className='cmmn_popup_close votngPopup_cls' onClick={closeStatus}>
<IoMdClose/>
</span>

</div>

<div className='cmmn_popup_body vtng_bdy_wrp'>

<h6 className='vtng_bdy_decphead'>Description</h6>

<p>{proposal?.description}</p>

<h6>Voting Details</h6>

<div className='vtng_bdy_row'>

<div className='vtng_bdy_col'>

<h6>
<ImageComponent imgClass={''} imgPic={'res_caldeImg.webp'} alt={'res_caldeImg'} />
Voting Period
</h6>

<h5>
<span>{voteStart || "-"}</span> - <span>{voteEnd || "-"}</span>
</h5>

</div>

<div className='vtng_bdy_col'>

<h6>
<ImageComponent imgClass={''} imgPic={'quorum_img.webp'} alt={'quorum_img'} />
Quorum Required
</h6>

<h5>
<span>60%</span>
</h5>

</div>

</div>

<div className='vtng_bdy_lineWrp'>

<div className='vtng_bdy_linecol for_votTxt'>

<div className='vtng_bdy_linetop'>

<h6>For</h6>
<h5>{forVotes} ({forPercent.toFixed(2)}%)</h5>

</div>

<div className='vtng_bdy_linemain'>
<span style={{width:`${forPercent}%`}}></span>
</div>

</div>

<div className='vtng_bdy_linecol agnst_votTxt'>

<div className='vtng_bdy_linetop'>

<h6>Against</h6>
<h5>{againstVotes} ({againstPercent.toFixed(2)}%)</h5>

</div>

<div className='vtng_bdy_linemain'>
<span style={{width:`${againstPercent}%`}}></span>
</div>

</div>

</div>

<div className='vots_decp_main'>

<p>
<ImageComponent imgClass={''} imgPic={'informat_icon.webp'} alt={'informat_icon'} />
Total Votes: {forVotes + againstVotes}
</p>

<Link to={`https://hoodi.fraxscan.com/tx/${proposal?.txHash}`} target="_blank">

View On-chain Transaction

<ImageComponent imgClass={''} imgPic={'arrow_img1.webp'} alt={'arrow_img1'} />

</Link>

</div>

<div className='vots_btnWrp'>

<button
className='vots_btn_itm vots_btn_vtfrYes'
onClick={()=>castVote(true)}
disabled={loading || hasVoted}
>

Vote For

<ImageComponent imgClass={''} imgPic={'vtfrYes_img.webp'} alt={'vtfrYes_img'} />

</button>

<button
className='vots_btn_itm vots_btn_vtfrNo'
onClick={()=>castVote(false)}
disabled={loading || hasVoted}
>

Vote Against

<ImageComponent imgClass={''} imgPic={'vtfrNo_img.webp'} alt={'vtfrNo_img'} />

</button>

</div>

</div>

</div>

)

}

export default VotingDetail