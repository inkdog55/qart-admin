import React, {useEffect, useState} from 'react'

import auth from '../../../services/auth/auth'
import './LoginAdmin.css'
import {setIsAdmin} from "../../../store";
import {useDispatch, useSelector} from "react-redux";
import { useNavigate } from 'react-router-dom';

function LoginAdmin({id, password, setId, setPassword}) {
  const [msg, setMsg] = useState('로그인을 해주세요.');
  const dispatch = useDispatch();
  const state = useSelector(state => state)
  const [hide, setHide] = useState('password');

  const navigate = useNavigate()

  // useEffect(() => {
  //   if (msg) {
  //     setTimeout(() => {
  //       setMsg("");
  //     }, 1500);
  //   }
  // }, [msg])

  useEffect(() => {
    dispatch(setIsAdmin(false));
    localStorage.removeItem('loginToken')
  },[])

  const LoginFunc = e => {
    e.preventDefault();
    if (!id) {
      return alert("ID를 입력하세요.");
    }
    else if (!password) {
      return alert("Password를 입력하세요.");
    }
    else {
      
      auth.login(id, password).then(res => {
        console.log('데이터는', res.data);
          if(res.data.resultCode === true) {
            localStorage.setItem('loginToken', res.data.value)
            setMsg("");
            dispatch(setIsAdmin(true));
            console.log("로그인 성공", state.isAdmin);
            navigate('/')
          }
          else{
            if(res.data.message === null) setMsg('존재하지 않는 ID입니다.')
            else setMsg(res.data.message)
          }
        });
      

      // axios.post(url, body)
      //   .then((res) => {
      //     console.log('데이터는', res.data);
      //     if(res.data.resultCode === true) {
      //       console.log('true 확인')
      //       setMsg("");
      //       dispatch(setIsAdmin(true));
      //       console.log("로그인 성공", state.isAdmin);
      //     }
      //     else{
      //       if(res.data.message === null) setMsg('존재하지 않는 ID입니다.')
      //       else setMsg(res.data.message)
      //     }
      //   })
      //   .catch(function (error) {
      //     if (error.response) {
      //       // 요청이 이루어졌으며 서버가 2xx의 범위를 벗어나는 상태 코드로 응답했습니다.
      //       console.log(error.response.data);
      //       console.log(error.response.status);
      //       console.log(error.response.headers);
      //     }
      //     else if (error.request) {
      //       // 요청이 이루어 졌으나 응답을 받지 못했습니다.
      //       // `error.request`는 브라우저의 XMLHttpRequest 인스턴스 또는
      //       // Node.js의 http.ClientRequest 인스턴스입니다.
      //       console.log('error.request : ', error.request);
      //     }
      //     else {
      //       // 오류를 발생시킨 요청을 설정하는 중에 문제가 발생했습니다.
      //       console.log('Error : ', error.message);
      //     }
      //     console.log('error.config : ', error.config);
      //   });
    }
  }

  return (
    <div className="login-main">

      <div className="container login-container">
        <h1>관리자 로그인</h1>
        <section className="login-form">
          <input
            className="login-input"
            placeholder="아이디"
            required
            onChange={e => setId(e.target.value) }
          ></input>
          <div className="login-password">
            <input
              type={hide}
              className="login-input"
              placeholder="비밀번호"
              required
              onChange={e =>  setPassword(e.target.value) }
            ></input>
            <button className="password__icon" onClick={()=>{setHide(hide==='password' ? 'text' : 'password')}}>
              <span className="ir_pm">가리기</span>
            </button>
          </div>
          <form onSubmit={LoginFunc}>
          <button type="submit" className="login-button">로그인</button>
          </form>
          <h1>{msg}</h1>
        </section>


      </div>

    </div>
  )
}
export default LoginAdmin
