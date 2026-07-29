import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import searchImage from '../../../assets/ico_search.png';
import AdminSlide from '../../../components/AdminSlide/AdminSlide';
import auth from "../../../services/auth/auth";
import constants from "../../../services/constants";
import user from '../../../services/user';
import './AdminArtsynapse.css';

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


const AdminWithdrawal = () => {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [searchItems, setSearchItems] = useState([]);
  const [tableItem, setTableItem] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    user.getWithdrawalList(constants.MAX_COUNT, '0').then(res => {
      setItems(res.data.list.sort((a, b) => b.user_ID - a.user_ID))
      setSearchItems(res.data.list.sort((a, b) => b.user_ID - a.user_ID))
    })
  }, [])


  React.useEffect(() => {
    getList();
  }, [searchItems])


  const getList = () => {
    const myList = [];
    searchItems.map((item, i) => {
      let creation_TIME = new Date(item.creation_TIME)
      let modify_TIME = new Date(item.last_SIGN_TIME)
      myList.push(
        <ul className="admin-table-item">
          <li>
            {item.user_ID}
          </li>
          <li style={{ cursor: "pointer" }}>
            {item.email}</li>
            <li>{item.full_NAME}<br />{item.full_ENG_NAME}</li>
          <li>{item.birthday}</li>
          <li>{modify_TIME.toLocaleString('sv')}</li>
          <li>{creation_TIME.toLocaleString('sv')}</li>
          <li><button className='de-button' onClick={() => onChangeText(item.user_ID)}>회원 복구</button></li>
        </ul>
      )
    })
    setTableItem(myList)
  }


  const searchFunc = (temp) => {
    const searchName = items.filter(x => x.name.includes(temp));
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

  const onChangeText = (pk) => {
    auth.userRestore(pk).then(res => {
      console.log(res)
      // window.location.reload();
    })
  };

  return (
    <div className="admin-artsynapse admin-artist">
      <div className="ad-qcoa-s-02--header">
        <li style={{ width: '50%' }}>
          <h2>검색하기</h2>
          <section
            className="search__block"
            style={{ justifyContent: "start", display: 'flex', width: '100%' }}
          >
            <Label>
              <input
                type={'text'}
                style={{ width: '100%', height: '100%' }}
                placeholder={'이메일/이름 으로 검색해주세요'}
                className="search__block__input"
                onChange={e => {
                  setSearch(e.target.value);
                }}
                onKeyUp={onKeyUpFunc}
              />
              <button
                style={{ top: '8px' }}
                type="button"
                onClick={searchButtonClickFunc}>
                <img
                  alt='search'
                  src={searchImage} />
              </button>
            </Label>
          </section>
        </li>

      </div>
      <section className="ad-general-table">
        <ul className="admin-table-header">
          <li>회원번호</li>
          <li>회원아이디</li>
          <li>이름</li>
          <li>생년월일</li>
          <li>마지막접속일</li>
          <li>가입일자</li>
          <li></li>
        </ul>
        <div className="admin-table-slider">
          <AdminSlide items={tableItem} rows={10} slidesPerRow={1} />
        </div>
      </section>
    </div>
  )
}
export default AdminWithdrawal
