import React, { useState } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import { QuillEditor } from '../../../components/Quill';
import { deleteNotice, getNoticeDetail, patchNotice } from "../../../services/auth/auth";
import './AdminNoticeEdit.css';


const AdminNoticeEdit = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [webContent, setWebContent] = useState();
  const [appContent, setAppContent] = useState();
  

  React.useEffect(() => {
    getDetail()
  }, [])

  const getDetail = async() => {
    const data = await getNoticeDetail(id);
    setTitle(data.data.notice.title)
    setWebContent(data.data.notice.content)
    setAppContent(data.data.notice.content_M)
  }


  const saveFunc = async () => {


    const res = await patchNotice(+id, title, webContent, appContent);

    if(!res.data.resultCode){
      alert('서버 오류');
      return;
    }

    window.alert('저장되었습니다.')
    navigate(-1);
  }

  const deleteFunc = async () => {

    //todo:@이만희 qtalk delete

    await deleteNotice(id);
    window.alert(`삭제되었습니다.`);
    navigate(-1);
  }

  return (
    <div className="admin-notice-edit">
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
      <div className="admin-edit-button">
        <button
          style={{ background: 'none', border: '1px solid #2f80ed', color: '#2f80ed' }}
          onClick={() => { navigate(-1); }}>취소
        </button>
        <button onClick={saveFunc}>저장</button>
        <button className="admin-delete-button" onClick={deleteFunc}>삭제
        </button>
      </div>

    </div>
  )
}
export default AdminNoticeEdit
