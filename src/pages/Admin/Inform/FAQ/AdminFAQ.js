import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AdminSlide from '../../../../components/AdminSlide/AdminSlide';
// import './AdminFAQ.css'
import styled from 'styled-components';
import DropDown from "../../../../components/DropDown/DropDown";
import faq from "../../../../services/faq";
import './AdminFAQ.css';

const StyledTest = styled.div`
  .admin-inquiry {
    padding: 0 80px;
    width: calc(1670px - 160px);
  }
  .admin-inquiry > h1 {
    padding-top: 80px;
    padding-bottom: 20px;

    font-family: 'Roboto';
    font-style: normal;
    font-weight: 700;
    font-size: 30px;
    line-height: 35px;

    color: #222222;
  }
  .admin-inquiry .admin-table-item {
    height: 65px;
  }
  .admin-inquiry .admin-table-header li:first-child,
  .admin-inquiry .admin-table-item li:first-child {
    width: 188px;
  }
  .admin-inquiry .admin-table-header li:nth-child(2),
  .admin-inquiry .admin-table-item li:nth-child(2) {
    width: 500px;
  }
  .admin-inquiry .admin-table-header li:nth-child(3),
  .admin-inquiry .admin-table-item li:nth-child(3) {
    width: 500px;
  }

  .admin-inquiry .admin-table-header li:nth-child(4),
  .admin-inquiry .admin-table-item li:nth-child(4) {
    width: 400px;
    border-right: none;
  }
  .admin-inquiry .admin-table-header li:nth-child(5),
  .admin-inquiry .admin-table-item li:nth-child(5) {
    width: 524px;
  }
  .admin-inquiry .admin-table-header li:nth-child(6),
  .admin-inquiry .admin-table-item li:nth-child(6) {
    width: 178px;
    border-right: none;
  }
  .admin-inquiry .ad-general-table {
    height: 706px;
  }
  .admin-inquiry .ad-general-table .page-slider {
    height: 644px;
    padding-top: 0;
  }
  .admin-inquiry .admin-table-item li:nth-child(5) > p {
    margin: 21px 59px;

    overflow: hidden;
    white-space: normal;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    word-break: keep-all;
  }
`

const AdminFAQ = () => {
  // var items = []
  const [items, setItems] = useState([]);
  // const [category, setCategory] = useState('qart')
  const option = ['Qart', 'Art Database', 'Sign Up', 'Q-CoA', 'NFT', 'Marketplace', '멤버십']
  // const option = ['qart', 'database', 'signUp', 'qcoa', 'nft', 'marketplace']
  const [idx, setIdx] = useState()

  const location = useLocation();

  useEffect(() => {
    if(location.state === null){
      setIdx(option[0])
      return;
    }
    if(location.state.type === null 
      || location.state.type === undefined
      || location.state.type === '' ){
        setIdx(option[0])
        return;
      }
      setIdx(option.indexOf(location.state.type))
  },[location])


  useEffect(()=>{
    console.log('a')
    getDta(option.indexOf(idx))
  }, [idx])

  const getDta = async(num) => {
    const res = await faq.getInfo(option[num]);
      setItems(res.data.list);
  }

  const tableItem = []

  items.map((item, i) => {
    let creation_TIME = new Date(item.time)
    tableItem.push(
      <Link to={`./edit/${item.pk}`} state={{item: item}}>
        <ul className="admin-table-item">
          <li>{String(i + 1).padStart(3, '0')}</li>
          {/*<li>{item.user_ID}</li>*/}
          {/*<li>{item.state === 1 ? '완료됨' : '완료안됨' }</li>*/}
          <li>{item.question}</li>
          <li style={{width: '500px', overflow: "hidden", textOverflow: 'ellipsis', padding: '0 20rem'}}>
            <p className='answer_table'>{item.answer}</p>
          </li>
          <li>{creation_TIME.toLocaleString('sv')}</li>
        </ul>
      </Link>
    )
  })
  return (
    <StyledTest>
    <div className="admin-inquiry">
      {/*<h1>FAQ </h1>*/}

      <div
        style={{justifyContent: 'space-between'}}
        className="ad-general-button">
        <div style={
          {
            width:'160px',
            display:'block'
            // marginBottom:'20px'
          }}>
          <div style={{fontSize:'15px', marginBottom:'10px'}}>* FAQ 카테고리 선택</div>
          <DropDown options={option} select={option.indexOf(idx)} setValue={setIdx}/>
        </div>

        {/*<Link to={'./edit'}>*/}
        {/*  <button>수정</button>*/}
        {/*</Link>*/}
        <Link to={`./post/${option[option.indexOf(idx)]}`}>
          <button>작성</button>
        </Link>
        {/*<button>삭제</button>*/}
      </div>

      <section className="ad-general-table">
        <ul className="admin-table-header">
          <li>번호</li>
          {/*<li>회원 아이디</li>*/}
          {/*<li>*/}
          {/*  답변 완료 <span className="arrow-down"></span>*/}
          {/*</li>*/}
          <li>질문</li>
          <li>답변</li>
          <li>작성일</li>
        </ul>
        <div className="admin-table-slider">
          <AdminSlide items={tableItem} rows={10} slidesPerRow={1} />
        </div>
      </section>
    </div>
    </StyledTest>
  )
}
export default AdminFAQ
