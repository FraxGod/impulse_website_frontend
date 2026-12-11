import { useEffect, useState } from "react"
import { ethers } from "ethers"
import { getMethod } from "../core/service/common.api"
import apiService from "../core/service/detail"

const GOVERNOR = "0x5A404a7b8f6B676CE9FE3EFC705F5645966D189c"
// const RPC = "https://rpc.testnet.frax.com"

const RPC = "https://rpc.frax.com"

const ABI = [
 "function action(uint256) view returns(address,uint256,string,bytes,uint256,uint256)",
 "function getProposalState(uint256) view returns(uint8)"
]

export default function useGovernanceData(search=""){

 const [data,setData] = useState([])
 const [historyloading,sethistoryLoading] = useState(true)

 useEffect(()=>{

  load()

 },[search])

 const load = async ()=>{

   try{

     const provider = new ethers.JsonRpcProvider(RPC)

     const governor = new ethers.Contract(
        GOVERNOR,
        ABI,
        provider
     )

     const response = await getMethod({
       apiUrl: apiService.proposal_list
     })

     const proposals = response.data || []

     const merged = await Promise.all(

        proposals.map(async(p)=>{

          try{

            const action = await governor.action(p.proposalId)
            const state = await governor.getProposalState(p.proposalId)

            const statusMap = {
               0:"Pending",
               1:"Active",
               2:"Succeeded",
               3:"Failed",
               4:"Queued",
               5:"Executed",
               6:"Expired",
               7:"Cancelled"
            }

            const status = statusMap[state]

            // show only executed
            if(status !== "Executed") return null

            // search filter
            if(
              search &&
              !p.title?.toLowerCase().includes(search.toLowerCase())
            ) return null

            const votesFor = Number(action[4]) / 1e18
            const votesAgainst = Number(action[5]) / 1e18

            const totalVotes = votesFor + votesAgainst

            const quorum =
               totalVotes > 0
               ? ((votesFor / totalVotes) * 100).toFixed(1)
               : 0

            return {

              ...p,

              heading: p.title,

              type: p.proposalType,

              proposedBy: p.proposer,

              votesFor,

              votesAgainst,

              votes: `${votesFor.toLocaleString()} / ${votesAgainst.toLocaleString()}`,

              quorumPercentage: quorum,

              status

            }

          }catch(e){

            return null

          }

        })

     )

     setData(merged.filter(Boolean))

   }catch(err){

     console.error(err)

   }finally{

     sethistoryLoading(false)

   }

 }

 return {data,historyloading}

}