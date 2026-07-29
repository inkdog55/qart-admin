import React, {useEffect, useState} from 'react'
import {Link, useParams} from 'react-router-dom'
import AdminSlide from '../../../components/AdminSlide/AdminSlide'
import './AdminInquiry.css'
// import './AdminFAQ.css'
import auth from "../../../services/auth/auth";
import {useDispatch, useSelector} from "react-redux";
import {setInquiry} from "../../../store";
import inquiry from "../../../services/inform/inquiry";
import constants from "../../../services/constants";




const AdminInquiry = () => {
  // var items = []
  const [items, setItems] = useState([]);
  const state = useSelector(state => state);
  const dispatch = useDispatch();


  useEffect(()=>{
    inquiry.getInfo(constants.MAX_COUNT, '0').then(res => {
      setItems(res.data.list);
      dispatch(setInquiry(res.data.list));
      console.log(`redux_state.inquiry.items :: ${JSON.stringify(state.inquiry.items)}`)
    })
  },[])

  // for (var i = 1; i <= 200; i++) {
  //   items.push({
  //     num: String(i).padStart(3, '0'),
  //     id: 'Q_art1004',
  //     state: '답변 완료',
  //     title: '문의 제목',
  //     content:
  //       '문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용문의 내용',
  //     created: '1999 / 00 / 00',
  //   })
  // }

  const tableItem = []

  items.map((item, i) => {
    let creation_TIME = new Date(item.creation_TIME)
    tableItem.push(
      <Link to={`./detail/${item.pk}`} state={{item: item}}>
        <ul className="admin-table-item">
          <li>{String(item.pk).padStart(3, '0')}</li>
          <li>{item.user_ID}</li>
          <li>{item.state === 1 ? '완료됨' : '완료안됨' }</li>
          <li>{item.title}</li>
          <li>
            <p>{item.content}</p>
          </li>
          <li>{creation_TIME.toLocaleString('sv')}</li>
        </ul>
      </Link>
    )
  })
  return (
    <div className="admin-inquiry">
      <h1>문의 </h1>
      <section className="ad-general-table">
        <ul className="admin-table-header">
          <li>번호</li>
          <li>회원 아이디</li>
          <li>
            답변 완료 <span className="arrow-down"></span>
          </li>
          <li>문의 제목</li>
          <li>문의 내용</li>
          <li>작성일</li>
        </ul>
        <div className="admin-table-slider">
          <AdminSlide items={tableItem} rows={10} slidesPerRow={1} />
        </div>
      </section>
    </div>
  )
}
export default AdminInquiry
