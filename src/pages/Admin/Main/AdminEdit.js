import React, {useEffect, useState} from 'react'
import './AdminEdit.css'
import auth from "../../../services/auth/auth";
import {useNavigate} from "react-router-dom";

const AdminEdit = () => {

  const [companyInfo, setCompanyInfo] = useState();
  const [name, setName] = useState();
  const [regNum, setRegNum] = useState();
  const [address, setAddress] = useState();
  const [text, setText] = useState();

  const [ceo, setCeo] = useState();
  const [business, setBusiness] = useState();
  const navigate = useNavigate();

  useEffect(()=>{
    auth.getCompanyInfo().then(res => {
      setCompanyInfo(res.data.company_list.find(x => x.lang === 'ko'))
    })
  },[])

  useEffect(()=>{
    if(companyInfo){
      setName(companyInfo.name);
      setRegNum(companyInfo.regNum);
      setAddress(companyInfo.address);
      setText(companyInfo.text)
      setCeo(companyInfo.ceoName)
      setBusiness(companyInfo.businessNum)
    }
  },[companyInfo])

  return (
    <div className="admin-edit">
      <div className="admin-edit-content-layer">
        <section className="admin-edit-content">
          {/*<div className="admin-edit-item">*/}
          {/*  <h3>사이트명</h3>*/}
          {/*  <input></input>*/}
          {/*</div>*/}
          <div className="admin-edit-item">
            <h3>상호명</h3>
            <input
              defaultValue={name}
              onChange={e => {setName(e.target.value)}}></input>
          </div>
          {/*<div className="admin-edit-item">*/}
          {/*  <h3>대표자명</h3>*/}
          {/*  <input></input>*/}
          {/*</div>*/}
          <div className="admin-edit-item">
            <h3>대표이사</h3>
            <input
              defaultValue={ceo}
              onChange={e => {setCeo(e.target.value)}}></input>
          </div>
          <div className="admin-edit-item">
            <h3>통신판매업<br />신고번호</h3>
            <input
              defaultValue={business}
              onChange={e => {setBusiness(e.target.value)}}></input>
          </div>
          <div className="admin-edit-item">
            <h3>사업자 번호</h3>
            <input
              defaultValue={regNum}
              onChange={e => {setRegNum(e.target.value)}}></input>
          </div>
          <div className="admin-edit-item has-2-input">
            <h3>사업장 주소</h3>
            <div className="has-2-input">
              <input
                defaultValue={address}
                onChange={e => {setAddress(e.target.value)}}></input>
              {/*<input></input>*/}
            </div>
          </div>


        </section>
        <section className="admin-edit-content admin-edit-content-02">
          {/*<div className="admin-edit-item">*/}
          {/*  <h3>전화번호</h3>*/}
          {/*  <input className="admin-edit-input-ps"></input>*/}
          {/*  <input className="admin-edit-input-p"></input>*/}
          {/*  <span>-</span>*/}
          {/*  <input className="admin-edit-input-p"></input>*/}
          {/*</div>*/}
          {/*<div className="admin-edit-item">*/}
          {/*  <h3>팩스번호</h3>*/}
          {/*  <input className="admin-edit-input-ps"></input>*/}
          {/*  <input className="admin-edit-input-p"></input>*/}
          {/*  <span>-</span>*/}
          {/*  <input className="admin-edit-input-p"></input>*/}
          {/*</div>*/}
          {/*<div className="admin-edit-item">*/}
          {/*  <h3>관리자명</h3>*/}
          {/*  <input></input>*/}
          {/*</div>*/}
          {/*<div className="admin-edit-item email-item">*/}
          {/*  <h3>이메일</h3>*/}
          {/*  <input className="admin-edit-input-e"></input>*/}
          {/*  <span>@</span>*/}
          {/*  <input className="admin-edit-input-e"></input>*/}
          {/*</div>*/}
          <div className="admin-edit-item">
            <h3>추가 설명</h3>
            <textarea
              defaultValue={text}
              className={'content'} onChange={e => {setText(e.target.value)}}></textarea>
          </div>

        </section>
      </div>
      <div className="admin-edit-button">
        {/*<button>취소</button>*/}
        <button onClick={()=>{
          auth.patchCompanyInfo(address, name, ceo, business, regNum, text, 1, 'ko')
          window.alert('사이트 정보가 수정되었습니다.')
        }}>저장</button>
      </div>
    </div>
  )
}
export default AdminEdit
