import client from "./index";

/**
 * 새소식&이슈플러스 CREATE POST
 * @param {number} active 1 활성화, 0 비활성화
 * @param {number} type 1 news, 2 이슈플러스
 * @param {String} title 내용
 * @param {String} webContent 내용
 * @param {String} appContent 내용
 * @param {File} image 이미지
 */
const createNewsPost = async (active, type, title, webContent, appContent, image) => {
  const param = {
    ACTIVE: active,
    CONTENT: webContent,
    CONTENT_M: appContent,
    THUMBNAIL: image,
    TITLE: title,
    TYPE: type,
  }

  let formData = new FormData();
  Object.entries(param).forEach(item => formData.append(item[0], item[1]));

  let entries = formData.entries();
  for (const pair of entries) {
    console.log(pair[0]+ ', ' + pair[1]);
  }
  console.log(`createNewsPost 작동`)

  try {
    return client.post(`/api/admin/news/`, formData, {headers : {"Content-Type": "multipart/form-data"}}).catch(err => {
      window.alert('[ 에러 발생 ]\n저장되지 않았습니다. 항목을 잘 채웠는지 다시 한번 확인해주세요.')
      console.log(`error 발생 :: ${err}`)
    })
  } catch (err) {
    // window.alert('저장되지 않았습니다. 항목을 잘 채웠는지 다시 한번 확인해주세요.')
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}



/**
 * 새소식&이슈플러스 정보 READ GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 */
const getNewsInfo = async (count, page) => {
  const param = {
    count: count,
    page: page,
  }
  try {
    return client.get('/api/admin/news', {params: param} )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 새소식&이슈플러스 수정 POST
 * @param {number} pk
 * @param {number} active 1 활성화, 0 비활성화
 * @param {number} type 1 news, 2 이슈플러스
 * @param {String} title 내용
 * @param {String} webContent 내용
 * @param {String} appContent 내용
 * @param {File} image 이미지
 */
const postEditNewsInfo = async (pk, active, type, title, webContent, appContent, image) => {
  const param = {
    ACTIVE: active,
    CONTENT: webContent,
    CONTENT_M: appContent,
    
    TITLE: title,
    TYPE: type,
  }

  let formData = new FormData();
  Object.entries(param).forEach(item => formData.append(item[0], item[1]));
  
  if(image !== undefined){
    formData.append("THUMBNAIL", image);
  }

  let entries = formData.entries();
  for (const pair of entries) {
    console.log(pair[0]+ ', ' + pair[1]);
  }
  console.log(`postEditNewsInfo 작동, pk는 :: ${pk}`)

  try {
    return client.post(`/api/admin/news/${pk}`, formData, {headers : {"Content-Type": "multipart/form-data"}}).catch(err => {
      window.alert('[ 에러 발생 ]\n저장되지 않았습니다. 항목을 잘 채웠는지 다시 한번 확인해주세요.')
      console.log(`error 발생 :: ${err}`)
    })
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 새소식&이슈플러스 정보 DELETE
 * @param {number} pk primary key 번호
 *
 */
const deleteNewsInfo = async (pk) => {

  try {
    return client.delete(`/api/admin/news/${pk}`)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}


/**
 * 새 소식 및 이슈 플러스 상세 조회
 * @param {string} pk 
 */
const getDetail = async (pk) => {
  try {
      const res = await client.get(`/user/news/${pk}`);
      return res.data;
  } catch (err) {
      // console.log('<POST> auth.setInfo')
      // console.log(err)
  }
}

const news = {
  getNewsInfo, postEditNewsInfo, deleteNewsInfo, createNewsPost, getDetail
}

export default news
