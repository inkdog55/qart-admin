import React from 'react'
import './AdminHeader.css'
import {useDispatch} from "react-redux";
import {setIsAdmin} from "../../../store";
import { useNavigate } from 'react-router-dom';

const AdminHeader = ({ title }) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <header className="admin-header">
      <div className="header-container">
        <h1>{title}</h1>
        <div className="admin-logout">
          <span className="ad-logout-icon"></span>
          <h2 style={{cursor:'pointer'}} onClick={()=>{
            navigate('/login')
            }}>로그아웃</h2>
        </div>
      </div>
    </header>
  )
}
export default AdminHeader
