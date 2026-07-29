import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSlide from '../../../components/AdminSlide/AdminSlide';
import auth from "../../../services/auth/auth";
import constants from "../../../services/constants";
import pushData from '../../../services/pushData';
import './AdminReturnList.css';
import returned from '../../../services/returned';
import { setComma } from '../../../hook/comma';

const AdminReturnList = () => {
  const [checkItems, setCheckItems] = useState([])
  const [items, setItems] = useState([]);
  const [tableItem, setTableItem] = useState([]);
  // const [isLoading, setLoading] = useState(true);
  
  const navigate = useNavigate();

  useEffect(() => {
      returned.getList(constants.MAX_COUNT, '0').then(res => {
      setItems(res.data.list.reverse());
    })
  }, [])

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    var myList=[];
    items.map((item, i) => {
      let creation_TIME = new Date(item.completion_TIME)
      myList.push(
        <ul className="admin-table-item">
          <li>
            {i + 1}
          </li>
          {/*</Link>*/}
          <li>{item.work_INFO.title}<br />{item.work_INFO.unique_KEY}</li>
          <li>{item.seller === null ? "탈퇴회원" :item.seller.email}<br />{item.seller !== null && item.seller.name}</li>
          <li>{item.buyerId === null ? "탈퇴회원" : item.buyerId.email}<br />{item.buyerId !== null && item.buyerId.name}</li>
          <li>{setComma(item.price)}원</li>
          <li>{creation_TIME.toLocaleString('sv')}</li>
          <li><button className={item.state === '6' ? 'de-button-fin' :'de-button'} onClick={() => doReturned(item.state, item.pk)}>환불 완료</button></li>
          {/*</div>*/}
        </ul>
      )
    })
    setTableItem(myList)
  }, [items])


  React.useState(() => {console.log(tableItem)},[tableItem])
  
  const onChangeText = (e, item) => {
    console.log(e.target.checked);
    if (e.target.checked === false) {
      auth.userBan(item.user_ID).then(res => {
        console.log(`userBan 작동 :: ${JSON.stringify(res.data)} `)
      })
    } else if (e.target.checked === true) {
      auth.userRestore(item.user_ID).then(res => {
        console.log(`userRestore 작동 :: ${JSON.stringify(res.data)} `)
      })
    }
  };



  // 개별선택
  function checkHandler(checked, id) {
    if (checked) {
      setCheckItems([...checkItems, id])
    } else {
      // 체크해제
      setCheckItems(checkItems.filter(o => o !== id))
    }
  }


  const doReturned = async (state, pk) => {

    if(state === '6') return;

    const res = await returned.finish(pk);
    if(!res.data.resultCode){
      alert('서버 오류')
      return
    }
    window.location.reload();
  }


  return (
    <div className="admin-artsynapse admin-artist">
      <section className="ad-general-button">
        {/*<button>이용정지</button>*/}
        {/*<button>이용재개</button>*/}
        {/*<input onChange={e=>console.log(checkItems)}></input>*/}
        {/*<div>{onOff}</div>*/}
        <span style={{ fontSize: '30rem' }}>PG사에서 직접 환불 처리후 완료를 눌러주세요.</span>
      </section>
      <section className="ad-general-table">
        <ul className="admin-table-header">
          <li>번호</li>
          <li>작품</li>
          <li>판매자</li>
          <li>구매자</li>
          <li>금액</li>
          <li>요청날짜</li>
          <li></li>
        </ul>
        <div className="admin-table-slider">
          <AdminSlide items={tableItem} rows={10} slidesPerRow={1} />
        </div>
      </section>
    </div>
  )
}
export default AdminReturnList
