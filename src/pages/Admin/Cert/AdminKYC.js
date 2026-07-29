import React, {useEffect, useState} from 'react'
import AdminSlide from '../../../components/AdminSlide/AdminSlide'
import './AdminKYC.css'
import qcoa from "../../../services/qcoa";
import kyc from "../../../services/kyc";
import constants from "../../../services/constants";
import { DebounceInput } from 'react-debounce-input';
import { decrypt } from '../../../hook/utils/aes256';

const AdminKYC = () => {
  const [checkItems, setCheckItems] = useState([])
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [totalItems, setTotalItems] = useState([])
  // var items = []
  // for (var i = 1; i <= 80; i++) {
  //   items.push({
  //     num: i,
  //     id: 'Q_art1004',
  //     name: '홍길동',
  //     phone: '휴대폰번호',
  //     mail: 'qart_1004@qart.com',
  //     nation: '대한민국',
  //     idCard: true,
  //     certImg: false,
  //   })
  // }

  useEffect(()=>{
    kyc.getItemList(constants.MAX_COUNT, 0).then(res => {
      console.log(`cert.getCoaWork :: length = ${res.data.kyc.length}}`)
      // console.log(`cert.getCoaWork :: ${res.data.total} ${res.data.work_list.length} ${JSON.stringify(res.data.work_list)}`)
      setItems(res.data.kyc.sort((a, b) => b.pk - a.pk))
      setTotalItems(res.data.kyc.sort((a, b) => b.pk - a.pk))

    })
  }, [])

  useEffect(()=>{
    if(items.length>0){
      console.log(`items :: ${items}}`)

      setIsLoading(false)
    }
  }, [items])

  useEffect(()=>{
    console.log(`search :: ${search}`)
    setItems(totalItems.filter(x => x.email.includes(search) || x.name.includes(search)))
  }, [search])

  const tableItem = []

  items.map((item, i) => {
    const creation_TIME = new Date(item.create_TIME)
    tableItem.push(
      <ul className="admin-table-item">
        <li>{item.pk}</li>
        <li>{item.email}</li>
        <li>{item.name}</li>
        <li>{item.phone}</li>
        <li>{item.account_COMPANY}</li>
        <li>{(item.account_NUMBER)}</li>
        <li>{creation_TIME.toLocaleString('sv')}</li>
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
  // const tableSlideHeader = []
  // tableSlideHeader.push(
  //   <ul className="admin-table-header">
  //     <li>
  //       <label className="login-option">
  //         <input
  //           type="checkbox"
  //           onChange={e => checkAllHandler(e.target.checked)}
  //           checked={
  //             checkItems.length == 0
  //               ? false
  //               : checkItems.length === tableItem.length
  //               ? true
  //               : false
  //           }
  //         />
  //         <span className="login-option__check" />
  //       </label>
  //     </li>
  //     <li>회원번호</li>
  //     <li>회원아이디</li>
  //     <li>이름</li>
  //     <li>휴대폰번호</li>
  //     <li>E-mail</li>
  //     <li>국적</li>
  //     <li>신분증</li>
  //     <li>인증사진</li>
  //   </ul>
  // )

  if(isLoading){
    return <h2>로딩중입니다..</h2>
  }

  return (
    <div className="admin-kyc">
      <div style={{paddingBottom:"unset"}} className="ad-qcoa-s-02--header">
        <h1>KYC 인증</h1>
        {/*<div className="ad-general-button">*/}
        {/*  <button>인증 승인</button>*/}
        {/*  <button>인증 거부</button>*/}
        {/*</div>*/}
      </div>
      <div className="table-header-search">
        {/*<h2>*/}
        {/*  KYC 인증*/}
        {/*</h2>*/}
        <div className="th-search-container">
          <section style={{marginBottom:'25px'}} className="search__block">
            <DebounceInput
              minLength={1}
              debounceTimeout={300}
              type={'text'}
              placeholder={'이메일 또는 이름으로 검색해주세요'}
              value={search}
              onChange={e => {setSearch(e.target.value);}}
              className="search__block__input"
            />
            <button className="search__block__button">
              <span className="ir_pm">검색</span>
            </button>
          </section>

        </div>
      </div>
      {/*<section className="ad-general-button">*/}
      {/*  <button>이용정지</button>*/}
      {/*  <button>이용재개</button>*/}
      {/*</section>*/}
      <section className="ad-general-table">
        <ul className="admin-table-header">
          <li>No.</li>
          <li>회원아이디</li>
          <li>이름</li>
          <li>전화번호</li>
          <li>은행</li>
          <li>계좌번호</li>
          <li>인증날짜</li>
        </ul>
        <div className="admin-table-slider">
          <AdminSlide items={tableItem} rows={10} slidesPerRow={1} />
        </div>
      </section>
    </div>
  )
}
export default AdminKYC
