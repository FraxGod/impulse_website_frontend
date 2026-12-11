import React ,{useEffect,useState}from 'react'
import { useNavigate } from "react-router-dom";
import './documents.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ImageComponent from '../../components/ImageComponent/ImageComponent'
import { Link } from 'react-router-dom'
import { GoArrowUpRight } from "react-icons/go";

import nodata from "../../assets/images/NDF.png"
import { getMethod, postMethod } from "../../core/service/common.api";
import apiService from "../../core/service/detail";
import Skeleton from "@mui/material/Skeleton";

const Documents = () => {

  const navigate = useNavigate();

  const documnetCardDetail = [
    {
      id:1 ,
      img: `docmt_crd_img1.webp`,
      heading:`Platform Overview`,
      description: `Introduction to the Crowdfunding DAO, investment thesis, and operational model`,
      listHead1: `Delegation Process`,
      listHead2: `Voting Rules`,
      listHead3: `Proposal Types`,
      listHead4: `Quorum & Majority`,
    },
    {
      id:2 ,
      img: `docmt_crd_img2.webp`,
      heading:`On-Chain Architecture`,
      description: `Smart contract documentation, roles, and security mechanisms`,
      listHead1: `Smart Contracts`,
      listHead2: `Security Audits`,
      listHead3: `Multisig Configuration`,
      listHead4: `Timelock Mechanisms`,
    },
    {
      id:3 ,
      img: `docmt_crd_img3.webp`,
      heading:`Initial Funding & IMP`,
      description: `How to participate in funding rounds and claim IMP governance tokens`,
      listHead1: `Funding Process`,
      listHead2: `IMP Distribution`,
      listHead3: `Claiming Tokens`,
      listHead4: `Wallet Limits`,
    },
    {
      id:4 ,
      img: `docmt_crd_img4.webp`,
      heading:`Treasury & NAV`,
      description: `Treasury management, NAV calculation, and yield generation strategies`,
      listHead1: `sfrxUSD Vault Strategy`,
      listHead2: `POL Management`,
      listHead3: `NAV Methodology`,
      listHead4: `Performance Tracking`,
    },
    {
      id:5 ,
      img: `docmt_crd_img5.webp`,
      heading:`Governance`,
      description: `On-chain governance rules, delegation, voting, and proposal creation`,
      listHead1: `Delegation Process`,
      listHead2: `Voting Rules`,
      listHead3: `Proposal Types`,
      listHead4: `Quorum & Majority`,
    },
    {
      id:6 ,
      img: `docmt_crd_img6.webp`,
      heading:`Project Selection & Risk`,
      description: `Due diligence framework and risk management policies`,
      listHead1: `Selection Criteria`,
      listHead2: `Risk Assessment`,
      listHead3: `Deal Structures`,
      listHead4: `Monitoring Process`,
    },
    {
      id:7 ,
      img: `docmt_crd_img7.webp`,
      heading:`Legal & Compliance`,
      description: `Legal structure, regulatory considerations, and compliance framework`,
      listHead1: `Delaware Entity`,
      listHead2: `Token Classification`,
      listHead3: `Investor Accreditation`,
      listHead4: `Risk Disclosures`,
    },
    {
      id:8 ,
      img: `docmt_crd_img8.webp`,
      heading:`Security`,
      description: `Platform security, best practices, and emergency procedures`,
      listHead1: `Smart Contract Security`,
      listHead2: `Multisig Operations`,
      listHead3: `Emergency Shutdown`,
      listHead4: `Bug Bounty`,
    },
  ]

  const faqContent = [
    {
      id: 1,
      question: `What is the Crowdfunding DAO?`,
      answer: `A DAO-governed decentralized crowdfunding platform for launching curated early-stage projects, built on Frax Finance infrastructure.`,
    },
    {
      id: 2,
      question: `How do I participate in the initial funding round?`,
      answer: `Connect your wallet, contribute frxUSD within the defined window (respecting per-wallet limits), and claim IMP tokens once the Soft Cap is reached.`,
    },
    {
      id: 3,
      question: `What is IMP?`,
      answer: `IMP is the governance token of the Crowdfunding DAO. It grants voting rights on proposals and represents proportional ownership of the platform's NAV.`,
    },
    {
      id: 4,
      question: `How does delegation work?`,
      answer: `You must delegate your IMP voting power to participate in governance. You can delegate to yourself or to another address. Delegation is gasless via EIP-2612 permit.`,
    },
    {
      id: 5,
      question: `What are the treasury allocation percentages?`,
      answer: `80% of raised funds go to the sfrxUSD vault for yield generation, 20% to Protocol-Owned Liquidity (POL) for the IMP/frxUSD pool.`,
    },
    {
      id: 6,
      question: `When can I liquidate my position?`,
      answer: `Liquidation proposals can only be created after 1 year from inception and require ≥2% IMP holdings plus the standard holding period.`,
    },
  ]
  const [faqLoading, setFaqLoading] = useState("");
  const [faqdata, setfaqdata] = useState([]);
  const [documentData, setdocumentData] = useState([]);
  const [documentDataLoading, setdocumentDataLoading] = useState(true);
  const [sectionData, setsectionData] = useState([]);
  const [keySourceData, setkeySourceData] = useState([]);
   const [keySourceDataLoading, setkeySourceDataLoading] = useState(false);

   useEffect(() => {
    get_faq_details();
    documet_section_get();
    Active_key_list_get()
  }, [0]);

  const get_faq_details = async () => {
    setFaqLoading(true);
    try {
      const data = {
        apiUrl: apiService.get_faq_details,
      };

      const response = await getMethod(data);
      setFaqLoading(false);

      if (response.status) {
        setfaqdata(response.data);
      } else {
      }
    } catch (err) {
      setFaqLoading(false);
      console.log(err);
    }
  };

  
  const documet_section_get = async () => {
    setdocumentDataLoading(true);
    try {
      const data = {
        apiUrl: apiService.documet_section_get,
      };

      const response = await getMethod(data);
      setdocumentDataLoading(false);

      if (response.status) {
        setsectionData(response.data);
      } else {
      }
    } catch (err) {
      setdocumentDataLoading(false);
      console.log(err);
    }
  };

  
  const Active_key_list_get = async () => {
    try {
      const data = {
        apiUrl: apiService.Active_key_list_get,
      };
setkeySourceDataLoading(true);
      const response = await getMethod(data);
setkeySourceDataLoading(false);

console.log("Active_key_list_get",response.data);
console.log("setkeySourceDataLoading",keySourceDataLoading)

      if (response.status) {
        setkeySourceData(response.data);
      } else {
setkeySourceDataLoading(false);

      }
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className='common_page_main'>
      <Header />
      <div className='common_page_cntWrp all_page_cntWrp docmt_pageWrp'>

        {/* section 1  */}
        <section className='docmt_head_sct all_cmmn_sct'>
          <div className='docmt_head_cont all_cmmn_cont'>
            <div className='docmt_head_wrp all_cmmn_wrp all_head_wrp'>
              <h1 className='all_cmmn_head'>Research & Insights</h1>
              <p className='all_cmmn_para'>
                In-depth analysis, project evaluations, and technical documentation from our research-driven approach to early-stage investing
              </p>
              <button className='docmt_head_btn'>
                <Link>
                  View Full Documentation (GitBook)
                  <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                </Link>
              </button>
            </div>
          </div>
        </section>

        {/* section 2 */}
        <section className='docmt_card_sct all_cmmn_sct'>
          <div className='docmt_card_cont all_cmmn_cont'>
            <div className='docmt_card_wrp all_cmmn_wrp'>
              {documentDataLoading ?
              <div className='docmt_card_row'>
                      <div  className='docmt_card_col'>
   <Skeleton   variant="rounded"
                  height={120}
                  // width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
</div>
    <div  className='docmt_card_col'>
   <Skeleton   variant="rounded"
                  height={120}
                  // width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
</div>
    <div  className='docmt_card_col'>
   <Skeleton   variant="rounded"
                  height={120}
                  // width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
</div>    <div  className='docmt_card_col'>
   <Skeleton   variant="rounded"
                  height={120}
                  // width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
</div>    <div  className='docmt_card_col'>
   <Skeleton   variant="rounded"
                  height={120}
                  // width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
</div>    <div  className='docmt_card_col'>
   <Skeleton   variant="rounded"
                  height={120}
                  // width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
</div>
</div>
              :
              <div className='docmt_card_row'>
                {
                  sectionData.map((item, index) => {
                    return (
                      <div key={index} className='docmt_card_col'>
                        <h5>
                          <img src={item.titleImage} alt={item.title} />

                          {/* <ImageComponent imgClass="" imgPic={item.titleImage} alt="docmt_crd_img" /> */}
                          {item.title}
                        </h5>
                        <p>{item.description}</p>
                            <ul className='docmt_card_list'>
                              {item.links?.map((link, linkIndex) => (

                                <li className='docmt_card_itm'>
                                <Link to="" onClick={() => window.open(link.link, '_blank', 'noopener,noreferrer')}>
                                  <h6>{link.linkName}</h6>
                                  <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                                </Link>
                              </li>
                            ))}
                          {/* <li className='docmt_card_itm'>
                            <Link>
                              <h6>{item.listHead1}</h6>
                              <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                            </Link>
                          </li>
                          <li className='docmt_card_itm'>
                            <Link>
                              <h6>{item.listHead2}</h6>
                              <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                            </Link>
                          </li>
                          <li className='docmt_card_itm'>
                            <Link>
                              <h6>{item.listHead3}</h6>
                              <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                            </Link>
                          </li>
                          <li className='docmt_card_itm'>
                            <Link>
                              <h6>{item.listHead4}</h6>
                              <ImageComponent imgClass="" imgPic={'arrow_img1.webp'} alt="arrow_img1" />
                            </Link>
                          </li> */}
                        </ul>
                      </div>
                    )
                  })
                }
              </div>}
            </div>
          </div>
        </section>

        {/* section 3  */}
        <section className='docmt_onchain_sct all_cmmn_sct'>
          <div className='docmt_onchain_cont all_cmmn_cont'>
            <div className='docmt_onchain_wrp all_cmmn_wrp'>
              <h4 className='all_cmmn_subhead'>Quick Links</h4>
              <div className='docmt_onchain_row'>
                 {keySourceDataLoading ?
               <> <div className=''>
                  <Skeleton   variant="rounded"
                  height={60}
                  width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
                </div> <div className=''>
                  <Skeleton   variant="rounded"
                  height={60}
                  width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
                </div> <div className=''>
                  <Skeleton   variant="rounded"
                  height={60}
                  width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
                </div> <div className=''>
                  <Skeleton   variant="rounded"
                  height={60}
                  width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
                </div> <div className=''>
                  <Skeleton   variant="rounded"
                  height={60}
                  width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
                </div> <div className=''>
                  <Skeleton   variant="rounded"
                  height={60}
                  width={450}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}  />
                </div></>
                : keySourceData.length > 0 ? keySourceData.map((item,i)=>{
                  return (
                <div className='docmt_onchain_col' onClick={() => window.open(item.link, '_blank', 'noopener,noreferrer')}>
                  <h6>{item.linkName}</h6>
                  <span ><GoArrowUpRight /></span>
                </div>
                  )
                }):""}
                {/* <div className='docmt_onchain_col'>
                  <h6>How to Participate</h6>
                  <span><GoArrowUpRight /></span>
                </div>
                <div className='docmt_onchain_col'>
                  <h6>Understanding IMP</h6>
                  <span><GoArrowUpRight /></span>
                </div>
                <div className='docmt_onchain_col'>
                  <h6>Governance Tutorial</h6>
                  <span><GoArrowUpRight /></span>
                </div>
                <div className='docmt_onchain_col'>
                  <h6>Smart  Contract Addresses</h6>
                  <span><GoArrowUpRight /></span>
                </div>
                <div className='docmt_onchain_col'>
                  <h6>Security Audits</h6>
                  <span><GoArrowUpRight /></span>
                </div> */}
              </div>
            </div>
          </div>
        </section>

        {/* section 4  */}
        {faqLoading ?
     <section className='docmt_faqCnt_sct all_cmmn_sct'>
          <div className='docmt_faqCnt_cont all_cmmn_cont'>
            <div className='docmt_faqCnt_wrp all_cmmn_wrp'>
              <Skeleton
                  variant="rounded"
                  height={500}
                  width={1300}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}
                />
            </div>
            </div>
        </section>
        :
        <section className='docmt_faqCnt_sct all_cmmn_sct'>
          <div className='docmt_faqCnt_cont all_cmmn_cont'>
            <div className='docmt_faqCnt_wrp all_cmmn_wrp'>
              <h4 className='all_cmmn_subhead'>Frequently Asked Questions</h4>
              <div className='docmt_faqCnt_main'>
                <div class="accordion docmt_faq_accd" id="accordionExample">
                      {faqdata?.length > 0 ? (
                        faqdata.map((faq, index) => {
                          const headingId = `heading${index}`;
                          const collapseId = `collapse${index}`;
                          const isFirst = index === 0;
                          return (
                            <div class="accordion-item" key={index}>
                              <h2 class="accordion-header" id={headingId}>
                                <button
                                  class={`accordion-button ${
                                    !isFirst ? "collapsed" : ""
                                  }`}
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target={`#${collapseId}`}
                                  aria-expanded={isFirst ? "true" : "false"}
                                  aria-controls={collapseId}
                                >
                                  <span>{index + 1}</span>
                                  {faq.question}
                                </button>
                              </h2>
                              <div
                                id={collapseId}
                                class={`accordion-collapse collapse ${
                                  isFirst ? "show" : ""
                                }`}
                                aria-labelledby={headingId}
                                data-bs-parent="#accordionExample"
                              >
                                <div class="accordion-body">
                                  <p>{faq.answer}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="empty_data text-center mt-3">
                          <div className="empty_data_img">
                            <img
                            src={nodata}
                              width={200}
                              alt=""
                            />
                          </div>
                          {/* <div className="no_records_text">No Faq Found</div> */}
                        </div>
                      )}
                    </div>
              </div>
            </div>
          </div>
        </section>
}

      </div>
      <Footer />
    </div>
  )
}

export default Documents