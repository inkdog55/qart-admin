import React, { useState } from 'react'
import DropDown from '../../../components/DropDown/DropDown'
import pushData from '../../../services/pushData'
import './AdminPushArtist.css'
import { onChangehyphen } from '../../../hook/hyphen'

const AdminPushArtist = () => {

  // 모달창 노출 여부 state
  const [modalOpen, setModalOpen] = useState(false)
  const [schoolOpen, setSchoolOpen] = useState(false)

  // 검색 위한 state

  const [historyArchiveList, setHistoryArchiveList] = useState([])
  const [historyDefault, setHistoryDefault] = useState({})

  const [schoolArchiveList, setSchoolArchiveList] = useState([])
  const [schoolDefault, setSchoolDefault] = useState({})

  const [editMode, setEditMode] = useState(false)

  // 수정하는 작가 정보 state
  const [koName, setKoName] = useState('')
  const [enName, setEnName] = useState('')
  const [koNickname, setKoNickname] = useState('')
  const [enNickname, setEnNickname] = useState('')

  const countryOption = ['대한민국', '미국', '일본', '중국', '캐나다', '기타']
  const [country, setCountry] = useState(countryOption[0]);

  const [birth, setBirth] = useState('')

  const option = ['본명 사용', '활동명 사용'];
  const [need, setNeed] = useState(option[0]);

  const [introduce, setIntroduce] = useState()
  // 리랜더링 위한 카운트
  // const [searchClick, setSearchClick] = useState(0);
  const [saveCount, setSaveCount] = useState(0);
  const [totalCallCount, setTotalCallCount] = useState(0);


  const saveFunc = async() => {

    const useName = need === option[0] ? 0 : 1

    if(useName === 0){
      if(koName === ''){
        alert("한글 이름을 입력해주세요.");
        return
      }
      if(enName === ''){
        alert("영어 이름을 입력해주세요.");
        return
      }
    }else{
      if(koNickname === ''){
        alert("한글 활동명을 입력해주세요.");
        return
      }
      if(enNickname === ''){
        alert("영어 활동명을 입력해주세요.");
        return
      }
    }


    if(birth === ''){
      alert('출생연도를 입력해주세요.');
      return;
    }
    

    const res = await pushData.pushArtistList(birth, koName, enName, koNickname, enNickname, useName, country);

    if(!res.resultCode){
      if(res.message === 'Duplicate Name'){
        alert('중복된 이메일입니다.')
        return;
      }
      alert('서버 오류');
      return;
    }

    alert('정상적으로 추가되었습니다.')
    setKoName('')
    setEnName('')
    setKoNickname('')
    setEnNickname('')
    setBirth('')
    setNeed(option[0])
    setCountry(countryOption[0])
  }

  // 모달창 노출
  const showModal = () => {
    setModalOpen(true)

    //document.body.style.overflow = 'hidden' // 모달 창 오픈 시 스크롤 불가
  }
  // 모달창 노출
  const showSchoolModal = () => {
    setSchoolOpen(true)

    //document.body.style.overflow = 'hidden' // 모달 창 오픈 시 스크롤 불가
  }

  if (false) {
    return (<><h1>로딩 중...</h1></>)
  } else {
    return (
      <div className="admin-work-artist">
        <section className="admin-work-artist-section-01">
          <ul>
          <li className="admin-work-artist-dropdown">
              <h2>이름 사용 *</h2>
              <DropDown
                options={option}
                setValue={setNeed}
                />
            </li>
            <li>
              <div style={{width: '620px'}}></div>
            </li>
            <li>
              <h2>한글 이름{ need === option[0] && ' *' }</h2> 
              <input
                className="admin-input"
                // placeholder="banner_01"
                value={koName}
                onChange={e => setKoName(e.target.value)}
              ></input>
            </li>
            <li>
              <h2>영어 이름{ need === option[0] && ' *' }</h2>
              <input
                className="admin-input"
                // placeholder="banner_01"
                value={enName}
                onChange={e => setEnName(e.target.value)}
              ></input>
            </li>
            <li>
              <h2>한글 활동명{ need === option[1] && ' *' }</h2>
              <input
                value={koNickname}
                className="admin-input"
                onChange={e => setKoNickname(e.target.value)}
              // placeholder="banner_01"
              ></input>
            </li>
            <li>
              <h2>영어 활동명{ need === option[1] && ' *' }</h2>
              <input
                value={enNickname}
                className="admin-input"
                onChange={e => setEnNickname(e.target.value)}
              // placeholder="banner_01"
              ></input>
            </li>
            <li className="admin-work-artist-dropdown">
              <h2>국적 *</h2>
              {/*<DropDown options={countryList} />*/}
              <DropDown
                options={countryOption}
                setValue={setCountry}
                />
              {/* <input
                value={country}
                placeholder='예) 대한민국, 미국, 일본, 중국, 캐나다, 기타'
                className="admin-input"
                onChange={e => setCountry(e.target.value)}
              // placeholder="banner_01"
              ></input> */}
            </li>
            <li>
              <h2>출생연도 *</h2>
              <input
                value={birth}
                placeholder='YYYY-MM-DD'
                className="admin-input"
                onChange={e => setBirth(onChangehyphen(e))}
                maxLength={10}
              // placeholder="banner_01"
              ></input>
            </li>
            <h3 style={{fontSize: '20rem'}}>
          { need === option[1] ? `* 추가된 유저의 이메일은 "${enNickname}@artsynapse.art 입니다.` : `* 추가된 유저의 이메일은 "${enName}@artsynapse.art" 입니다.`}
          </h3>
            {/* <li>
              <h2>작가소개</h2>
              <textarea
                value={introduce}
                onChange={e => setIntroduce(e.target.value)}
              // placeholder="banner_01"
              ></textarea>
            </li> */}
          </ul>
        </section>
        <button
          className={'save__button'}
          onClick={saveFunc}
        >저장</button>
      </div>
    )
  }

}
export default AdminPushArtist
