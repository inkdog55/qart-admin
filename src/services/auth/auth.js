import client from '../index'

/**
 * 로그인
 * @param {string} email 계정 아이디
 * @param {string} password 계정 패스워드
 */
export const login = async (email, password) => {
  const postData = {
    email: email,
    password: password
  }
  try {
    return client.post('/api/admin/login', postData)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 전체 유저 정보 GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 * @param {string} type 0 일반, 1 작가, 2 기관
 */
export const getTotalUser = async (count, page, type) => {
  const param = {
    count: count,
    page: page,
    type: type
  }
  try {
    return client.get('/api/admin/user', {params: param} )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 회원 이용 정지 요청 DELETE
 * @param {number} pk
 */
export const userBan = async (pk) => {
  try {
    return client.delete(`/api/admin/user/${pk}` )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 회원 이용 복구 요청 PATCH
 * @param {number} pk
 */
export const userRestore = async (pk) => {
  try {
    return client.patch(`/api/admin/user/${pk}` )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 회원 정보 수정 POST
 * @param {string} birth 출생년도
 * @param {string} country 국적
 * @param {string} introduce 작가 소개
 * @param {string} name 작가 이름
 * @param {string} nickname 활동명
 * @param {number} pk user_ID
 */
export const postUserEdit = async (birth, country, introduce, name, nickname, pk) => {
  const param = {
    birth : birth,
    country: country,
    introduce: introduce,
    name: name,
    nickname: nickname,
  }

  // console.log(`postUserEdit의 param :: ${param}`)
  console.log(`postUserEdit의 param :: ${JSON.stringify(param)}`)

  try {
    return client.post(`/api/admin/user/${pk}`, param)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}



/**
 * 전시 정보 GET
 * @returns {Promise<client.AxiosResponse<any>>}
 */
export const getExhibition = async () => {
  try {
    return client.get('/api/admin/exhibition' )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 전시 정보 POST
 * @param {string} email 이메일
 * @param {string} country 국적
 * @param {string} startDate 전시시작 날짜
 * @param {string} endDate 전시종료 날짜
 * @param {string} place 장소
 * @param {string} publisher 주관/기획자
 * @param {string} reference 레퍼런스
 * @param {string} title 전시명
 * @param {string} type 전시 형태
 * @param {File} image 이미지 파일
 */
export const postExhibition = async (
  email, country, startDate, endDate, place, publisher,
  reference, title, type, image) => {
  console.log('이미지는 : ', image)
  const param = {
    EMAIL : email,
    COUNTRY : country,
    DATE : startDate,
    END : endDate,
    PLACE : place,
    PUBLISHER : publisher,
    REFERENCE : reference,
    TITLE : title,
    TYPE : type,
    EXHIBITION_IMAGE : image
  }

  let formData = new FormData();
  Object.entries(param).forEach(item => formData.append(item[0], item[1]));

  let entries = formData.entries();
  for (const pair of entries) {
    console.log(pair[0]+ ', ' + pair[1]);
  }

  try {
    return client.post('/api/admin/exhibition', formData, {headers : {"Content-Type": "multipart/form-data"}})
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 학력 정보 GET
 * @returns {Promise<client.AxiosResponse<any>>}
 */
export const getEduInfo = async () => {
  try {
    return client.get('/api/admin/edu-info' )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}


/**
 * 학력 정보 POST
 * @param {string} email 이메일
 * @param {string} school 학교
 * @param {string} country 국적
 * @param {string} degreeType 학위종류
 * @param {string} admissionDate 입학시기
 * @param {string} graduatedDate 졸업시기
 * @param {string} etc 노트

 */
export const postEduInfo = async (
  email, school, country, degreeType, admissionDate, graduatedDate, etc) => {
  const param = {
    email : email,
    admission : admissionDate,
    country : country,
    degree_TYPE : degreeType,
    etc : etc,
    graduated : graduatedDate,
    school : school
  }

  try {
    return client.post('/api/admin/edu-info', param)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 작품 정보 GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 */
export const getWorkInfo = async (count, page) => {
  const param = {
    count: count,
    page: page,
  }
  try {
    return client.get('/api/admin/work', {params: param} )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 작품 정보 수정 POST
 * @param {string} collection 컬렉션
 * @param {string} edition 에디션
 * @param {string} edition_total 총 에디션
 * @param {string} start_create 작품 시작일
 * @param {string} end_create 작품 완성일
 * @param {string} eng_title 영어 작품명
 * @param {string} exhibit_history 전시이력
 * @param {string} material 재질
 * @param {string} price 가격
 * @param {string} price_unit 가격 단위
 * @param {string} size_x 가로 길이
 * @param {string} size_y 세로 길이
 * @param {string} size_w 세로 길이
 * @param {string} title 작품 이름
 * @param {string} unit 작품 크기 단위
 * @param {string} view 1:공개 2:비공개
 * @param {string} work_type_pk 작품 타입
 * @param {File} main_image
 * @param {number} pk

 */
export const postEditWorkInfo = async (
  collection, edition, edition_total, start_create, end_create,
  eng_title, exhibit_history, material, price,
  price_unit, size_x, size_y, size_w, title,
  unit, view, work_type_pk, main_image, pk) => {
  const param = {
    COLLECTION: collection,
    EDITION: edition,
    EDITION_TOTAL: edition_total,
    END_CREATE: end_create,
    ENG_TITLE: eng_title,
    EXHIBIT_HISTORY: JSON.stringify(exhibit_history),
    MAIN_IMAGE: main_image,
    MATERIAL: material,
    PRICE: price,
    PRICE_UNIT: price_unit,
    SIZE_X: size_x,
    SIZE_Y: size_y,
    SIZE_W: size_w,
    START_CREATE: start_create,
    TITLE: 'test789',
    UNIT: unit,
    VIEW: view,
    WORK_TYPE_PK: work_type_pk,
    OLD_SUB : []
  }

  let formData = new FormData();
  Object.entries(param).forEach(item => formData.append(item[0], item[1]));

  

  //잘 되는지 출력용
  let entries = formData.entries();
  for (const pair of entries) {
    console.log(pair[0]+ ', ' + pair[1]);
  }
  console.log(`pk, ${pk}`)

  try {
    return client.post(`/api/admin/work/${pk}`, formData, {headers : {"Content-Type": "multipart/form-data"}})
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}



/**
 * 작품 정보 DELETE
 * @param {number} pk primary key 번호
 *
 */
export const deleteWorkInfo = async (pk) => {

  try {
    return client.delete(`/api/admin/work/${pk}`)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 문의 정보 GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 */
export const getInquiry = async (count, page) => {
  const param = {
    count: count,
    page: page,
  }
  try {
    return client.get('/api/admin/inquiry', {params: param} )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 문의 답변 수정 PATCH
 * @param {string} answer 문의 답변
 * @param {number} pk primary key 번호
 */
export const patchInquiry = async (answer, pk) => {
  const param = {
    ANSWER : answer
  }

  try {
    return client.post(`/api/admin/inquiry/${pk}`,param)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 공지사항 정보 GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 */
export const getNotice = async (count, page) => {
  const param = {
    count: count,
    page: page,
  }
  try {
    return client.get('/api/admin/notice', {params: param} )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 공지사항 정보
 * @param {number} id primary key 번호
 */
export const getNoticeDetail = async (id) => {

  try {
    return client.get(`/user/root/notice/${id}`)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}


/**
 * 공지사항 정보 PATCH
 * @param {number} pk primary key 번호
 * @param {string} title 공지사항 제목
 * @param {string} webContent 공지사항 내용
 * @param {string} appContent 공지사항 내용
 */
export const patchNotice = async (pk, title, webContent, appContent) => {
  const param = {
    title : title,
    content : webContent,
    content_M : appContent,
  }

  try {
    return client.patch(`/api/admin/notice/${pk}`, param)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 공지사항 정보 POST
 * @param {string} title 공지사항 제목
 * @param {string} webContent 공지사항 내용
 * @param {string} appContent 공지사항 내용
 */
export const postNotice = async (title, webContent, appContent) => {
  const param = {
    title : title,
    content : webContent,
    content_M : appContent,
  }

  try {
    return client.post('/api/admin/notice', param)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 공지사항 정보 DELETE
 * @param {number} pk primary key 번호
 *
 */
export const deleteNotice = async (pk) => {

  try {
    return client.delete(`/api/admin/notice/${pk}`)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 전체 회원 수 및 신규 회원 수 조회 GET
 */
export const getAllUserCount = async () => {
  try {
    return client.get('/api/admin/user-count' )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * pk로 회원 상세 조회 GET
 * @param {number} pk primary key 번호
 */
export const getUserByPk = async (pk) => {
  try {
    return client.get(`/api/admin/user/${pk}` )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 약관본문 GET
 */
export const getAgreements = async () => {
  try {
    return client.get('/user/root/agreements/all')
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 약관본문 GET
 */
export const getAgreementsDetail = async (type) => {
  try {
    return client.get(`/user/root/agreements/detail`, {params: {type: type}})
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 약관 본문 수정 PATCH
 * @param {number} pk primary key 번호
 * @param {string} type privacy or term
 * @param {string} web 약관 한국어
 * @param {string} app 약관 영어
 * @param {string} version 현재 약관의 버전
 */
export const patchAgreements = async (pk, type, web, app, version) => {
  const param = {
    pk : pk,
    content : web,
    contentM : app,
    type : type,
    version : version
  }

  try {
    return client.patch(`/api/admin/agreements`, param)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 약관본문 GET
 */
export const getCompanyInfo = async () => {
  try {
    return client.get('/api/admin/company' )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 약관 본문 수정 PATCH
 *
 * @param {string} address 주소
 * @param {string} name 상호명
 * @param {string} ceo 대표이사
 * @param {string} businessNum 통신판매업신고번호
 * @param {string} regNum 사업자 번호
 * @param {string} text 추가 설명
 * @param {number} pk primary key 번호
 * @param {string} lang 언어
 */
export const patchCompanyInfo = async (address, name, ceo, businessNum, regNum, text, pk, lang) => {
  const param = {
    address: address,
    lang: lang,
    name: name,
    regNum: regNum,
    text: text,
    ceoName: ceo,
    businessNum: businessNum
  }

  try {
    return client.patch(`/api/admin/company/${pk}`, param)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 배너정보 GET
 * @param {string} code 코드명
 */
export const getBannerInfo = async (code) => {
  try {
    return client.get('/api/admin/banner', {params: {CODE: code}} )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}


/**
 * 배너 수정 POST
 * @param {string} code 코드명
 * @param {Number} pk primary key 번호
 * @param {Number} state 사용(1) or 사용안함(0)
 * @param {File} webImage 이미지 파일
 * @param {File} appImage 이미지 파일
 * @param {string} address
 * @param {string} type
 */
export const postEditBanner = async (code, pk, state, webImage, appImage, address, type) => {
  const param = {
    pk: pk,
    code : code,
    state : state,
    address: address,
    web : webImage,
    mobile: appImage,
    type: type
  }

  let formData = new FormData();
  Object.entries(param).forEach(item => formData.append(item[0], item[1]));

  let entries = formData.entries();
  for (const pair of entries) {
    console.log(pair[0]+ ', ' + pair[1]);
  }
  console.log(`pk는 :: ${pk}`)

  try {
    return client.post(`/api/admin/banner/edit/${pk}`, formData, {headers : {"Content-Type": "multipart/form-data"}})
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}



/**
 * 배너 DELETE
 * @param {number} pk primary key 번호
 *
 */
export const deleteBanner = async (pk) => {

  try {
    return client.delete(`/api/admin/banner/${pk}`)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}


/**
 * artsynapse DELETE
 * @param {number} pk primary key 번호
 *
 */
export const deleteMember = async (pk) => {

  try {
    return client.delete(`/api/admin/artsynapse/${pk}`)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}


// /**
//  * PlatformQ 작품조회 GET
//  * @param {number} count 가져올 개수
//  * @param {Number} page 페이지
//  * @param {string} search title 검색
//  */
// export const getPlatformQ = async (count, page, search) => {
//   const param = {
//     count : count,
//     page : page,
//     search : search,
//   }
//   try {
//     return client.get('/api/admin/platfromq', {params : param} )
//   } catch (err) {
//     // console.log('<POST> auth.setInfo')
//     // console.log(err)
//   }
// }




export default {
  login, getTotalUser, getExhibition, getEduInfo,
  getWorkInfo, postExhibition, postEduInfo, getInquiry,
  getNotice, getNoticeDetail, patchNotice, postNotice, deleteNotice,
  getAllUserCount, getUserByPk, patchInquiry, getAgreements,
  patchAgreements, getCompanyInfo, patchCompanyInfo, getAgreementsDetail,
  getBannerInfo,postEditBanner,deleteBanner,
  userRestore, userBan, postUserEdit,
  deleteWorkInfo, postEditWorkInfo, deleteMember

}