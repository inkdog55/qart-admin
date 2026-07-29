import React, { useEffect, useState } from 'react';

import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import DropDown from '../../../components/DropDown/DropDown';
import HistoryModal from '../../../components/Modal/HistoryModal';
import ModalPortal from '../../../components/Modal/ModalPortal';
import SectionHeader from '../../../components/SectionHeader/SectionHeader';
import { checkNumber, onChangePoints, setComma } from '../../../hook/comma';
import { setBidTime } from '../../../hook/getDateStr';
import { checkDate } from '../../../hook/utils/validation';
import auth from '../../../services/auth/auth';
import pushData from '../../../services/pushData';
import work from '../../../services/work';
import './AdminPushWork.css';

import '../../MyPage/Gallery/Profile/GalleryProfile.css';

import PinModal from '../../../components/Modal/PinModal';
import client from '../../../services';
import { workMainImage, workSubImage } from '../../../services/imageRoute';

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

function AdminPushWorkEdit() {

  const {id} = useParams();


  const navigate = useNavigate();

  const [rowWorkTypeList, setRowWorkTypeList] = useState([])
  // const { undefinedList ,timeSetList, rowWorkTypeList, editionList, archiveList, unitList, saleTypeList } = useSelector(v => v.setting.work, shallowEqual)
  const workObj = {
    timeSetList: ['고미술','근현대'],
    editionList: ['없음', '있음'],
    archiveList: ['공개', '비공개'],
    unitList: ['cm', 'inch', 'px', '시간'],
    saleTypeList: ['원화 (원)', 'Dollar ($)'],
    marketList: ['비매', '판매', '경매'],
    exhibitList: ['선택해주세요.'],
    undefinedList: ['직접입력', '미상'],
    undefinedDateList: ['직접입력(YYYY-MM-DD)', '직접입력(YYYY)', '미상'],
  }

  const { timeSetList,
    editionList,
    archiveList,
    unitList,
    saleTypeList,
    marketList,
    exhibitList,
    undefinedList,
    undefinedDateList } = workObj

  const TIME_ZONE = 9 * 60 * 60 * 1000; // 9시간=
  const date = new Date();
  const today = new Date(date.getTime() + TIME_ZONE).toISOString().replace('T', ' ').slice(0, -5).split(' ')[0];

  const minDate = new Date('1900-01-01');
  const min = new Date(minDate.getTime() + TIME_ZONE).toISOString().replace('T', ' ').slice(0, -5).split(' ')[0];

  const lang = 'ko'

  const [workTypeList, setWorkList] = useState([])



  const [sellCheckModal, setSellCheckModal] = useState(false);
  const [auctionCheckModal, setAuctionCheckModal] = useState(false);

  const [newPin, setNewPin] = useState('')
  const [restorePinModal, setRestorePinModal] = useState(false);
  const [restoreNewPinModal, setRestoreNewPinModal] = React.useState(false)
  const [restorePinToken, setRestorePinToken] = React.useState('')

  const [data, setData] = React.useState(null)

  const [bidStart, setBidStart] = useState('')
  const [bidEnd, setBidEnd] = useState('')
  const [coa, setCoa] = useState(false)
  const [sale, setSale] = useState('')
  const [email, setEmail]  = useState('')


  React.useEffect(() => {
    getRowWorkTypeList()
  }, [])

  const getRowWorkTypeList = async() => {
    const res = await client.get('/user/work-type');
    const rowWorkTypeListData = res.data.type_list
    const item = [];
    for (let i = 0; i < rowWorkTypeListData.length -1; i++) {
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
  const [totalArtist, setTotalArtist] = useState([])
  const [total, setTotal] = useState('')
  const [searchByEmail, setSearchByEmail] = useState('')
  const [searchedArtist, setSearchedArtist] = useState({})
  const [displayArtist, setDisplayArtist] = useState('')
  const [userId, setUserId] = useState()

  // 추가
  const [genreList, setGenreList] = useState()
  const [genre, setGenre] = useState(1)
  // const test2 = ['1', '2']



  const getType = async() => {
      const res = await client.get('/user/work-type');
      setRowWorkTypeList(res.data);
      return;
  }

  const getData = async() => {
    const data = await work.getDetail(id);
    setData(data.work)
    }

    React.useEffect(() => {
      getData()
      getType()
    },[])


  React.useEffect(() => {
    if (data === null) {
      return
    }

    setEmail(data.email)
    if (data.image === null) {
      setMainImage(null)
      setMainImageShow(null)
    } else {
      setMainImage(`${workMainImage}/${data.image}`)
      setMainImageShow(`${workMainImage}/${data.image}`)
    }

    const sub = []
    for (let i = 0; i < data.sub_IMAGE.length; i++) {
      sub.push(`${workSubImage}/${data.sub_IMAGE[i].image}`)
    }
    setSubImage(sub)
    setSubImageShow(sub)
    setKoTitle(data.title)
    setEnTitle(data.eng_TITLE)

    setWorkType(data.date_TYPE)
    setWorkType(data.work_TYPE)


    if (data.start_CREATE === undefinedDateList[2]) {
      setKnow(undefinedDateList[2])
    } else {
      if (data.start_CREATE.length > 5) {
        setKnow(undefinedDateList[0])
      } else {
        setKnow(undefinedDateList[1])
      }
    }

    setStart(data.start_CREATE)
    setEnd(data.end_CREATE)

    setMaterial(data.material)
    setUnit(data.unit)
    setEdition(data.edition === 0 ? '없음' : '있음')
    setTotalEdition(data.edition)
    setTotalIssue(data.edition_TOTAL)
    setVertical(data.size_X)
    setHorizontal(data.size_Y)
    setWidth(data.size_W === 0 ? '' : data.size_W)
    setCollection(data.collection)
    setDetail(data.detail_NOTE)
    setSaleType(data.price_UNIT === 1 ? '원화 (원)' : 'USD ($)')
    setPrice(data.price)
    setView(data.view === 0 ? '비공개' : '공개')
    setSale(marketList[data.market])
    setCoa(data.coa === 'true')
    // setHistory(data.exhibit_HISTORY)
    setExhibition(data.exhibit_HISTORY)

    if (data.market === 2) {
      bidData()
    }
  }, [data])


  const bidData = async () => {
    const res = await work.getBid(id)
    setBidStart(setBidTime(res.auction.start_TIME))
    setBidEnd(setBidTime(res.auction.end_TIME))
  }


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
           <button onClick={() => {setExhibition(exhibition.filter(data => data.pk !== item.pk))}}>삭제</button>
          </div>
        </li>
      )
    })
    setexhibitionTable(table)
  }, [exhibition])

  useEffect(()=>{
    auth.getTotalUser('0','0','1').then(res => {
      setTotal(res.data.total)
    })

    work.getWorkType().then(res => {
      setGenreList(res.data.type_list.map(e => e.ko))
      // console.log(`workType :: ${JSON.stringify(res.data.type_list)}`)
    })
    getArtist()
  },[])

  const getArtist = async() => {
    const res = await pushData.getArtistList()
    console.log(res)
  }


  useEffect(()=>{
    if(total !== ''){
      console.log(`useEffect의 total :: ${total}`)
      auth.getTotalUser(total, '0', '1').then(res => {
        setTotalArtist(res.data.list)
      })
    }
  }, [total])

  const [isLoading, setIsLoading] = useState(true)

  useEffect(()=>{
    if(genreList){
      setIsLoading(false)
    }
  },[genreList])

  useEffect(()=>{
    if(searchedArtist){
      setDisplayArtist(`${searchedArtist.ko_NAME} (${searchedArtist.email})`)
      setUserId(searchedArtist.user_ID)
    }
  }, [searchedArtist])

  useEffect(()=>{
    if(displayArtist){
      console.log(`searchedArtist :: ${JSON.stringify(searchedArtist)}`)
      console.log(`displayArtist :: ${JSON.stringify(displayArtist)}`)
    }
  },[displayArtist])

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
    
    const sendWorkTypePk = workTypeList.indexOf(data.work_TYPE) + 1
    // console.log(sendWorkTypePk)
    
    // rowWorkTypeList
    // const sendWorkTypePk = '';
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
      const res = await auth.postEditWorkInfo(data.collection, data.edition, data.edition_TOTAL, data.start_CREATE, data.end_CREATE, data.eng_TITLE, exhibition, data.material, data.price, data.price_UNIT, data.size_X, data.size_Y, data.size_W, data.title, data.unit, sendView, sendWorkTypePk, null, id )
    // console.log('결과는 : ', mainImage, subImage, koTitle, enTitle, sendTimeSetIndex, setSendWorkTypePk, sendStart,
    //   sendEnd, material, unit, vertical, horizontal, sendWidth, collection, detail, sendSaleType,
    //   price, sendView, sendSale, history, sendTotalEdition, sendTotalIssue, userId)

    console.log(res)
    setLock(false)
    if (!res.data.resultCode) {
      alert('저장에 실패했습니다.')
      return
    }
    alert('작품 수정이 완료되었습니다.')
  // window.location.reload();
    navigate(-1)
  }

  const setSell = async() => {

    const type = saleTypeList.indexOf(saleType) + 1
    const res = await work.setSell(id, price, type)
    if(!res.resultCode){
      if(res.message === 'no match'){
        alert('간편패스워드가 일치하지 않습니다.')
        return false;
      }
      alert("관리자에게 문의해주세요.")
      return false;
    }
    alert('판매등록이 완료되었습니다.')
    navigate(-1);
    return true;
  }

  const setAuction = async() => {

    const type = saleTypeList.indexOf(saleType) + 1
    const res = await work.setAuction(id, price, toTimeStamp(bidStart), toTimeStamp(bidEnd), type)
    if(!res.resultCode){
      if(res.message === 'no match'){
        alert('간편패스워드가 일치하지 않습니다.')
        return false;
      }
      alert("관리자에게 문의해주세요.")
      return false;
    }
    alert('경매등록이 완료되었습니다.')
    // window.location.reload();
    navigate(-1);
    return true;
  }


  const toTimeStamp = (str) => {
    const date = new Date(str);
    const timestamp = date.getTime();
    return timestamp.toString()
  }


  const checkUnit = (type) => {
    const check = saleTypeList.indexOf(saleType);
    if (check === 1) {
      alert('USD 판매는 추후 업데이트 예정입니다.')
      return
    }
    if (type === 'sell') {
      if(data.rental === '1'){
        alert('대여중인 작품입니다.');
        return;
      }
      if (data.market === 1) {
        alert('판매중인 작품입니다.')
        return;
      }
      if (data.market === 2) {
        alert('경매중인 작품입니다.')
        return;
      }
      if (price === '') {
        alert('가격을 입력해주세요.')
        return;
      }
      return setSell()
    } else {
      if(data.rental === '1'){
        alert('대여중인 작품입니다.');
        return;
      }
      if (data.market === 1) {
        alert('판매중인 작품입니다.')
        return;
      }
      if (data.market === 2) {
        alert('경매중인 작품입니다.')
        return;
      }
      if (price === '') {
        alert('시작가를 입력해주세요.')
        return;
      }
      if (bidStart === '') {
        alert('경매 시작 시간을 선택해주세요.')
        return;
      }
      if (bidEnd === '') {
        alert('경매 마감 시간을 선택해주세요.')
        return;
      }
      return setAuction()
    }
  }


  
  const setCancel = async() => {
    const res = await work.setCancel(id);
    if(!res.resultCode){
      if(res.message === 'NoPermission'){
        alert('해당 권한이 없습니다.');
        return;
      }
      if(res.message === "600"){
        alert('입찰자가 있어 불가능합니다.');
        return;
      }
      alert('관리자에게 문의해주세요.');
      return;
    }
    alert(data.market === 1 ? '판매 취소되었습니다.' : '경매 취소되었습니다.')
    // window.location.reload();
    navigate(-1);
    return;
  }



