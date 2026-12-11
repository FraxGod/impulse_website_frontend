import React, { useEffect, useState } from 'react'
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useLocation } from 'react-router-dom';
import Connectwalletpopup from "../../pages/Connectwalletpopup"; 
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { createAppKitWalletButton } from '@reown/appkit-wallet-button'
import { useAccount, useBalance, useDisconnect } from "wagmi";
import { IoClose } from "react-icons/io5";
import './header.css'
import toast from 'react-hot-toast';

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  boxShadow: 24,
};

const Header = () => {
  const { disconnect } = useDisconnect();


    const [mobileOpen, setMobileOpen] = React.useState(false);
    const location = useLocation();
  const [isBotStatusActive, setIsBotStatusActive] = useState(false);
     const [wallet, setWallet] = useState(null) 
  const [appKitWalletButton, setAppKitWalletButton] = useState(null)
  const { address, isConnected } = useAccount();


    const handleDrawerToggle = () => {
        setMobileOpen((prevState) => !prevState);
    };

    const isActive = (path) => {
        return location.pathname === path ? "active-link" : "";
    };

    useEffect(() => {
    const walletButton = createAppKitWalletButton()
    setAppKitWalletButton(walletButton)
  }, [])


  useEffect(() => {
  const clearInitialWalletState = () => {
    try {
      Object.keys(localStorage)
        .filter(key => key.startsWith("@appkit/"))
        .forEach(key => localStorage.removeItem(key));

      [
        "wagmi.recentConnectorId",
        "wagmi.connected",
        "walletconnect",
        "wc@2:client",
        "WALLETCONNECT_DEEPLINK_CHOICE"
      ].forEach(key => localStorage.removeItem(key));

      console.log("Wallet cache cleared on initial page load.");
    } catch (error) {
      console.error("Clear error:", error);
    }
  };

  clearInitialWalletState();
}, []);


  const disconnectWallet = async () => {
  try {
    await disconnect();

    Object.keys(localStorage)
      .filter(key => key.startsWith("@appkit/"))
      .forEach(key => localStorage.removeItem(key));

    const keysToRemove = [
      "walletconnect",
      "wc@2:client",
      "wagmi.recentConnectorId",
      "wagmi.connected",
      "WALLETCONNECT_DEEPLINK_CHOICE"
    ];

    keysToRemove.forEach(key => localStorage.removeItem(key));
    localStorage.removeItem("walletDetails");
setWallet(null);

toast.success('Wallet disconnected successfully');

window.location.reload(true);

    console.log("Wallet fully disconnected + state cleared.");
  } catch (err) {
    console.error("Disconnect error:", err);
  }
};

  useEffect(() => {
  const stored = localStorage.getItem("walletDetails");
  if (stored) {
    setWallet(JSON.parse(stored));
  }
}, []);

    // const handleBotStatusClose = () => {
    //     setIsBotStatusActive(false);
    // };

    // const handleBotStatusOpen = () => {
    //     setIsBotStatusActive(true);
    // };


    const handleBotStatusClose = () => {
    setIsBotStatusActive(false);
  };

   const handleBotStatusOpen = () => {
    setIsBotStatusActive(true);
  };


  const connectWallet = async (provider) => {
    try {
      const wallet = await appKitWalletButton.connect(provider);

      const walletData = {
        provider,            
        chainNamespace: wallet.chainNamespace,
        chainId: wallet.chainId,
        address: wallet.address
      };

      localStorage.setItem("walletDetails", JSON.stringify(walletData));
      setWallet(walletData);
toast.success('Wallet connected successfully')
      handleBotStatusClose();
      window.location.reload(true);
    } catch (err) {
      console.error('Connection error:', err)
    }
  }


    const drawer = (
        <div className='heder_mobl_wrp'>
            <span className='heder_mobl_close' onClick={() => { setMobileOpen(false) }}><IoClose /></span>
            <Link className='hdr_mbLogo_main' to={"/"}>
                <img src={new URL("../../assets/images/footer_Logo.webp", import.meta.url)} alt='' />
            </Link>
            <ul className='hdr_mobList_wrp'>
                <li>
                    <Link to={"/"} className={`dashboard_title ${isActive("/")}`}>Home</Link>
                </li>
                <li>
                    <Link to={"/funding"} className={`dashboard_title ${isActive("/funding")}`}>Funding</Link>
                </li>
                <li>
                    <Link to={"/dashboard"} className={`dashboard_title ${isActive("/dashboard")}`}>Dashboard</Link>
                </li>
                <li>
                    <Link to={"/governance"} className={`dashboard_title ${isActive("/governance")}`}>Governance</Link>
                </li>
                <li>
                    <Link to={"/projects"} className={`dashboard_title ${isActive("/projects")}`}>Projects</Link>
                </li>
                <li>
                    <Link to={"/research"} className={`dashboard_title ${isActive("/research")} ${isActive("/research-detailed")}`}>Research</Link>
                </li>
                <li>
                    <Link to={"/documents"} className={`dashboard_title ${isActive("/documents")}`}>Documents</Link>
                </li>
            </ul>
            {/* <button className="hdr_mobcnnt_btn" onClick={handleBotStatusOpen}>
                Connect Wallet
            </button> */}

            {isConnected && wallet?.address ? (
   <button className="hdr_mobcnnt_btn" onClick={disconnectWallet}>
    Disconnect Wallet
  </button>
) : (
  <button className="hdr_mobcnnt_btn" onClick={handleBotStatusOpen}>
    Connect Wallet
  </button>
)}
        </div>
    );



    return (
        <div className='header_main'>
            <div className='header_main_lrge' component="nav">
                <IconButton
                    className='header_toggle'
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={handleDrawerToggle}
                >
                    <MenuIcon />
                </IconButton>
                <div className='iniside_header'>
                    <Link to={"/"} className='hdr_Logo_main'>
                        <img src={new URL("../../assets/images/Logo_header.webp", import.meta.url)} alt='' />
                    </Link>

                    <div className='hdr_List_main'>
                        <ul className='hdr_List_wrp'>
                            <li>
                                <Link className={`dashboard_title ${isActive("/")}`} to={"/"}>Home</Link>
                            </li>
                            <li>
                                <Link className={`dashboard_title ${isActive("/funding")}`} to={"/funding"}>Funding</Link>
                            </li>
                            <li>
                                <Link className={`dashboard_title ${isActive("/dashboard")}`} to={"/dashboard"}>Dashboard</Link>
                            </li>
                            <li>
                                <Link className={`dashboard_title ${isActive("/governance")}`} to={"/governance"}>Governance</Link>
                            </li>
                            <li>
                                <Link className={`dashboard_title ${isActive("/projects")}`} to={"/projects"}>Projects</Link>
                            </li>
                            <li>
                                <Link className={`dashboard_title ${isActive("/research")}`} to={"/research"}>Research</Link>
                            </li>
                            <li>
                                <Link className={`dashboard_title ${isActive("/documents")}`} to={"/documents"}>Documents</Link>
                            </li>
                        </ul>

                        {/* <button className="hdr_mobcnnt_btn" onClick={handleBotStatusOpen}>
                            Connect Wallet
                        </button> */}

{isConnected && wallet?.address ? (
  <div className="wallet-container" onClick={disconnectWallet}>
    {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
    <span className="disconnect-tooltip hdr_mobcnnt_btn">Disconnect Wallet</span>
  </div>
) : (
  <button className="hdr_mobcnnt_btn" onClick={handleBotStatusOpen}>
    Connect Wallet
  </button>
)}

                    </div>
                </div>
            </div>
            <nav>
                <Drawer
                    variant="temporary"
                    className='hdr_mob_drawer'
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true, // Better open performance on mobile.
                    }}
                >
                    {drawer}
                </Drawer>
            </nav>

             <Modal
                open={isBotStatusActive}
                onClose={handleBotStatusClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
              >
                <Box sx={style} className="bot_modal_box bot_modal_boxheader bot_modal_boxnew">
                 <Connectwalletpopup handleBotClose={handleBotStatusClose}  connectWallet={connectWallet} />
                 {/* <Connectwalletpopup handleBotClose={handleBotStatusClose} connectWallet={connectWallet} /> */}
                </Box>
              </Modal>
        </div>
    )
}

export default Header