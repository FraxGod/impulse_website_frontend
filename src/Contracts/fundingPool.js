export const FUNDING_POOL_ABI = [

"function softCap() view returns(uint256)",
"function hardCap() view returns(uint256)",
"function perWalletLimit() view returns(uint256)",
"function fundingStart() view returns(uint256)",
"function fundingEnd() view returns(uint256)",
"function totalRaised() view returns(uint256)",
"function platformFeeCollected() view returns(uint256)",
"function investorCount() view returns(uint256)",
"function tokenPerUSD() view returns(uint256)",
"function contributions(address) view returns(uint256)",
"function getInvestors() view returns(address[])",
"function status() view returns(uint8)",

"function contribute(uint256)",
"function claimTokens()"

]