if(isLoading){
  return <div><h2>로딩 중...</h2></div>
}

  return (
    <>
    {
        sellCheckModal &&
        <ModalPortal>
          <PinModal
            time={1}
            title={'판매 등록'}
            setModalOpen={setSellCheckModal}
            setMyPin={setNewPin}
            afterAction={true}
            action={setSell}
          />
        </ModalPortal>
      }
      {
        auctionCheckModal &&
        <ModalPortal>
          <PinModal
            time={1}
            title={'경매 등록'}
            setModalOpen={setAuctionCheckModal}
            setMyPin={setNewPin}
            afterAction={true}
            action={setAuction}
          />
        </ModalPortal>
      }
    
    <div className="ma-work-add" style={{background:'white'}}>
      <SectionHeader title={'Edit Work'} />
      <ul className="ma-add-info ma-add-info">
        <div className="container">
          <li>
            <h2>작가 Email</h2>
            {/*<section*/}
            {/*  className="search__block"*/}
            {/*  // style={{justifyContent: "center"}}*/}
            {/*>*/}
            <Label>
            <input
              type={'text'}
              placeholder={'이메일로 작가를 검색해주세요'}
              className="search__block__input"
              disabled
              value={email}
            />
            </Label>
            {/*</section>*/}
          </li>

        </div>
      </ul>
      <div className="ma-edit-image">
          <div className="container ma-edit-image-container">
            <h2 className="ma-img-tlt">대표 이미지 *
              {data?.coa !== 'true' &&
                <span className="ma-img-tlt--sub">*5MB 이하</span>
              }
            </h2>
            <div className="main-image-container">
              <img
                className={mainImage === null ? 'ma-img-hide' : mainImage ? 'ma-img-show' : 'ma-img-hide'}
                src={mainImageShow}
                alt="선택 이미지"
              />
              <button
                className={coa ? 'edit-photo ma-img-hide' : mainImage ? 'edit-photo' : 'edit-photo ma-img-hide'}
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
                {data?.coa !== 'true' &&
                  <>
                    <span className="ma-img-tlt--sub">*최대 8개까지 가능</span>
                    <span className="ma-img-tlt--sub">*3MB 이하</span>
                  </>
                }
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
                        className={coa ? 'edit-photo ma-img-hide' : subImage[i] ? 'edit-photo' : 'edit-photo ma-img-hide'}
                        onClick={e => deleteSubImgFile(e, i)}
                      ></button>
                    </div>
                  )
                })
              }
              {coa ? <></> :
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
              <input autoComplete='off' type="text" placeholder='한글 *' disabled={coa} value={koTitle} onChange={e => setKoTitle(e.target.value)}></input>
            </li>
            <li>
              <h2> </h2>
              <input autoComplete='off' type="text" placeholder='ENG' disabled={coa} value={enTitle} onChange={e => setEnTitle(e.target.value)}></input>
            </li>
            
            <li>
              <h2>구분 *</h2>
              <div className="ma-add-date-mb">
                <DropDown options={timeSetList} disabled={coa} select={timeSet - 1} setValue={setTimeSet} />
              </div>
            </li>
            <li>
              <h2>유형 *</h2>
              <div className="ma-add-date-mb">
                <DropDown options={workTypeList} disabled={coa} select={workTypeList.indexOf(workType)} setValue={setWorkType} />
              </div>
            </li>
            <li>
              <h2>제작 연도 *</h2>
              <div className="ma-add-date-mb">
                <DropDown options={undefinedDateList} disabled={coa} select={undefinedDateList.indexOf(know)} setValue={setKnow} />
              </div>
            </li>
            {know === undefinedDateList[0] &&
              <li>
                <h2> </h2>
                <div className="ma-add-date-mb" style={{ flex: 1 }}>
                  <input autoComplete='off'
                    disabled={coa}
                    type="date"
                    id="date"
                    placeholder="aa"
                    data-placeholder="b"
                    min={min}
                    max={today}
                    className="date-input"
                    value={start}
                    onChange={e => checkDate(setStart, e)}
                  ></input>
                  <input
                    disabled={coa}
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
                    disabled={coa}
                    onKeyPress={checkNumber}
                    inputMode="numeric"
                    maxLength="4"
                    placeholder='YYYY *'
                    className="date-input"
                    value={start}
                    onChange={e => setStart(e.target.value)}
                  ></input>
                  <input
                    disabled={coa}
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
              <input autoComplete='off' type="text" value={material} disabled={coa} onChange={e => setMaterial(e.target.value)}></input>
            </li>
            <li>
              <h2>단위 *</h2>
              <div className="ma-add-date-mb">
                <DropDown options={unitList} disabled={coa} select={unitList.indexOf(unit)} setValue={setUnit} />
              </div>
            </li>
            <li>
              <h2>사이즈 *</h2>
              <div className="ma-info-02-input">
                <input
                  disabled={coa}
                  autoComplete='off'
                  style={vertical === '' ? { textAlign: 'start' } : { textAlign: 'end' }}
                  type="text"
                  onKeyPress={checkNumber}
                  inputMode="numeric"
                  placeholder={unit === unitList[3] ? '시 *' : '높이 *'}
                  value={setComma(vertical)}
                  onChange={e => setVertical(onChangePoints(e))}></input>
                <span>{unit === unitList[3] ? 'H' : unit}</span>
              </div>
            </li>
            <li>
              <h2> </h2>
              <div className="ma-info-02-input">
                <input
                  disabled={coa}
                  autoComplete='off'
                  style={horizontal === '' ? { textAlign: 'start' } : { textAlign: 'end' }}
                  type="text"
                  onKeyPress={checkNumber}
                  inputMode="numeric"
                  placeholder={unit === unitList[3] ? '분 *' : '너비 *'}
                  value={setComma(horizontal)}
                  onChange={e => setHorizontal(onChangePoints(e))}></input>
                <span>{unit === unitList[3] ? 'M' : unit}</span>
              </div>
            </li>
            <li>
              <h2> </h2>
              <div className="ma-info-02-input">
                <input
                  disabled={coa}
                  autoComplete='off'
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
                <DropDown disabled={coa} options={editionList} select={editionList.indexOf(edition)} setValue={setEdition} />
              </div>
            </li>
            {edition === editionList[1] &&
              <>
                <li>
                  <h2> </h2>
                  <div className="ma-add-date-mb" style={{ flex: 1 }}>
                    <input autoComplete='off'
                      type="text"
                      readOnly={coa}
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
                      readOnly={coa}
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
              <input disabled={coa} autoComplete='off' type="text" value={collection} onChange={e => setCollection(e.target.value)}></input>
            </li>
            <li>
              <h2>상세 설명</h2>
              <textarea maxLength={500} disabled={coa} placeholder="상세한 설명입니다." value={detail} onChange={e => setDetail(e.target.value)}></textarea>
            </li>
          </div>
        </ul>
        {coa &&
          <ul className="ma-add-info ma-add-info-02">
            <div className="container">
              <li>
                <h2>판매 방식 *</h2>
                <DropDown options={marketList} select={marketList.indexOf(sale)} setValue={setSale} />
              </li>
              {/* {marketList.indexOf(sale) === 3 &&
                <li>
                  <h2>구매자 이메일 *</h2>
                  <input autoComplete='off' type="text" value={dEmail} onChange={e => setDEmail(e.target.value)}></input>
                </li>
              } */}
              {marketList.indexOf(sale) === 2 &&
                <>
                  <li>
                    <h2>경매 기간 *</h2>
                    <div className="ma-add-date-mb" style={{ flex: 1 }}>
                      <input
                        autoComplete='off'
                        type="datetime-local"
                        id="date"
                        min={today}
                        className="date-input-nft"
                        value={bidStart}
                        onChange={e => checkDate(setBidStart, e)}
                      ></input>
                    </div>
                  </li>
                  <li>
                    <h2> </h2>
                    <div className="ma-add-date-mb" style={{ flex: 1 }}>
                      <input
                        autoComplete='off'
                        type="datetime-local"
                        id="date"
                        min={today}
                        className="date-input-nft"
                        value={bidEnd}
                        onChange={e => checkDate(setBidEnd, e)}
                      ></input>
                    </div>
                  </li>
                </>
              }

              <li>
                <h2>{marketList.indexOf(sale) === 2 ? '시작가' : '가격'} *</h2>
                <div className="ma-add-date-mb">
                  <DropDown options={saleTypeList} select={saleTypeList.indexOf(saleType)} setValue={setSaleType} />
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
              {marketList.indexOf(sale) === 0 &&
                data.market !== 0 &&
                <>
                  <li>
                    <h2> </h2>
                    <div className="ma-add-info-03 button-container">
                      <button onClick={setCancel}>{data.market === 1 ? '판매 취소' : '경매 취소'}</button>
                    </div>
                  </li>
                </>
              }
              {marketList.indexOf(sale) === 1 &&
                <>
                  <li>
                    <h2> </h2>
                    <div className="ma-add-info-03 button-container">
                      {
                        data.market === 1
                          ? <button disabled>{'판매 중'}</button>
                          : <button onClick={() => checkUnit('sell')}>{'판매 등록'}</button>
                      }
                    </div>
                  </li>
                </>
              }
              {marketList.indexOf(sale) === 2 &&
                <>
                  <li>
                    <h2> </h2>
                    <div className="ma-add-info-03 button-container">
                      {
                        data.market === 2
                          ? <button disabled>{'경매 중'}</button>
                          : <button onClick={() => checkUnit('auction')}>{'경매 등록'}</button>
                      }
                    </div>
                  </li>
                </>
              }
              {/* {marketList.indexOf(sale) === 3 &&
                <>
                  <li>
                    <h2> </h2>
                    <div className="ma-add-info-03 button-container">
                      <button onClick={checkSellEmail}>{'오프라인 판매'}</button>
                    </div>
                  </li>
                </>
              }
              {offLinePinModal &&
                <ModalPortal>
                  <PinModal
                    time={1}
                    title={'작품의 간편패스워드를 입력해주세요.'}
                    setModalOpen={setOffLinePinModal}
                    // setMyPin={setDPin}
                    afterAction={true}
                    action={offLindSale}
                  />
                </ModalPortal>
              } */}
            </div>
          </ul>
        }
        <ul className="ma-add-info-03 ma-add-info">
          <div className="container" style={{    padding: '48rem 346rem 200rem 49rem'}}>
            <li>
              <h2>아트 아카이브 공개 *</h2>
              <DropDown options={archiveList} select={archiveList.indexOf(view)} setValue={setView} />
            </li>

            {/* {coa &&
              <>
                <li>
                  <h2>간편 패스워드 변경</h2>
                  <div className="button-container">
                    <button onClick={restorePin}>변경</button>
                  </div>
                </li>
                {restorePinModal && (
                  <ModalPortal>
                    <RestoreCodeModal
                      setModalOpen={setRestorePinModal}
                      setPinOpen={setRestoreNewPinModal}
                      action={restorePinCheckCode}
                    />
                  </ModalPortal>
                )}
                {
                  restoreNewPinModal &&
                  <ModalPortal>
                    <PinModal
                      time={2}
                      title={'사용하실 간편패스워드를 입력해주세요.'}
                      setModalOpen={setRestoreNewPinModal}
                      setMyPin={setNewPin}
                      afterAction={true}
                      action={restoreNewPin}
                    />
                  </ModalPortal>
                }
              </>} */}

          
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
    </>
  )
}
export default AdminPushWorkEdit
