import React, { useEffect, useState } from 'react';
import { DebounceInput } from 'react-debounce-input';
import AdminSlide from '../../../components/AdminSlide/AdminSlide';
import business from '../../../services/business';
import { businessImage } from '../../../services/imageRoute';
import './AdminBusiness.css';

const AdminBusiness = () => {
  const [type, setType] = useState(0);
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getList(type);
  }, [type])

  const getList = async (state) => {
    const res = await business.getList(state);
    setIsLoading(false);
    setItems(res.list)
  }

  const action = async (state, user) => {
    const res = await business.action(state, user);

    if (!res.resultCode) {
      alert('오류 발생');
      return;
    }

    setItems(
      items.map(item =>
        item.user_id === user ? { ...item, business_status: state } : item
      )
    );

  }


  useEffect(() => {
    console.log(`search :: ${search}`)
    if(search === ''){
      getList(type)
    }else{
      setItems(items.filter(x => x.email.includes(search) || x.name.includes(search)))
    }
    
  }, [search])

  const tableItem = []

  items.map((item, i) => {
    tableItem.push(
      <ul style={{ height: '162px !important' }} className="admin-table-item" >
        <li>{i + 1}</li>
        <li>{item.email}</li>
        <li>{item.name}</li>
        <li style={{ height: '100%' }}>
          <img style={{ width: '100%', height: '100%', objectFit: 'contain' }} src={`${businessImage}${item.business_image}`} alt='' />
        </li>
        <li>
          {
            item.business_status === 0 &&
            <div style={{ display: 'flex', width: '100%', justifyContent: 'space-around', alignItems: 'center' }}>
              <button className='de-button' onClick={() => action(1, item.user_id)}>승인</button>
              <button className='de-button' style={{ background: "#FD004D" }} onClick={() => action(2, item.user_id)}>거부</button>
            </div>
          }
          {
            item.business_status === 1 &&
            <div style={{ display: 'flex', width: '100%', justifyContent: 'space-around', alignItems: 'center' }}>
              <h3>승인 완료 처리됨</h3>
            </div>
          }
          {
            item.business_status === 2 &&
            <div style={{ display: 'flex', width: '100%', justifyContent: 'space-around', alignItems: 'center' }}>
              <h3>거부 완료 처리됨</h3>
            </div>
          }
        </li>
      </ul>
    )
  })

  if (isLoading) {
    return <h2>로딩중입니다..</h2>
  }

  return (
    <div className="admin-business">
      <div style={{ paddingBottom: "unset" }} className="ad-qcoa-s-02--header">
        <h1>사업자/법인 인증</h1>
        <div className="ad-general-button">
         <button onClick={() => {setType(0)}}>미처리 목록</button>
         <button onClick={() => {setType(1)}}>승인 목록</button>
         <button onClick={() => {setType(2)}}>거부 목록</button>
        </div>
      </div>
      <div className="table-header-search">
        <div className="th-search-container">
          <section style={{ marginBottom: '25px' }} className="search__block">
            <DebounceInput
              minLength={1}
              debounceTimeout={300}
              type={'text'}
              placeholder={'이메일 또는 이름으로 검색해주세요'}
              value={search}
              onChange={e => { setSearch(e.target.value); }}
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
          <li>이미지</li>
          <li></li>
        </ul>
        <div className="admin-table-slider">
          <AdminSlide items={tableItem} rows={4} slidesPerRow={1} />
        </div>
      </section>
    </div>
  )
}
export default AdminBusiness
