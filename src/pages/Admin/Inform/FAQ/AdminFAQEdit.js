import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import DropDown from '../../../../components/DropDown/DropDown';
import faq from "../../../../services/faq";
import './AdminFAQEdit.css';


const AdminFAQEdit = () => {

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [data, setData] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  const [category, setCategory] = useState('')
  const option = ['Qart', 'Art Database', 'Sign Up', 'Q-CoA', 'NFT', 'Marketplace', '멤버십']
  // const option = ['qart', 'database', 'signUp', 'qcoa', 'nft', 'marketplace']
  const [idx, setIdx] = useState(0)



  const [fileList, setFileList] = useState([])
  const [oldFileList, setOldFileList] = useState([])
  const [oldDeleteFileList, setOldDeleteFileList] = useState([])
  const fileRef = useRef()

  useEffect(() => {
    getData()
  }, [])

  const getData = async () => {
    const res = await faq.getDetail(id)
    console.log(res)
    setData(res.data.list)
    setTitle(res.data.list.question)
    setContent(res.data.list.answer)
    setOldFileList(res.data.list.faqFileTbList)
    setCategory(res.data.list.category)
    setIdx(option.indexOf(res.data.list.category))
  }

  const handleOldDelete = (e, i, pk) => {
    e.preventDefault();
    setOldFileList(oldFileList.filter((item, index) => index !== i))
    setOldDeleteFileList([...oldDeleteFileList, pk])
  };

  const handleDelete = (e, i) => {
    e.preventDefault();
    setFileList(fileList.filter((item, index) => index !== i))
  };

  const saveFile = (e) => {
    e.preventDefault();
    const fileItem = e.target.files
    const file = fileItem[fileItem.length - 1]

    const reader = new FileReader()
    reader.readAsDataURL(file)

    setFileList([...fileList, file]);
  }


  
  return (
    <div className="admin-notice-edit">
      <section className="admin-notice-edit--content admin-qtalk-post--content">
        <h2>카테고리</h2>
        <div style={
          {
            width: '150px',
            marginBottom: '20px'
          }}>
          <DropDown options={option} select={idx} setSelect={e => {
            setIdx(e)
            setCategory(option[e])
            }} />
        </div>
        <h2>질문</h2>
        <input
          // defaultValue={`공지제목입니다.`}
          value={title}
          onChange={(e) => { setTitle(e.target.value) }}
        ></input>
        <h2>답변</h2>


        <div className='admin-qtalk-post--content-text'>
          <textarea
            maxLength={2000}
            // style={{ height: '490px' }}
            value={content}
            // defaultValue={'공지사항입니다.'}
            onChange={(e) => { setContent(e.target.value) }}
          ></textarea>
          <span>{content.length}/2000</span>
          {/* <span>{content.replace(/[\0-\x7f]|([0-\u07ff]|(.))/g, "$&$1$2").length}/2000</span> */}
        </div>
        <li className="filebox"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'start',
            gap: '20px'
          }}
        >
          <h2>파일 *</h2>
          <label for="file">파일 선택</label>
          {/* 파일 선택 처리 */}
          <input
            type="file"
            multiple="multiple"
            id="file"
            onChange={saveFile}
            ref={fileRef}
            style={{ display: 'none' }}
          />
          <div id="attachFile">
            {/* 다중 파일 처리 후 .file-preview div 추가해준다 */}
            {
              oldFileList.map((item, i) => {
                return <div className="file-preview">
                  <h2
                    style={{
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>{item.fileName}</h2>
                  {/* }}>{i}</h2> */}
                  <button onClick={(e) => {
                    handleOldDelete(e, i, item.pk);
                  }}>
                    <span className="ir_pm">삭제</span>
                  </button>
                </div>
              })
            }
            {
              fileList.map((item, i) => {
                return <div className="file-preview">
                  <h2
                    style={{
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>{item.name}</h2>
                  {/* }}>{i}</h2> */}
                  <button onClick={(e) => {
                    handleDelete(e, i);
                  }}>
                    <span className="ir_pm">삭제</span>
                  </button>
                </div>
              })
            }
          </div>
        </li>

      </section>
      <div className="admin-edit-button">
        <button onClick={() => { navigate(-1); }}>취소</button>
        <button onClick={() => {
         faq.editByPk(id, title, content, option[idx], fileList, oldDeleteFileList).then(res => {
            console.log(res.data)
            window.alert(`FAQ가 수정되었습니다.`)
            console.log(category)
            navigate('/admin/inform/faq', {
              state: {
                type: category
              }})
          })
          
        }}>저장</button>
        <button className="admin-delete-button" onClick={()=>{
            faq.deleteByPk(id).then(() => {
              window.alert(`삭제되었습니다.`);
              navigate(-1, {
                state: {
                  type: category
                }})
            });
          }}>삭제</button>
      </div>
    </div>
  )
}
export default AdminFAQEdit
