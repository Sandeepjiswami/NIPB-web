import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import React from "react";
import { useLanguage } from "../LanguageContext";
import { Helmet } from "react-helmet-async";

function ScientistDetails() {
  const API_URL = process.env.REACT_APP_API_URL;
  const IMG_BASE_URL = process.env.REACT_APP_API_BASE_URL_img;
  const { lang } = useLanguage();

  const [apiData, setApiData] = useState(null);
  const [PageData, setPageData] = useState(null);
  const { slug, id } = useParams();

  // console.log("id", id);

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

  const getData = async () => {
    if (!id) return;
    try {
      const res = await axios.get(`${API_URL}/ScientistRoutes/get/web/${id}`, {
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        },
      });
      // console.log("res.data?.data", res.data?.data);

      // setApiData(res.data?.data || []);
      // const activeData = (res.data?.data || []).filter(
      //   (item) => item.isActive === true,
      // );
      setApiData(res.data?.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    getPage();
  }, [slug]);

  useEffect(() => {
    getData();
  }, [id]);

  // console.log("apiData", apiData?.labProfile);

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
      {/* <div className="director-section section-padding">
        <div className="container">
          <div className="desk-header">
            <div className="row"></div>
          </div>
          <div className="row">
            <div className="col-md-5 col-lg-4 hover-effect">
              <div className="desk-image-area image-effect  position-relative">
                <div className="inner-desk-area">
                  <img
                    src={`${IMG_BASE_URL}/${apiData?.photo}`}
                    alt={apiData?.photoTitle}
                  />
                </div>
              </div>
              <div className="desk-info">
                <h6 className="desk-persion-title fw-600 text-white fs-20 mb-0">
                  {apiData?.scientistName?.[lang]}
                </h6>
                <p className="fs-16 text-white m-0">Director</p>
              </div>
            </div>
            <div className="col-md-7 col-lg-8 mt-4 mt-md-0">
              <div className="desk-content">
                <div className="director-contact">
                  <div className="director-contact-title fs-16 fw-600">
                    Email Id :
                  </div>
                  <p> {apiData?.email1}</p>
                </div>
                <div className="director-contact">
                  <div className="director-contact-title fs-16 fw-600">
                    Email Id :
                  </div>
                  <p> {apiData?.email2}</p>
                </div>
                <div className="director-contact">
                  <div className="director-contact-title fs-16 fw-600">
                    Phone :
                  </div>
                  <p> {apiData?.phone1}</p>
                </div>
                <div className="director-contact">
                  <div className="director-contact-title fs-16 fw-600">
                    Phone :
                  </div>
                  <p> {apiData?.phone2}</p>
                </div>
                <div className="director-contact">
                  <div className="director-contact-title fs-16 fw-600">
                    Education :
                  </div>
                  <p>{apiData?.education?.[lang]}</p>
                </div>
                <div className="desk-about-content"></div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* <section className="institution-section section-padding">
        <div className="container">
          <div className="row row-gap">
            <div className="col-12">
              <div className="section-heading">
                <h2 className="section-title fs-48 fw-600 m-0">
                  Research Interest
                </h2>
              </div>
              <div className="collaborations-grid common-space">
                <div className="single-collaborations-card">
                  <div className="list-details">
                    <div className="sr-number"></div>
                    <p
                      className="title-name m-0 fw-600 fs-16 slow-effect"
                      dangerouslySetInnerHTML={{
                        __html: apiData?.researchInterest?.[lang],
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="section-heading">
                <h2 className="section-title fs-48 fw-600 m-0">Awards & Honors</h2>
              </div>
              <div className="collaborations-grid common-space">
                <div className="single-collaborations-card">
                  <div className="list-details">
                    <div className="sr-number"></div>
                    <p
                      className="title-name m-0 fw-600 fs-16 slow-effect"
                      dangerouslySetInnerHTML={{
                        __html: apiData?.awards?.[lang],
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="section-heading">
                <h2 className="section-title fs-48 fw-600 m-0">
                  Externally FundedProjects
                </h2>
              </div>
              <div className="collaborations-grid common-space">
                <div className="single-collaborations-card">
                  <div className="list-details">
                    <div className="sr-number"></div>
                    <p
                      className="title-name m-0 fw-600 fs-16 slow-effect"
                      dangerouslySetInnerHTML={{
                        __html: apiData?.externallyFundedProjects?.[lang],
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="section-heading">
                <h2 className="section-title fs-48 fw-600 m-0">Major Courses</h2>
              </div>
              <div className="collaborations-grid common-space">
                <div className="single-collaborations-card">
                  <div className="list-details">
                    <div className="sr-number"></div>
                    <p
                      className="title-name m-0 fw-600 fs-16 slow-effect"
                      dangerouslySetInnerHTML={{
                        __html: apiData?.majorCourses?.[lang],
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="section-heading">
                <h2 className="section-title fs-48 fw-600 m-0">Publications</h2>
              </div>
              <div className="collaborations-grid common-space">
                <div className="single-collaborations-card">
                  <div className="list-details">
                    <div className="sr-number"></div>
                    <p
                      className="title-name m-0 fw-600 fs-16 slow-effect"
                      dangerouslySetInnerHTML={{
                        __html: apiData?.publications?.[lang],
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <div className="director-section section-padding body-shape position-relative overflow-hidden">
        {/* <img
          className="director-details-shape"
          src="images/shape/banner_shape.png"
          alt=""
        /> */}
        <div className="container position-relative">
          <div className="director-details-area">
            <div className="director-inner-area">
              <div className="row">
                <div className="col-md-5 col-lg-3 hover-effect">
                  <div className="desk-image-area image-effect  position-relative">
                    <div className="inner-desk-area">
                      <img
                        src={`${IMG_BASE_URL}/${apiData?.photo}`}
                        alt={apiData?.photoTitle}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-7 col-lg-9 mt-4 mt-md-0">
                  <div className="desk-content m-0">
                    <div className="section-heading mb-3">
                      <h2 className="section-title fs-48 fw-600 mb-0">
                        {apiData?.scientistName?.[lang]}
                      </h2>
                      {/* <p className="director-text fs-20 fw-600 theme-color">
                    Director, ICAR-NIPB
                  </p> */}
                    </div>
                    <div className="director-besic-info">
                      <div className="single-info">
                        <i className="fa-solid fa-envelope fs-18 theme-color"></i>
                        <div className="director-single-contact">
                          <a
                            className="mail-box position-relative fs-16"
                            href="mailto:director.nipb@icar.gov.com"
                          >
                            {apiData?.email1}
                          </a>
                          <a
                            className="mail-box position-relative fs-16"
                            href="mainto:director.nipb@gmail.com"
                          >
                            {apiData?.email2}
                          </a>
                        </div>
                      </div>
                      <div className="single-info">
                        <i className="fa-solid fa-phone fs-18 theme-color"></i>
                        <div className="director-single-contact">
                          <a className="fs-16" href="tel:9868357986">
                            {apiData?.phone1} & {apiData?.phone2}
                          </a>
                        </div>
                      </div>
                      {/* <div className="single-info">
                    <i className="fa-solid fa-map-marker-alt fs-18 theme-color"></i>
                    <div className="director-single-contact">
                      <p className="address-info fs-16 m-0">
                        LBS Centre, Pusa Campus, New Delhi - 110012, INDIA
                      </p>
                    </div>
                  </div> */}
                      {/* <div className="Discipline-box">
                    <div className="discipline-title fw-600 fs-16 theme-color">
                      Discipline :
                    </div>
                    <p className="mb-2 fs-16">
                      Molecular Biology and Biotechnology
                    </p>
                  </div> */}
                      <div className="education-box">
                        <div className="education-title fw-600 fs-16 theme-color mb-2">
                          Education :
                        </div>
                        <div className="education-details">
                          <p className="mb-1 fs-16">
                            <i className="fa-solid fa-mars-stroke-right theme-color fs-16 position-relative"></i>{" "}
                            <span>{apiData?.education?.[lang]}</span>
                          </p>
                          {/* <p className="mb-1 fs-16">
                        <i className="fa-solid fa-mars-stroke-right theme-color fs-16 position-relative"></i>{" "}
                        <span>
                          Ph. D. (Molecular Biology and Biotechnology), Indian
                          Agricultural Research Institute, New Delhi
                        </span>
                      </p> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      <section className="research-area-section section-padding pt-4">
        <div className="container">
          <div className="row">
            <div className="col-12 mt-3">
              <div className="section-heading">
                {/* <h2 className="section-title fs-30 fw-600 mb-2">Publications </h2> */}
              </div>
              <div className="common-content-area research-column">
                <div className="publications-column">
                  <h5 className="box-type-title fs-24 fw-600 theme-color">
                    Research Area
                  </h5>
                  <div className="publications-info-box">
                    <p
                      className="fs-16"
                      dangerouslySetInnerHTML={{
                        __html: apiData?.researchInterest?.[lang],
                      }}
                    />
                  </div>
                </div>
                <div className="publications-column">
                  <h5 className="box-type-title fs-24 fw-600 theme-color">
                    publications
                  </h5>
                  <div className="publications-info-box">
                    <p
                      className="fs-16"
                      dangerouslySetInnerHTML={{
                        __html: apiData?.publications?.[lang],
                      }}
                    />
                  </div>
                </div>
                <div className="publications-column">
                  <h5 className="box-type-title fs-24 fw-600 theme-color">
                    IPR
                  </h5>
                  <div className="publications-info-box">
                    <p
                      className="fs-16"
                      dangerouslySetInnerHTML={{
                        __html: apiData?.IPR?.[lang],
                      }}
                    />
                  </div>
                </div>
                <div className="publications-column">
                  <h5 className="box-type-title fs-24 fw-600 theme-color">
                    Awards{" "}
                  </h5>
                  <div className="publications-info-box">
                    <p
                      className="fs-16"
                      dangerouslySetInnerHTML={{
                        __html: apiData?.awards?.[lang],
                      }}
                    />
                  </div>
                </div>
                <div className="publications-column">
                  <h5 className="box-type-title fs-24 fw-600 theme-color">
                    Externally Funded Projects{" "}
                  </h5>
                  <div className="publications-info-box">
                    <p
                      className="fs-16"
                      dangerouslySetInnerHTML={{
                        __html: apiData?.externallyFundedProjects?.[lang],
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="section-heading">
                <h2 className="section-title fs-30 fw-600 mb-2">
                  Lab Profile and lab photo
                </h2>
              </div>
              <div className="table-listing table-responsive">
                <table className="table mb-0">
                  <thead className="table-thead">
                    <tr>
                      <th className="table-title fw-600 fs-20" scope="col">
                        Sr. No.
                      </th>
                      <th className="table-title fw-600 fs-20" scope="col">
                        Name
                      </th>
                      <th className="table-title fw-600 fs-20" scope="col">
                        Position
                      </th>
                      <th className="table-title fw-600 fs-20" scope="col">
                        Duration
                      </th>
                      <th className="table-title fw-600 fs-20" scope="col">
                        Project
                      </th>
                      <th className="table-title fw-600 fs-20" scope="col">
                        Photo
                      </th>
                    </tr>
                  </thead>
                  <tbody className="table-body">
                    {apiData?.labProfile?.map((item, index) => {
                      return (
                        <tr key={index}>
                          <th scope="row">1</th>
                          <td className="w-10 text-wrap">
                            {item?.name?.[lang]}
                          </td>
                          <td className="w-30 text-wrap">
                            {item?.position?.[lang]}
                          </td>
                          <td className="w-30 text-wrap">
                            {item?.duration?.[lang]}
                          </td>
                          <td className="w-10 text-wrap">
                            {item?.project?.[lang]}
                          </td>

                          <td className="w-10 ">
                            <img
                              src={`${IMG_BASE_URL}/${item.photo1}`}
                              alt={item.ImageTitle}
                              width={100}
                              height={100}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ScientistDetails;
