import React, {useEffect, useMemo, useRef, useState} from 'react'
import './PopupPost.css'
import {useNavigate} from "react-router-dom";
import {patchNotice, postNotice} from "../../../services/auth/auth";
import qTalk from '../../../services/qTalk';
import { QuillEditor } from '../../../components/Quill';
import popup from '../../../services/popup';

const PopupPost = () => {

  const [title, setTitle] = useState('');
  const [webContent, setWebContent] = useState('');
  const [appContent, setAppContent] = useState('');
  const navigate = useNavigate();

  const [fileName, setFileName] = useState(false)
  const [radio, setRadio] = useState(1)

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

    const res = await popup.addItem(title, radio, webContent, appContent);

    if(!res.resultCode){
      alert('서버 오류');
      return;
    }

    window.alert('저장되었습니다.')
    setFileName(false)
    navigate(-1);
  }



  return (
    <div className="admin-popup-post">
      <section className="admin-popup-post--content">
      <ul>
          <li>
            <h2>사용 여부</h2>
            <input
              value={'사용함'}
              type="radio"
              checked={radio === 1}
              onChange={() => setRadio(1)}
              className="input-radio"
            />
            <span>사용함</span>
            <input
              value={'사용안함'}
              type="radio"
              checked={radio === 0}
              onChange={() => setRadio(0)}
              className="input-radio"
            />
            <span>사용안함</span>
          </li>
        </ul>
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
            width:"400px",
            marginBottom:'100px'
          }}
          
        />

        <h2>앱 내용 *</h2>
        <QuillEditor
          value={appContent}
          onChange={setAppContent}
          style={{
            width:"280px",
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
export default PopupPost
