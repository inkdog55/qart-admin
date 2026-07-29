import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { qTalkImage } from "../../../services/imageRoute";
import qTalk from '../../../services/qTalk';
import './AdminQTalkEdit.css';
import { QuillEditor } from '../../../components/Quill';
import { baseURL } from '../../../services';
import popup from '../../../services/popup';

const StyledDiv = styled.div`
  font-size: 20px;
  text-align: center;
`

const AdminQTalkEdit = () => {
  const [imgFile, setImgFile] = useState('')
  const imgRef = useRef()
  const { id } = useParams();
  const navigate = useNavigate();
  const [info, setInfo] = useState({})
  const [fileName, setFileName] = useState(false)
  const [newImgFile, setNewImgFile] = useState()
  const [title, setTitle] = useState('');
  const [webContent, setWebContent] = useState();
  const [appContent, setAppContent] = useState();
  const [beforeImg, setBeforeImg] = useState();

  const [radio, setRadio] = useState(1)
  React.useEffect(() => {
    getDetail()
  }, [])

  const getDetail = async() => {
    const data = await qTalk.getDetail(id);
    setInfo(data.data)
    setTitle(data.data.title)
    setWebContent(data.data.content)
    setAppContent(data.data.contentM)
    setBeforeImg(`${baseURL}/upload/q-talk/thumbnail/${data.data.thumbNail}`)
    setRadio(data.data.state)
  }

  const saveImgFile = () => {
    const file = imgRef.current.files[0]
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onloadend = () => {
      setImgFile(reader.result)
    }
    setNewImgFile(URL.createObjectURL(file))
    setFileName(true)
  }

  const handleDelete = () => {
    // const newFiles = [];

    const store = new DataTransfer();
    // newFiles.forEach((file) => store.items.add(file));

    if (imgRef.current) {
      imgRef.current.files = store.files; // ✅ 새로운 FileList 로 교체합니다.
    }

    // setFiles(newFiles);
  };

  const saveNewImgFile = () => {
    const file = imgRef.current.files[0]
    console.log(`saveNewImageFile의 imgRef.current.files[0] :: ${file}`)
    if (file) {
      // const reader = new FileReader()
      // reader.readAsDataURL(file)
      // reader.onloadend = () => {
      //   setNewImgFile(reader.result)
      // }
      setFileName(false)
    }
  }

  const saveFunc = async () => {


    //todo:@이만희 qtalk save

    const res = await qTalk.editItem(id, radio, title, webContent, appContent, imgRef.current.files[0]);

    if(!res.resultCode){
      alert('서버 오류');
      return;
    }

    window.alert('저장되었습니다.')
    saveNewImgFile()
    navigate(-1);
  }

  const deleteFunc = async () => {

    //todo:@이만희 qtalk delete

    await qTalk.deleteItem(id);
    window.alert(`삭제되었습니다.`);
    navigate(-1);
  }

  return (
    <div className="admin-qtalk-edit">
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
            alignItems: 'start',
            justifyContent: 'start',
            gap: '20px'
          }}
          >
            <h2>썸네일 *</h2>
            <img 
            style={{width: '350px', height: '350px'}}
            src={fileName ? newImgFile : beforeImg} alt=''/>
            <label for="file">이미지 변경</label>
            {/* 파일 선택 처리 */}
            <input
              type="file"
              id="file"
              accept="image/*"
              onChange={saveImgFile}
              ref={imgRef}
              // value={beforeImg}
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
export default AdminQTalkEdit
