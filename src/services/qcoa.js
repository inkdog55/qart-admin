import client from "./index";

/**
 * FAQ add POST
 * @param {number} count 한 페이지당 항목 개수
 * @param {number} page 페이지 넘버
 * @param {string} search 검색할 내용
 */
const getItemList = async (count, page, search) => {
  console.log('getCoaWork 실행됨')
  const param = {
    count: count,
    page: page,
    search: search // 빈스트링으로 해도 total 만큼 출력되지 않음
  }

  try {
    return client.get('/user/work/coa', {params: param})
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}



const qcoa = {
  getItemList,
}

export default qcoa