// import React, {useEffect, useMemo, useRef, useState} from 'react'
// import './AdminPlatformQEdit.css'
// import {workMainImage} from "../../../../services/imageRoute";
// import {useLocation, useNavigate} from "react-router-dom";
// import auth from "../../../../services/auth/auth";
// import DropDown from "../../../../components/DropDown/DropDown";
//
// const AdminPlatformQEdit = () => {
//   const [imgFile, setImgFile] = useState('')
//   const imgRef = useRef()
//   const location = useLocation()
//   const navigate = useNavigate()
//   const [info, setInfo] = useState({});
//   const [fileName, setFileName] = useState(false)
//   const [artist, setArtist] = useState()
//   const [genre, setGenre] = useState()
//   const [newImgFile, setNewImgFile] = useState()
//   const [genreList, setGenreList] = useState()
//
//   useMemo(() => {
//     return (
//       setInfo(location.state.item)
//     )
//   }, [])
//
//   useMemo(()=> {
//     return (
//       setGenreList(location.state.genreList.map(e => e.ko))
//     )
//   }, [])
//
//   useEffect(()=>{
//     // const imgDefault = new Image();
//     // imgDefault.src = `${workMainImage}/${info.image}`
//     // const store2 = new DataTransfer();
//     // store2.items.add(imgDefault)
//     // imgRef.current.files = store2.files
//
//     if(info){
//       console.log(`${info.pk}는 :: ${JSON.stringify(info)}`)
//
//       setGenre(info.work_TYPE_PK)
//       setArtist(info.artist)
//     }
//   }, [info])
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
//   // useEffect(()=>{
//   //   const imgDefault = new Image();
//   //   imgDefault.src = `${workMainImage}/${info.image}`
//   //   const store2 = new DataTransfer();
//   //   store2.items.add(imgDefault)
//   //   imgRef.current.files = store2.files
//   //   saveImgFile()
//   // }, [])
//
//   // export const convertURLtoFile = async (url: string) => {
//   //   const response = await fetch(url);
//   //   const data = await response.blob();
//   //   const ext = url.split(".").pop(); // url 구조에 맞게 수정할 것
//   //   const filename = url.split("/").pop(); // url 구조에 맞게 수정할 것
//   //   const metadata = { type: `image/${ext}` };
//   //   return new File([data], filename!, metadata);
//   // };
//
//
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
//   const saveNewImgFile = () => {
//     const file = imgRef.current.files[0]
//     console.log(`saveNewImageFile의 imgRef.current.files[0] :: ${file}`)
//     if(file){
//       const reader = new FileReader()
//       reader.readAsDataURL(file)
//       reader.onloadend = () => {
//         setNewImgFile(reader.result)
//       }
//       setFileName(false)
//     }
//   }
//
//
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
//   function test1 (){
//     console.log('test1 작동', imgFile)
//     return null
//   }
//
//   const saveFunc = () => {
//
//     auth.postEditWorkInfo(info.collection, info.edition, info.edition_TOTAL, info.start_CREATE, info.end_CREATE,
//       info.eng_TITLE, info.exhibit_HISTORY, info.material, info.price, info.price_UNIT,
//       info.size_X, info.size_Y, info.title, info.unit, info.view,
//       genre, imgRef.current.files[0], info.pk ).then(res => {
//       console.log(`postWorkInfo 결과 :: ${JSON.stringify(res.data)}`)})
//
//     window.alert('저장되었습니다.')
//     saveNewImgFile()
//   }
//
//   return (
//     <div className="admin-banner-edit">
//       <section className="admin-banner-edit--content">
//         <ul>
//           <li>
//             <h2>No.</h2>
//             <h2>{info.pk}</h2>
//           </li>
//           <li>
//             <h2>작가명</h2>
//             {/*<input*/}
//             {/*  onChange={e=>{setArtist(e.target.value)}}*/}
//             {/*  className="input-text" defaultValue={info.artist}></input>*/}
//             <h2>{info.artist}</h2>
//           </li>
//           <li>
//             <h2>장르</h2>
//             {/*<input*/}
//             {/*  onChange={e=>{setGenre(e.target.value)}}*/}
//             {/*  className="input-text" defaultValue={genre}></input>*/}
//             <DropDown options={genreList} select={genre-1} setSelect={ e => {setGenre(e+1)} }/>
//           </li>
//           {/*<li>*/}
//           {/*  <h2>사용 여부</h2>*/}
//           {/*  <input*/}
//           {/*    value={'사용함'}*/}
//           {/*    type="radio"*/}
//           {/*    checked={radio === 0}*/}
//           {/*    onChange={() => setRadio(0)}*/}
//           {/*    className="input-radio"*/}
//           {/*  />*/}
//           {/*  <span>사용함</span>*/}
//           {/*  <input*/}
//           {/*    value={'사용안함'}*/}
//           {/*    type="radio"*/}
//           {/*    checked={radio === 1}*/}
//           {/*    onChange={() => setRadio(1)}*/}
//           {/*    className="input-radio"*/}
//           {/*  />*/}
//           {/*  <span>사용안함</span>*/}
//           {/*</li>*/}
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
//               <img
//                 src={
//                   imgFile
//                     ? imgFile
//                     // : imgFile === null ? test1() : `${workMainImage}/${info.image}`
//                   // : null
//                     : newImgFile ? newImgFile
//                     : info.image === null ? null : `${workMainImage}/${info.image}`
//                 }
//               ></img>
//             </div>
//           </li>
//         </ul>
//       </section>
//       <div className="admin-edit-button">
//         <button onClick={()=>{navigate(-1)}}>취소</button>
//         <button onClick={saveFunc}>저장</button>
//       </div>
//     </div>
//   )
// }
// export default AdminPlatformQEdit
