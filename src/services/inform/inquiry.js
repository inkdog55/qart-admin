import client from "../index";

/**
 * 문의 정보 GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 */
const getInfo = async (count, page) => {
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


const inquiry = {
  getInfo,
}

export default inquiry