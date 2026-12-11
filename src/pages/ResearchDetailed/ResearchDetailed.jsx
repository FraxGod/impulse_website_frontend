import React, { useEffect, useState } from "react";
import "./researchDetailed.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ImageComponent from "../../components/ImageComponent/ImageComponent";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { TiArrowBack } from "react-icons/ti";
import { researchDetailData } from "./data";
import moment from "moment"
import { toast } from "react-toastify";
import { postMethod, getMethod } from "../../core/service/common.api";
import { FacebookShareButton, TwitterShareButton, FacebookIcon, TwitterIcon ,WhatsappShareButton,WhatsappIcon} from "react-share";
import apiService from "../../core/service/detail";
import Skeleton from "@mui/material/Skeleton";
import { FaCopy } from "react-icons/fa6";
import {
  addBookmark,
  removeBookmark,
  isBookmarked,
} from "../../core/lib/bookmark";
const ResearchDetailed = () => {
  const navigation = useNavigate();
  const [status, setStatus] = useState("Portfolio Update");

  const handleGoBack = () => {
    // navigation(-1);
    navigation("/research")
  };
  const { state } = useLocation();
  const [loading, setLoading] = useState("");
  const [blogdata, setblogdata] = useState({});
  const [shareUrl, setshareUrl] = useState("");
  const [title, settitle] = useState("");
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const copyLink = () => {
    console.log(shareUrl, "shareUrl");
    navigator.clipboard
      .writeText(shareUrl)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => console.error("Failed to copy!", err));
  };
  useEffect(() => {
    get_blog_details();
  }, [0]);

  const get_blog_details = async () => {
    setLoading(true);
    try {
      console.log(window.location.href.split("/")[3],"window.location.href.split("/")[1]")
      const obj = {
        slug: window.location.href.split("/")[3] || state.slug
         
      };
      const data = {
        apiUrl: apiService.get_blog_details,
        payload: obj,
      };

      const response = await postMethod(data);
      setLoading(false);

      if (response.status) {
        setblogdata(response.data);
         setBookmarked(isBookmarked(response.data._id));
  console.log(isBookmarked(response.data._id))
        const url = `${window.location.origin}/${response.data?.slug}`;
        setshareUrl(url);
        settitle(`Check this ${response.data.tittle}`);
      } else {
      }
    } catch (err) {
      setLoading(false);
      console.log(err);
    }
  };
  const [bloglist, setbloglist] = useState([]);

  useEffect(() => {
    get_blog_list();
  }, [0]);

  const get_blog_list = async (page) => {
    setLoading(true);
    try {
      const data = {
        apiUrl: apiService.get_blog_list,
        payload: {
            slug: window.location.href.split("/")[3] || state.slug
        },
      };

      const response = await postMethod(data);
      setLoading(false);

      if (response.success) {
        setbloglist(response.data);
      } else {
      }
    } catch (err) {
      setLoading(false);
      console.log(err);
    }
  };

  const [bookmarked, setBookmarked] = useState(false);


  const toggleBookmark = () => {
    console.log(bookmarked,"bookmarked")
    if (bookmarked) {
      console.log(blogdata,"--")
      removeBookmark(blogdata._id);
    } else {
      addBookmark(blogdata._id);
    }
    setBookmarked(!bookmarked);
  };

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
 const [buttonload,setbuttonload]=useState(false);
  const validateEmail = (email) => {
    const pattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    return pattern.test(email);
  };

  const handleSubscribe = async () => {
    setError("");

    if (!email) {
      setError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Enter a valid email");
      return;
    }

    try {
      const obj = {
        email: email,
      };

      const data = {
        apiUrl: apiService.subscribe, // 👈 you set correct API
        payload: obj,
      };

      setbuttonload(true);
      const resp = await postMethod(data);
      setbuttonload(false);

      if (resp.status) {
        toast.success(resp.Message);
        setEmail("");
      } else {
        toast.error(resp.Message);
        setEmail("");
      }
    } catch (err) {
      console.log(err)
      setError("Network error");
    }

    setbuttonload(false);
  };
  return (
    <div className="common_page_main">
      <Header />
      <div className="common_page_cntWrp all_page_cntWrp rsch_pageWrp">
        <section className="back_sct all_cmmn_sct">
          <div className="back_cont all_cmmn_cont">
            <div className="back_wrp all_cmmn_wrp all_head_wrp">
              <div className="cmmn_top_backBtn" onClick={handleGoBack}>
                <span>
                  <TiArrowBack />
                </span>
                Back to projects
              </div>
            </div>
          </div>
        </section>

        {!loading ? (
          <>
            {/* section 1  */}
            <section className="rsch_head_sct all_cmmn_sct">
              <div className="rsch_head_cont all_cmmn_cont">
                <div className="rsch_head_wrp all_cmmn_wrp">
                  <span
                    className={`
                ${
                  status.toLocaleLowerCase() == "portfolio update"
                    ? "bdgPorUpdt"
                    : status.toLocaleLowerCase() == "project spotlight"
                    ? "bdgProSpot"
                    : status.toLocaleLowerCase() == "governance"
                    ? "bdgGovern"
                    : status.toLocaleLowerCase() == "technical"
                    ? "bdgTechn"
                    : status.toLocaleLowerCase() == "ecosystem"
                    ? "bdgEcosyt"
                    : ""
                }
                `}
                  >{blogdata ? blogdata.category : ""}
                    {/* Portfolio Update */}
                  </span>
                  <h1 className="all_cmmn_head">
                    {/* Q4 2025 Portfolio Performance Review */}
                    {blogdata ? blogdata.tittle : ""}
                  </h1>
                  <p className="all_cmmn_para">
                    {/* Comprehensive analysis of our funded projects' performance
                    in the fourth quarter */}
                    {blogdata ? blogdata.description : ""}
                  </p>

                  <div className="rsch_tmDt_wrp">
                    <ul className="rsch_tmDt_lst">
                      <li className="rsch_tmDt_Itm">
                        <ImageComponent
                          imgClass=""
                          imgPic={"res_prsGrpImg.webp"}
                          alt="res_prsGrpImg"
                        />
                        <span>                    {blogdata ? blogdata.team : ""}
</span>
                      </li>
                      <li className="rsch_tmDt_Itm">
                        <ImageComponent
                          imgClass=""
                          imgPic={"res_caldeImg.webp"}
                          alt="res_caldeImg"
                        />
                        <span>{blogdata ? moment(blogdata.created_at).format('lll') : ""}</span>
                      </li>
                      <li className="rsch_tmDt_Itm">
                        <ImageComponent
                          imgClass=""
                          imgPic={"eyeicon.png"}
                          alt="res_timeImg"
                        />
                        <span>{blogdata ? blogdata.userCount : "0"}</span>
                      </li>
                    </ul>
                    <div className="rsch_bokShr_wrp">
                      <div className="rsch_bokShr_Itm" onClick={toggleBookmark}>
                       
                       {bookmarked ?
                       <ImageComponent
                          imgClass=""
                          imgPic={"bmfill.png"}
                          alt="res_bookmrkImg"
                        />:<ImageComponent
                          imgClass=""
                          imgPic={"res_bookmrkImg.webp"}
                          alt="res_bookmrkImg"
                        />
                       }
                        
                        <span>Bookmark</span>
                      </div>
                      <div className="rsch_bokShr_Itm" onClick={() => setOpen(!open)}>
                        <ImageComponent
                          imgClass=""
                          imgPic={"res_shareImg.webp"}
                          alt="res_shareImg"
                        />
                        <span>Share</span>

                           <div className="share-container">
      {open && (
        <div className="share-icons">
          <FacebookShareButton url={shareUrl} quote={title}>
            <FacebookIcon size={32} round />
          </FacebookShareButton>

          <TwitterShareButton url={shareUrl} title={title}>
            <TwitterIcon size={32} round />
          </TwitterShareButton>

          <WhatsappShareButton url={shareUrl} title={title}>
            <WhatsappIcon size={32} round />
          </WhatsappShareButton>

          <button
            className={`copy-btn ${copied ? "copied" : ""}`}
            onClick={copyLink}
          >
            {copied ? "✓" :  <FaCopy/>}
          </button>
        </div>
      )}
    </div>

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* section 2 */}
            <section className="rschDtl_cntMan_sct all_cmmn_sct">
              <div className="rschDtl_cntMan_cont all_cmmn_cont">

                 {/* <div className="rschDtl_cntMan_wrp all_cmmn_wrp">
             <img src={blogdata?blogdata.bannerImage:""} className='maretsize_mg' />
            </div> */}
          <div
            className=" rschDtl_cntMan_wrp all_cmmn_wrp rschDtl_cntDtl_para"
            dangerouslySetInnerHTML={{ __html: blogdata?blogdata.content_description:"" }}
          ></div>
                {/* <div className="rschDtl_cntMan_wrp all_cmmn_wrp">
                  <div className="rschDtl_cntDtl_wrp">
                    <h2 className="rschDtl_cntDtl_head">Introduction</h2>
                    <p className="rschDtl_cntDtl_para">
                      As we close out Q4 2025, we're proud to present a
                      comprehensive review of our portfolio performance. This
                      quarter has been marked by significant milestones across
                      our funded projects, demonstrating the strength of our
                      investment thesis and the dedication of our project teams.
                    </p>
                    <ImageComponent
                      imgClass="reschDtl_img reshdDtl_image1"
                      imgPic={"reschDtl_img1.webp"}
                      alt="reschDtl_img"
                    />
                  </div>
                  <div className="rschDtl_cntDtl_wrp">
                    <h2 className="rschDtl_cntDtl_head">
                      Overall Portfolio Performance
                    </h2>
                    <p className="rschDtl_cntDtl_para">
                      Our portfolio of 12 funded projects delivered an average
                      milestone completion rate of 87%, exceeding our Q4 target
                      of 75%. This strong performance reflects both rigorous
                      project selection and effective post-investment support.
                    </p>
                    <p className="rschDtl_cntDtl_para">
                      Total Value Locked (TVL) across all portfolio projects
                      reached $45M, representing a 34% increase from Q3. This
                      growth was primarily driven by our DeFi infrastructure
                      investments, which saw exceptional user adoption.
                    </p>
                    <p className="rschDtl_cntDtl_para">
                      The portfolio generated $1.2M in protocol revenue this
                      quarter, with 40% being directed back to the DAO treasury
                      through revenue-sharing agreements established during
                      funding negotiations.
                    </p>
                  </div>
                  <div className="rschDtl_cntDtl_wrp">
                    <h2 className="rschDtl_cntDtl_head">
                      Top Performing Projects
                    </h2>
                    <p className="rschDtl_cntDtl_para">
                      DeFi Yield Aggregator emerged as our star performer,
                      achieving all Q4 milestones ahead of schedule. The
                      protocol now manages over $15M in TVL and has processed
                      more than 50,000 transactions since its October launch.
                    </p>
                    <p className="rschDtl_cntDtl_para">
                      RWA Tokenization Platform successfully tokenized its first
                      real-world asset - a $2M commercial property portfolio.
                      This milestone validates the platform's technical
                      infrastructure and regulatory framework.
                    </p>
                    <p className="rschDtl_cntDtl_para">
                      The AI Infrastructure Protocol launched its mainnet in
                      November, attracting 200+ developers and processing 1M+ AI
                      inference requests in its first month of operation.
                    </p>

                    <div className="rschDtl_cnt_mltImWrp">
                      <div className="rschDtl_cnt_mltImItm">
                        <ImageComponent
                          imgClass=""
                          imgPic={"reschDtl_Itmimg1.webp"}
                          alt="reschDtl_Itmimg"
                        />
                      </div>
                      <div className="rschDtl_cnt_mltImItm">
                        <ImageComponent
                          imgClass=""
                          imgPic={"reschDtl_Itmimg2.webp"}
                          alt="reschDtl_Itmimg"
                        />
                      </div>
                      <div className="rschDtl_cnt_mltImItm">
                        <ImageComponent
                          imgClass=""
                          imgPic={"reschDtl_Itmimg3.webp"}
                          alt="reschDtl_Itmimg"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="rschDtl_cntDtl_wrp">
                    <h2 className="rschDtl_cntDtl_head">
                      Key Metrics and KPIs
                    </h2>
                    <p className="rschDtl_cntDtl_para">
                      User Growth: Aggregate user base across all projects grew
                      to 125,000 active users, up 56% from Q3. This demonstrates
                      strong product-market fit across multiple verticals.
                    </p>
                    <p className="rschDtl_cntDtl_para">
                      Transaction Volume: Combined transaction volume reached
                      $230M, representing a 41% quarter-over-quarter increase.
                      This growth indicates increasing real-world usage beyond
                      speculative activity.
                    </p>
                    <p className="rschDtl_cntDtl_para">
                      Developer Activity: Our infrastructure projects attracted
                      450+ developers, with 2,200+ GitHub commits across funded
                      repositories. This developer engagement is crucial for
                      long-term ecosystem sustainability.
                    </p>
                  </div>

                  <div className="rschDtl_cntBnnr_wrp">
                    <div className="rschDtl_cntBnnr_man">
                      <h5>Interested in Impulse ? </h5>
                      <p>View Dashboard or participate in funding rounds</p>
                    </div>
                    <button className="rschDtl_cntBnnr_btn">
                      <Link>
                        Participate Now
                        <ImageComponent
                          imgClass=""
                          imgPic={"arrow_img2.webp"}
                          alt="arrow_img2"
                        />
                      </Link>
                    </button>
                  </div>

                  <div className="rschDtl_cntDtl_wrp">
                    <h2 className="rschDtl_cntDtl_head">
                      Challenges and Lessons Learned
                    </h2>
                    <p className="rschDtl_cntDtl_para">
                      Two projects experienced delays in milestone delivery due
                      to regulatory uncertainty in their target markets. We've
                      since implemented enhanced regulatory risk assessment in
                      our due diligence process.
                    </p>
                    <p className="rschDtl_cntDtl_para">
                      One project struggled with initial user acquisition,
                      teaching us the importance of go-to-market strategy
                      evaluation during the funding process. We've now added
                      marketing expertise to our investment committee.
                    </p>
                  </div>
                  <div className="rschDtl_cntDtl_wrp">
                    <h2 className="rschDtl_cntDtl_head">
                      Looking Ahead to Q1 2026
                    </h2>
                    <p className="rschDtl_cntDtl_para">
                      We're entering Q1 2026 with strong momentum. Five new
                      funding proposals are currently in our governance
                      pipeline, spanning DeFi, gaming, and infrastructure
                      categories.
                    </p>
                    <p className="rschDtl_cntDtl_para">
                      Our POL strategy will expand to include three additional
                      DEX pools, providing deeper liquidity for GVT while
                      generating additional yield for the treasury.
                    </p>
                    <p className="rschDtl_cntDtl_para">
                      We're implementing a quarterly project health check
                      process, including mandatory reporting on technical
                      progress, user metrics, and financial sustainability.
                    </p>
                    <ImageComponent
                      imgClass="reschDtl_img reshdDtl_image2"
                      imgPic={"reschDtl_img2.webp"}
                      alt="reschDtl_img"
                    />
                  </div>
                  <div className="rschDtl_cntDtl_wrp">
                    <h2 className="rschDtl_cntDtl_head">Conclusion</h2>
                    <p className="rschDtl_cntDtl_para">
                      Q4 2025 demonstrated the viability of our crowdfunding DAO
                      model. Strong project performance, combined with rigorous
                      governance and active community participation, positions
                      us well for continued growth. We remain committed to
                      transparency, disciplined capital allocation, and
                      supporting builders creating real value in the crypto
                      ecosystem.
                    </p>
                  </div>
                </div> */}
              </div>
            </section>

            {/* section 3 */}
            <section className="rschDtl_mrRsch_sct all_cmmn_sct">
              <div className="rschDtl_mrRsch_cont all_cmmn_cont">
                <div className="rschDtl_mrRsch_wrp all_cmmn_wrp">
                  <div className="rschDtl_mrRsch_top" onClick={()=>navigation("/research")}>
                    <h5>More Research</h5>
                    <span>
                      View all
                      <ImageComponent
                        imgClass=""
                        imgPic={"arrow_img2.webp"}
                        alt="arrow_img2"
                      />
                    </span>
                  </div>
                  <div className="reschDtl_cntRowWrp">
                    <div className="resech_tab_cntRow">
                      {bloglist?.length > 0 ? (
                        bloglist.map((item, index) => {
                          return (
                            <div key={index} className="resech_tab_cntCol">
                              <div className="resech_tab_cnttop">
                                <h1>{item.tittle}</h1>
                                <span
                                  className={`
                                          ${
                                            item.category.toLocaleLowerCase() ==
                                            "all"
                                              ? "portfolioUpdate_cntTp"
                                              : item.category.toLocaleLowerCase() ==
                                                "portfolio update"
                                              ? "portfolioUpdate_cntTp"
                                              : item.category.toLocaleLowerCase() ==
                                                "project spotlight"
                                              ? "projectSpotlight_cntTp"
                                              : item.category.toLocaleLowerCase() ==
                                                "governance"
                                              ? "governance_cntTp"
                                              : item.category.toLocaleLowerCase() ==
                                                "technical"
                                              ? "technical_cntTp"
                                              : item.category.toLocaleLowerCase() ==
                                                "ecosystem"
                                              ? "ecosystem_cntTp"
                                              : ""
                                          }
                                        `}
                                >
                                  {item.category}
                                </span>
                              </div>
                              <p className="resech_tab_cntDescp">
                                  {item.description.slice(0, 150)}...
                              </p>
                              <div className="resech_tab_DteTim">
                                <p>
                                  <ImageComponent
                                    imgClass={""}
                                    imgPic={"res_prsGrpImg.webp"}
                                    alt="res_prsGrpImg"
                                  />
                                  <span>{item.team}</span>
                                </p>
                                <p>
                                  <ImageComponent
                                    imgClass={""}
                                    imgPic={"res_caldeImg.webp"}
                                    alt="res_caldeImg"
                                  />{" "}
                                  <span>{moment(item.created_at).format("lll")}</span>
                                </p>
                                <p>
                                  <ImageComponent
                                    imgClass={""}
                                    imgPic={"eyeicon.png"}
                                    alt="res_timeImg"
                                  />{" "}
                                  <span>{item.userCount}</span>
                                </p>
                              </div>
                              <button className="resech_tab_redMore">
                                <Link to={`/${item.slug}`} state={{ slug: item.slug }}>
                                  Read more
                                  <ImageComponent
                                    imgClass={""}
                                    imgPic={"arrow_img2.webp"}
                                    alt="arrow_img2"
                                  />
                                </Link>
                              </button>
                            </div>
                          );
                        })
                      ) : (
                        <div className="cmmn_tbl_noData">
                          <h6 className="cmmn_tbl_noTxt">No Data</h6>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="reschDtl_email_wrp">
                    <div className="resch_email_wrp">
                      <h3>Stay Updated</h3>
                      <p>
                        Subscribe to our research newsletter to receive monthly
                        insights, portfolio updates, and deep dives into our
                        investment thesis.
                      </p>
                      <div className="resch_email_input">
                        {/* <input type="text" placeholder="Enter your email id" value={email}
                  name="email"
                  onChange={(e) =>{
                    if(e.target.value)
                     setEmail(e.target.value) 
                  }} /> */}
                  <input
  type="email"
  value={email}
  onChange={(e) => {
    const value = e.target.value;
    setEmail(value);

    if (!value) {
      setError("Email is required");
    } else if (!validateEmail(value)) {
      setError("Enter a valid email");
    } else {
      setError(""); // ✅ hide error
    }
  }}
/>

{error && <p className="error">{error}</p>}

                    <button onClick={handleSubscribe} disabled={buttonload}>
                  {buttonload ? "Processing..." : "Manage delegate"}
                </button>

                      </div>
              {error && <p className="error_msg">{error}</p>}

                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="rsch_head_sct all_cmmn_sct">
            <div className="rsch_head_cont all_cmmn_cont">
              <div className="rsch_head_wrp all_cmmn_wrp">
                <Skeleton
                  variant="rounded"
                  height={20}
                  width={200}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}
                />
                <Skeleton
                  variant="rounded"
                  height={50}
                  width={700}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}
                />
                <Skeleton
                  variant="rounded"
                  height={30}
                  width={700}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}
                />
                <div className="d-flex gap-4 justify-content-between">
                  <div className="d-flex gap-2">
                    {" "}
                    <Skeleton
                      variant="rounded"
                      height={30}
                      width={200}
                      className="mb-3 ml-7"
                      sx={{
                        bgcolor: "#212529",
                        borderRadius: "6px",
                      }}
                    />{" "}
                    <Skeleton
                      variant="rounded"
                      height={30}
                      width={200}
                      className="mb-3 ml-7"
                      sx={{
                        bgcolor: "#212529",
                        borderRadius: "6px",
                      }}
                    />{" "}
                    <Skeleton
                      variant="rounded"
                      height={30}
                      width={200}
                      className="mb-3 ml-7"
                      sx={{
                        bgcolor: "#212529",
                        borderRadius: "6px",
                      }}
                    />{" "}
                  </div>
                  <div className="d-flex gap-2">
                    <Skeleton
                      variant="rounded"
                      height={30}
                      width={200}
                      className="mb-3 ml-7"
                      sx={{
                        bgcolor: "#212529",
                        borderRadius: "6px",
                      }}
                    />{" "}
                    <Skeleton
                      variant="rounded"
                      height={30}
                      width={200}
                      className="mb-3 ml-7"
                      sx={{
                        bgcolor: "#212529",
                        borderRadius: "6px",
                      }}
                    />
                  </div>
                </div>
                <hr className="text-white" />
                <Skeleton
                  variant="rounded"
                  height={1000}
                  width={1650}
                  className="mb-3 ml-7"
                  sx={{
                    bgcolor: "#96929233",
                    borderRadius: "6px",
                  }}
                />
              </div>
            </div>
          </section>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default ResearchDetailed;
