import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import React from "react";
import { useLanguage } from "../LanguageContext";
import { Helmet } from "react-helmet-async";
import parse from "html-react-parser";

function AnnualReport() {
  const API_URL = process.env.REACT_APP_API_URL;
  const IMG_BASE_URL = process.env.REACT_APP_API_BASE_URL_img;
  const { lang } = useLanguage();

  const [apiData, setApiData] = useState([]);
  const [PageData, setPageData] = useState(null);
  const [selectedYear, setSelectedYear] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  const { slug } = useParams();

  const getPage = async () => {
    if (!slug) return;

    try {
      const res = await axios.get(`${API_URL}/pages/get/slug/${slug}`, {
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        },
      });

      setPageData(res.data?.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getData = async (id) => {
    try {
      const res = await axios.get(`${API_URL}/PublicationsRoutes/get/web`, {
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        },
      });
      //   console.log("res.data?.data", res.data?.data);

      const activeData = (res.data?.data || []).filter(
        (item) => item?.isActive === true && item?.category === "AnnualReport",
      );

      setApiData(activeData);
      //   latest year find
      const latestYear = Math.max(...activeData.map((item) => item.year));
      setSelectedYear(String(latestYear));

      const defaultFiltered = activeData.filter(
        (item) => item.year === latestYear,
      );

      setFilteredData(defaultFiltered);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    getPage();
  }, [slug]);

  useEffect(() => {
    getData();
  }, []);

  const handleFilter = () => {
    if (!selectedYear) {
      setFilteredData(apiData);
      return;
    }

    const filtered = apiData.filter(
      (item) => String(item.year) === String(selectedYear),
    );

    setFilteredData(filtered);
  };

  //   console.log("filteredData", filteredData);
  //   console.log("apiData", apiData);
  return (
    <div className="main-wrapper">
      {/* ================= SEO START ================= */}
      <Helmet>
        <title>{PageData?.pageTitle?.[lang] || "Technical Staff"}</title>

        <meta
          name="description"
          content={PageData?.metaDescription?.[lang] || ""}
        />

        <meta name="keywords" content={PageData?.keyWord?.[lang] || ""} />

        <meta property="og:title" content={PageData?.pageTitle?.[lang]} />
        <meta
          property="og:description"
          content={PageData?.metaDescription?.[lang]}
        />
        <meta
          property="og:image"
          content={`${IMG_BASE_URL}/${PageData?.photo}`}
        />
      </Helmet>
      {/* ================= SEO END ================= */}

      <section
        className="banner-section position-relative"
        style={{
          backgroundImage: `url(${IMG_BASE_URL}/${PageData?.photo})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="banner-title z_index1">
                <h1 className="banner-slider-title fw-500 text-white">
                  {PageData?.pageTitle?.[lang]}
                </h1>
                <ul className="breadcrumb-area m-0 p-0">
                  <li>
                    <Link to={"/"}>Home</Link>
                  </li>
                  <li>
                    <i className="fa-solid fa-angle-right"></i>
                  </li>
                  <li className="breadcrumb-title">
                    {PageData?.pageTitle?.[lang]}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* .list-details .fa-circle-check */}
      <section className="institution-section body-shape section-padding">
        <div className="container">
          <div className="row row-gap">
            <div className="col-12">
              <div className="seach-area">
                <div className="d-flex align-items-center gap-2">
                  <label className="fw-600 fs-16 m-0 year-label">Year</label>
                  <select
                    className="form-select year-select year-field-select"
                    style={{ width: "20vw" }}
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                  >
                    {apiData?.map((item, index) => {
                      return <option key={index}>{item?.year}</option>;
                    })}
                  </select>
                 
                  <button
                    className="theme-bg p-2 rounded-1"
                    onClick={handleFilter}
                  >
                    Apply
                  </button>
                </div>
                {/* <h2 className="section-title fs-48 fw-600 m-0">
                  Annual Report
                </h2> */}
              </div>
              <div className="collaborations-grid common-space">
                {filteredData?.map((item, index) => {
                  return (
                    <div className="single-collaborations-card">
                      <div className="list-details">
                        <div className="sr-number">
                          {/* <i className="fa-solid fa-circle-check fs-22"></i> */}
                          {/* <span className="card-number fs-16 fw-600">
                        <span className="position-relative">01</span>
                      </span> */}
                        </div>
                        <p
                          className="title-name m-0 fw-600 fs-16 slow-effect"
                          dangerouslySetInnerHTML={{
                            __html: item?.title?.[lang],
                          }}
                        />

                        {/* <a className="view-btn" href="#">
                      View Details<i className="fa-solid fa-angle-right"></i>
                    </a> */}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AnnualReport;
