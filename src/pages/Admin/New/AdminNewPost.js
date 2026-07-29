import React, { useEffect, useMemo, useRef, useState } from 'react'
import './AdminNewPost.css'
import { adminNewsImage, workMainImage } from "../../../services/imageRoute";
import { useLocation, useNavigate } from "react-router-dom";
import auth from "../../../services/auth/auth";
import DropDown from "../../../components/DropDown/DropDown";
import news, { postNewsInfo } from "../../../services/news";
import styled from "styled-components";
import constants from "../../../services/constants";
import { QuillEditor } from '../../../components/Quill';

const StyledDiv = styled.div`
  font-size: 20px;
  text-align: center;
`

const Box = styled.div`
  .admin-banner-edit {
    padding-left: 86rem;
    padding-right: 124rem;
    width: calc(1670rem - 86rem - 124rem);
    padding-left: 86px;
    padding-right: 124px;
    width: calc(1670px - 86px - 124px);
  }
  .admin-banner-edit--content {
    margin-top: 47rem;
    margin-bottom: 35rem;
    margin-top: 47px;
    margin-bottom: 35px;
    width: 100%;
    height: 837rem;
    height: 837px;

    background: #ffffff;
    box-shadow: 4rem 4rem 10rem rgba(0, 0, 0, 0.15);
    border-radius: 8rem;
    box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.15);
    border-radius: 8px;

    box-sizing: border-box;
    padding-top: 35rem;
    padding-left: 35rem;
    padding-top: 35px;
    padding-left: 35px;
  }
  .admin-banner-edit--content > ul > li {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 30rem;
    margin-bottom: 30px;
  }
  .admin-banner-edit--content > ul > li > h2 {
    width: 105rem;
    width: 105px;
    font-family: 'Roboto';
    font-style: normal;
    font-weight: 500;
    font-size: 16rem;
    line-height: 19rem;
    font-size: 16px;
    line-height: 19px;

    color: #828282;
  }
  .admin-banner-edit--content > ul > li > .input-text {
    padding: 12rem 0 12rem 20rem;
    padding: 12px 0 12px 20px;

    width: 1280rem;
    height: 47rem;
    width: 1280px;
    height: 47px;

    background: none;
    /* Gray 5 */

    border: 1rem solid #e0e0e0;
    border-radius: 8rem;
    border: 1px solid #e0e0e0;
    border-radius: 8px;

    font-family: 'Noto Sans KR';
    font-style: normal;
    font-weight: 400;
    font-size: 16rem;
    line-height: 23rem;
    font-size: 16px;
    line-height: 23px;

    color: #000000;
    box-sizing: border-box;

    outline: none;
  }
  .admin-banner-edit--content > ul > li > .input-radio {
    margin: 0;
    padding: 0;
    width: 22rem;
    height: 22rem;
    margin-right: 5rem;
    width: 22px;
    height: 22px;
    margin-right: 5px;
  }
  .admin-banner-edit--content > ul > li > .input-radio:checked,
  .admin-banner-edit--content > ul > li > .input-radio:active {
    accent-color: #000000;
  }
  .admin-banner-edit--content > ul > li > span {
    font-family: 'Roboto';
    font-style: normal;
    font-weight: 500;
    font-size: 16rem;
    line-height: 19rem;
    font-size: 16px;
    line-height: 19px;
    /* identical to box height */

    /* Black */

    color: #222222;
    margin-right: 40rem;
    margin-right: 40px;
  }
  .admin-banner-edit--content .filebox label {
    width: 92rem;
    height: 43rem;
    width: 92px;
    height: 43px;

    /* Blue 1 */

    background: #2f80ed;
    border-radius: 4rem;
    border-radius: 4px;

    font-family: 'Roboto';
    font-style: normal;
    font-weight: 500;
    font-size: 16rem;
    line-height: 19rem;
    font-size: 16px;
    line-height: 19px;

    color: #ffffff;
  }
  .admin-banner-edit--content #attachFile .file-preview {
    width: 186rem;
    height: 43rem;
    width: 186px;
    height: 43px;

    border: 1rem solid #000000;
    border-radius: 48rem;
    border: 1px solid #000000;
    border-radius: 48px;
  }
  .admin-banner-edit--content #attachFile .file-preview > h2 {
    font-size: 16rem;
    line-height: 19rem;
    font-size: 16px;
    line-height: 19px;
  }
  .admin-banner-edit--content #attachFile .file-preview > button {
    background-size: 11.08rem 11.08rem;
    background-size: 11.08px 11.08px;
  }
  .admin-banner-edit--content .img-preview-title {
    align-self: flex-start;
  }
  .admin-banner-edit--content .img-preivew {
    box-sizing: border-box;

    /*width: 1280rem;*/
    /*height: 478rem;*/
    width: 1280px;
    height: 450px;

    border: 1rem solid #bdbdbd;
    border-radius: 4rem;
    border: 1px solid #bdbdbd;
    border-radius: 4px;
  }
  .admin-banner-edit--content img {
    /*width: 1066rem;*/
    /*height: 400rem;*/
    width: 1066px;
    height: 350px;
    object-fit: contain;

    margin-top: 36rem;
    /*margin-left: 107rem;*/
    margin-top: 25px;
    /*margin-left: 107px;*/
  }


`

const AdminNewPost = () => {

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

  const saveFunc = async () => {


    if (title === '') {
      alert('제목을 입력해주세요.');
      return
    }
    if (webContent === '') {
      alert('웹 내용을 입력해주세요.');
      return
    }
    if (appContent === '') {
      alert('내용을 입력해주세요.');
      return
    }
    if (imgRef.current.files[0] === undefined) {
      alert('썸네일을 선택해주세요.');
      return
    }

    const res = await news.createNewsPost(radio, 1, title, webContent, appContent, imgRef.current.files[0]);

    if (!res.data.resultCode) {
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
          onChange={(e) => { setTitle(e.target.value) }}
        ></input>
        <h2>웹 내용 *</h2>
        <QuillEditor
          value={webContent}
          onChange={setWebContent}
          style={{
            width: "860px",
            marginBottom: '100px'
          }}

        />

        <h2>앱 내용 *</h2>
        <QuillEditor
          value={appContent}
          onChange={setAppContent}
          style={{
            width: "320px",
            marginBottom: '100px'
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
            style={{ display: 'none' }}
          />
          <div id="attachFile">
            {/* 다중 파일 처리 후 .file-preview div 추가해준다 */}
            {
              fileName ?
                (
                  <div className="file-preview">
                    <h2
                      style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>{imgRef.current.files[0].name}</h2>
                    <button onClick={() => {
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
      <div className="admin-edit-button" style={{ marginBottom: '30px' }}>
        <button onClick={() => { navigate(-1); }}>취소</button>
        <button onClick={() => {
          saveFunc();
        }}>저장</button>
      </div>

    </div>
  )
}
export default AdminNewPost
