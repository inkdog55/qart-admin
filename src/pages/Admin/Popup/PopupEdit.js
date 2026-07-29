import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { qTalkImage } from "../../../services/imageRoute";
import qTalk from '../../../services/qTalk';
import './PopupEdit.css';
import { QuillEditor } from '../../../components/Quill';
import { baseURL } from '../../../services';
import popup from '../../../services/popup';

const StyledDiv = styled.div`
  font-size: 20px;
  text-align: center;
`

const PopupEdit = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [webContent, setWebContent] = useState();
  const [appContent, setAppContent] = useState();
  const [radio, setRadio] = useState(1)

  React.useEffect(() => {
    getDetail()
  }, [])

  const getDetail = async() => {
    const data = await popup.getDetail(id);
    setTitle(data.data.title)
    setWebContent(data.data.content)
    setAppContent(data.data.contentM)
    setRadio(data.data.state)
  }


  const saveFunc = async () => {


    //todo:@이만희 qtalk save

    const res = await popup.editItem(+id, title, radio, webContent, appContent);

    if(!res.resultCode){
      alert('서버 오류');
      return;
    }

    window.alert('저장되었습니다.')
    navigate(-1);
  }

  const deleteFunc = async () => {

    //todo:@이만희 qtalk delete

    await popup.deleteItem(id);
    window.alert(`삭제되었습니다.`);
    navigate(-1);
  }

  return (
    <div className="admin-popup-edit">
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
export default PopupEdit
