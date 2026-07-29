import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import AdminSlide from '../../../components/AdminSlide/AdminSlide'
import './PopupList.css'
import qTalk from '../../../services/qTalk'
import { setDateTime } from '../../../hook/utils/dateParser'
import popup from '../../../services/popup'

const PopupList = () => {
  const [popupList, setPopupList] = useState([]);
  const [tableItem, setTableItem] = useState([])

  useEffect(() => {
    getList();
  },[])

  useEffect(()=>{
    //todo:@이만희 get list
    if(popupList.length === 0) return;

    const items = [];

    for (let i = 0; i < popupList.length; i++) {
      items.push(
        <ul className="admin-table-item">
          <li>{String(i + 1).padStart(3, '0')}</li>
          <Link to={`./${popupList[i].pk}`} state={{item:popupList[i]}}>
            <li>{popupList[i].title}</li>
            <li>{popupList[i].state === 1 ? '사용함' : '사용안함'}</li>
          </Link>
        </ul>
      )
    }
    setTableItem(items);
  },[popupList])

  const getList = async() => {
    const res = await popup.getList(0, 999);
    setPopupList(res.data.content)
  }

  return (
    // <div className="admin-popup">
    //   <section className="admin-popup-container">
    //     <div className="admin-popup--header">
    //       <h1>현재 큐톡</h1>
    //       <div className="ad-general-button">
    //           <Link to={'./post'}>
    //             <button>작성</button>
    //           </Link>
    //         </div>
    //     </div>
    //   </section>
    //   <section className="ad-general-table">
    //       <ul className="admin-table-header">
    //         <li>번호</li>
    //         <li>제목</li>
    //         <li>작성일</li>
    //       </ul>
    //       <div className="admin-table-slider">
    //         <AdminSlide items={tableItem} rows={10} slidesPerRow={1} />
    //       </div>
    //   </section>
    // </div>
    <div className="admin-popup">
      <section className="admin-popup--header">
        <div className="ad-general-button"
             style={{
               justifyContent:'space-between',
               paddingTop:"unset",
               paddingBottom:"unset"
        }}>
          <div className="admin-popup--info">
            <h1>현재 팝업</h1>
          </div>
          <Link to={'./post'}>
            <button>등록</button>
          </Link>
        </div>

        <div className="admin-popup--button">
        </div>
      </section>
      <section className="ad-general-table">
        <ul className="admin-table-header">
          <li>번호</li>
          <li>제목</li>
          <li>사용여부</li>
        </ul>
        <div className="admin-table-slider">
          <AdminSlide items={tableItem} rows={10} slidesPerRow={1} />
        </div>
      </section>
    </div>
  )
}
export default PopupList
