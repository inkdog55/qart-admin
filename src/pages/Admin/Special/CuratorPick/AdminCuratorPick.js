import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminSlide from "../../../../components/AdminSlide/AdminSlide";
import "./AdminCuratorPick.css";
import auth from "../../../../services/auth/auth";
import { workMainImage } from "../../../../services/imageRoute";
import work from "../../../../services/work";
import styled from "styled-components";
import curator from "../../../../services/curator";
import constants from "../../../../services/constants";

const StyledInput = styled.input`
  height: 50px;
  width: 60px;
  margin: 8px;
  text-align: center;
`;

const AdminCuratorPick = () => {
  const [checkItems, setCheckItems] = useState([]);
  const [total, setTotal] = useState();
  const [items, setItems] = useState([]);
  const [workType, setWorkType] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [workNumber, setWorkNumber] = useState([]);
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");

  useEffect(() => {
    // const foo = 2 ** 31 - 1
    // console.log(`foo :: ${foo}`)
    work
      .getInfo(constants.MAX_COUNT, 0)
      .then((res) => {
        // setItems(res.data.list);
        setItems(res.data.list.filter((x) => x.market === 1).reverse());
      })
      .then(() => {
        setIsLoading(false);
        console.log(`items :: ${items.length}, ${JSON.stringify(items)}`);
      });
  }, []);

  // useEffect(()=>{
  //   if(total){
  //     console.log(`total :: ${total}`)
  //     work.getInfo(total, 0).then(res => {
  //       setItems(res.data.list.filter(x => x.market === 1))
  //     }).then(()=>{ console.log(`items :: ${items.length}, ${JSON.stringify(items)}`) })
  //   }
  // },[total])

  useEffect(() => {
    if (items.length > 0) {
      setWorkNumber(items.map((x) => x.pk));
    }
  }, [items]);

  useEffect(() => {
    if (workNumber.length > 0) {
    }
  });

  useEffect(() => {
    console.log(num1);
  }, [num1]);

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
        <li>
          {/*<Link to={`./edit/${item.pk}`} state={*/}
          {/*  {*/}
          {/*    item: item,*/}
          {/*    // genre: findWorkType(item.work_TYPE_PK),*/}
          {/*    // genreList : workType*/}
          {/*  }*/}
          {/*}>*/}
          {/*  Edit*/}
          {/*</Link>*/}
          {item.pk}
        </li>
        <li>{item.title}</li>
        {/*<Link to={`./edit/${item.pk}`} state={{item: item}}>*/}
        {/*</Link>*/}
        <li>
          <img src={`${workMainImage}/${item.image}`}></img>
        </li>

        <li>{item.artist}</li>
        {/*<li>{item.work_TYPE_PK}</li>*/}
        <li>{item.user_TYPE === 0 ? '콜렉터' : item.user_TYPE === 1 ? "작가" : "기관"}</li>
        {/*<li*/}
        {/*  style={{cursor:'pointer'}}*/}
        {/*  onClick={()=>{*/}
        {/*    if (!window.confirm(`삭제 하시겠습니까? [ 작품번호 : ${item.pk} ]`)) {*/}
        {/*      // alert("취소(아니오)를 누르셨습니다.");*/}
        {/*    } else {*/}
        {/*      auth.deleteWorkInfo(item.pk).then(res =>*/}
        {/*        console.log(`deleteWorkInfo :: ${JSON.stringify(res.data)}`)).then(()=>{*/}
        {/*        window.location.reload();*/}
        {/*      })*/}
        {/*      // alert("삭제되었습니다.");*/}
        {/*    }*/}
        {/*  }}>*/}
        {/*  Delete*/}
        {/*</li>*/}
      </ul>
    );
  });

  const saveFunc = () => {
    const first = workNumber.includes(Number(num1));
    const second = workNumber.includes(Number(num2));
    const third = workNumber.includes(Number(num3));
    if (first && second && third) {
      curator
        .addByPkString(`${num1},${num2},${num3}`)
        .then((res) =>
          console.log(
            `curator.addByPkString 결과 :: ${JSON.stringify(res.data)}`
          )
        );
      window.alert(`등록되었습니다. (${num1}, ${num2}, ${num3})`);
      // console.log('정상작동완료')
    } else {
      // console.log(`workNumber :: ${workNumber}`)
      // console.log(`first :: ${first}`)
      // console.log(`first :: ${workNumber.includes(504)}`)
      // console.log(`second :: ${second}`)
      // console.log(`second :: ${workNumber.includes(num2)}`)
      // console.log(`third :: ${third}`)
      // console.log(`third :: ${workNumber.includes(num3)}`)
      let str = "";
      if (!first) {
        str += `[첫번째 입력] ${num1}\n`;
      }
      if (!second) {
        str += `[두번째 입력] ${num2}\n`;
      }
      if (!third) {
        str += `[세번째 입력] ${num3} `;
      }

      window.alert(
        `입력한 숫자 중 작품번호와 일치하지 않는 것이 있습니다. \n${str}`
      );
    }
  };

  if (isLoading) {
    return <h1>로딩 중...</h1>;
  } else {
    return (
      <div className="admin-work-list admin-platformq">
        <section className="admin-work-list-container">
          <div className="ad-work-list--header">
            <h1>큐레이터’s Pick</h1>
            <div style={{ display: "block", textAlign: "center" }}>
              <h2 style={{ fontSize: "16px", marginBottom: "6px" }}>
                * 3개의 원하는 작품번호를 적고, 등록버튼을 누르세요.
              </h2>
              <div>
                <StyledInput
                  placeholder={`first`}
                  onFocus={(e) => (e.target.placeholder = "")}
                  onBlur={(e) => (e.target.placeholder = "first")}
                  onChange={(e) => setNum1(e.target.value)}
                />
                <StyledInput
                  placeholder={`second`}
                  onFocus={(e) => (e.target.placeholder = "")}
                  onBlur={(e) => (e.target.placeholder = "second")}
                  onChange={(e) => setNum2(e.target.value)}
                />
                <StyledInput
                  placeholder={`third`}
                  onFocus={(e) => (e.target.placeholder = "")}
                  onBlur={(e) => (e.target.placeholder = "third")}
                  onChange={(e) => setNum3(e.target.value)}
                />
              </div>
            </div>
            <div className="ad-general-button">
              {/*<button>삭제</button>*/}
              {/*<Link>*/}
              {/*  <button>수정</button>*/}
              {/*</Link>*/}
              <button onClick={saveFunc}>등록</button>
            </div>
          </div>
          <section className="ad-general-table">
            <ul className="admin-table-header">
              <li>작품번호</li>
              <li>작품명</li>
              <li>이미지</li>
              <li>아티스트</li>
              <li>회원분류</li>
              {/*<li>삭제</li>*/}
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
export default AdminCuratorPick;
