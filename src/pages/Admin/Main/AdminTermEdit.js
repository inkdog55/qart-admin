import React, {useState} from 'react'
import './AdminTermEdit.css'
import auth from "../../../services/auth/auth";
import { QuillEditor } from '../../../components/Quill';
import { useNavigate, useParams } from 'react-router-dom';
const AdminTermEdit = () => {
  const {type} = useParams();
  const navigate = useNavigate()


  const [pk, setPk] = useState(0);
  const [version, setVersion] = useState('');
  const [webContent, setWebContent] = useState("");
  const [appContent, setAppContent] = useState("");

  React.useEffect(() => {
    auth.getAgreementsDetail(type).then(res => {
      setPk(res.data.agreements.pk)
      setVersion(res.data.agreements.version)
      setWebContent(res.data.agreements.content)
      setAppContent(res.data.agreements.contentM)
    })
  }, [])

  

  return (
    <div className="admin-term admin-term-edit">
      <div className="container">
        <section className="admin-term-content">
          <div className="admin-term-c-header">
            <h1>{type === 'term' ? '이용약관' : type === 'privacy' ? '개인정보 취급방침' : "홍보 및 마케팅 정보 활용"}</h1>
          </div>
          <div className="admin-term-c-item">
            
            <>
             <h2 style={{marginBottom: "20rem"}}>웹 내용 *</h2>
        <QuillEditor
          value={webContent}
          onChange={setWebContent}
          style={{
            width:"860px",
            marginBottom:'100px'
          }}
          
        />

          <h2 style={{marginBottom: "20rem"}}>앱 내용 *</h2>
        <QuillEditor
          value={appContent}
          onChange={setAppContent}
          style={{
            width:"320px",
            marginBottom:'100px'
          }}
        />
            </>
          </div>
          <div className="admin-edit-button">
            <button
              onClick={() => {
                navigate('/admin/main/term')
              }}
            >
              취소
            </button>
            <button
              onClick={() => {
                auth.patchAgreements(pk, type, webContent, appContent,version)    
                window.alert('수정되었습니다.')
                navigate('/admin/main/term')
              }}
            >
              저장
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
export default AdminTermEdit
