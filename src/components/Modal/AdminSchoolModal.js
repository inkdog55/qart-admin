import React, {useEffect, useRef, useState} from 'react'
import DropDown from '../DropDown/DropDown'
import './AdminSchoolModal.css'
import auth from "../../services/auth/auth";
function AdminSchoolModal({ setModalOpen, artistInfo, setSchoolArchiveList,
                            schoolArchiveList, schoolDefault, setSchoolDefault, editMode, setEditMode }) {
  const [imgFile, setImgFile] = useState('')
  const imgRef = useRef()

  const [school, setSchool] = useState('');
  const [country, setCountry] = useState(0);
  const [degreeTYPE, setDegreeTYPE] = useState('');
  const [admissionDate, setAdmissionDate] = useState('');
  const [graduatedDate, setGraduatedDate] = useState('');
  const [etc, setEtc] = useState('');


  const countryList = [
    'Korea, Republic of',
    'France',
    'Germany',
  ]


  const saveFunc = () => {
    console.log('schoolModal - saveFunc 전송함')

    const tempObj = {
      email : artistInfo.email,
      admission : admissionDate,
      country : countryList[country],
      degree_TYPE : degreeTYPE,
      etc : etc,
      graduated : graduatedDate,
      school : school
    }

    setSchoolArchiveList([...schoolArchiveList, tempObj])
  }

  const editFunc = () => {
    console.log('schoolModal - editFunc 실행함')

    const tempObj = {
      admission : admissionDate,
      country : countryList[country],
      degree_TYPE : degreeTYPE,
      etc : etc,
      graduated : graduatedDate,
      school : school
    }

    const newArr = schoolArchiveList.map(element => {
      if (element === schoolDefault) {
        return tempObj;
      }
      return element;
    });

    setSchoolArchiveList(newArr)
  }

  // const exhibitList = ['개인전', '단체전', '아트페어', '기타']

  // 모달 끄기
  const closeModal = () => {
    setModalOpen(false)
    setEditMode(false)
    setSchoolDefault({})
    //document.body.style.overflow = 'unset' // 모달 창 종료 시 스크롤 가능
  }

  useEffect(()=>{
    if(editMode){
      setAdmissionDate(schoolDefault.admission)
      setCountry(countryList.indexOf(schoolDefault.country))
      setDegreeTYPE(schoolDefault.degree_TYPE)
      setEtc(schoolDefault.etc)
      setGraduatedDate(schoolDefault.graduated)
      setSchool(schoolDefault.school)
    }
  },[schoolDefault])

  return (
    <div className="admin-history-modal admin-school-modal">
      <div className="modal-container" onClick={closeModal}>
        <div className="modal-body" onClick={e => e.stopPropagation()}>
          <header className="admin-history-header">
            <h1>{`학력정보 입력`}</h1>
            <button
              className="admin-history-close"
              onClick={closeModal}
            ></button>
          </header>
          <ul className="admin-history-content">
            <li>
              <h2>학교명</h2>
              <input
                defaultValue={schoolDefault.school}
                type="text" onChange={e => setSchool(e.target.value)}></input>
            </li>
            <li>
              <h2>Country</h2>
              <DropDown options={countryList} select={country} setSelect={ e => {setCountry(e)} } />
            </li>
            <li>
              <h2>입학시기</h2>
              <input
                defaultValue={schoolDefault.admission}
                type="date"
                id="date"
                className="date-input"
                data-placeholder="YYYY.MM.DD"
                // value={toStringByFormatting(new Date())}
                required
                onChange={e => setAdmissionDate(e.target.value)}
              ></input>
            </li>
            <li>
              <h2>졸업시기</h2>
              <input
                defaultValue={schoolDefault.graduated}
                type="date"
                id="date"
                className="date-input"
                data-placeholder="YYYY.MM.DD"
                // value={toStringByFormatting(new Date())}
                required
                onChange={e => setGraduatedDate(e.target.value)}
              ></input>
            </li>
            <li className="full-size">
              <h2>학위종류</h2>
              <input
                defaultValue={schoolDefault.degree_TYPE}
                type="text" onChange={e => setDegreeTYPE(e.target.value)}></input>
            </li>

            <li className="ta-tlt">
              <h2>Note</h2>
              <textarea
                defaultValue={schoolDefault.etc}
                placeholder="상세한 설명입니다." onChange={e => setEtc(e.target.value)}></textarea>
            </li>
          </ul>
          <div className="admin-edit-button">
            <button onClick={closeModal}>취소</button>
            {editMode
              ? <button onClick={()=>{
                  editFunc(); closeModal();}}>수정</button>
              : <button onClick={()=>{
                  saveFunc(); closeModal();}}>저장</button>
            }
          </div>
        </div>
      </div>
    </div>
  )
}
export default AdminSchoolModal
