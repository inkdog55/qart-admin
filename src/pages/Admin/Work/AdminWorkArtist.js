import React, {useEffect, useRef, useState} from 'react'
import DropDown from '../../../components/DropDown/DropDown'
import AdminHistoryModal from '../../../components/Modal/AdminHistoryModal'
import AdminSchoolModal from '../../../components/Modal/AdminSchoolModal'
import HistoryModal from '../../../components/Modal/HistoryModal'
import ModalPortal from '../../../components/Modal/ModalPortal'
import './AdminWorkArtist.css'
import auth, {getTotalUser, postExhibition} from "../../../services/auth/auth";

const AdminWorkArtist = () => {

  // 모달창 노출 여부 state
  const [modalOpen, setModalOpen] = useState(false)
  const [schoolOpen, setSchoolOpen] = useState(false)

  // 검색 위한 state
  const [totalArtist, setTotalArtist] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [total, setTotal] = useState('')
  const [searchByEmail, setSearchByEmail] = useState('')
  const [searchedArtist, setSearchedArtist] = useState({})

  const [historyArchiveList, setHistoryArchiveList] = useState([])
  const [historyDefault, setHistoryDefault] = useState({})

  const [schoolArchiveList, setSchoolArchiveList] = useState([])
  const [schoolDefault, setSchoolDefault] = useState({})

  const [editMode, setEditMode] = useState(false)

  // 수정하는 작가 정보 state
  const [name, setName] = useState()
  const [nickname, setNickname] = useState()
  const [country, setCountry] = useState()
  const [birth, setBirth] = useState()
  const [introduce, setIntroduce] = useState()


  // 리랜더링 위한 카운트

  // const [searchClick, setSearchClick] = useState(0);
  const [saveCount, setSaveCount] = useState(0);
  const [totalCallCount, setTotalCallCount] = useState(0);

  // useEffect(()=>{
  //   console.log(`saveCount :: ${saveCount}`)
  //   auth.getTotalUser('0','0','1').then(res => {
  //     setTotal(res.data.total)
  //   })
  //   setSaveCount(saveCount+1)
  //   // setTotalCallCount(totalCallCount+1)
  // },[])




  useEffect(()=>{
    auth.getTotalUser('0','0','1').then(res => {
      setTotal(res.data.total)
    }).then(()=>{
      console.log(`historyArchiveList :: ${historyArchiveList}`)
      console.log(`schoolArchiveList :: ${schoolArchiveList}`)
    })
  },[])

  useEffect(()=>{
    console.log(`useEffect의 saveCount :: ${saveCount}`)
    auth.getTotalUser('0','0','1').then(res => {
      setTotal(res.data.total)
    }).then(()=>{setTotalCallCount(totalCallCount+1)})
  },[saveCount])

  useEffect(()=>{
    if(total !== ''){
      console.log(`useEffect의 total :: ${total}`)
      auth.getTotalUser(total, '0', '1').then(res => {
        setTotalArtist(res.data.list)
      })
    }
  }, [total, totalCallCount])

  useEffect(()=>{
    if(totalArtist !== []){
      setIsLoading(false)
      // console.log(`totalArtist :: ${JSON.stringify(totalArtist)}`)
    }
  }, [totalArtist])

  const postUserEditFunc = () => {
    auth.postUserEdit(birth, country, introduce, name, nickname, searchedArtist.user_ID).then(res => {
      console.log(`postUserEditFunc 결과 :: ${JSON.stringify(res.data)}`)})
  }


  const postExhibitionFunc = (listData) => {
    listData.map( (e, i) =>{
      console.log(`${i}번째 전시이력 :: ${JSON.stringify(e)}}`)
      auth.postExhibition(e.email, e.country, e.startDate,
        e.endDate, e.place, e.publisher, e.reference,
        e.title, e.type, e.image).then(res =>
        console.log(`전시이력 ${i}번째 전송 :: ${JSON.stringify(res.data)}`)).then(()=>{
          setHistoryArchiveList([])})
    })
  }

  const postEduInfoFunc = (listData) => {
    listData.map( (e, i) => {
      console.log(`${i}번째 학력정보 :: ${JSON.stringify(e)}}`)
      auth.postEduInfo(e.email, e.school, e.country, e. degree_TYPE, e.admission, e.graduated, e.etc
      ).then(res => console.log(`학력정보 ${i}번째 전송 :: ${JSON.stringify(res.data)}`)).then(()=>{
        setSchoolArchiveList([])})
    })
  }


  const saveFunc = () => {
    postExhibitionFunc(historyArchiveList);
    postEduInfoFunc(schoolArchiveList);
    postUserEditFunc();
    window.alert('저장되었습니다.')
    setSaveCount(saveCount+1)
    // window.location.reload();
  }
  // useEffect(()=>{
  //   if(searchedArtist !== {}){
  //     auth.getExhibition().then(res => {
  //       res.data.list.filter(x => x.email === searchedArtist.email).map((e, i) => {
  //         setHistoryArchiveList([...historyArchiveList, `${e.title}-${e.publisher} /  ${e.date}`])
  //       })
  //       console.log(`searchedArtist :: ${JSON.stringify(searchedArtist)}`)
  //     })
  //   }
  // }, [searchedArtist])
  //
  // useEffect(()=> {
  //   if(archiveList1 !== []){
  //     console.log(`archiveList1 :: ${archiveList1}`)
  //   }
  // }, [archiveList1])

  const countryList = [
    'Korea, Republic of',
    'Japan',
    'China',
  ]
  const archiveList1 = []
  for (var i = 0; i < 30; i++) {
    archiveList1.push(
      <h4>
        <span>00.00.00 - 00.00.00</span>
        <span>[기관명]</span>
        <span>학위 종류, 국가</span>
      </h4>
    )
  }


  // const historyArchiveList = []
  // for (var i = 0; i < 30; i++) {
  //   historyArchiveList.push('숲속에서-리움미술관 /  2000-00-00')
  // }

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

  const [searchCountForReRender, setSearchCountForReRender] = useState(0);
  const searchFunc = (email) => {
    setSearchedArtist(totalArtist.find(x => x.email === email));
    setSearchCountForReRender(searchCountForReRender+1)
    // console.log(`name :: ${name}`)
    console.log(searchedArtist)
  }

  useEffect(()=>{
    setName(searchedArtist.ko_NAME)
    setNickname(searchedArtist.nickname)
    setCountry(searchedArtist.country)
    setBirth(searchedArtist.birth)
    setIntroduce(searchedArtist.introduce)
  },[searchedArtist, searchCountForReRender])

  useEffect(()=>{
    console.log('테스트 :: ',name, nickname, country, birth, introduce)
  },[name, nickname, country, birth, introduce])

  const searchButtonClickFunc = () => {
    totalArtist.find(x => x.email === searchByEmail)
      ? searchFunc(searchByEmail)
      : window.alert(`이 작가는 서버에 없습니다. (${searchByEmail})`)
  };

  const onKeyUpFunc = (event) => {
    // 'enter'키의 keycode는 13
    if (event.keyCode === 13) {
      searchButtonClickFunc();
    }
  };



  if (isLoading) {
    return (<><h1>로딩 중...</h1></>)
  } else {
    return (
      <div className="admin-work-artist">
        <section className="search__block">
          <input
            type={'text'}
            placeholder={'이메일로 작가를 검색해주세요'}
            className="search__block__input"
            onChange={e => {
              setSearchByEmail(e.target.value);
              console.log(`searchByEmail :: ${searchByEmail}`)
            }}
            onKeyUp={onKeyUpFunc}
          />
          <button
            type="button"
            onClick={searchButtonClickFunc}
          ></button>
        </section>
        <section className="admin-work-artist-section-01">
          <ul>
            <li>
              <h2>작가 이름</h2>
              <input
                className="admin-input"
                // placeholder="banner_01"
                value={name}
                onChange={e=>setName(e.target.value)}
              ></input>
            </li>
            <li>
              <h2>활동명</h2>
              <input
                value={nickname}
                className="admin-input"
                onChange={e=>setNickname(e.target.value)}
                // placeholder="banner_01"
              ></input>
            </li>
            <li className="admin-work-artist-dropdown">
              <h2>국적</h2>
              {/*<DropDown options={countryList} />*/}
              <input
                value={country}
                className="admin-input"
                onChange={e=>setCountry(e.target.value)}
                // placeholder="banner_01"
              ></input>
            </li>
            <li>
              <h2>출생연도</h2>
              <input
                value={birth}
                className="admin-input"
                onChange={e=>setBirth(e.target.value)}
                // placeholder="banner_01"
              ></input>
            </li>
            <li>
              <h2>작가소개</h2>
              <textarea
                value={introduce}
                onChange={e=>setIntroduce(e.target.value)}
                // placeholder="banner_01"
              ></textarea>
            </li>
          </ul>
        </section>
        <section className="admin-work-artist-section-02">
          <div className="admin-work-artist-02--content">
            <div className="admin-work-artist--header">전시이력</div>

            <section className="admin-work-artist-02--item">
              <div className="admin-work-artist-02-drop-container">
                {/*<DropDown options={historyArchiveList.map(e => `${e.title}-${e.publisher} / ${e.startDate}`)} />*/}


                <button onClick={()=>{
                  if(searchedArtist.ko_NAME === undefined){
                    window.alert('작가를 먼저 검색해주세요.')
                    console.log(`searchedArtist :: ${JSON.stringify(searchedArtist)}`)
                  } else {
                    showModal()
                  }
                }}>직접입력</button>


                {modalOpen && (
                  <ModalPortal>
                    <AdminHistoryModal
                      setModalOpen={setModalOpen}
                      artistInfo={searchedArtist}
                      historyDefault={historyDefault}
                      setHistoryDefault={setHistoryDefault}
                      historyArchiveList={historyArchiveList}
                      editMode={editMode}
                      setEditMode={setEditMode}
                      setHistoryArchiveList={setHistoryArchiveList}/>
                  </ModalPortal>
                )}
              </div>
              <div className="history-container">
                <div className="history-list">
                  { historyArchiveList.map( (e, i) =>
                    <div key={i} className="history-item">
                      <h4
                        onClick={()=>{
                          setHistoryDefault(e);
                          setEditMode(true);
                          showModal();
                          // setHistoryEditIndex(i);
                        }}
                        style={{cursor:'pointer'}}
                      >
                        {`${e.title}-${e.publisher} / ${e.startDate}`}
                      </h4>
                      <button onClick={()=>{setHistoryArchiveList(historyArchiveList.filter(x => x !== e))}}></button>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
          <div className="admin-work-artist-02--content">
            <div className="admin-work-artist--header">학력</div>

            <section className="admin-work-artist-02--item">
              <div className="admin-work-artist-02-drop-container">
                {/*<DropDown options={schoolArchiveList.map(e =>*/}
                {/*    <h4>*/}
                {/*      <span>{`${e.admission} - ${e.graduated}`}</span>*/}
                {/*      <span>{`[${e.school}]`}</span>*/}
                {/*      <span>{`${e.degree_TYPE}, ${e.country}`}</span>*/}
                {/*    </h4>*/}
                {/*)} />*/}


                <button onClick={()=>{
                  if(searchedArtist.ko_NAME === undefined){
                    window.alert('작가를 먼저 검색해주세요. (이메일로 검색 가능)')
                    console.log(`searchedArtist :: ${JSON.stringify(searchedArtist)}`)
                  } else {
                    showSchoolModal()
                  }
                }
                }>직접입력</button>


                {schoolOpen && (
                  <ModalPortal>
                    <AdminSchoolModal
                      setModalOpen={setSchoolOpen}
                      artistInfo={searchedArtist}
                      schoolDefault={schoolDefault}
                      setSchoolDefault={setSchoolDefault}
                      schoolArchiveList={schoolArchiveList}
                      editMode={editMode}
                      setEditMode={setEditMode}
                      setSchoolArchiveList={setSchoolArchiveList}/>
                    />
                  </ModalPortal>
                )}
              </div>
              <div className="history-container">
                <div className="history-list">
                  { schoolArchiveList.map( (e, i) =>
                    <div key={i} className="history-item">
                      <h4
                        onClick={()=>{
                          setSchoolDefault(e);
                          setEditMode(true);
                          showSchoolModal();
                          // setHistoryEditIndex(i);
                        }}
                        style={{cursor:'pointer'}}
                      >
                        <span>{`${e.admission} - ${e.graduated}`}</span>
                        <span>{`[${e.school}]`}</span>
                        <span>{`${e.degree_TYPE}, ${e.country}`}</span>
                        {/*{`${e.admission} - ${e.graduated} [${e.school}] ${e.degree_TYPE}, ${e.country}`}*/}
                      </h4>
                      <button onClick={()=>{setSchoolArchiveList(schoolArchiveList.filter(x => x !== e))}}></button>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
        </section>
        <button
          className={'save__button'}
          onClick={()=>{
            if(Object.keys(searchedArtist).length === 0){
              // console.log(`save버튼 searchedArtist 정보 :: ${searchedArtist}`)
              // console.log(`save버튼 searchedArtist 정보 :: ${JSON.stringify(searchedArtist)}`)
              window.alert('저장할 정보가 없습니다. 먼저 이메일로 작가를 검색하세요.')
            } else {
              // console.log(`save버튼 searchedArtist 정보 :: ${searchedArtist}`)
              // console.log(`save버튼 searchedArtist 정보 :: ${JSON.stringify(searchedArtist)}`)
              saveFunc()
              // postExhibitionFunc(historyArchiveList);
              // postEduInfoFunc(schoolArchiveList);
              // postUserEditFunc();
              // window.alert('저장되었습니다.')
            }
          }}
        >저장</button>
      </div>
    )
  }

}
export default AdminWorkArtist
