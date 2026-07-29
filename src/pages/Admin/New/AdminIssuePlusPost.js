import React, {useEffect, useMemo, useRef, useState} from 'react'
import './AdminIssuePlusPost.css'
import {adminNewsImage, workMainImage} from "../../../services/imageRoute";
import {useLocation, useNavigate} from "react-router-dom";
import auth from "../../../services/auth/auth";
import DropDown from "../../../components/DropDown/DropDown";
import news, {postNewsInfo} from "../../../services/news";
import styled from "styled-components";
import constants from "../../../services/constants";
import { QuillEditor } from '../../../components/Quill';

const StyledDiv = styled.div`
  font-size: 20px;
  text-align: center;
`

const AdminIssuePlusPost = () => {
 
  const [title, setTitle] = useState('');
  const [webContent, setWebContent] = useState('');
  const [appContent, setAppContent] = useState('');
  const navigate = useNavigate();

  const [imgFile, setImgFile] = useState('')
  const imgRef = useRef()
  const [fileName, setFileName] = useState(false)
  const [radio, setRadio] = useState(1)

  const saveImgFile = () => {
    const file = imgRef.current.files[0]
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onloadend = () => {
      setImgFile(reader.result)
    }
    setFileName(true)
  }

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
    if(imgRef.current.files[0] === undefined){
      alert('썸네일을 선택해주세요.');
      return
    }

    const res = await news.createNewsPost(radio, 2, title, webContent, appContent, imgRef.current.files[0]);

    if(!res.data.resultCode){
      alert('서버 오류');
      return;
    }

    window.alert('저장되었습니다.')
    setFileName(false)
    handleDelete()
    navigate(-1);
  }

  const handleDelete = () => {
    const store = new DataTransfer();

    if (imgRef.current) {
      imgRef.current.files = store.files; // ✅ 새로운 FileList 로 교체합니다.
    }
  };


  return (
    <div className="admin-qtalk-post">
      <section className="admin-qtalk-post--content">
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
        
        <li className="filebox"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'start',
            gap: '20px'
          }}
          >
            <h2>썸네일 *</h2>
            <label for="file">이미지 선택</label>
            {/* 파일 선택 처리 */}
            <input
              type="file"
              id="file"
              accept="image/*"
              onChange={saveImgFile}
              ref={imgRef}
              style={{display: 'none'}}
            />
            <div id="attachFile">
              {/* 다중 파일 처리 후 .file-preview div 추가해준다 */}
              {
                fileName ?
                  (
                    <div className="file-preview">
                      <h2
                        style={{
                          whiteSpace:'nowrap',
                          overflow:'hidden',
                          textOverflow:'ellipsis'
                        }}>{imgRef.current.files[0].name}</h2>
                      <button onClick={()=>{
                        handleDelete();
                        setFileName(false);
                        setImgFile(null)
                      }}>
                        <span className="ir_pm">삭제</span>
                      </button>
                    </div>
                  )
                  : null
              }
            </div>
          </li>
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
export default AdminIssuePlusPost
