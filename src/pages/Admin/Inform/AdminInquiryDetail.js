import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from "react-router-dom";
import auth, { patchInquiry } from "../../../services/auth/auth";
import './AdminInquiryDetail.css';

const AdminInquiryDetail = () => {
  const [user, setUser] = useState({});
  const location = useLocation();
  const [info, setInfo] = useState({});
  const [answer, setAnswer] = useState(info.answer)
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    setInfo(location.state.item)
  }, [])

  useEffect(() => {
    setAnswer(info.answer);
    auth.getUserByPk(info.user_ID).then(res => {
      setUser(res.data.user);
    })
  }, [info])

  let creation_time = new Date(info.creation_TIME);

  return (
    <div className="admin-inquiry-detail">
      <section className="ad-inquiry-d-section-01">
        <ul>
          <li>
            <span>문의 유형</span>
            <span>{info.category}</span>
          </li>
          <li>
            <span>문의 제목</span>
            <span>{info.title}</span>
          </li>
          <li>
            <span>작성자</span>
            <span>{user.first_NAME}{user.name} {user.first_ENG_NAME !== '' && user.eng_NAME !== '' && `${user.first_ENG_NAME} ${user.eng_NAME}`}</span>
          </li>
          <li>
            <span>활동명</span>
            <span>{user.nickname} {user.first_NICKNAME !== '' && `${user.eng_NICKNAME}`}</span>
          </li>
          <li>
            <span>문의일시</span>
            <span>{creation_time.toLocaleString('sv')}</span>
          </li>
          <li>
            <span>문의내용</span>
            <p>
              {info.content}
            </p>
          </li>
        </ul>
      </section>
      <section className="ad-inquiry-d-section-02">
        <div className="ad-inquiry-d--header">답변 내용</div>
        <div className="ad-inquiry-d--content">
          <div className='admin-qtalk-post--content-text'>
            <textarea
              maxLength={2000}
              value={answer}
              style={{height: '335px'}}
              onChange={(e) => { setAnswer(e.target.value) }}
            ></textarea>
            <span>{
              answer === undefined
                ? '0'
                : answer.length}/2000</span>
          </div>
        </div>
      </section>
      <div className="admin-edit-button">
        <button
          style={{ background: 'none', border: '1px solid #2f80ed', color: '#2f80ed' }}
          onClick={() => {
            navigate(-1);
          }}>취소</button>
        <button
          onClick={() => {
            patchInquiry(answer, id).then(res => {
              window.alert('답변이 저장되었습니다.')
              navigate(-1);
            });
          }}>저장</button>
      </div>
    </div>
  )
}
export default AdminInquiryDetail
