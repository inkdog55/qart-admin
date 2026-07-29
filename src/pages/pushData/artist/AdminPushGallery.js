import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AdminPushArtist.css'
import '../../Admin/New/AdminIssuePlusPost.css'
import pushData from '../../../services/pushData'
import { LoadingState } from '../../../context/loadingStateProvider'


const AdminPushGallery = () => {
  const navigate = useNavigate();
  const loadingState = React.useContext(LoadingState);


  const [imgFile, setImgFile] = useState('')
  const imgRef = useRef()
  
  const [fileName, setFileName] = useState(false)
  const [newImgFile, setNewImgFile] = useState()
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


    if(imgRef.current.files[0] === undefined){
      alert('엑셀 파일을 선택해주세요.');
      return
    }


    loadingState.setText('잠시만 기다려주세요.');
    loadingState.setOpen(true);
    const res = await pushData.pushGalleryList(imgRef.current.files[0]);


    console.log(res)
    
    if(!res.resultCode){
      alert('서버 오류');
      loadingState.setOpen(false);
      loadingState.setText('');
      return;
    }

    window.alert('저장되었습니다.')
    setFileName(false)
    handleDelete()
    loadingState.setOpen(false);
    loadingState.setText('');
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

        <a href={'/excel/Qart-Gallery-excel.xlsx'}
              style={{
              fontFamily: 'Noto Sans KR',
              fontStyle: 'normal',
              fontWeight: '700',
              fontSize: '18px',
              lineHeight: '23px',
              cursor: 'pointer'
            }}
            ><span
            style={{
              padding: '50px 0',
            }}>엑셀 양식 파일.xlsx 다운
            </span>
            </a>

          <ul>
            <li  style={{
              fontFamily: 'Noto Sans KR',
              fontStyle: 'normal',
              fontWeight: '600',
              fontSize: '13px',
              lineHeight: '23px', 
              marginBottom: '40px'
            }}>
              2번째 줄부터 데이터 추가 필요
            </li>
          <li className="filebox"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'start',
            gap: '20px'
          }}
          >
            <h2>엑셀파일 *</h2>
            <label for="file">파일 선택</label>
            {/* 파일 선택 처리 */}
            <input
              type="file"
              id="file"
              onChange={saveImgFile}
              ref={imgRef}
              style={{display: 'none'}}
            />
            <div id="attachFile">
              {/* 다중 파일 처리 후 .file-preview div 추가해준다 */}
              {
                fileName ?
                  (
                    <div className="file-preview"
                    style={{width: '',}}>
                      <h2
                        style={{
                          whiteSpace:'nowrap',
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
          </ul>
        </section>
        <button
          className={'save__button'}
          onClick={saveFunc}
        >저장</button>
      </div>
    )
  

}
export default AdminPushGallery
