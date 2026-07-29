import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from "react-router-dom";
import styled from 'styled-components';
import { checkSize } from '../../../hook/utils/fileSize';
import { baseURL } from '../../../services';
import auth from "../../../services/auth/auth";
import './AdminBannerEdit.css';

const StyledDiv = styled.div`
  font-size: 20px;
  text-align: center;
`

const AdminBannerEdit = (props) => {
  const {type} = props; // 코드 대체제

  const [radio, setRadio] = useState(1)
  const [fileType, setFileType] = useState('img')


  const webImgRef = useRef()
  const appImgRef = useRef()
  const [code, setCode] = useState();
  const {id} = useParams();
  const location = useLocation()

  const navigate = useNavigate();
  const [info, setInfo] = useState({})
  
  const [address, setAddress] = useState('')

  const [webFileName, setWebFileName] = useState(false)
  const [appFileName, setAppFileName] = useState(false)
  const [webImgFile, setWebImgFile] = useState('')
  const [appImgFile, setAppImgFile] = useState('')


  const [webBeforeImgFile, setWebBeforeImgFile] = useState('')
  const [appBeforeImgFile, setAppBeforeImgFile] = useState('')
  

  useMemo(() => {
    return (
      setInfo(location.state.item)
    )
  }, [])

  useEffect(()=>{
    if(info){
      setRadio(info.state)
      setAddress(info.address)
      setFileType(info.type)

      setWebBeforeImgFile(`${baseURL}/upload/banner/${info.web}`)
      setAppBeforeImgFile(`${baseURL}/upload/banner/${info.mobile}`)
    }
  }, [info])

  
  const saveImgFile = (e, type) => {

    const reader = new FileReader()
    if(type === 'web'){
      const webFile = webImgRef.current.files[0]
      const webCheck = checkSize(webFile.size)
    if (!webCheck) return
      reader.readAsDataURL(webFile);
      reader.onloadend = () => {
        setWebImgFile(reader.result)
      }
      setWebFileName(true)
    }else if(type === 'app'){
      const appFile = appImgRef.current.files[0]
      const appCheck = checkSize(appFile.size)
      if (!appCheck) return
      reader.readAsDataURL(appFile);
      reader.onloadend = () => {
        setAppImgFile(reader.result)
      }
      setAppFileName(true)

    }    
  }

  const handleDelete = (type) => {
    // const newFiles = [];

    const store = new DataTransfer();
    // newFiles.forEach((file) => store.items.add(file));


    if (type !== 'app' && webImgRef.current) {
      webImgRef.current.files = store.files; // ✅ 새로운 FileList 로 교체합니다.
    }

    if (type !== 'web' && appImgRef.current) {
      appImgRef.current.files = store.files; // ✅ 새로운 FileList 로 교체합니다.
    }

    // setFiles(newFiles);
  };

  // const saveNewImgFile = () => {
  //   const file = webImgRef.current.files[0]
  //   console.log(`saveNewImageFile의 webImgRef.current.files[0] :: ${file}`)
  //   if(file){
  //     const reader = new FileReader()
  //     reader.readAsDataURL(file)
  //     reader.onloadend = () => {
  //       setNewImgFile(reader.result)
  //     }
  //     setWebFileName(false)
  //   }
  // }

  const saveFunc = async() => {

    await auth.postEditBanner(type, id, radio, webImgRef.current.files[0], appImgRef.current.files[0], address, fileType).then(res => {
      console.log(`banner.add 결과 :: ${JSON.stringify(res.data)}`)
    })

    window.alert('저장되었습니다.')
    setWebFileName(false)
    handleDelete('all')
    navigate(-1)
    // saveNewImgFile()
  }

  return (
    <div className="admin-banner-edit">
      <section className="admin-banner-edit--content">
        <ul>
          {/* <li>
            <h2>코드</h2>
            <input className="input-text" defaultValue={info.code}
            onChange={e => {setCode(e.target.value)}}></input>
          </li> */}
          <li>
            <h2 style={{width: '100%'}}>
              동영상 업로드시 시간이 오래걸릴수있습니다.
            </h2>
          </li>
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
          <li>
            <h2>배너 파일</h2>
            <input
              value={'img'}
              type="radio"
              checked={fileType === 'img'}
              onChange={() => setFileType('img')}
              className="input-radio"
            />
            <span>이미지</span>
            <input
              value={'mv'}
              type="radio"
              checked={fileType === 'mv'}
              onChange={() => setFileType('mv')}
              className="input-radio"
            />
            <span>동영상</span>
          </li>
          <li>
            <h2>리다이렉트 URL</h2>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder='배너 클릭시 이동할 URL (필수X)'
              style={{width: '1280px', padding: '5px 0', borderRadius: '5px', boxSizing: 'border-box', border: '1px solid #bdbdbd'}}
              // className="input-radio"
            />
          </li>
          <li className="filebox">
            <h2>웹용 파일이름</h2>
            <label for="webFile" style={webFileName ? {display: 'none'} : {}}>업로드</label>
            {/* 파일 선택 처리 */}
            <input
              type="file"
              id="webFile"
              // accept="image/*"
              onChange={(e) => saveImgFile(e, 'web')}
              ref={webImgRef}
              style={{display: 'none'}}
            />
            {fileType === 'img' && 
            <div id="attachFile">
              {/* 다중 파일 처리 후 .file-preview div 추가해준다 */}
              {
                webFileName ?
                (
                  <div className="file-preview">
                      <h2
                        style={{
                          whiteSpace:'nowrap',
                          overflow:'hidden',
                          textOverflow:'ellipsis'
                        }}>{webImgRef.current?.files[0]?.name}</h2>
                      <button onClick={()=>{
                        handleDelete('web');
                        setWebFileName(false);
                        setWebImgFile(null)
                      }}>
                        <span className="ir_pm">삭제</span>
                      </button>
                    </div>
                  )
                  : null
              }
            </div>
                }
          </li>
          {fileType === 'img' && 
          <>
          <li>
          <StyledDiv>* 권장 사이즈는 1920 × 707 입니다.</StyledDiv>
          </li>
          <li>
            <h2 className="img-preview-title">웹용 이미지</h2>
            <div className="img-preivew">
              {
                webFileName
                  ? <img src={webImgFile}></img>
                  : <img src={webBeforeImgFile} />
              }
            </div>
          </li>
          </>
                }


          <li className="filebox">
            <h2>앱용 파일이름</h2>
            <label for="appFile" style={appFileName ? {display: 'none'} : {}}>업로드</label>
            {/* 파일 선택 처리 */}
            <input
              type="file"
              id="appFile"
              // accept="image/*"
              onChange={(e) => saveImgFile(e, 'app')}
              ref={appImgRef}
              style={{display: 'none'}}
            />
            {fileType === 'img' &&
            <div id="attachFile">
              {/* 다중 파일 처리 후 .file-preview div 추가해준다 */}
              {
                appFileName ?
                (
                  <div className="file-preview">
                      <h2
                        style={{
                          whiteSpace:'nowrap',
                          overflow:'hidden',
                          textOverflow:'ellipsis'
                        }}>{appImgRef.current?.files[0]?.name}</h2>
                      <button onClick={()=>{
                        handleDelete('app');
                        setAppFileName(false);
                        setAppImgFile(null)
                      }}>
                        <span className="ir_pm">삭제</span>
                      </button>
                    </div>
                  )
                  : null
              }
            </div>
                }
          </li>
          {fileType === 'img' && 
          <>
          <li>
          <StyledDiv>* 권장 사이즈는 720 × 400 입니다.</StyledDiv>
          </li>
          <li style={{paddingBottom: '50px'}}>
            <h2 className="img-preview-title">이미지</h2>
            <div className="img-preivew">
              {
                appImgFile
                  ? <img src={appImgFile}></img>
                  : <img src={appBeforeImgFile} />
              }
            </div>
          </li>
          </>
}
        </ul>
        
      </section>
      <div className="admin-edit-button" style={{paddingBottom: '50px'}}>
        <button onClick={()=>{navigate(-1)}}>취소</button>
        <button
          onClick={saveFunc}>저장</button>
          <button className="admin-delete-button" onClick={()=>{
            auth.deleteBanner(id).then(() => {
              alert("삭제가 완료되었습니다.");
              navigate(-1);
            })
          }}>삭제</button>
      </div>
    </div>
  )
}
export default AdminBannerEdit
