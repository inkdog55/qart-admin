import React, {useEffect, useRef, useState} from 'react'
import DropDown from '../DropDown/DropDown'
import './AdminHistoryModal.css'
import auth, {postExhibition} from "../../services/auth/auth";
import bg from '../../assets/admin-icon.png'
import {ar} from "date-fns/locale";
import styled from "styled-components";
function AdminHistoryModal({ setModalOpen, artistInfo, setHistoryArchiveList,
                             historyArchiveList, historyDefault, setHistoryDefault, editMode, setEditMode}) {
  const [imgFile, setImgFile] = useState('')
  const [fileName, setFileName] =useState(false)
  const imgRef = useRef()
  const [title, setTitle] = useState('');
  const [place, setPlace] = useState('');
  const [country, setCountry] = useState(0);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [publisher, setPublisher] = useState('');
  const [type, setType] = useState(0);
  const [reference, setReference] = useState('');

  const StyledDiv = styled.div`
    //display: block;
    //white-space: nowrap;
    //overflow: hidden;
    //text-overflow: ellipsis;

  /* 특정 단위로 텍스트를 자르기 위한 구문 */
  width: 85%;
  white-space: normal;
  display: -webkit-box;
  -webkit-line-clamp: 5; /* 텍스트를 자를 때 원하는 단위 ex) 3줄 */
  -webkit-box-orient: vertical;
  overflow: hidden;
`

  const saveFunc = () => {
    console.log('saveFunc 실행함')

    const tempObj = {
      email : artistInfo.email,
      country : countryList[country],
      startDate : startDate,
      endDate : endDate,
      place : place,
      publisher : publisher,
      reference : reference,
      title : title,
      type : exhibitList[type],
      image : imgRef.current.files[0]
    }

    console.log(`tempObj :: ${JSON.stringify(tempObj)}`)

    setHistoryArchiveList([...historyArchiveList, tempObj])

    // window.alert('전시이력이 저장되었습니다.')
  }

  const editFunc = () => {
    console.log('editFunc 실행함')

    const tempObj = {
      email : artistInfo.email,
      country : countryList[country],
      startDate : startDate,
      endDate : endDate,
      place : place,
      publisher : publisher,
      reference : reference,
      title : title,
      type : exhibitList[type],
      image : imgRef.current.files[0]
    }

    console.log(`tempObj :: ${JSON.stringify(tempObj)}`)

    const newArr = historyArchiveList.map(element => {
      if (element === historyDefault) {
        return tempObj;
      }
      return element;
    });

    setHistoryArchiveList(newArr)
  }

  const saveImgFile = () => {

    const file = imgRef.current.files[0]
    console.log('파일이름은', file.name)
    const reader = new FileReader()

    reader.readAsDataURL(file)
    reader.onloadend = () => {
      setImgFile(reader.result)
    }
    setFileName(true)
  }
  const countryList = [
    'Korea, Republic of',
    'Japan',
    'China',
  ]
  const exhibitList = ['개인전', '단체전', '아트페어', '기타']
  // 모달 끄기
  const closeModal = () => {
    setModalOpen(false)
    setEditMode(false);
    setHistoryDefault({})

    //document.body.style.overflow = 'unset' // 모달 창 종료 시 스크롤 가능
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

  useEffect(()=>{
    if(editMode){
      setStartDate(historyDefault.startDate)
      setCountry(countryList.indexOf(historyDefault.country))
      setEndDate(historyDefault.endDate)
      setPlace(historyDefault.place)
      setPublisher(historyDefault.publisher)
      setReference(historyDefault.reference)
      setTitle(historyDefault.title)
      setType(exhibitList.indexOf(historyDefault.type))
      const store2 = new DataTransfer();
      store2.items.add(historyDefault.image)
      imgRef.current.files = store2.files
      setFileName(true)
    }
  },[])


  // const fileNameFunc = () = {
  //   return
  // <div className="file-preview">
  //   {/*{console.log(`imgRef.current :: ${JSON.stringify(imgRef.current)}`)}*/}
  //   {/*{console.log(`imgRef.current :: ${(typeof imgRef.current)}`)}*/}
  //   <h2>{imgRef.current.files[0].name}</h2>
  //   <button>
  //     <span className="ir_pm">삭제</span>
  //   </button>
  // </div>
  // }


  return (
    <div className="admin-history-modal">
      <div className="modal-container" onClick={()=>{closeModal(); }}>
        <div className="modal-body" onClick={e => e.stopPropagation()}>
          <header className="admin-history-header">
            <h1>{`전시이력 입력`}</h1>
            <button
              className="admin-history-close"
              onClick={()=>{closeModal(); }}
            ></button>
          </header>
          <ul className="admin-history-content">
            <li className="filebox">
              <h2>대표이미지</h2>
              <label for="file">업로드</label>
              {/* 파일 선택 처리 */}
              <input
                type="file"
                id="file"
                accept="image/*"
                onChange={()=>{saveImgFile();}}
                ref={imgRef}
              />
              <div id="attachFile">
                {/* 다중 파일 처리 후 .file-preview div 추가해준다 */}
                {/*{console.log('imgref는?? : ', imgRef)}*/}
                {
                  fileName ?
                    (
                      <div className="file-preview">
                        {/*{console.log(`imgRef.current :: ${JSON.stringify(imgRef.current)}`)}*/}
                        {/*{console.log(`imgRef.current :: ${(typeof imgRef.current)}`)}*/}
                        {/*<h2>{editMode? historyDefault.image.name : imgRef.current.files[0].name}</h2>*/}

                        <h2
                          style={{
                            width:'auto',
                            height:'50%',
                            // margin: '100px 0px',
                            display: 'block',
                            whiteSpace:'nowrap',
                            overflow:'hidden',
                            textOverflow:'ellipsis'
                          }}>{imgRef.current.files[0].name}</h2>

                          {/*<h2><StyledDiv>{imgRef.current.files[0].name}</StyledDiv></h2>*/}
                        <button onClick={()=>{
                          handleDelete();
                          setFileName(false);
                        }}>
                          <span className="ir_pm">삭제</span>
                        </button>
                      </div>
                    )
                    : null
                }

              </div>
            </li>
            <li>
              <h2>전시명</h2>
              <input
                defaultValue={historyDefault.title}
                type="text" onChange={e => {setTitle(e.target.value);
                console.log(`imgRef :: ${JSON.stringify(imgRef.current.files)}`)}} ></input>
            </li>
            <li>
              <h2>개최장소</h2>
              <input
                defaultValue={historyDefault.place}
                type="text" onChange={e => setPlace(e.target.value)}></input>
            </li>
            <li>
              <h2>Country</h2>
              <DropDown options={countryList} select={country} setSelect={ e => {setCountry(e)} }/>
            </li>

            <li>
              <h2>개최일시</h2>
              <input
                defaultValue={historyDefault.startDate}
                type="date"
                id="date"
                className="date-input"
                data-placeholder="YYYY.MM.DD"
                // value={toStringByFormatting(new Date())}
                required
                onChange={e => setStartDate(e.target.value)}
              ></input>
              <span className="date-bar">~</span>
              <input
                defaultValue={historyDefault.endDate}
                type="date"
                id="date"
                className="date-input"
                data-placeholder="YYYY.MM.DD"
                pattern="(?:19|20)\[0-9\]{2}.(?:(?:0\[1-9\]|1\[0-2\]).(?:0\[1-9\]|1\[0-9\]|2\[0-9\])|(?:(?!02)(?:0\[1-9\]|1\[0-2\])-(?:30))|(?:(?:0\[13578\]|1\[02\])-31))"
                // value={toStringByFormatting(new Date())}
                required
                onChange={e => setEndDate(e.target.value)}
              ></input>
            </li>
            <li>
              <h2>주관/기획자</h2>
              <input
                defaultValue={historyDefault.publisher}
                type="text" onChange={e => setPublisher(e.target.value)}></input>
            </li>
            <li>
              <h2>전시 형태</h2>
              <DropDown options={exhibitList} select={type} setSelect={ e => {setType(e)} } />
            </li>
            <li className="ta-tlt">
              <h2>Note</h2>
              <textarea
                defaultValue={historyDefault.etc}
                placeholder="상세한 설명입니다." onChange={e => setReference(e.target.value)}></textarea>
            </li>
          </ul>
          <div className="admin-edit-button">
            <button onClick={()=>{closeModal(); }}>취소</button>
            {/*<form onSubmit={saveFunc}>*/}
            {editMode
              ? <button onClick={()=>{
                if(fileName === false){
                  window.alert('사진 등록을 해주세요.')
                } else {
                  editFunc(); closeModal();
                }
              }}>수정</button>
              : <button onClick={()=>{
                if(fileName === false){
                  window.alert('사진 등록을 해주세요.')
                } else {
                  saveFunc(); closeModal();
                }

              }}>저장</button>
            }
            {/*</form>*/}
          </div>
        </div>
      </div>
    </div>
  )
}

// const FilePreview = () => {
//   return(
//     <div className="file-preview">
//       <h2>banner_01.png</h2>
//       <button>
//         <span className="ir_pm">삭제</span>
//       </button>
//     </div>
//   )
// }

export default AdminHistoryModal
