import React, {useEffect, useState, useMemo} from 'react'
import {useLocation, useNavigate, useParams} from 'react-router-dom'
import './AdminArtistDetail.css'
import auth from "../../../services/auth/auth";
import {workMainImage} from '../../../services/imageRoute'

const AdminArtsynpaseDetail = () => {
  const [content, setContent] = useState(true)
  const items = []
  const {id} = useParams();
  const [user, setUser] = useState({});
  const [exhibition, setExhibition] = useState([]);
  const [eduInfo, setEduInfo] = useState([]);
  const [workInfo, setWorkInfo] = useState([]);

  const location = useLocation()
  const navigate = useNavigate()
  useMemo(() => {
    return(
      // console.log(`location :: ${JSON.stringify(location)}`);
      // console.log(`location.state.item :: ${JSON.stringify(location.state.item)}`);
      setUser(location.state.item)
    )
  },[])

  useEffect(()=>{
    if(user){
      console.log(`user :: ${JSON.stringify(user)}`);
    }
  },[user])

  // useEffect(()=>{
  //   auth.getTotalUser('0', '0', '1').then(res => {
  //
  //     auth.getTotalUser(res.data.total, '0', '1').then(res => {
  //       setUser(res.data.list.find(x => x.user_ID == id));
  //       console.log('user : ', user)
  //       // items = [...res.data.list]
  //       // setItems([...res.data.list])
  //       // console.log('items : ', items)
  //
  //
  //       // setLoading(false)
  //     })
  //   })
    // .then(()=>{ setLoading(false)})
  // }, [])

  useEffect(()=>{

    auth.getExhibition().then(res => {
      setExhibition(res.data.list.filter(x=>x.email === user.email))
    })

    auth.getEduInfo().then(res => {
      setEduInfo(res.data.list.filter(x=>x.email === user.email))
    })

    auth.getWorkInfo('1', '0').then(res => {
      auth.getWorkInfo(res.data.total, '0').then(res => {
        setWorkInfo(res.data.list.filter(x => x.email === user.email))
      })
    })

  }, [user])

  // for (var i = 0; i < 20; i++) {
  //   items.push(
  //     <div key={i} className="ad-artist-work--item">
  //       <img
  //         src={require('../../../qart_test/고미술/작가미상, 나전칠연상, 높이 26.7cm, 너비 24.4cm, 길이 36.7cm, 조선시대.jpg')}
  //       ></img>
  //       <h3>김동선 Kim dongsun</h3>
  //       <h2>곰순이</h2>
  //       <h4>2010년대</h4>
  //     </div>
  //   )
  // }

  workInfo.map((item, i)=> {
    items.push(
      <div key={i} className="ad-artist-work--item" onClick={() => {
        navigate(`/admin/data/work/${item.pk}`)
        }}>
        <img
          src={`${workMainImage}/${item.image}`}
        ></img>
        <h3>{`${item.artist} ${item.eng_ARTIST}`}</h3>
        <h2>{item.title}</h2>
        <h4>{item.end_CREATE}</h4>
      </div>
    )
  })


  const show_items = items => {
    return items.map((item, i) => {
      return item
    })
  }
  return (
    <div className="admin-artist-detail">
      <section className="ad-artist-info">
        <img
          src={`${workMainImage}/${user.picture}`}
        ></img>
        <article className="ad-artist-info--item">
          <h2>
            <span>이름</span>
            <span>{user.name}</span>
          </h2>
          <h2>
            <span>활동명</span>
            <span>{user.nickname}</span>
          </h2>
          <h2>
            <span>국적</span>
            <span>{user.country}</span>
          </h2>
        </article>
        <article className="ad-artist-info--item">
          <h2>
            <span>생년월일</span>
            <span>{user.birthday}</span>
          </h2>
          <h2>
            <span>연락처</span>
            <span>{user.phone_NUM}</span>
          </h2>
          <h2>
            <span>계좌번호</span>
            <span>000000-0000-0000</span>
          </h2>
        </article>
        <article className="ad-artist-info--item">
          <h2>
            <span>통장사본 등록여부</span>
            {content ? (
              <span>등록완료</span>
            ) : (
              <span className="false-state">미등록</span>
            )}
          </h2>
          <h2>
            <span>KYC 인증</span>
            {content == false ? (
              <span>인증완료</span>
            ) : (
              <span className="false-state">미인증</span>
            )}
          </h2>
          <h2>
            <span>작가정보 노출</span>
            <span>본명으로 활동</span>
          </h2>
        </article>
      </section>
      <section className="ad-artist-history">
        <div className="ad-artist-history-01">
          <div className="ad-artist-history--item">
            <div className="ad-artist--header">작가소개</div>
            <article>
              <p>
                {user.introduce}
              </p>
            </article>
          </div>
          <div className="ad-artist-history--item">
            <div className="ad-artist--header">학력</div>
            <ul>
              {
                eduInfo.length > 0
                  ? eduInfo.map((e, i) =>
                    <EduInfo idx={i} eduInfo={eduInfo}/>)
                  : null
              }
            </ul>
          </div>
        </div>
        <div className="ad-artist-history-02">
          <div className="ad-artist--header">전시 이력</div>
          <ul>
            {
              exhibition.length > 0
                ? exhibition.map((e, i) =>
                  <ExhibitionHistory idx={i} exhibition={exhibition}/>)
                : null
            }
          </ul>
        </div>
      </section>
      <section className="ad-artist-work">{show_items(items)}</section>
    </div>
  )
}

const EduInfo = ({eduInfo, idx}) => {
  return (
    <li>
      <span>{`${eduInfo[idx].admission} - ${eduInfo[idx].graduated}`}</span>
      <span>{`[${eduInfo[idx].school}]`}</span>
      <span>
        {`${eduInfo[idx].degree_TYPE}, ${eduInfo[idx].country}`}
      </span>
    </li>
  )
}

const ExhibitionHistory = ({exhibition, idx}) => {
  return (
    <li>
      <span>{`${exhibition[idx].date} - ${exhibition[idx].end}`}</span>
      <span>{`[publisher_ ${exhibition[idx].publisher}]`}</span>
      <span>
        {`title_ ${exhibition[idx].title}, place_ ${exhibition[idx].place}`}

      </span>
    </li>
  )
}
export default AdminArtsynpaseDetail
