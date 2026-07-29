import React, { useEffect, useState } from 'react';

import { useNavigate } from 'react-router-dom';
import readXlsxFile from 'read-excel-file';
import styled from 'styled-components';
import searchImage from '../../../assets/ico_search.png';
import DropDown from '../../../components/DropDown/DropDown';
import SectionHeader from '../../../components/SectionHeader/SectionHeader';
import { checkNumber, onChangePoints, setComma } from '../../../hook/comma';
import { getDateStr } from '../../../hook/getDateStr';
import { checkDate } from '../../../hook/utils/validation';
import auth from '../../../services/auth/auth';
import pushData from '../../../services/pushData';
import work from '../../../services/work';
import './AdminPushWork.css';
import ModalPortal from '../../../components/Modal/ModalPortal';
import HistoryModal from '../../../components/Modal/HistoryModal';

import '../../MyPage/Gallery/Profile/GalleryProfile.css'
import client from '../../../services';

import './AdminPushWork.css'

const Label = styled.label`
  position: relative;

  input {
    //border: none;
    padding: 0 15px;
    height: 40px;
  }
  button {
    position: absolute;
    top: 5px;
    right: 5px;
    width: 25px;
    height: 30px;
    background: transparent;
    //background: url(../../../assets/ico_search.png) no-repeat 15.92rem/15.92rem
  }
  img {
    width:15.92rem;
    height:15.92rem ;
  }
  //button {
  //  content: '';
  //  position: absolute;
  //  box-sizing: border-box;
  //  width: 44rem;
  //  height: 100%;
  //  border: none;
  //  padding: 0;
  //  margin: 0;
  //  background: url(../../../assets/ico_search.png) no-repeat 15.92rem/15.92rem
  //  #ffffff;
  //  right: 0;
  //
  //  border: none;
  //  border-left: 0;
  //}
`;

