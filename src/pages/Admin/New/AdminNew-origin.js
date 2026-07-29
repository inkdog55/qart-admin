// import React, {useEffect, useState} from 'react'
// import {Link, useNavigate} from 'react-router-dom'
// import AdminSlide from '../../../components/AdminSlide/AdminSlide'
// import './AdminNew.css'
// import news from "../../../services/new";
// import {workMainImage} from "../../../services/imageRoute";
//
// const AdminNew = () => {
//   const [total, setTotal] = useState()
//   const [items, setItems] = useState([])
//   const [workType, setWorkType] = useState([])
//   const [isLoading, setIsLoading] = useState(true)
//   const navigate = useNavigate();
//
//   useEffect(()=> {
//     news.getNewsInfo(1, 0).then(res => {
//       setTotal(res.data.total)
//     })
//   }, [])
//
//   useEffect(()=> {
//     if(total){
//       news.getNewsInfo(total, 0).then(res => {
//         setItems(res.data.list.filter(x => x.type === 1))
//       })
//     }
//   }, [total])
//
//   useEffect(()=>{
//     if(items){
//       console.log(`items :: ${items.length}, ${JSON.stringify(items[0])}`)
//     }
//   }, [items])
//
//
//
//   const tableItem = []
//
//   items.map((item, i) => {
//     let creation_TIME = new Date(item.creation_TIME)
//     tableItem.push(
//       <ul className="admin-table-item">
//         <li>{item.title}</li>
//         <li>{item.content}</li>
//         <li>
//           <img src={`${workMainImage}/${item.image}`}></img>
//         </li>
//         <li>{creation_TIME.toLocaleString('sv')}</li>
//       </ul>
//     )
//   })
//
//   return (
//     <div className="admin-new">
//       <div className="ad-general-button">
//         <Link to={'./edit'}>
//           <button>수정</button>
//         </Link>
//         <Link to={'./edit'}>
//           <button>작성</button>
//         </Link>
//         <button>삭제</button>
//       </div>
//       <section className="ad-general-table">
//         <ul className="admin-table-header">
//           {/*<li>*/}
//           {/*  <label className="login-option">*/}
//
//           {/*  </label>*/}
//           {/*</li>*/}
//           <li>제목</li>
//           <li>소식내용</li>
//           <li>이미지</li>
//           <li>최종 접속일</li>
//         </ul>
//         <div className="admin-table-slider">
//           <AdminSlide items={tableItem} rows={10} slidesPerRow={1} />
//         </div>
//       </section>
//     </div>
//   )
// }
// export default AdminNew
