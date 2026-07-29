import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import './css/reset.css';
// import {Reset} from 'styled-reset'
import moment from "moment";

import { useState } from "react";
import { useSelector } from "react-redux";
import AdminMain from './pages/Admin/AdminMain';
import AdminBannerEdit from './pages/Admin/Banner/AdminBannerEdit';
import AdminBannerMain from './pages/Admin/Banner/AdminBannerMain';
import AdminBannerPost from "./pages/Admin/Banner/AdminBannerPost";
import AdminKYC from './pages/Admin/Cert/AdminKYC';
import AdminQCoA from './pages/Admin/Cert/AdminQCoA';
import AdminQCoAAbout from './pages/Admin/Cert/AdminQCoaAbout';
import AdminInquiry from './pages/Admin/Inform/AdminInquiry';
import AdminInquiryDetail from './pages/Admin/Inform/AdminInquiryDetail';
import AdminNotice from './pages/Admin/Inform/AdminNotice';
import AdminNoticeEdit from './pages/Admin/Inform/AdminNoticeEdit';
import AdminNoticePost from "./pages/Admin/Inform/AdminNoticePost";
import AdminFAQ from "./pages/Admin/Inform/FAQ/AdminFAQ";
import AdminFAQEdit from "./pages/Admin/Inform/FAQ/AdminFAQEdit";
import AdminFAQPost from "./pages/Admin/Inform/FAQ/AdminFAQPost";
import LoginAdmin from './pages/Admin/LoginAdmin/LoginAdmin';
import AdminEdit from './pages/Admin/Main/AdminEdit';
import AdminManage from './pages/Admin/Main/AdminManage';
import AdminTerm from './pages/Admin/Main/AdminTerm';
import AdminArtist from './pages/Admin/Member/AdminArtist';
import AdminArtistDetail from './pages/Admin/Member/AdminArtistDetail';
import AdminArtsynapse from './pages/Admin/Member/AdminArtsynapse';
import AdminArtsynpaseDetail from './pages/Admin/Member/AdminArtsynapseDetail';
import AdminGallery from './pages/Admin/Member/AdminGallery';
import AdminGalleryDetail from './pages/Admin/Member/AdminGalleryDetail';
import AdminGeneral from './pages/Admin/Member/AdminGeneral';
import AdminNft from './pages/Admin/NFT/AdminNft';
import AdminIssuePlus from "./pages/Admin/New/AdminIssuePlus";
import AdminIssuePlusEdit from "./pages/Admin/New/AdminIssuePlusEdit";
import AdminIssuePlusPost from "./pages/Admin/New/AdminIssuePlusPost";
import AdminNew from './pages/Admin/New/AdminNew';
import AdminNewEdit from './pages/Admin/New/AdminNewEdit';
import AdminNewPost from "./pages/Admin/New/AdminNewPost";
import AdminQTalk from './pages/Admin/QTalk/AdminQTalk';
import AdminQTalkEdit from './pages/Admin/QTalk/AdminQTalkEdit';
import AdminQTalkPost from './pages/Admin/QTalk/AdminQTalkPost';
import AdminAuction from './pages/Admin/Special/AdminAuction';
import AdminCuratorPick from "./pages/Admin/Special/CuratorPick/AdminCuratorPick";
import AdminPlatformQ from './pages/Admin/Special/PlatformQ/AdminPlatformQ';
import AdminAuctionDetail from './pages/Admin/Work/AdminAuctionDetail';
import AdminAuctionEdit from './pages/Admin/Work/AdminAuctionEdit';
import AdminAuctionItem from './pages/Admin/Work/AdminAuctionItem';
import AdminWorkArtist from './pages/Admin/Work/AdminWorkArtist';
import AdminWorkList from './pages/Admin/Work/AdminWorkList';
import AdminWork from './pages/Admin/Work/WorkAdd/AdminWork';
import AdminPushArtist from './pages/pushData/artist/AdminPushArtist';
import AdminPushWork from './pages/pushData/work/AdminPushWork';
import { parseJwt } from './services';
import AdminPushWorkEdit from './pages/pushData/work/AdminPushWorkEdit';
import AdminPushGallery from './pages/pushData/artist/AdminPushGallery';
import AdminPushGalleryWork from './pages/pushData/work/AdminPushGalleryWork';
import AdminReturnList from './pages/Admin/Return/AdminReturnList';
import AdminWithdrawal from './pages/Admin/Member/AdminWithdrawal';
import PopupList from './pages/Admin/Popup/PopupList';
import PopupEdit from './pages/Admin/Popup/PopupEdit';
import PopupPost from './pages/Admin/Popup/PopupPost';
import AdminTermEdit from './pages/Admin/Main/AdminTermEdit';
import AdminBusiness from './pages/Admin/Cert/AdminBusiness';