function AdminPushGalleryWork() {



  const navigate = useNavigate();

  // const { undefinedList ,timeSetList, rowWorkTypeList, editionList, archiveList, unitList, saleTypeList } = useSelector(v => v.setting.work, shallowEqual)
  const workObj = {
    timeSetList: ['고미술', '근현대'],
    rowWorkTypeList: [],
    editionList: ['없음', '있음'],
    archiveList: ['공개', '비공개'],
    unitList: ['cm', 'inch', 'px', '시간'],
    saleTypeList: ['원화 (원)', 'Dollar ($)'],
    marketList: ['비매', '판매등록'],
    exhibitList: ['선택해주세요.'],
    undefinedList: ['직접입력', '미상'],
    undefinedDateList: ['직접입력(YYYY-MM-DD)', '직접입력(YYYY)', '미상'],
  }

  const { undefinedList, undefinedDateList, timeSetList, editionList, archiveList, unitList, saleTypeList } = workObj
  const TIME_ZONE = 9 * 60 * 60 * 1000; // 9시간=
  const date = new Date();
  const today = new Date(date.getTime() + TIME_ZONE).toISOString().replace('T', ' ').slice(0, -5).split(' ')[0];

  const minDate = new Date('1900-01-01');
  const min = new Date(minDate.getTime() + TIME_ZONE).toISOString().replace('T', ' ').slice(0, -5).split(' ')[0];

  const lang = 'ko'

  const [workTypeList, setWorkList] = useState([])

  React.useEffect(() => {
    getRowWorkTypeList()
  }, [])

  const getRowWorkTypeList = async () => {
    const res = await client.get('/user/work-type');
    const rowWorkTypeListData = res.data.type_list
    const item = [];
    for (let i = 0; i < rowWorkTypeListData.length - 1; i++) {
      item.push(rowWorkTypeListData[i][`${lang}`])
    }
    setWorkList(item)
  }

  const [mainImage, setMainImage] = useState(null)
  const [mainImageShow, setMainImageShow] = useState(null)
  const [subImage, setSubImage] = useState([])
  const [subImageShow, setSubImageShow] = useState([])

  const [koTitle, setKoTitle] = useState('')
  const [enTitle, setEnTitle] = useState('')



  const [knowArtistName, setKnowArtistName] = useState(undefinedList[0])
  const [knowArtistBirth, setKnowArtistBirth] = useState(undefinedList[0])
  const [koArtist, setKoArtist] = useState('')
  const [enArtist, setEnArtist] = useState('')
  const [artistBirth, setArtistBirth] = useState('')
  const [artistDeath, setArtistDeath] = useState('')



  const [timeSet, setTimeSet] = useState()
  const [workType, setWorkType] = useState()
  const [know, setKnow] = useState(undefinedDateList[0])
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [material, setMaterial] = useState('')
  const [unit, setUnit] = useState('cm')
  const [edition, setEdition] = useState('없음')
  const [totalEdition, setTotalEdition] = useState('')
  const [totalIssue, setTotalIssue] = useState('')
  const [vertical, setVertical] = useState('')
  const [horizontal, setHorizontal] = useState('')
  const [width, setWidth] = useState('')
  const [collection, setCollection] = useState('')
  const [detail, setDetail] = useState('')
  const [saleType, setSaleType] = useState('원화 (원)')
  const [price, setPrice] = useState('0')

  const [view, setView] = useState('공개')
  const [history, setHistory] = useState([])
  const [lock, setLock] = useState(false)

  // 검색 위한 state
  const [totalGallery, setTotalGallery] = useState([])
  const [total, setTotal] = useState('')
  const [searchByEmail, setSearchByEmail] = useState('')
  const [searchedArtist, setSearchedArtist] = useState({})
  const [displayArtist, setDisplayArtist] = useState('')
  const [userId, setUserId] = useState()

  // 추가
  const [genreList, setGenreList] = useState()
  const [genre, setGenre] = useState(1)
  // const test2 = ['1', '2']





  const [modalOpen, setModalOpen] = React.useState(false)
  const [exhibition, setExhibition] = React.useState([])
  const [exhibitionTable, setexhibitionTable] = React.useState(null)


  React.useEffect(() => {
    const table = []
    if (exhibition.length === 0) {
      setexhibitionTable(table)
      return
    }
    // console.log(`exhi :: ${JSON.stringify(exhibition)}`)
    exhibition.map((item, index) => {
      table.push(
        <li className="ap-list" key={index}>
          <span>{index + 1}</span>
          <span>{item.exhi_NAME}</span>
          <span>{item.place}</span>
          <span>{item.country} </span>
          <span>{item.start_DATE}<br />{item.end_DATE}</span>
          <span>{item.type}</span>

          <div className="gp-liat--button">
            <button onClick={() => { setExhibition(exhibition.filter(data => data.pk !== item.pk)) }}>삭제</button>
          </div>
        </li>
      )
    })
    setexhibitionTable(table)
  }, [exhibition])

  useEffect(() => {
    auth.getTotalUser('0', '0', '2').then(res => {
      setTotal(res.data.total)
    })

    work.getWorkType().then(res => {
      setGenreList(res.data.type_list.map(e => e.ko))
      // console.log(`workType :: ${JSON.stringify(res.data.type_list)}`)
    })
    // getArtist()
  }, [])

  const getArtist = async () => {
    const res = await pushData.getArtistList()
    console.log(res)
  }


  useEffect(() => {
    if (total !== '') {
      auth.getTotalUser(total, '0', '2').then(res => {
        setTotalGallery(res.data.list);
      })
    }
  }, [total])

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (genreList) {
      setIsLoading(false)
    }
  }, [genreList])

  useEffect(() => {
    if (searchedArtist) {
      setDisplayArtist(`${searchedArtist.full_NAME} (${searchedArtist.email})`)
      setUserId(searchedArtist.user_ID)
    }
  }, [searchedArtist])

  React.useEffect(() => {
    setKnowArtistBirth(knowArtistName)
  }, [knowArtistName])

  const saveImgFile = e => {
    e.preventDefault();

    const fileList = e.target.files
    const file = fileList[fileList.length - 1]
    setMainImage(file);
    setMainImageShow(URL.createObjectURL(file));
  }

  const saveSubImgFile = e => {
    e.preventDefault();
    const fileList = e.target.files
    const file = fileList[fileList.length - 1]
    setSubImage([...subImage, file]);
    setSubImageShow([...subImageShow, URL.createObjectURL(file)]);
  }

  const deleteSubImgFile = (e, i) => {
    e.preventDefault();
    setSubImage(subImage.filter((img, index) => index !== i))
    setSubImageShow(subImageShow.filter((img, index) => index !== i))
  }


  const addWork = async () => {

    if (lock) {
      return
    }

    if (Object.keys(searchedArtist).length < 1) {
      alert('검색된 기관이 없습니다. 기관을 검색해주세요.')
      return
    }

    if (mainImage === null) {
      alert('대표 이미지를 설정해주세요.')
      return
    }

    if (koTitle === '' && enTitle === '') {
      alert('작품명을 입력해주세요.')
      return
    }


    const checkKnow = know ?? undefinedList[0]
    if (checkKnow === undefinedList[0]) {
      if (start === '' || end === '') {
        alert('제작 연도를 선택해주세요.')
        return
      }
    }

    const sendStart = know === undefinedList[0] ? start : undefinedList[1]
    const sendEnd = know === undefinedList[0] ? end : ''

    if (material === '') {
      alert('재질을 입력해주세요.')
      return
    }
    if (vertical === '' || horizontal === '') {
      alert('사이즈를 입력해주세요.')
      return
    }


    const sendTimeSet = timeSet ?? timeSetList[0]
    const sendTimeSetIndex = timeSetList.indexOf(sendTimeSet) + 1

    // const sendMyWorkType = workType ?? workTypeList[0]
    // const setSendWorkTypePk = rowWorkTypeList[workTypeList.indexOf(sendMyWorkType)].pk
    const setSendWorkTypePk = '일단킵'
    const sendSaleType = saleType === saleTypeList[0] ? 1 : 2
    const sendView = view === archiveList[0] ? 1 : 0
    const sendSale = 0 // 마켓플레이스 미등록
    const sendEdition = edition === editionList[0]
    let sendTotalEdition = totalEdition
    let sendTotalIssue = totalIssue

    if (sendEdition) {
      sendTotalEdition = '0'
      sendTotalIssue = '0'
    } else {
      if (totalEdition === '') {
        alert('에디션 번호를 입력해주세요.')
        return
      }
      if (totalIssue === '') {
        alert('총 발행 수를 입력해주세요.')
        return
      }
    }

    // if (price === '') {
    //   alert('가격을 입력해주세요.')
    //   return
    // }

    const sendWidth = width === '' ? '0' : width

    setLock(true)
    // const res = await pushData.pushWorkList(mainImage, subImage, koTitle, enTitle, sendTimeSetIndex,
    //   genre, sendStart, sendEnd, material, unit,
    //   vertical, horizontal, sendWidth, collection, detail,
    //   sendSaleType, price, sendView, sendSale, history,
    //   sendTotalEdition, sendTotalIssue, userId)
    const res = await pushData.pushGalleryWorkList(userId, mainImage, subImage, koTitle, enTitle,
      koArtist, enArtist, artistBirth, artistDeath,
      sendTimeSetIndex, genre, sendStart, sendEnd, material, unit, vertical, horizontal, sendWidth, sendTotalEdition, sendTotalIssue, collection, detail, sendSale, price, sendSaleType, sendView, exhibition)
    // console.log('결과는 : ', mainImage, subImage, koTitle, enTitle, sendTimeSetIndex, setSendWorkTypePk, sendStart,
    //   sendEnd, material, unit, vertical, horizontal, sendWidth, collection, detail, sendSaleType,
    //   price, sendView, sendSale, history, sendTotalEdition, sendTotalIssue, userId)
    setLock(false)
    if (!res.resultCode) {
      alert('저장에 실패했습니다.')
      return
    }
    alert('작품 등록이 완료되었습니다.')
    window.location.reload();
    // navigate(-1)
  }

  const onKeyUpFunc = (event) => {
    // 'enter'키의 keycode는 13
    if (event.keyCode === 13) {
      searchButtonClickFunc();
    }
  };

  const searchButtonClickFunc = () => {
    totalGallery.find(x => x.email === searchByEmail)
      ? searchFunc(searchByEmail)
      : window.alert(`이 기관은 서버에 없습니다. (${searchByEmail})`)
  };

  const searchFunc = (email) => {
    setSearchedArtist(totalGallery.find(x => x.email === email));
  }

  if (isLoading) {
    return <div><h2>로딩 중...</h2></div>
  }

  return (
    <div className="ma-work-add" style={{ background: 'white' }}>
      <SectionHeader title={'Add Work'} />
      <ul className="ma-add-info ma-add-info">
        <div className="container">
          <li>
            <h2>검색하기</h2>
            {/*<section*/}
            {/*  className="search__block"*/}
            {/*  // style={{justifyContent: "center"}}*/}
            {/*>*/}
            <Label>
              <input
                type={'text'}
                placeholder={'이메일로 기관을 검색해주세요'}
                className="search__block__input"
                onChange={e => {
                  setSearchByEmail(e.target.value);
                  console.log(`searchByEmail :: ${searchByEmail}`)
                }}
                onKeyUp={onKeyUpFunc}
              />
              <button
                // className={'test123'}
                type="button"
                onClick={searchButtonClickFunc}>

                <img
                  alt='search'
                  src={searchImage} />

              </button>
            </Label>
            {/*</section>*/}
          </li>

          <li>
            <h2>검색된 기관</h2>
            {/*<p>${searchedArtist.ko_NAME}(${searchedArtist.email})</p>*/}
            <input
              style={{ border: 'none' }}
              readOnly={true} autoComplete='off' type="text"
              value={Object.keys(searchedArtist).length > 0 ? displayArtist : `검색된 기관이 없습니다.`}></input>
          </li>
        </div>
      </ul>
      <div className="ma-edit-image">
        <div className="container ma-edit-image-container">
          <h2 className="ma-img-tlt">대표 이미지 *
            <span className="ma-img-tlt--sub">*5MB 이하</span>
          </h2>
          <div className="main-image-container">
            <img
              className={mainImage ? 'ma-img-show' : 'ma-img-hide'}
              src={mainImageShow}
              alt="선택 이미지"
            />
            <button
              className={mainImage ? 'edit-photo' : 'edit-photo ma-img-hide'}
              onClick={() => { setMainImage(null); setMainImageShow(null) }}
            ></button>
            <form method="post" encType="multipart/form-data">
              <div className="button">
                <label className="image-button" htmlFor="mainImage"></label>
              </div>
              <input
                type="file"
                id="mainImage"
                name="mainImage"
                accept="image/*"
                onChange={saveImgFile}
                style={{ display: 'none' }}
              />
            </form>
          </div>
        </div>
      </div>
      <div className="ma-edit-image-02">
        <div className="container ma-edit-image-container">
          <div className="ma-img-tlt-container">
            <h2 className="ma-img-tlt">
              서브 이미지
              <span className="ma-img-tlt--sub">*최대 8개까지 가능</span>
              <span className="ma-img-tlt--sub">*3MB 이하</span>
            </h2>
          </div>
          <div className="ma-sub-img-container">
            {
              subImage.map((item, i) => {
                return (
                  <div className="sub-image-container">
                    <img
                      className={subImage[i] ? 'ma-img-show' : 'ma-img-hide'}
                      src={subImageShow[i]}
                      alt="선택 이미지"
                    />
                    <button
                      className={subImage[i] ? 'edit-photo' : 'edit-photo ma-img-hide'}
                      onClick={e => deleteSubImgFile(e, i)}
                    ></button>
                  </div>
                )
              })
            }
            {
              subImage.length < 8 &&
              <div className="sub-image-container">
                <img
                  className={subImage[subImage.length] ? 'ma-img-show' : 'ma-img-hide'}
                  src={''}
                  alt="선택 이미지"
                />
                <form method="post" encType="multipart/form-data">
                  <div className="button">
                    <label className="image-button" htmlFor={`subImage_${subImage.length}`}></label>
                  </div>
                  <input
                    type="file"
                    id={`subImage_${subImage.length}`}
                    name={`subImage_${subImage.length}`}
                    accept="image/*"
                    onChange={saveSubImgFile}
                    style={{ display: 'none' }}
                  />
                </form>
              </div>
            }
          </div>
        </div>
      </div>
      <ul className="ma-add-info ma-add-info">
        <div className="container">
          <li>
            <h2>작품명 *</h2>
            <input autoComplete='off' type="text" placeholder='한글 *' value={koTitle} onChange={e => setKoTitle(e.target.value)}></input>
          </li>
          <li>
            <h2> </h2>
            <input autoComplete='off' type="text" placeholder='ENG' value={enTitle} onChange={e => setEnTitle(e.target.value)}></input>
          </li>



          <li>
            <h2>작가명 *</h2>
            <DropDown options={undefinedList} setValue={setKnowArtistName} />
          </li>
          {
            knowArtistName === undefinedList[0] &&
            <>
              <li>
                <h2> </h2>
                <input autoComplete='off' type="text" placeholder='한글' value={koArtist} onChange={e => setKoArtist(e.target.value)}></input>
              </li>
              <li>
                <h2> </h2>
                <input autoComplete='off' type="text" placeholder='ENG' value={enArtist} onChange={e => setEnArtist(e.target.value)}></input>
              </li>
            </>
          }

          <li>
            <h2>작가 생몰연도 *</h2>
            <DropDown options={undefinedList} select={undefinedList.indexOf(knowArtistBirth)} setValue={setKnowArtistBirth} />
          </li>
          {
            knowArtistBirth === undefinedList[0] &&
            <>
              <li>
                <h2> </h2>
                <div className="ma-add-date-mb" style={{ flex: 1 }}>
                  <input autoComplete='off'
                    type="text"
                    onKeyPress={checkNumber}
                    inputMode="numeric"
                    maxLength="4"
                    placeholder='출생연도 *'
                    className="date-input"
                    value={artistBirth}
                    onChange={e => setArtistBirth(e.target.value)}
                    required
                  ></input>
                  <span className="date-bar">~</span>
                  <input autoComplete='off'
                    type="text"
                    onKeyPress={checkNumber}
                    inputMode="numeric"
                    placeholder='사망연도'
                    maxLength="4"
                    className="date-input"
                    value={artistDeath}
                    onChange={e => setArtistDeath(e.target.value)}
                    required
                  ></input>
                </div>
              </li>
            </>
          }

          <li>
            <h2>구분 *</h2>
            <div className="ma-add-date-mb">
              <DropDown options={timeSetList} setValue={setTimeSet} />
            </div>
          </li>
          <li>
            <h2>유형 *</h2>
            <div className="ma-add-date-mb">
              <DropDown options={workTypeList} setValue={setWorkType} />
            </div>
          </li>
          <li>
            <h2>제작 연도 *</h2>
            <div className="ma-add-date-mb">
              <DropDown options={undefinedDateList} setValue={setKnow} />
            </div>
          </li>
          {know === undefinedDateList[0] &&
            <li>
              <h2> </h2>
              <div className="ma-add-date-mb" style={{ flex: 1 }}>
                <input autoComplete='off'
                  type="date"
                  id="date"
                  maxDetail="decade"
                  min={min}
                  max={today}
                  className="date-input"
                  value={start}
                  onChange={e => checkDate(setStart, e)}
                ></input>
                <input
                  autoComplete='off'
                  type="date"
                  id="date"
                  min={min}
                  max={today}
                  className="date-input"
                  value={end}
                  onChange={e => checkDate(setEnd, e)}
                ></input>
              </div>
            </li>
          }
          {know === undefinedDateList[1] &&
            <li>
              <h2> </h2>
              <div className="ma-add-date-mb" style={{ flex: 1 }}>
                <input autoComplete='off'
                  onKeyPress={checkNumber}
                  inputMode="numeric"
                  maxLength="4"
                  placeholder='YYYY *'
                  className="date-input"
                  value={start}
                  onChange={e => setStart(e.target.value)}
                ></input>
                <input
                  autoComplete='off'
                  onKeyPress={checkNumber}
                  inputMode="numeric"
                  maxLength="4"
                  placeholder='YYYY'
                  min={min}
                  max={today}
                  className="date-input"
                  value={end}
                  onChange={e => setEnd(e.target.value)}
                ></input>
              </div>
            </li>
          }
          <li>
            <h2>재질 *</h2>
            <input autoComplete='off' type="text" value={material} onChange={e => setMaterial(e.target.value)}></input>
          </li>
          <li>
            <h2>단위 *</h2>
            <div className="ma-add-date-mb">
              <DropDown options={unitList} setValue={setUnit} />
            </div>
          </li>
          <li>
            <h2>사이즈 *</h2>
            <div className="ma-info-02-input">
              <input autoComplete='off'
                style={vertical === '' ? { textAlign: 'start' } : { textAlign: 'end' }}
                type="text"
                onKeyPress={checkNumber}
                inputMode="numeric"
                placeholder={unit === unitList[3] ? '시 *' : '높이(세로) *'}
                value={setComma(vertical)}
                onChange={e => setVertical(onChangePoints(e))}></input>
              <span>{unit === unitList[3] ? 'H' : unit}</span>
            </div>
          </li>
          <li>
            <h2> </h2>
            <div className="ma-info-02-input">
              <input autoComplete='off'
                style={horizontal === '' ? { textAlign: 'start' } : { textAlign: 'end' }}
                type="text"
                onKeyPress={checkNumber}
                inputMode="numeric"
                placeholder={unit === unitList[3] ? '분 *' : '너비(가로) *'}
                value={setComma(horizontal)}
                onChange={e => setHorizontal(onChangePoints(e))}></input>
              <span>{unit === unitList[3] ? 'M' : unit}</span>
            </div>
          </li>
          <li>
            <h2> </h2>
            <div className="ma-info-02-input">
              <input autoComplete='off'
                style={width === '' ? { textAlign: 'start' } : { textAlign: 'end' }}
                type="text"
                onKeyPress={checkNumber}
                inputMode="numeric"
                placeholder={unit === unitList[3] ? '초' : '폭'}
                value={setComma(width)}
                onChange={e => setWidth(onChangePoints(e))}></input>
              <span>{unit === unitList[3] ? 'S' : unit}</span>
            </div>
          </li>
          <li>
            <h2>에디션 *</h2>
            <div className="ma-add-date-mb">
              <DropDown options={editionList} setValue={setEdition} />
            </div>
          </li>
          {edition === editionList[1] &&
            <>
              <li>
                <h2> </h2>
                <div className="ma-add-date-mb" style={{ flex: 1 }}>
                  <input autoComplete='off'
                    type="text"
                    onKeyPress={checkNumber}
                    inputMode="numeric"
                    maxLength="5"
                    className="edtion-input"
                    placeholder='2'
                    value={setComma(totalEdition)}
                    onChange={e => setTotalEdition(onChangePoints(e))}
                    required
                  ></input>
                  <span className="date-bar">/</span>
                  <input autoComplete='off'
                    type="text"
                    onKeyPress={checkNumber}
                    inputMode="numeric"
                    maxLength="5"
                    className="edtion-input"
                    placeholder='10'
                    value={setComma(totalIssue)}
                    onChange={e => setTotalIssue(onChangePoints(e))}
                  ></input>
                </div>
              </li>
              <li>
                <h2> </h2>
                <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', color: '#2f80ed' }}>
                  예시) 총 에디션 10개중 2번째 작품은 2/10으로 입력
                </div>
              </li>
            </>
          }
          <li>
            <h2>소장처</h2>
            <input autoComplete='off' type="text" value={collection} onChange={e => setCollection(e.target.value)}></input>
          </li>
          <li>
            <h2>상세 설명</h2>
            <textarea maxLength={500} placeholder="상세한 설명입니다." value={detail} onChange={e => setDetail(e.target.value)}></textarea>
          </li>
        </div>
      </ul>
      {/* <ul className="ma-add-info ma-add-info-02">
        <div className="container">
          <li>
            <h2>가격 *</h2>
            <div className="ma-add-date-mb">
              <DropDown options={saleTypeList} setValue={setSaleType} />
            </div>
          </li>
          <li>
            <h2> </h2>
            <div className="ma-info-02-input">
              <input autoComplete='off'
                style={{ textAlign: 'end' }}
                type="text"
                onKeyPress={checkNumber}
                inputMode="numeric"
                placeholder="1,000,000"
                value={setComma(price)}
                onChange={e => setPrice(onChangePoints(e))}></input>
              <span>{saleType === saleTypeList[0] ? '원' : 'USD'}</span>
            </div>
          </li>
        </div>
      </ul> */}
      <ul className="ma-add-info-03 ma-add-info">
        <div className="container">
          <li>
            <h2>아트 아카이브 공개 *</h2>
            <DropDown options={archiveList} setValue={setView} select={archiveList.indexOf(view)} />
          </li>
          {/* <li className="ma-info-03-drop-03">
            <h2>전시이력</h2>
            <div className="ma-add-date-mb">
              <a href='/excel/workExhibitionExcel.xlsx'>
                <DropDown options={['엑셀폼 다운받기']} disabled={true} pointer={true} />
              </a>
              <label className='excel' htmlFor="excel">
                엑셀 추가하기
              </label>
              <input
                type="file"
                id="excel"
                name="excel"
                accept=".xls,.xlsx"
                onChange={excelToList}
                style={{ display: 'none' }}
              />
            </div>
          </li>
          <li className="history-container">
            <h2></h2>
            <div className="history-list">
              {
                history.map((item, i) => {
                  return (
                    <div className="history-item" key={i}>
                      <h4>{`[${item.type}]${item.exhi_NAME},${item.place}`}</h4>
                      <button onClick={() => setHistory(history.filter((item, index) => index !== i))}></button>
                    </div>
                  )
                })
              }
            </div>
          </li> */}
        </div>
      </ul>
      {modalOpen && (
        <ModalPortal>
          <HistoryModal setModalOpen={setModalOpen} data={exhibition} setData={setExhibition} />
        </ModalPortal>
      )}
      <section className="gallery-profile-exhibition">
        <div className="container gallery-profile-exhibition-container">
          <div className="gp-edit-header">
            <div className="ap-edit-header-mb">
              <h1>전시이력</h1>
              <button onClick={() => setModalOpen(true)}>전시 추가</button>
            </div>
          </div>
          <ul className="gp-exhibition-list gp-history-list">
            <li className="gp-list--header">
              <span>번호</span>
              <span>전시명</span>
              <span>개최장소</span>
              <span>국가</span>
              <span>개최기간</span>
              <span>전시유형</span>
              <div className="gp-liat--button"></div>
            </li>
            {exhibitionTable}
          </ul>
        </div>
      </section>
      <div className="ma-add--button">
        <div className="container">
          <button onClick={() => navigate(-1)}>취소</button>
          <button onClick={() => addWork()}>저장</button>
        </div>
      </div>
    </div>
  )
}
export default AdminPushGalleryWork
