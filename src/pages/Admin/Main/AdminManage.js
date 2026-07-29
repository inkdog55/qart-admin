import React, {useEffect, useState} from 'react'
import './AdminManage.css'
import {getAllUserCount, getInquiry, getNotice} from "../../../services/auth/auth";
import {useNavigate} from "react-router-dom";

const AdminManage = () => {
  // const [info, setInfo] = useState({});
  const [wholeData, setWholeData] = useState();
  const [newData, setNewData] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [notice, setNotice] = useState();
  const [inquiry, setInquiry] = useState();
  const navigate = useNavigate();
  // let wholeData = {};
  // let newData = {};

  useEffect(() => {
    getAllUserCount().then(res => {
      // console.log(`res.info :: ${JSON.stringify(res.info)}`);
      // console.log(`res.info :: ${res.info}`);
      // setInfo(res.data);
      // console.log(`info :: ${JSON.stringify(info)}`);
      setWholeData(res.data.whole_data);
      setNewData(res.data.new_data);
      // console.log(`wholedata :: ${JSON.stringify(wholeData)}`);
      // console.log(`newdata :: ${JSON.stringify(newData)}`);
    })

    getNotice('5', '0').then(res => {
      setNotice(res.data.list)
    })

    getInquiry('5', '0').then(res => {
      setInquiry(res.data.list)
    })

  }, [])

  // useEffect(() => {
  //   if (Object.keys(info).length!==0){
  //     console.log(`info :: ${JSON.stringify(info)}`);
  //   }
  // }, [info])

  useEffect(() => {
    if (wholeData && newData && notice && inquiry) {
      // console.log(`wholeData :: ${JSON.stringify(wholeData)}`);
      // console.log(`newData :: ${JSON.stringify(newData)}`);
      console.log(`notice :: ${JSON.stringify(notice)}`);
      console.log(`inquiry :: ${JSON.stringify(inquiry)}`);
      setIsLoading(false);
    }
  }, [wholeData, newData, notice, inquiry])

  if (isLoading) {
    return (<h1>로딩 중</h1>)
  } else {
    return (<div className="admin-manage">
      <section className="ad-manage-section-01">
        <nav className="ad-manage-section-01--header">
          <h1>전체 데이터</h1>
        </nav>
        <div className="ad-m-section-01-content">
          <article className="ad-m-s-01-content-item">
            <div className="m-basic-info">
              <h3>전체 회원</h3>
              <h2>{`${Number(wholeData.user.general) + Number(wholeData.user.artist) + Number(wholeData.user.agency)} 명`}</h2>
            </div>
            <div className="m-more-info">
              <h3>
                <span>개인 회원 </span>
                <span>{`${wholeData.user.general} 명`}</span>
              </h3>
              <h3>
                <span>작가 회원 </span>
                <span>{`${wholeData.user.artist} 명`}</span>
              </h3>
              <h3>
                <span>기관 회원 </span>
                <span>{`${wholeData.user.agency} 명`}</span>
              </h3>
            </div>
          </article>
          <article className="ad-m-s-01-content-item">
            <div className="m-basic-info">
              <h3>Art Database</h3>
              <h2>{`${Number(wholeData.art_database.art_work) + Number(wholeData.art_database.nft)} 개`}</h2>
            </div>
            <div className="m-more-info">
              <h3>
                <span>Art Work </span>
                <span>{`${wholeData.art_database.art_work} 개`}</span>
              </h3>
              <h3>
                <span>NFT</span>
                <span>{`${wholeData.art_database.nft} 개`}</span>
              </h3>
            </div>
          </article>
          <article className="ad-m-s-01-content-item">
            <div className="m-basic-info">
              <h3>Marketplace</h3>
              {/*<h2>{`${Number(wholeData.marketplace.art_work) + Number(wholeData.marketplace.nft)} 개`}</h2>*/}
              <h2>{`${Number(wholeData.marketplace.art_work) + Number(wholeData.marketplace.nft)} 개`}</h2>
            </div>
            <div className="m-more-info">
              <h3>
                <span>Art Work </span>
                <span>{`${wholeData.marketplace.art_work} 개`}</span>
              </h3>
              <h3>
                <span>NFT</span>
                <span>{`${wholeData.marketplace.nft} 개`}</span>
              </h3>
            </div>
          </article>
        </div>
      </section>
      <section className="ad-manage-section-01">
        <nav className="ad-manage-section-01--header">
          <h1>신규 데이터(1개월 기준)</h1>
        </nav>
        <div className="ad-m-section-01-content">
          <article className="ad-m-s-01-content-item">
            <div className="m-basic-info">
              <h3>신규 회원</h3>
              <h2>{`${Number(newData.user.new_general) + Number(newData.user.new_artist) + Number(newData.user.new_agency)} 명`}</h2>
            </div>
            <div className="m-more-info">
              <h3>
                <span>개인 회원 </span>
                <span>{`${newData.user.new_general} 명`}</span>
              </h3>
              <h3>
                <span>작가 회원 </span>
                <span>{`${newData.user.new_artist} 명`}</span>
              </h3>
              <h3>
                <span>기관 회원 </span>
                <span>{`${newData.user.new_agency} 명`}</span>
              </h3>
            </div>
          </article>
          <article className="ad-m-s-01-content-item">
            <div className="m-basic-info">
              <h3>신규 Art Database</h3>
              <h2>{`${Number(newData.new_art_database.art_work) + Number(newData.new_art_database.nft)} 개`}</h2>
            </div>
            <div className="m-more-info">
              <h3>
                <span>Art Work </span>
                <span>{`${newData.new_art_database.art_work} 개`}</span>
              </h3>
              <h3>
                <span>NFT</span>
                <span>{`${newData.new_art_database.nft} 개`}</span>
              </h3>
            </div>
          </article>
          <article className="ad-m-s-01-content-item">
            <div className="m-basic-info">
              <h3>신규 Marketplace</h3>
              {/*<h2>{`${Number(wholeData.marketplace.art_work) + Number(wholeData.marketplace.nft)} 개`}</h2>*/}
              <h2>{`${Number(newData.marketplace.art_work) + Number(newData.marketplace.nft)} 개`}</h2>
            </div>
            <div className="m-more-info">
              <h3>
                <span>Art Work </span>
                <span>{`${newData.marketplace.art_work} 개`}</span>
              </h3>
              <h3>
                <span>NFT</span>
                <span>{`${newData.marketplace.nft} 개`}</span>
              </h3>
            </div>
          </article>
        </div>
      </section>
      <section className="ad-manage-section-03">
        <div className="ad-m-s-03-content">
          <nav className="ad-manage-section-01--header">
            <h1>문의사항</h1>
            <span className="move-to"
                  style={{cursor:'pointer'}}
                  onClick={()=>{navigate(`./inform/inquiry`)}}></span>
          </nav>
          <article className="ad-m-s-03-item">
            {inquiry.map((e, i) => {
              const creation_time = new Date(e.creation_TIME)
              return (
                <h3 key={i}>
                  <span>{e.title}</span>
                  <span>{creation_time.toLocaleDateString('sv')}</span>
                </h3>
              )
            })}
            {/*<h3>*/}
            {/*  <span>공지사항입니다.</span>*/}
            {/*  <span>2023-12-31</span>*/}
            {/*</h3>*/}

          </article>
        </div>
        <div className="ad-m-s-03-content">
          <nav className="ad-manage-section-01--header">
            <h1>공지사항</h1>
            <span className="move-to"
                  style={{cursor:'pointer'}}
                  onClick={()=>{navigate(`./inform/notice`)}}></span>
          </nav>
          <article className="ad-m-s-03-item">
            {notice.map((e, i) => {
              const creation_time = new Date(e.creation_TIME)
              return (
                <h3 key={i}>
                  <span>{e.title}</span>
                  <span>{creation_time.toLocaleDateString('sv')}</span>
                </h3>
              )
            })}
          </article>
        </div>
      </section>
    </div>)
  }
}
export default AdminManage
