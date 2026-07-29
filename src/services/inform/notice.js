import client from "../index";

/**
 * 공지사항 정보 GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 */
const getInfo = async (count, page) => {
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


const notice = {
  getInfo,
}

export default notice