import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { QuillEditor } from '../../../components/Quill';
import { postNotice } from "../../../services/auth/auth";
import './AdminNoticePost.css';

const AdminNoticePost = () => {

  const [title, setTitle] = useState('');
  const [webContent, setWebContent] = useState('');
  const [appContent, setAppContent] = useState('');
  const navigate = useNavigate();

  const saveFunc = async() => {

    if(title === ''){
      alert('제목을 입력해주세요.');
      return
    }
    if(webContent === ''){
      alert('웹 내용을 입력해주세요.');
      return
    }
    if(appContent === ''){
      alert('내용을 입력해주세요.');
      return
    }

    const res = await postNotice(title, webContent, appContent);

    if(!res.data.resultCode){
      alert('서버 오류');
      return;
    }

    window.alert('저장되었습니다.')
    navigate(-1);
  }



  return (
    <div className="admin-notice-post">
      <section className="admin-notice-post--content">
        <h2>제목 *</h2>
        <input
          value={title}
          onChange={(e)=>{setTitle(e.target.value)}}
        ></input>
        <h2>웹 내용 *</h2>
        <QuillEditor
          value={webContent}
          onChange={setWebContent}
          style={{
            width:"860px",
            marginBottom:'100px'
          }}
          
        />

        <h2>앱 내용 *</h2>
        <QuillEditor
          value={appContent}
          onChange={setAppContent}
          style={{
            width:"320px",
            marginBottom:'100px'
          }}
        />
        
      </section>
      <div className="admin-edit-button" style={{marginBottom: '30px'}}>
        <button onClick={()=>{navigate(-1); }}>취소</button>
        <button onClick={()=>{
            saveFunc();
        }}>저장</button>
      </div>

    </div>
  )
}
export default AdminNoticePost
