import React, {useEffect, useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import AdminSlide from '../../../components/AdminSlide/AdminSlide'
import './AdminGeneral.css'
import auth from "../../../services/auth/auth";
import user from "../../../services/user";
import constants from "../../../services/constants";
import searchImage from '../../../assets/ico_search.png'
import styled from 'styled-components';




const Label = styled.label`
position: relative;
width: 100%;
height: 100%;
input {
  //border: none;
  padding: 0 15px;
  height: 40px;
}
button {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 25px;
  height: 30px;
  background: transparent;
}
img {
  width:15.92rem;
  height:15.92rem ;
}
`;

const AdminArtist = () => {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [searchItems, setSearchItems] = useState([]);
  const [tableItem, setTableItem] = useState([]);

  const navigate = useNavigate();

  useEffect(()=>{
    user.getInfo(constants.MAX_COUNT, '0', '1').then(res => {
      setItems(res.data.list.sort((a, b) => b.pk - a.pk))
      setSearchItems(res.data.list.sort((a, b) => b.pk - a.pk))
    })
  }, [])


  React.useEffect(() => {
    getList();
  },[searchItems])
  

  const getList = () => {
    const myList = [];

    searchItems.map((item, i) => {
      let last_SIGN_TIME = new Date(item.last_SIGN_TIME)
      let creation_TIME = new Date(item.creation_TIME)
      myList.push(
        <ul className="admin-table-item">
          <li>
            <label className="login-option">
              {/*<input*/}
              {/*  type="checkbox"*/}
              {/*  onChange={e => checkHandler(e.target.checked, i)}*/}
              {/*  checked={checkItems.indexOf(i) >= 0 ? true : false}*/}
              {/*/>*/}
              {/*<span className="login-option__check" />*/}
  
              <label className="switch">
                <input
                  onChange={e=>{onChangeText(e, item)}}
                  defaultChecked={item.available == 1 ? true : false}
                  type="checkbox"/>
                  <span className="slider round"></span>
              </label>
            </label>
          </li>
          {/*<div onClick={()=>{navigate(`./detail/${item.user_ID}`, {state: {item: item}})}}>*/}
          {/*<Link to={`./detail/${item.user_ID}`} state={{item: item}}>*/}
            <li>
              {item.user_ID}
            </li>
          {/*</Link>*/}
            <li style={{cursor:"pointer"}} onClick={()=>{navigate(`./detail/${item.user_ID}`, {state: {item: item}})}}>
              {item.email}</li>
            <li>{item.full_NAME}<br />{item.full_ENG_NAME}</li>
            <li>{item.phone_NUM}</li>
            <li>{item.birth}</li>
            <li>{creation_TIME.toLocaleString('sv')}</li>
            <li>{last_SIGN_TIME.toLocaleString('sv')}</li>
          {/*</div>*/}
        </ul>
      )
    })
    setTableItem(myList)
  }

  const onChangeText = (e, item) => {
    console.log(e.target.checked);
    if (e.target.checked === false) {
      auth.userBan(item.user_ID).then(res=>{
        console.log(`userBan 작동 :: ${JSON.stringify(res.data)} `)})
    } else if (e.target.checked === true) {
      auth.userRestore(item.user_ID).then(res=>{
        console.log(`userRestore 작동 :: ${JSON.stringify(res.data)} `)})
    }
  };


  const searchFunc = (temp) => {
    const searchName = items.filter(x => x.ko_NAME.includes(temp));
    const searchEmail = items.filter(x => x.email.includes(temp));
    const set = new Set([...searchName, ...searchEmail]);
    setSearchItems([...set]);
  }

  const searchButtonClickFunc = () => {
    searchFunc(search)
  };

  const onKeyUpFunc = (event) => {
    // 'enter'키의 keycode는 13
    if (event.keyCode === 13) {
      searchButtonClickFunc();
    }
  };

  return (
    <div className="admin-general admin-artist">
      <div className="ad-qcoa-s-02--header">
      <li style={{width: '50%'}}>
            <h2>검색하기</h2>
            <section
             className="search__block"
             style={{justifyContent: "start", display: 'flex', width: '100%'}}
            >
            <Label>
            <input
              type={'text'}
              style={{width: '100%', height: '100%'}}
              placeholder={'이메일/이름 으로 검색해주세요'}
              className="search__block__input"
              onChange={e => {
                setSearch(e.target.value);
              }}
              onKeyUp={onKeyUpFunc}
            />
            <button

            style={{top: '8px'}}
              type="button"
              onClick={searchButtonClickFunc}>
              <img
                alt='search'
                src={searchImage}/>
            </button>
            </Label>
            </section>
          </li>

        </div>
      <section className="ad-general-table">
        <ul className="admin-table-header">
          <li>
            {/*<label className="login-option">*/}
            {/*  <input*/}
            {/*    type="checkbox"*/}
            {/*    onChange={e => checkAllHandler(e.target.checked)}*/}
            {/*    checked={*/}
            {/*      checkItems.length == 0*/}
            {/*        ? false*/}
            {/*        : checkItems.length === tableItem.length*/}
            {/*          ? true*/}
            {/*          : false*/}
            {/*    }*/}
            {/*  />*/}
            {/*  <span className="login-option__check" />*/}
            {/*</label>*/}
            이용권한
          </li>
          <li>회원번호</li>
          <li>회원아이디</li>
          <li>이름</li>
          <li>휴대폰번호</li>
          <li>생년월일</li>
          <li>가입일자</li>
          <li>최종 접속일</li>
        </ul>
        <div className="admin-table-slider">
          <AdminSlide items={tableItem} rows={10} slidesPerRow={1} />
        </div>
      </section>
    </div>
  )
}
export default AdminArtist
