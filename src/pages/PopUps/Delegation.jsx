import React from 'react'
import Button from '@mui/material/Button';
import { IoMdClose } from "react-icons/io";
import ImageComponent from '../../components/ImageComponent/ImageComponent';
import { Link } from 'react-router-dom';
import { CgSearch } from "react-icons/cg";

const Delegation = ({closeStatus}) => {
  return (
      <div className='cmn_popup_wrp fundRnd_deligt_main'>
        <div className='cmmn_popup_header'>
            {/* <h3>Funding Round Ends In</h3> */}
            <span className='cmmn_popup_close delegation_cls' onClick={closeStatus} >
                <IoMdClose />
            </span>
        </div>
        <div className='cmmn_popup_body fundRund_bdy'>
                    <div className='fundRnd_deligt_main'>
                        <ImageComponent imgClass={''} imgPic={'alert_popup_img.webp'} alt={'alert_popup_img'} />
                        <h6>Delegation Required to Participate</h6>
                        <p>You own 12,450 GVT but have not delegated your votes yet. You cannot vote until you delegate (one-time operation).</p>
                        <div className='fundRnd_deligt_wrp'>
                            <Link className="fundRnd_deligt_btn">
                            <span>Delegate to Myself</span>
                        </Link>
                        <Link className="fundRnd_deligt_btn">
                            <span>Delegate option</span>
                            <ImageComponent imgClass={''} imgPic={'arrow_img2.webp'} alt={'arrow_img2'} />
                        </Link>
                        </div>
                    </div>
        </div>
    </div>
  )
}

export default Delegation