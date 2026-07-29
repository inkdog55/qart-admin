

import client from "../index";

/**
 * 반품 승인 GET
 * @param {string} count 리스트 갯수
 * @param {string} page 현재 페이지
 */
const getList = async (count, page) => {
  const param = {
    count: count,
    page: page,
  }
  try {
    return client.get('/api/admin/market/refund', {params: param} )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 반품 승인 처리
 * @param {string} pk 
 */
const finish = async (pk) => {
    try {
      return client.put(`/api/admin/market/refund/${pk}`)
    } catch (err) {
      // console.log('<POST> auth.setInfo')
      // console.log(err)
    }
  }

const returned = {
  getList, finish
}

export default returned
