import React, { useState } from "react";
import { IoClose } from "react-icons/io5";



const ConnectWallet = ({ handleBotClose,connectWallet }) => {

  return (
    <>
      <div className="bot_modal_body">
        <div className="bot_modal_bodynew">
<div className="wallet_connect_popup">
  <h4>Connect a wallet</h4>
  <span><IoClose onClick={()=>handleBotClose()}
                      className="close_icon"
                    /></span>
  </div>
 <div className="wallet_multiple">
        <h6>EVM Wallets</h6>
        <div className="container-fluid">
          <div className="row">
            <div
              className="col-lg-6 wallet_multipleseparate"
              onClick={() => connectWallet('metamask')}
              style={{ cursor: 'pointer' }}
            >
              <img src={new URL('../assets/images/metamask.webp', import.meta.url)} />
              <h5>MetaMask</h5>
            </div>

            <div
              className="col-lg-6 wallet_multipleseparate"
              onClick={() => connectWallet('coinbase')}
              style={{ cursor: 'pointer' }}
            >
              <img src={new URL('../assets/images/coinbase.webp', import.meta.url)} />
              <h5>Coinbase Wallet</h5>
            </div>

            <div
              className="col-lg-6 wallet_multipleseparate"
              onClick={() => connectWallet('walletConnect')}
              style={{ cursor: 'pointer' }}
            >
              <img src={new URL('../assets/images/walletconnect.webp', import.meta.url)} />
              <h5>WalletConnect</h5>
            </div>

            <div
              className="col-lg-6 wallet_multipleseparate"
              onClick={() => connectWallet('binance')}
              style={{ cursor: 'pointer' }}
            >
              <img src={new URL('../assets/images/binance.webp', import.meta.url)} />
              <h5>Binance Wallet</h5>
            </div>

            <div
              className="col-lg-6 wallet_multipleseparate"
              onClick={() => connectWallet('safe')}
              style={{ cursor: 'pointer' }}
            >
              <img src={new URL('../assets/images/safewallet.webp', import.meta.url)} />
              <h5>Safe Wallet</h5>
            </div>

            <div
              className="col-lg-6 wallet_multipleseparate"
              onClick={() => connectWallet('other')}
              style={{ cursor: 'pointer' }}
            >
              <img src={new URL('../assets/images/otherwallet.webp', import.meta.url)} />
              <h5>Other Browser Wallet</h5>
            </div>
          </div>
        </div>
  </div>
  </div>
</div>
       
<div>
  
</div>

    </>
  );
};

export default ConnectWallet;
