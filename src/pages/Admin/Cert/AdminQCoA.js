import React, { useEffect, useState } from 'react';
import styled from "styled-components";
import AdminSlide from '../../../components/AdminSlide/AdminSlide';
import { coaImage, workMainImage } from "../../../services/imageRoute";
import qcoa from "../../../services/qcoa";
import './AdminQCoA.css';
import searchImage from '../../../assets/ico_search.png'


const StyledDiv = styled.div`
    //display: block;
    //white-space: nowrap;
    //overflow: hidden;
    //text-overflow: ellipsis;

  /* 특정 단위로 텍스트를 자르기 위한 구문 */
  width: 85%;
  white-space: normal;
  display: -webkit-box;
  -webkit-line-clamp: 5; /* 텍스트를 자를 때 원하는 단위 ex) 3줄 */
  -webkit-box-orient: vertical;
  overflow: hidden;
`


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
    //background: url(../../../assets/ico_search.png) no-repeat 15.92rem/15.92rem
  }
  img {
    width:15.92rem;
    height:15.92rem ;
  }
  //button {
  //  content: '';
  //  position: absolute;
  //  box-sizing: border-box;
  //  width: 44rem;
  //  height: 100%;
  //  border: none;
  //  padding: 0;
  //  margin: 0;
  //  background: url(../../../assets/ico_search.png) no-repeat 15.92rem/15.92rem
  //  #ffffff;
  //  right: 0;
  //
  //  border: none;
  //  border-left: 0;
  //}
`;


const AdminQCoA = () => {
  const [checkItems, setCheckItems] = useState([])
  const [total, setTotal] = useState()
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [searchItems, setSearchItems] = useState([]);
  const [tableItem, setTableItem] = useState([]);

  useEffect(()=>{
    qcoa.getItemList(Number.MAX_SAFE_INTEGER, 0, '').then(res => {
      console.log(`cert.getCoaWork :: total - ${res.data.total} length - ${res.data.work_list.length}}`)
      // console.log(`cert.getCoaWork :: ${res.data.total} ${res.data.work_list.length} ${JSON.stringify(res.data.work_list)}`)
      setItems(res.data.work_list.sort((a, b) => b.pk - a.pk))
      setSearchItems(res.data.work_list.sort((a, b) => b.pk - a.pk))
    })
  }, [])


  const showCoA = (uniqueKey) => {
    window.open(
      `${coaImage}/${uniqueKey}.pdf`,
      "_blank"
    );
  }

  React.useEffect(() => {
    getList();
  },[searchItems])
  
  const getList = () => {
    const myList = [];

    searchItems.map((item, i) => {
      let creation_TIME = new Date(item.coa_CREATE_TIME)
      myList.push(
        <ul className="admin-table-item" style={{cursor: 'pointer'}} onClick={() => showCoA(item.unique_KEY)}>
          <li>{ String(item.pk).padStart(3, '0')}</li>
          <li><StyledDiv>{item.artist}</StyledDiv></li>
          <li>
            <img src={`${workMainImage}/${item.image}`}></img>
          </li>
  
          <li><StyledDiv>{item.title}</StyledDiv></li>
          <li><StyledDiv>{item.material}</StyledDiv></li>
          {/*<li>{item.material}</li>*/}
          <li>{item.start_CREATE}</li>
          <li>{creation_TIME.toLocaleString('sv')}</li>
          <li><StyledDiv>{item.collection}</StyledDiv></li>
          <li>
            {item.coa === 'null' ? item.coa = null : null}
            {item.coa ? <span className="sealed-icon"></span> : <span></span>}
          </li>
        </ul>
      )
    })

  setTableItem(myList)
  }
  

  const searchFunc = (temp) => {
    const searchName = items.filter(x => x.artist.includes(temp));
    const searchTitle = items.filter(x => x.title.includes(temp));
    const set = new Set([...searchName, ...searchTitle]);
    setSearchItems([...set]);
  }

  const searchButtonClickFunc = () => {
    searchFunc(search)
    // items.find(x => x.email === search)
    //   ? searchFunc(search)
    //   : window.alert(`이 작가는 서버에 없습니다. (${searchByEmail})`)
  };

  const onKeyUpFunc = (event) => {
    // 'enter'키의 keycode는 13
    if (event.keyCode === 13) {
      searchButtonClickFunc();
    }
  };

  
  return (
    <div className="admin-qcoa">
      <section className="admin-qcoa-section-02">
      
        <div className="ad-qcoa-s-02--header">
          <h1>Q-CoA 인증</h1>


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
              placeholder={'작가명/작품명 으로 검색해주세요'}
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

            <li>작품번호</li>
            <li>작가명</li>
            <li>이미지</li>

            <li>작품명</li>
            <li>재질</li>
            <li>제작일</li>
            <li>등록일</li>
            <li>소장처</li>
            <li>인장등록</li>
          </ul>
          <div className="admin-table-slider">
            <AdminSlide items={tableItem} rows={7} slidesPerRow={1} />
          </div>
        </section>
      </section>
    </div>
  )
}
export default AdminQCoA
