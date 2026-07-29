import React, {useEffect, useState} from 'react'
import {Link, useLocation} from 'react-router-dom'
import AdminSlide from '../../../components/AdminSlide/AdminSlide'
import './AdminWorkList.css'
import auth from "../../../services/auth/auth";
import {workMainImage} from '../../../services/imageRoute'
import work from "../../../services/work";
import constants from "../../../services/constants";
const AdminWorkList = () => {
  const [checkItems, setCheckItems] = useState([])
  const [items, setItems] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const tableItem = []
  const [total, setTotal] = useState();

  useEffect(()=>{
    work.getInfo(constants.MAX_COUNT , '0').then(res => {
      // setTotal(res.data.total)
      // console.log('total : ', res.data.total);
      setItems(res.data.list.filter(x => x.view != 2).reverse());
    })

  }, [])

  // useEffect(()=>{
  //   if(total){
  //     work.getInfo(total, '0').then(res => {
  //       setItems(res.data.list.filter(x => x.view != 2));
  //       // items = [...res.data.list]
  //       // setItems([...res.data.list])
  //       // console.log('items : ', items)
  //     })
  //   }
  // },[total])

useEffect(()=>{
  if(items.length>0){
    setLoading(false)
  }
},[items])


  // var items = []
  // for (var i = 1; i <= 200; i++) {
  //   items.push({
  //     num: String(i).padStart(3, '0'),
  //     info: 'qart_test/고미술/작가미상, 나전칠연상, 높이 26.7cm, 너비 24.4cm, 길이 36.7cm, 조선시대.jpg',
  //     name: '홍길동',
  //     title: '회색상자',
  //     created: '1999-00-00',
  //     qcoa: true,
  //     market: true,
  //   })
  // }


  items.map((item, i) => {
    tableItem.push(
      <ul className="admin-table-item">
        <li>{ String(item.pk).padStart(3, '0')}</li>
        <li>{item.artist}</li>
        <li>
          <img
          src={`${workMainImage}/${item.image}`}
          ></img>
          {/*<img src={require(item.image)}></img>*/}
        </li>

        <li>{item.title}</li>
        <li>{item.end_CREATE}</li>
        <li>
          {/*{item.coa === 'null' ? item.coa = null : null}*/}
          {item.coa === 'true' ? <span className="sealed-icon"></span> : <span></span>}
        </li>
        <li>
          {item.market === 'null' ? item.market = null : null}
          {item.market ? <span className="sealed-icon"></span> : <span></span>}
          {/*{true ? <span className="sealed-icon"></span> : <span></span>}*/}
        </li>
        <li
          style={{cursor:'pointer'}}
          onClick={()=>{
            if (!window.confirm(`삭제 하시겠습니까? [ 작품번호 : ${item.pk} ]`)) {
              // alert("취소(아니오)를 누르셨습니다.");
            } else {
              work.deleteByPk(item.pk).then(res =>
                console.log(`deleteWorkInfo :: ${JSON.stringify(res.data)}`)).then(()=>{
                window.location.reload();
              })
              // alert("삭제되었습니다.");
            }
          }}>
          Delete
        </li>
      </ul>
    )
  })
  // 개별선택
  function checkHandler(checked, id) {
    if (checked) {
      setCheckItems([...checkItems, id])
    } else {
      // 체크해제
      setCheckItems(checkItems.filter(o => o !== id))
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
    <div className="admin-work-list">
      <section className="admin-work-list-container">
        <div className="ad-work-list--header">
          <h1>작품리스트</h1>
          {/*<div className="ad-general-button">*/}
          {/*  <button>삭제</button>*/}
          {/*</div>*/}
        </div>
        <section className="ad-general-table">
          <ul className="admin-table-header">
            <li>작품번호</li>
            <li>작가</li>
            <li>이미지</li>
            <li>작품제목</li>
            <li>제작일</li>
            <li>Q-CoA</li>
            <li>마켓플레이스</li>
            <li>삭제</li>
          </ul>
          <div className="admin-table-slider">
            <AdminSlide items={tableItem} rows={7} slidesPerRow={1} />
          </div>
        </section>
      </section>
    </div>
  )
}
export default AdminWorkList
