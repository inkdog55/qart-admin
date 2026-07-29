// import React, {useEffect, useMemo, useRef, useState} from 'react'
// import './AdminPlatformQPost.css'
// import {workMainImage} from "../../../../services/imageRoute";
// import {useLocation, useNavigate} from "react-router-dom";
// import DropDown from "../../../../components/DropDown/DropDown";
// import work from "../../../../services/work";
//
// const AdminBannerEdit = () => {
//   const [imgFile, setImgFile] = useState('')
//   // const [newImgFile, setNewImgFile] = useState()
//   const imgRef = useRef()
//   const location = useLocation()
//   const navigate = useNavigate()
//   // const [info, setInfo] = useState({});
//   const [fileName, setFileName] = useState(false)
//   // const [artist, setArtist] = useState()
//   const [genre, setGenre] = useState(1)
//   const [genreList, setGenreList] = useState()
//
//
//   useMemo(()=> {
//     return (
//       setGenreList(location.state.genreList.map(e => e.ko))
//     )
//   }, [])
//
//
//   useEffect(()=>{
//     if(genreList){
//       console.log(`genreList :: ${genreList}`)
//     }
//   }, [genreList])
//
//   useEffect(()=>{
//     console.log(`genre: ${genre}`)
//   },[genre])
//
//
//   const saveImgFile = () => {
//     const file = imgRef.current.files[0]
//     const reader = new FileReader()
//     reader.readAsDataURL(file)
//     reader.onloadend = () => {
//       setImgFile(reader.result)
//     }
//     setFileName(true)
//   }
//
//   // const saveNewImgFile = () => {
//   //   const file = imgRef.current.files[0]
//   //   console.log(`saveNewImageFile의 imgRef.current.files[0] :: ${file}`)
//   //   if(file){
//   //     const reader = new FileReader()
//   //     reader.readAsDataURL(file)
//   //     reader.onloadend = () => {
//   //       setNewImgFile(reader.result)
//   //     }
//   //     setFileName(false)
//   //   }
//   // }
//
//   const handleDelete = () => {
//     // const newFiles = [];
//
//     const store = new DataTransfer();
//     // newFiles.forEach((file) => store.items.add(file));
//
//     if (imgRef.current) {
//       imgRef.current.files = store.files; // ✅ 새로운 FileList 로 교체합니다.
//     }
//
//     // setFiles(newFiles);
//   };
//
//   // function test1 (){
//   //   console.log('test1 작동', imgFile)
//   //   return null
//   // }
//
//   const saveFunc = () => {
//     if(imgRef.current.files[0] === undefined){
//       window.alert('(*필수) 이미지를 업로드 해주세요.')
//     } else {
//       work.addWork('null', 2, 'null', 0, 0,
//         'null', 'null', 'null', 'null', 1,
//         'null', 'null', 1, 0, 0, 0, 'null', 'null',
//         1, genre, imgRef.current.files[0] ).then(res => {
//         console.log(`addWork 결과 :: ${JSON.stringify(res.data)}`)})
//
//       window.alert('저장되었습니다.')
//       setFileName(false)
//       handleDelete()
//     }
//
//
//     // saveNewImgFile()
//   }
//
//   return (
//     <div className="admin-banner-edit">
//       <section className="admin-banner-edit--content">
//         <ul>
//           <li>
//             <h2>장르</h2>
//             {/*<input*/}
//             {/*  onChange={e=>{setGenre(e.target.value)}}*/}
//             {/*  className="input-text" defaultValue={genre}></input>*/}
//             <DropDown options={genreList} select={genre-1} setSelect={ e => {setGenre(e+1)} }/>
//           </li>
//           <li className="filebox">
//             <h2>파일</h2>
//             <label for="file">업로드</label>
//             {/* 파일 선택 처리 */}
//             <input
//               type="file"
//               id="file"
//               accept="image/*"
//               onChange={saveImgFile}
//               ref={imgRef}
//             />
//             <div id="attachFile">
//               {/* 다중 파일 처리 후 .file-preview div 추가해준다 */}
//               {/*<div className="file-preview">*/}
//               {/*  <h2>{imgRef.current.files[0].name}</h2>*/}
//               {/*  <button>*/}
//               {/*    <span className="ir_pm">삭제</span>*/}
//               {/*  </button>*/}
//               {/*</div>*/}
//
//               {
//                 fileName ?
//                   (
//                     <div className="file-preview">
//                       <h2>{imgRef.current.files[0].name}</h2>
//                       <button onClick={()=>{
//                         handleDelete();
//                         setFileName(false);
//                         setImgFile(null)
//                       }}>
//                         <span className="ir_pm">삭제</span>
//                       </button>
//                     </div>
//                   )
//                   : null
//               }
//             </div>
//           </li>
//           <li>
//             <h2 className="img-preview-title">이미지</h2>
//             <div className="img-preivew">
//               {
//                 fileName
//                   ? <img src={imgFile}></img>
//                   : null
//               }
//             </div>
//           </li>
//         </ul>
//       </section>
//       <div className="admin-edit-button">
//         <button onClick={()=>{navigate(-1)}}>취소</button>
//         <button
//           onClick={saveFunc}
//         >저장</button>
//       </div>
//     </div>
//   )
// }
// export default AdminBannerEdit