function App() {

  const [id, setId] = useState('');
  const [password, setPassword] = useState('');


  const state = useSelector(state => state)

  const token = localStorage.getItem("loginToken");

  if (token === undefined || token === null || token === '') {
    if (window.location.pathname !== '/login') {
      alert('로그인을 다시해주세요.')
      window.location.href = `${window.location.protocol}//${window.location.host}/login`
      return
    }
  } else {

    // // jwt 만료 시간 체크
    const exp = moment(parseJwt(token, 1)["exp"] * 1000).format("YYYY-MM-DD kk:mm:ss");
    if (moment(exp).isBefore(moment().format("YYYY-MM-DD kk:mm:ss"))) {
      localStorage.removeItem('loginToken');

      alert("로그인 시간이 만료되었습니다.");
      window.location.href = `${window.location.protocol}//${window.location.host}/login`
      console.log(`${window.location.protocol}//${window.location.host}/login`)
      return;
    }

  }

  return (
    <>
      {/*<Reset />*/}
      {
        <BrowserRouter>
          <Routes>
            {/* 관리자 페이지  */}
            <Route
              path="/login"
              element={
                <LoginAdmin id={id} setId={setId} password={password} setPassword={setPassword} />
              }
            ></Route>
            <Route
              path="/"
              element={
                <Navigate replace to="/admin" />
              }
            ></Route>
            <Route
              path="/admin"
              element={
                <AdminMain title={'운영지표'} bm={0} sm={0}>
                  <AdminManage />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/main/info"
              element={
                <AdminMain title={'사이트 정보 수정'} bm={0} sm={1}>
                  <AdminEdit />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/main/term"
              element={
                <AdminMain title={'약관본문 수정'} bm={0} sm={2}>
                  <AdminTerm />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/main/term/edit/:type"
              element={
                <AdminMain title={'약관본문 수정'} bm={0} sm={2}>
                  <AdminTermEdit />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/member/general"
              element={
                <AdminMain title={'회원관리 - 개인 회원'} bm={1} sm={0}>
                  <AdminGeneral />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/member/artist"
              element={
                <AdminMain title={'회원관리 - 작가 회원'} bm={1} sm={1}>
                  <AdminArtist />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/member/artsynapse"
              element={
                <AdminMain title={'회원관리 - 아트시냅스 작가 회원'} bm={1} sm={3}>
                  <AdminArtsynapse />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/member/artist/detail/:id"
              element={
                <AdminMain title={'작가 회원'} bm={1} sm={1}>
                  <AdminArtistDetail />
                </AdminMain>
              }
            ></Route>
             <Route
              path="/admin/member/withdrawal"
              element={
                <AdminMain title={'회원관리 - 탈퇴 회원'} bm={1} sm={4}>
                  <AdminWithdrawal />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/member/gallery"
              element={
                <AdminMain title={'회원관리 - 기관 회원'} bm={1} sm={2}>
                  <AdminGallery />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/member/gallery/detail/:id"
              element={
                <AdminMain title={'기관 회원'} bm={1} sm={2}>
                  <AdminGalleryDetail />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/member/artsynapse/detail/:id"
              element={
                <AdminMain title={'아트시냅스 작가 회원'} bm={1} sm={3}>
                  <AdminArtsynpaseDetail />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/cert/kyc"
              element={
                <AdminMain title={'인증서 발급 내역 열람 및 관리'} bm={2} sm={0}>
                  <AdminKYC />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/cert/qcoa"
              element={
                <AdminMain title={'인증서 발급 내역 열람 및 관리'} bm={2} sm={1}>
                  <AdminQCoA />
                </AdminMain>
              }
            ></Route>
             <Route
              path="/admin/cert/business"
              element={
                <AdminMain title={'인증서 발급 내역 열람 및 관리'} bm={2} sm={2}>
                  <AdminBusiness />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/cert/qcoa/about"
              element={
                <AdminMain title={'인증서 발급 내역 열람 및 관리'} bm={2} sm={1}>
                  <AdminQCoAAbout />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/inform/inquiry"
              element={
                <AdminMain title={'문의 관리'} bm={3} sm={0}>
                  <AdminInquiry />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/inform/inquiry/detail/:id"
              element={
                <AdminMain title={'문의 관리'} bm={3} sm={0}>
                  <AdminInquiryDetail />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/inform/notice"
              element={
                <AdminMain title={'공지 관리'} bm={3} sm={1}>
                  <AdminNotice />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/inform/notice/edit/:id"
              element={
                <AdminMain title={'공지 관리'} bm={3} sm={1}>
                  <AdminNoticeEdit />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/inform/notice/post"
              element={
                <AdminMain title={'공지 관리'} bm={3} sm={1}>
                  <AdminNoticePost />
                </AdminMain>
              }
            ></Route>


            <Route
              path="/admin/inform/faq"
              element={
                <AdminMain title={'FAQ 관리'} bm={3} sm={2}>
                  <AdminFAQ />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/inform/faq/edit/:id"
              element={
                <AdminMain title={'FAQ 관리'} bm={3} sm={2}>
                  <AdminFAQEdit />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/inform/faq/post/:type"
              element={
                <AdminMain title={'FAQ 관리'} bm={3} sm={2}>
                  <AdminFAQPost />
                </AdminMain>
              }
            ></Route>



            <Route
              path="/admin/special/auction"
              element={
                <AdminMain title={'자체 기획전 정보 - 기획경매'} bm={4} sm={2}>
                  <AdminAuction />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/special/auction/edit"
              element={
                <AdminMain title={'자체 기획전 정보 - 기획경매'} bm={4} sm={2}>
                  <AdminAuctionEdit />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/special/auction/detail"
              element={
                <AdminMain title={'자체 기획전 정보 - 기획경매'} bm={4} sm={2}>
                  <AdminAuctionDetail />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/special/auction/detail/edit"
              element={
                <AdminMain title={'자체 기획전 정보 - 기획경매'} bm={4} sm={2}>
                  <AdminAuctionItem />
                </AdminMain>
              }
            ></Route>

            {/*  <Route*/}
            {/*  path="/admin/special/arttok"*/}
            {/*  element={*/}
            {/*  <AdminMain title={'자체 기획전 정보 - Art Tok!'} bm={5} sm={1}>*/}
            {/*  <AdminArtTok/>*/}
            {/*  </AdminMain>*/}
            {/*}*/}
            {/*  ></Route>*/}

            <Route
              path="/admin/special/platformq"
              element={
                <AdminMain title={'자체 기획전 정보 - 플렛폼Q'} bm={4} sm={1}>
                  <AdminPlatformQ />
                </AdminMain>
              }
            ></Route>

            {/*<Route*/}
            {/*  path="/admin/special/platformq/post"*/}
            {/*  element={*/}
            {/*    <AdminMain title={'자체 기획전 정보 - 플렛폼Q'} bm={5} sm={1}>*/}
            {/*      <AdminPlatformQPost/>*/}
            {/*    </AdminMain>*/}
            {/*  }*/}
            {/*></Route>*/}

            {/*<Route*/}
            {/*  path="/admin/special/platformq/edit/:id"*/}
            {/*  element={*/}
            {/*    <AdminMain title={'자체 기획전 정보 - 플렛폼Q - 수정'} bm={5} sm={1}>*/}
            {/*      <AdminPlatformQEdit/>*/}
            {/*    </AdminMain>*/}
            {/*  }*/}
            {/*></Route>*/}


            <Route
              path="/admin/special/curator"
              element={
                <AdminMain title={'큐레이터’s Pick'} bm={4} sm={0}>
                  <AdminCuratorPick />
                </AdminMain>
              }
            ></Route>




            <Route
              path="/admin/work/list"
              element={
                <AdminMain title={'작품 등록'} bm={5} sm={0}>
                  <AdminWorkList />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/work/artist"
              element={
                <AdminMain title={'작가 등록'} bm={5} sm={1}>
                  <AdminWorkArtist />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/work"
              element={
                <AdminMain title={'작품 등록'} bm={5} sm={2}>
                  <AdminWork />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/new"
              element={
                <AdminMain title={'새소식'} bm={6} sm={0}>
                  <AdminNew />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/new/post"
              element={
                <AdminMain title={'새소식 등록'} bm={6} sm={0}>
                  <AdminNewPost />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/new/edit/:id"
              element={
                <AdminMain title={'새소식 수정'} bm={6} sm={0}>
                  <AdminNewEdit />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/issuePlus"
              element={
                <AdminMain title={'이슈 플러스'} bm={6} sm={1}>
                  <AdminIssuePlus />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/issuePlus/post"
              element={
                <AdminMain title={'이슈 플러스 등록'} bm={6} sm={1}>
                  <AdminIssuePlusPost />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/issuePlus/edit/:id"
              element={
                <AdminMain title={'이슈 플러스 수정'} bm={6} sm={1}>
                  <AdminIssuePlusEdit />
                </AdminMain>
              }
            ></Route>


            <Route
              path="/admin/nft"
              element={
                <AdminMain title={'NFT'} bm={7}>
                  <AdminNft />
                </AdminMain>
              }
            ></Route>
            {/* <Route
        path="/admin/nft/edit"
        element={
        <AdminMain title={'NFT'} bm={7}>
        <AdminNftEdit/>
        </AdminMain>
      }
        ></Route> */}
            <Route
              path="/admin/qtalk"
              element={
                <AdminMain title={'큐톡'} bm={7}>
                  <AdminQTalk />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/qtalk/edit/:id"
              element={
                <AdminMain title={'큐톡'} bm={7} sm={0}>
                  <AdminQTalkEdit />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/qtalk/post"
              element={
                <AdminMain title={'큐톡'} bm={7} sm={1}>
                  <AdminQTalkPost />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/data/artist"
              element={
                <AdminMain title={'작가 등록'} bm={8} sm={0}>
                  <AdminPushArtist />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/data/gallery"
              element={
                <AdminMain title={'기관 엑셀 추가'} bm={8} sm={1}>
                  <AdminPushGallery />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/data/work"
              element={
                <AdminMain title={'작가 작품 등록'} bm={8} sm={2}>
                  <AdminPushWork />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/data/work/:id"
              element={
                <AdminMain title={'작가 작품 수정'} bm={8} sm={2}>
                  <AdminPushWorkEdit />
                </AdminMain>
              }
            ></Route>


<Route
              path="/admin/data/gallery/work"
              element={
                <AdminMain title={'기관 작품 등록'} bm={8} sm={3}>
                  <AdminPushGalleryWork />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/data/gallery/work/:id"
              element={
                <AdminMain title={'기관 작품 수정'} bm={8} sm={3}>
                  <AdminPushGalleryWork />
                </AdminMain>
              }
            ></Route>


            <Route
              path="/admin/banner"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - 메인'}
                  bm={9}
                  sm={0}
                >
                  <AdminBannerMain type="main" />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/banner/post"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - 메인'}
                  bm={9}
                  sm={0}
                >
                  <AdminBannerPost type="main" />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/banner/edit/:id"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - 메인'}
                  bm={9}
                  sm={0}
                >
                  <AdminBannerEdit type="main" />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/banner/market"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - 마켓플레이스'}
                  bm={9}
                  sm={1}
                >
                  <AdminBannerMain type="market" />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/banner/market/post"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - 마켓플레이스'}
                  bm={9}
                  sm={1}
                >
                  <AdminBannerPost type="market" />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/banner/market/edit/:id"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - 마켓플레이스'}
                  bm={9}
                  sm={1}
                >
                  <AdminBannerEdit type="market" />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/banner/platform"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - 플렛폼Q'}
                  bm={9}
                  sm={2}
                >
                  <AdminBannerMain type="platform" />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/banner/platform/post"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - 플렛폼Q'}
                  bm={9}
                  sm={2}
                >
                  <AdminBannerPost type="platform" />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/banner/platform/edit/:id"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - 플렛폼Q'}
                  bm={9}
                  sm={2}
                >
                  <AdminBannerEdit type="platform" />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/banner/collection"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - Collection'}
                  bm={9}
                  sm={3}
                >
                  <AdminBannerMain type="collection" />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/banner/collection/post"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - Collection'}
                  bm={9}
                  sm={3}
                >
                  <AdminBannerPost type="collection" />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/banner/collection/edit/:id"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - Collection'}
                  bm={9}
                  sm={3}

                >
                  <AdminBannerEdit type="collection" />
                </AdminMain>
              }
            ></Route>

            <Route
              path="/admin/popup"
              element={
                <AdminMain
                  title={'팝업 및 배너 등록 변경 관리 - 팝업'}
                  bm={9}
                  sm={4}
                >
                  <PopupList />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/popup/post"
              element={
                <AdminMain
                title={'팝업 및 배너 등록 변경 관리 - 팝업'}
                bm={9}
                sm={4}
                >
                  <PopupPost />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/popup/:id"
              element={
                <AdminMain
                title={'팝업 및 배너 등록 변경 관리 - 팝업'}
                bm={9}
                sm={4}
                >
                  <PopupEdit />
                </AdminMain>
              }
            ></Route>
            <Route
              path="/admin/return"
              element={
                <AdminMain title={'반품처리'} bm={10}>
                  <AdminReturnList />
                </AdminMain>
              }
            ></Route>


          </Routes>
        </BrowserRouter>
      }
    </>
  )
}

export default App
