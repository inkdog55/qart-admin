import React, { useEffect, useState } from 'react'
import './AdminTerm.css'
import AdminTermEdit from './AdminTermEdit'
import auth from "../../../services/auth/auth";
import { sanitize } from 'dompurify'
import { useNavigate } from 'react-router-dom';

const AdminTerm = () => {

  const navigate = useNavigate()

  const [privacy, setPrivacy] = useState()
  const [term, setTerm] = useState()
  const [promotion, setPromotion] = useState()
  
  useEffect(() => {
    getData()
  }, [])

  const getData = async() => {
    const res = await auth.getAgreements()

    setPrivacy(res.data.agreements.find(x => x.type === 'privacy'))
      setTerm(res.data.agreements.find(x => x.type === 'term'))
      setPromotion(res.data.agreements.find(x => x.type === 'promotion'))
  }

  return (
    <div className="admin-term">
        <div className="container">
          <section className="admin-term-content">
            <div className="admin-term-c-header">
              <h1>개인정보 취급방침</h1>
              <button
                onClick={() => {
                  navigate(`/admin/main/term/edit/privacy`)
                }}
              >
                수정
              </button>
            </div>
            <div className="admin-term-c-item">
              {/* <p>
                {privacyText}
              </p> */}
              <div
                className="terms-detail__comment ql-editor"
                dangerouslySetInnerHTML={{
                  __html: sanitize(privacy?.content === undefined ? "" : privacy.content)
                }}
              />
            </div>
          </section>
          <section className="admin-term-content">
            <div className="admin-term-c-header">
              <h1>이용약관</h1>
              <button
                onClick={() => {
                  navigate(`/admin/main/term/edit/term`)
                }}
              >
                수정
              </button>
            </div>
            <div className="admin-term-c-item">
              {/* <p>
                {termText}
              </p> */}
               <div
                className="terms-detail__comment ql-editor"
                dangerouslySetInnerHTML={{
                  __html: sanitize(term?.content === undefined ? "" : term.content)
                }}
              />
            </div>
          </section>
          <section className="admin-term-content">
            <div className="admin-term-c-header">
              <h1>홍보 및 마케팅 정보 활용</h1>
              <button
                onClick={() => {
                  navigate(`/admin/main/term/edit/promotion`)
                }}
              >
                수정
              </button>
            </div>
            <div className="admin-term-c-item">
              {/* <p>
                {promotionText}
              </p> */}
               <div
                className="terms-detail__comment ql-editor"
                dangerouslySetInnerHTML={{
                  __html: sanitize(promotion?.content === undefined ? "" : promotion.content)
                }}
              />
            </div>
          </section>
          {/*<section className="admin-term-content02 filebox">*/}
          {/*  <div className="admin-term-c-header">*/}
          {/*    <h1>첨부파일</h1>*/}
          {/*    <label for="file">수정</label>*/}
          {/*    /!* 파일 선택 처리 *!/*/}
          {/*    <input type="file" id="file" />*/}
          {/*  </div>*/}
          {/*  <div className="admin-term-c02-item">*/}
          {/*    <div id="attachFile">*/}
          {/*      /!* 다중 파일 처리 후 .file-preview div 추가해준다 *!/*/}
          {/*      <div className="file-preview">*/}
          {/*        <h2>banner_01.png</h2>*/}
          {/*        <button>*/}
          {/*          <span className="ir_pm">삭제</span>*/}
          {/*        </button>*/}
          {/*      </div>*/}
          {/*      <div className="file-preview">*/}
          {/*        <h2>banner_01.png</h2>*/}
          {/*        <button>*/}
          {/*          <span className="ir_pm">삭제</span>*/}
          {/*        </button>*/}
          {/*      </div>*/}
          {/*    </div>*/}
          {/*  </div>*/}
          {/*</section>*/}
        </div>
      
    </div>
  )
}
export default AdminTerm
