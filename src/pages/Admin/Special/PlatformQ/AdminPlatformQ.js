import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminSlide from "../../../../components/AdminSlide/AdminSlide";
import "./AdminPlatformQ.css";
import auth from "../../../../services/auth/auth";
import { userImage, workMainImage } from "../../../../services/imageRoute";
import work from "../../../../services/work";
import platformQ from "../../../../services/platformQ";
import constants from "../../../../services/constants";
const AdminPlatformQ = () => {
  const [checkItems, setCheckItems] = useState([]);
  const [items, setItems] = useState([]);
  const [work, setWork] = useState([]);
  const [workType, setWorkType] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    platformQ
      .getInfo(constants.MAX_COUNT, 0)
      .then((res) => {
        setItems(res.data.platformQ);
      })
      .then(() => {
        setIsLoading(false);
      });

    // work.getWorkType().then(res => {
    //   setWorkType(res.data.type_list)
    //   // console.log(`workType :: ${JSON.stringify(res.data.type_list)}`)
    // })
  }, []);

  useEffect(() => {
    if (items.length > 0) {
      console.log(`items :: ${items.length},\n ${JSON.stringify(items)}`);
    }
  }, [items]);

  // useEffect(()=>{
  //   if(work.length>0){
  //     console.log(`work :: ${work.map(x => x.pk).sort()} and ${JSON.stringify(work[0])}`)
  //   }
  // })

  // useEffect(()=>{
  //   if(workType){
  //     console.log(`workType :: ${JSON.stringify(workType)}`)
  //   }
  // }, [workType])

  // useEffect(()=>{
  //   if(items && workType){
  //     setIsLoading(false)
  //   }
  // },[items, workType])

  // var items1 = []
  // for (var i = 1; i <= 200; i++) {
  //   items1.push({
  //     num: String(i).padStart(3, '0'),
  //     info: 'qart_test/고미술/작가미상, 나전칠연상, 높이 26.7cm, 너비 24.4cm, 길이 36.7cm, 조선시대.jpg',
  //     name: '홍길동',
  //     title: '회색상자',
  //   })
  // }

  // const findWorkType = (v) => {
  //   return workType.find(x => x.pk === v).ko
  //   // console.log(`foundWorkType :: ${JSON.stringify(bar)}`)
  // }

  const tableItem = [];

  items.map((item, i) => {
    tableItem.push(
      <ul className="admin-table-item">
        {/*<li>*/}
        {/*<label className="login-option">*/}
        {/*  <input*/}
        {/*    type="checkbox"*/}
        {/*    onChange={e => checkHandler(e.target.checked, i)}*/}
        {/*    checked={checkItems.indexOf(i) >= 0 ? true : false}*/}
        {/*  />*/}
        {/*  <span className="login-option__check" />*/}
        {/*</label>*/}

        {/*<Link to={`./edit/${item.pk}`} state={*/}
        {/*  {*/}
        {/*    item: item,*/}
        {/*    // genre: findWorkType(item.work_TYPE_PK),*/}
        {/*    // genreList : workType*/}
        {/*  }*/}
        {/*}>*/}
        {/*  Edit*/}
        {/*</Link>*/}

        {/*</li>*/}
        {/*<Link to={`./edit/${item.pk}`} state={{item: item}}>*/}
        <li>{item.user_ID}</li>
        {/*</Link>*/}

        <li>{item.name}</li>

        <li>
          {item.image === null ? (
            "등록된 이미지가 없습니다"
          ) : (
            <img
              alt={"유저 이미지"}
              src={`${userImage}${item.image}`}
            ></img>
          )}
        </li>

        <li>{item.user_TYPE === 1 ? "작가" : "기관"}</li>

        {/*<li>{ findWorkType(item.work_TYPE_PK) }</li>*/}
        {/*<li>{item.work_TYPE_PK}</li>*/}
        <li
          style={{ cursor: "pointer" }}
          onClick={() => {
            if (
              !window.confirm(`이 정보를 플렛폼Q에서 삭제 하시겠습니까?

유저 번호 : ${item.user_ID}
이름 : ${item.name}
회원 타입 : ${item.user_TYPE === 1 ? "작가" : "기관"}`)
            ) {
              // alert("취소(아니오)를 누르셨습니다.");
            } else {
              platformQ
                .edit(item.user_ID, item.user_TYPE)
                .then((res) =>
                  console.log(`플랫폼Q delete :: ${JSON.stringify(res.data)}`)
                )
                .then(() => {
                  window.location.reload();
                });
              // alert("삭제되었습니다.");
            }
          }}
        >
          Delete
        </li>
      </ul>
    );
  });

  if (isLoading) {
    return <h1>로딩 중...</h1>;
  } else {
    return (
      <div className="admin-work-list admin-platformq">
        <section className="admin-work-list-container">
          <div className="ad-work-list--header">
            <h1>플렛폼Q</h1>
            {/*<div className="ad-general-button">*/}
            {/*  /!*<button>삭제</button>*!/*/}
            {/*  /!*<Link>*!/*/}
            {/*  /!*  <button>수정</button>*!/*/}
            {/*  /!*</Link>*!/*/}
            {/*  <Link*/}
            {/*    to={`./post`}*/}
            {/*    state={{genreList: workType}}*/}
            {/*  >*/}
            {/*    <button>등록</button>*/}
            {/*  </Link>*/}
            {/*</div>*/}
          </div>
          <section className="ad-general-table">
            <ul className="admin-table-header">
              <li>유저 번호</li>
              <li>이름</li>
              <li>이미지</li>
              <li>회원 타입</li>
              <li>삭제</li>
            </ul>
            <div className="admin-table-slider">
              <AdminSlide
                items={tableItem}
                rows={7}
                slidesPerRow={1}
              />
            </div>
          </section>
        </section>
      </div>
    );
  }
};
export default AdminPlatformQ;
