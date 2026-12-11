import React, { useEffect, useState } from "react";
import "./research.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ImageComponent from "../../components/ImageComponent/ImageComponent";
import { Link, useNavigate } from "react-router-dom";
import { researchData, researchDataHeading, researchTabContent } from "./data";
import { IoMdSearch } from "react-icons/io";
import { CiCalendar } from "react-icons/ci";
import { SlClock } from "react-icons/sl";
import { FaArrowRightLong } from "react-icons/fa6";
import { CgSearch } from "react-icons/cg";
import ndf from "../../assets/images/NDF.png";
import { getMethod, postMethod } from "../../core/service/common.api";
import apiService from "../../core/service/detail";
import moment from "moment";
import { toast } from "react-toastify";
import Skeleton from "@mui/material/Skeleton";
const Research = () => {
  const navigation = useNavigate();

  const [tabActive, setTabActive] = useState(1);
  const [tabName, setTabName] = useState("All");
  const [researchAllData, setResearchAllData] = useState(researchData);
  console.log(tabName);
  const [blogHistory, setblogHistory] = useState([]);
  const [totalPage, setTotalpages] = useState(0);
  const [blogTopHistory, setblogTopHistory] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [filterKeyword, setFilterKeyword] = useState("");
  const [siteLoader, setSiteLoader] = useState(true);
  const [perpage, setperpage] = useState(9);
  useEffect(() => {
    tabFilter(tabName);
  }, [tabName]);

  const tabFilter = (tabName) => {
    const data = researchData.filter((item) => {
      if (item.tabTitle === tabName) {
        return item;
      } else if (tabName == "All") {
        return item;
      }
    });
    setResearchAllData(data);
  };

  useEffect(() => {
    setCurrentPage(1);
    fetchResearch(1, tabName, filterKeyword);
  }, [tabName, filterKeyword]);

  const fetchResearch = async (
    page = 1,
    tab = tabName,
    keyword = filterKeyword,
  ) => {
    console.log(tab, "tab");
    try {
      const obj = {
        limit: perpage,
        page,
        keyword,
        tab: tab === "All" ? "" : tab.replace(/\s+/g, ""), // backend handles empty = all
      };

      const data = {
        apiUrl: apiService.blogHistory, // 👈 you set correct API
        payload: obj,
      };

      setSiteLoader(true);
      const resp = await postMethod(data);
      setSiteLoader(false);

      if (resp.status) {
        setblogHistory(resp.listData);
        setblogTopHistory(resp.topItem);
        setTotalpages(resp.totalItems);
      }
    } catch (error) {
      console.log(error, "error");
      setSiteLoader(false);
    }
  };

  const Clickmore = () => {
    setperpage(perpage + 3);
    fetchResearch(1, tabName, filterKeyword);
  };
  const handleFilterChange = (e) => {
    const value = e.target.value;
    if (value.length === 1 && value.startsWith(" ")) return;
    setFilterKeyword(value);
  };

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [buttonload, setbuttonload] = useState(false);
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
      console.log(err);
      setError("Network error");
    }

    setbuttonload(false);
  };
  return (
    <div className="common_page_main">
      <Header />

      <div className="common_page_cntWrp all_page_cntWrp resechMain_pageWrp">
        {/* section 1 */}
        <section className="resch_head_sct all_cmmn_sct">
          <div className="resch_head_cont all_cmmn_cont">
            <div className="resch_head_wrp all_cmmn_wrp all_head_wrp">
              <h1 className="all_cmmn_head">Research & Insights</h1>
              <p className="all_cmmn_para">
                In-depth analysis, project evaluations, and technical
                documentation from our research-driven approach to early-stage
                investing
              </p>
            </div>
          </div>
        </section>

        {/* section 2 */}
        <section className="pjctLve_tab_sct all_cmmn_sct">
          <div className="pjctLve_tab_cont all_cmmn_cont">
            <div className="pjctLve_tab_wrp all_cmmn_wrp">
              <div className="research_tab_mainWrp">
                <div className="research_tabcnt_ser">
                  <span>
                    <CgSearch />
                  </span>
                  <input
                    type="text"
                    placeholder="Search by Tittle"
                    className="serch_input"
                    pattern="^[^\s].*"
                    value={filterKeyword}
                    maxLength={100}
                    onChange={handleFilterChange}
                  />
                </div>
                <ul
                  className="nav mb-3 common_tab_Wrp"
                  id="pills-tab"
                  role="tablist"
                >
                  {researchTabContent.map((item, i) => {
                    return (
                      <li
                        key={i}
                        onClick={() => {
                          setTabActive(item.id);
                          tabFilter(item.tabTitle);
                          setTabName(item.tabTitle);
                        }}
                        role="presentation"
                      >
                        <button
                          className={`${tabActive == item.id ? "active" : ""} govr_tab_btn`}
                          id={`pills-${item.tabTitle}-tab`}
                          data-bs-toggle="pill"
                          data-bs-target={`#pills-${item.tabTitle}`}
                          type="button"
                          role="tab"
                          aria-controls={`pills-${item.tabTitle}`}
                          aria-selected="true"
                        >
                          {item.tabTitle}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div
                className="tab-content resech_tab_content"
                id="pills-tabContent"
              >
                {researchTabContent.map((tabItem, i) => {
                  return (
                    <div
                      key={i}
                      className={`tab-pane fade resech_tab_cntpane ${tabActive == tabItem.id ? "show active" : ""}`}
                      id={`pills-${tabItem.tabTitle}`}
                      role="tabpanel"
                      aria-labelledby={`pills-${tabItem.tabTitle}-tab`}
                      tabIndex="0"
                    >
                      {siteLoader ? (
                        <>
                          <div className="resech_tab_topHdWrp">
                            <Skeleton
                              variant="rounded"
                              height={300}
                              width={2000}
                              className="mb-3 ml-7"
                              sx={{
                                bgcolor: "#96929233",
                                borderRadius: "6px",
                              }}
                            />
                          </div>

                          <div className="resech_tab_cntRow">
                            <div className="resech_tab_cntCol">
                              {" "}
                              <Skeleton
                                variant="rounded"
                                height={200}
                                width={500}
                                className="mb-3 ml-7"
                                sx={{
                                  bgcolor: "transparent",
                                  borderRadius: "6px",
                                }}
                              />
                            </div>
                            <div className="resech_tab_cntCol">
                              {" "}
                              <Skeleton
                                variant="rounded"
                                height={200}
                                width={500}
                                className="mb-3 ml-7"
                                sx={{
                                  bgcolor: "transparent",
                                  borderRadius: "6px",
                                }}
                              />
                            </div>
                            <div className="resech_tab_cntCol">
                              {" "}
                              <Skeleton
                                variant="rounded"
                                height={200}
                                width={500}
                                className="mb-3 ml-7"
                                sx={{
                                  bgcolor: "transparent",
                                  borderRadius: "6px",
                                }}
                              />
                            </div>
                            <div className="resech_tab_cntCol">
                              {" "}
                              <Skeleton
                                variant="rounded"
                                height={200}
                                width={500}
                                className="mb-3 ml-7"
                                sx={{
                                  bgcolor: "transparent",
                                  borderRadius: "6px",
                                }}
                              />
                            </div>
                            <div className="resech_tab_cntCol">
                              {" "}
                              <Skeleton
                                variant="rounded"
                                height={200}
                                width={500}
                                className="mb-3 ml-7"
                                sx={{
                                  bgcolor: "transparent",
                                  borderRadius: "6px",
                                }}
                              />
                            </div>
                            <div className="resech_tab_cntCol">
                              {" "}
                              <Skeleton
                                variant="rounded"
                                height={200}
                                width={500}
                                className="mb-3 ml-7"
                                sx={{
                                  bgcolor: "transparent",
                                  borderRadius: "6px",
                                }}
                              />
                            </div>
                          </div>
                        </>
                      ) : blogTopHistory ? (
                        <>
                          {" "}
                          <div className="resech_tab_topHdWrp">
                            {researchDataHeading.map((item, index) => {
                              return item.tabTitle == tabName ? (
                                <div className="resech_tab_topHdRow">
                                  <div
                                    className={`resech_tab_topHdCol1 
                                      ${
                                        item.tabTitle.toLocaleLowerCase() ==
                                        "all"
                                          ? "portfolioUpdate"
                                          : item.tabTitle.toLocaleLowerCase() ==
                                              "portfolio update"
                                            ? "PortfolioUpdate"
                                            : item.tabTitle.toLocaleLowerCase() ==
                                                "Project Spotlight"
                                              ? "projectSpotlight"
                                              : item.tabTitle.toLocaleLowerCase() ==
                                                  "governance"
                                                ? "governance"
                                                : item.tabTitle.toLocaleLowerCase() ==
                                                    "technical"
                                                  ? "technical"
                                                  : item.tabTitle.toLocaleLowerCase() ==
                                                      "ecosystem"
                                                    ? "ecosystem"
                                                    : ""
                                      } 
                                    `}
                                  >
                                    <ImageComponent
                                      imgClass={""}
                                      imgPic={item.img}
                                      alt="resch_tpImg"
                                    />
                                    <span className="resech_tab_topHdLogo">
                                      <ImageComponent
                                        imgClass={""}
                                        imgPic={"resch_imgLg.webp"}
                                        alt="resch_imgLg"
                                      />
                                    </span>
                                    <div className="research_dotsImg">
                                      <ImageComponent
                                        imgClass={""}
                                        imgPic={"research_dotsImg.webp"}
                                        alt="research_dotsImg"
                                      />
                                    </div>
                                  </div>
                                  <div
                                    className={`resech_tab_topHdCol2 
                                      ${
                                        item.tabTitle.toLocaleLowerCase() ==
                                        "all"
                                          ? "portfolioUpdate_cntTp"
                                          : item.tabTitle.toLocaleLowerCase() ==
                                              "portfolio update"
                                            ? "portfolioUpdate_cntTp"
                                            : item.tabTitle.toLocaleLowerCase() ==
                                                "project spotlight"
                                              ? "projectSpotlight_cntTp"
                                              : item.tabTitle.toLocaleLowerCase() ==
                                                  "governance"
                                                ? "governance_cntTp"
                                                : item.tabTitle.toLocaleLowerCase() ==
                                                    "technical"
                                                  ? "technical_cntTp"
                                                  : item.tabTitle.toLocaleLowerCase() ==
                                                      "ecosystem"
                                                    ? "ecosystem_cntTp"
                                                    : ""
                                      } 
                                      `}
                                  >
                                    <div className="resh_topHd_cl2bdgMain">
                                      <h4 className="resh_topHd_cl2Tlt">
                                        {blogTopHistory
                                          ? blogTopHistory.tittle
                                          : ""}
                                      </h4>
                                      <div className="resh_topHd_cl2bdg">
                                        {blogTopHistory
                                          ? blogTopHistory.category
                                          : "" == "All"
                                            ? "All"
                                            : blogTopHistory
                                              ? blogTopHistory.category
                                              : ""}
                                      </div>
                                    </div>
                                    <p className="resh_topHd_cl2Descp">
                                      {blogTopHistory
                                        ? blogTopHistory.description
                                        : ""}
                                    </p>
                                    <div className="resech_tab_DteTim">
                                      <p>
                                        <ImageComponent
                                          imgClass={""}
                                          imgPic={"res_prsGrpImg.webp"}
                                          alt="res_prsGrpImg"
                                        />
                                        <span>
                                          {blogTopHistory
                                            ? blogTopHistory.team
                                            : ""}
                                        </span>
                                      </p>
                                      <p>
                                        <ImageComponent
                                          imgClass={""}
                                          imgPic={"res_caldeImg.webp"}
                                          alt="res_caldeImg"
                                        />{" "}
                                        <span>
                                          {blogTopHistory
                                            ? moment(
                                                blogTopHistory.created_at,
                                              ).format("lll")
                                            : ""}
                                        </span>
                                      </p>
                                      <p>
                                        <ImageComponent
                                          imgClass={""}
                                          imgPic={"eyeicon.png"}
                                          alt="res_timeImg"
                                        />{" "}
                                        <span>
                                          {blogTopHistory
                                            ? blogTopHistory.userCount
                                            : ""}
                                        </span>
                                      </p>
                                    </div>
                                    <button className="resh_topHd_cl2Btn">
                                      <Link
                                        to={`/${blogTopHistory.slug}`}
                                        state={{ slug: blogTopHistory.slug }}
                                      >
                                        Read More
                                        <ImageComponent
                                          imgClass={""}
                                          imgPic={"arrow_img2.webp"}
                                          alt="arrow_img2"
                                        />
                                      </Link>
                                    </button>
                                  </div>
                                </div>
                              ) : null;
                            })}
                          </div>
                          <div className="resech_tab_cntRow">
                            {
                              blogHistory?.length > 0
                                ? blogHistory.map((item, index) => {
                                    return (
                                      <div
                                        key={index}
                                        className="resech_tab_cntCol"
                                      >
                                        <div className="resech_tab_cnttop">
                                          <h1>{item.tittle}</h1>
                                          <span
                                            className={`
                                          ${
                                            item.category == "All"
                                              ? "portfolioUpdate_cntTp"
                                              : item.category ==
                                                  "Portfolio Update"
                                                ? "portfolioUpdate_cntTp"
                                                : item.category ==
                                                    "Project Spotlight"
                                                  ? "projectSpotlight_cntTp"
                                                  : item.category ==
                                                      "Governance"
                                                    ? "governance_cntTp"
                                                    : item.category ==
                                                        "Technical"
                                                      ? "technical_cntTp"
                                                      : item.category ==
                                                          "Ecosystem"
                                                        ? "ecosystem_cntTp"
                                                        : ""
                                          }
                                        `}
                                          >
                                            {item.category}
                                          </span>
                                        </div>
                                        <p className="resech_tab_cntDescp">
                                          {item.description}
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
                                            <span>
                                              {moment(item.created_at).format(
                                                "lll",
                                              )}
                                            </span>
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
                                          <Link
                                            to={`/${item.slug}`}
                                            state={{ slug: item.slug }}
                                          >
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
                                : ""
                              // <div className='cmmn_tbl_noData'>
                              //   <h6 className='cmmn_tbl_noTxt'><img src={ndf}></img></h6>
                              // </div>
                            }
                          </div>
                        </>
                      ) : (
                        <div className="cmmn_tbl_noData">
                          <img src={ndf} width={400} height={200}></img>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* section 3 */}
        <section className="resch_email_sct all_cmmn_sct">
          <div className="resch_email_cont all_cmmn_cont">
            <div className="resch_email_wrp all_cmmn_wrp">
              <h3>Stay Updated</h3>
              <p>
                Subscribe to our research newsletter to receive monthly
                insights, portfolio updates, and deep dives into our investment
                thesis.
              </p>
              <div className="resch_email_input">
                {/* <input type='text' placeholder='Enter your email id' value={email}
                  name="email"
                  onChange={(e) => setEmail(e.target.value)} /> */}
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
                <button onClick={handleSubscribe} disabled={buttonload}>
                  {buttonload ? "Processing..." : "Manage delegate"}
                </button>
              </div>
            </div>
            {error && <p className="error_msg">{error}</p>}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Research;
