import React, {useEffect, useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import AdminSlide from '../../../components/AdminSlide/AdminSlide'
import news from "../../../services/news";
import {adminNewsImage, workMainImage} from "../../../services/imageRoute";
import './AdminNew.css'
import constants from "../../../services/constants";
import {StyledDiv} from "./StyledNews";

const AdminNew = () => {
  const [total, setTotal] = useState()
  const [items, setItems] = useState([])
  const [workType, setWorkType] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate();

  useEffect(()=> {
    news.getNewsInfo(constants.MAX_COUNT, 0).then(res => {
      setItems(res.data.list.filter(x => x.type === 1))
    })
  }, [])

  // useEffect(()=> {
  //   if(total){
  //     news.getNewsInfo(total, 0).then(res => {
  //       setItems(res.data.list.filter(x => x.type === 1))
  //     })
  //   }
  // }, [total])

  useEffect(()=>{
    if(items.length > 0){
      console.log(`items ::: ${items.length}, ${JSON.stringify(items[0])}`)
    }
  }, [items])



  const tableItem = []

  items.map((item, i) => {
    let creation_TIME = new Date(item.creation_TIME)
    tableItem.push(
      <Link to={`./edit/${item.pk}`} state={{item: item}}>
        <ul className="admin-table-item">
          <li>{item.pk}</li>
          <li>{item.title}</li>
          <li>
            <img src={`${adminNewsImage}${item.sumbnail}`}></img>
          </li>
          <li>{item.active === 1 ? '사용함' : '사용안함'}</li>
          <li>{creation_TIME.toLocaleString('sv')}</li>
        </ul>
      </Link>
    )
  })

  return (
    <StyledDiv>
    <div className="admin-work-list admin-platformq">
      <section className="admin-work-list-container">
        <div className="ad-work-list--header">
          <h1>새소식</h1>
          <div className="ad-general-button">
            {/*<Link to={`./post`}>*/}
              <button onClick={()=>{
                navigate(`./post`)
              }}>등록</button>
            {/*</Link>*/}
          </div>
        </div>
        <section className="ad-general-table">
          <ul className="admin-table-header">
            <li>No.</li>
            <li>제목</li>
            <li>이미지</li>
            <li>사용여부</li>
            <li>작성일</li>
          </ul>
          <div className="admin-table-slider">
            <AdminSlide items={tableItem} rows={7} slidesPerRow={1} />
          </div>
        </section>
      </section>
    </div>
    </StyledDiv>
  )
}
export default AdminNew
