import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import AdminSlide from '../../../components/AdminSlide/AdminSlide'
import './AdminNotice.css'
import constants from "../../../services/constants";
import notice from "../../../services/inform/notice";

const AdminNotice = () => {
  const [checkItems, setCheckItems] = useState([]);
  const [checkedPk, setCheckedPk] = useState([]);
  const [items, setItems] = useState([]);
  // var items = []
  // for (var i = 1; i <= 200; i++) {
  //   items.push({
  //     num: i,
  //     content: '공지사항 타이틀' + i,
  //     lastConnected: '2023 / 00 / 00',
  //   })
  // }

  const tableItem = []

  useEffect(()=>{
    notice.getInfo(constants.MAX_COUNT, '0').then(res => {
      setItems(res.data.list);
    })
  },[])



  // useEffect(()=>{
  //   console.log(`checkItems 는 : ${checkItems}`);
  //   console.log(`checkedPk 는 : ${checkedPk}`);
  // }, [checkItems])

  items.map((item, i) => {
    let creation_TIME = new Date(item.creation_TIME)
    tableItem.push(
      <Link to={`./edit/${item.pk}`} state={{item: item}}>
        <ul className="admin-table-item">
          {/*<li>*/}
          {/*  <label className="login-option">*/}
          {/*    <input*/}
          {/*      type="checkbox"*/}
          {/*      onChange={e => checkHandler(e.target.checked, i, item.pk)}*/}
          {/*      checked={checkItems.indexOf(i) >= 0 ? true : false}*/}
          {/*    />*/}
          {/*    <span className="login-option__check" />*/}
          {/*  </label>*/}
          {/*</li>*/}
          <li>
            {item.pk}
          </li>
          <li>
            {item.title}
          </li>
          <li>{creation_TIME.toLocaleString('sv')}</li>
        </ul>
      </Link>
    )
  })
  // 개별선택
  function checkHandler(checked, id, pk) {
    if (checked) {
      setCheckItems([...checkItems, id])
      setCheckedPk([...checkedPk, pk])
    } else {
      // 체크해제
      setCheckItems(checkItems.filter(o => o !== id))
      setCheckedPk(checkedPk.filter(o => o !== pk))
    }
  }

  // 전체선택
  function checkAllHandler(checked) {
    if (checked) {
      const ids = []
      tableItem.forEach((v, id) => ids.push(id))
      setCheckItems(ids)
    } else {
      setCheckItems([])
    }
  }
  return (
    <div className="admin-notice">
      <div className="ad-general-button">
        {/*<Link to={'./edit'}>*/}
        {/*  <button>수정</button>*/}
        {/*</Link>*/}
        <Link to={'./post'}>
          <button>작성</button>
        </Link>
        {/*<button>삭제</button>*/}
      </div>
      <section className="ad-general-table">
        <ul className="admin-table-header">
          {/*<li>*/}
          {/*  <label className="login-option">*/}
          {/*    <input*/}
          {/*      type="checkbox"*/}
          {/*      onChange={e => checkAllHandler(e.target.checked)}*/}
          {/*      checked={*/}
          {/*        checkItems.length == 0*/}
          {/*          ? false*/}
          {/*          : checkItems.length === tableItem.length*/}
          {/*          ? true*/}
          {/*          : false*/}
          {/*      }*/}
          {/*    />*/}
          {/*    <span className="login-option__check" />*/}
          {/*  </label>*/}
          {/*</li>*/}
          <li>번호</li>
          <li>공지 제목</li>
          <li>생성날짜</li>
        </ul>
        <div className="admin-table-slider">
          <AdminSlide items={tableItem} rows={10} totalRow={10} slidesPerRow={1} />
        </div>
      </section>
    </div>
  )
}
export default AdminNotice
