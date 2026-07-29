import client from "./index";

/**
 * 전체 유저 정보 GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 * @param {string} type 0 일반, 1 작가, 2 기관
 */
const getInfo = async (count, page, type) => {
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
 * 탈퇴 유저 정보 GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 */
const getWithdrawalList = async (count, page) => {
  const param = {
    count: count,
    page: page,
  }
  try {
    return client.get('/api/admin/stop-user', {params: param} )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}




const user = {
  getInfo, getWithdrawalList
}

export default user