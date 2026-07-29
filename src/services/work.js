import client from "./index";

/**
 * 작품 정보 GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 */
const getInfo = async (count, page) => {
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
 * 작품 유형 조회 GET
 */
const getWorkType = async () => {
  try {
    return client.get('/user/work-type')
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 작품 정보 등록 POST
 * @param {number} userId 유저 id
 * @param {string} collection 컬렉션
 * @param {number} dateType 고미술: 1, 근현대: 2
 * @param {string} detailNote 추가설명
 * @param {number} edition 에디션
 * @param {number} edition_total 총 에디션
 * @param {string} start_create 작품 시작일
 * @param {string} end_create 작품 완성일
 * @param {string} eng_title 영어 작품명
 * @param {string} exhibit_history 전시이력
 * @param {number} market 1: 플렛폼Q, 0: 일반
 * @param {string} material 재질
 * @param {string} price 가격
 * @param {number} price_unit 가격 단위
 * @param {number} size_w 폭
 * @param {number} size_x 너비
 * @param {number} size_y 높이
 * @param {string} title 작품 이름
 * @param {string} unit 작품 크기 단위
 * @param {number} view 1:공개 2:비공개
 * @param {number} work_type_pk 작품 타입
 * @param {File} main_image 메인 이미지
 */
 const addByUserId = async (
  userId, collection, dateType, detailNote, edition, edition_total, start_create, end_create,
  eng_title, exhibit_history, market, material, price,
  price_unit, size_w, size_x, size_y, title,
  unit, view, work_type_pk, main_image) => {
  const param = {
    COLLECTION: collection,
    DATE_TYPE: dateType,
    DETAIL_NOTE: detailNote,

    EDITION: edition,
    EDITION_TOTAL: edition_total,
    END_CREATE: end_create,
    ENG_TITLE: eng_title,
    EXHIBIT_HISTORY: exhibit_history,
    // EXHIBIT_HISTORY: exhibit_history,
    MAIN_IMAGE: main_image,
    MARKET: market,
    MATERIAL: material,
    PRICE: price,
    PRICE_UNIT: price_unit,
    SIZE_W: size_w,
    SIZE_X: size_x,
    SIZE_Y: size_y,
    START_CREATE: start_create,
    TITLE: title,
    UNIT: unit,
    VIEW: view,
    WORK_TYPE_PK: work_type_pk,
    USER_ID: userId
    // OLD_SUB : []
  }

  let formData = new FormData();
  Object.entries(param).forEach(item => formData.append(item[0], item[1]));


  //잘 되는지 출력용
  let entries = formData.entries();
  for (const pair of entries) {
    console.log(pair[0]+ ', ' + pair[1]);
  }

  try {
    return client.post(`/api/admin/work`, formData, {headers : {"Content-Type": "multipart/form-data"}})
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

const addByArtist = async(mainImage, subImage, koTitle, enTitle, timeSet,
                          workTypePK, start, end, material, unit,
                          vertical, horizontal, width, collection, detail,
                          saleType, price, view, sale, history,
                          totalEdition, totalIssue, userId) => {


  const formData = new FormData();
  formData.append("COLLECTION", collection);
  formData.append("DATE_TYPE", timeSet);
  formData.append("DETAIL_NOTE", detail);
  formData.append("EDITION", totalEdition);
  formData.append("EDITION_TOTAL", totalIssue);
  formData.append("END_CREATE", end);
  formData.append("ENG_TITLE", enTitle)
  formData.append("EXHIBIT_HISTORY", JSON.stringify(history));
  formData.append("MAIN_IMAGE", mainImage);
  formData.append("MARKET", sale);
  formData.append("MATERIAL", material);
  formData.append("PRICE", price);
  formData.append("PRICE_UNIT", saleType);
  formData.append("SIZE_X", vertical);
  formData.append("SIZE_Y", horizontal);
  formData.append("SIZE_W", width);
  formData.append("START_CREATE", start);
  for(let i = 0; i < subImage.length; i++){
    formData.append("SUB_IMAGE", subImage[i]);
  }
  formData.append("TITLE", koTitle);
  formData.append("UNIT", unit);
  formData.append("USER_ID", userId);
  formData.append("VIEW", view);
  formData.append("WORK_TYPE_PK", workTypePK);


  // for (let key of formData.keys()) {
  //     console.log(key, ":", formData.get(key));
  // }

  //잘 되는지 출력용
  let entries = formData.entries();
  for (const pair of entries) {
    console.log(pair[0]+ ', ' + pair[1]);
  }

  const res = await client.post(`/api/admin/work`, formData, {headers : {"Content-Type": "multipart/form-data"}});
  return res.data;
}

/**
 * 작품 정보 DELETE
 * @param {number} pk primary key 번호
 *
 */
const deleteByPk = async (pk) => {

  try {
    return client.delete(`/api/admin/work/${pk}`)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}


/**
 * 마켓에 올라간 상품 내리기 PATCH
 * @param {number} pk
 */
const marketOff = async (pk) => {
  try {
    return client.patch(`/api/admin/work/${pk}` )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}


/**
  작품 상세보기
   * @param {number} pk 간편 패스워드
*/
const getDetail = async(pk) => {
  const res = await client.get(`/api/admin/work/my-work/${pk}`);
  return res.data;
}


/**
 * 경매 정보
 * @param {number} pk 작품 Pk
*/
const getBid = async(pk) => {
  const res = await client.get(`/api/admin/auction/detail/${pk}`);
  return res.data;
}

/**
  판매, 경매 등록 취소
   * @param {number} pk
*/
const setCancel = async(pk) => {
  const res = await client.delete(`/api/admin/market/${pk}`);
  return res.data;
}


/**
  작품 판매 등록
   * @param {number} pk
   * @param {String} price 판매 가격
   * @param {String} unit 판매 단위
  //  * @param {String} pin 현재 핀번호
*/
const setSell = async(pk, price, unit) => {
  const postData = {
    PRICE: price,
    PRICE_UNIT: unit,
    // SHORT_PASSWORD: pin
  }
  const res = await client.post(`/api/admin/market/${pk}`,postData);
  return res.data;
}

/**
  작품 경매 등록
   * @param {number} pk
   * @param {String} price 경매 시작가
   * @param {String} start 시작 시간
   * @param {String} end 마감 시간
  //  * @param {String} pin 현재 핀번호
   * @param {String} unit 판매 단위
*/
const setAuction = async(pk, price,  start, end, unit) => {
  const postData = {
    START_PRICE: price,
    START_TIME: start,
    END_TIME: end,
    PRICE_UNIT: unit,
  }
  const res = await client.post(`/api/admin/auction/${pk}`, postData);
  return res.data;
}



const work = {
  getWorkType, addByUserId, addByArtist, getInfo, deleteByPk, marketOff, getDetail,

  getBid, setCancel,setSell, setAuction
}

export default work