import client from "./index";

/**
 * FAQ add POST
 * @param {number} count 한 페이지당 항목 개수
 * @param {number} page 페이지 넘버
 */
const getItemList = async (count, page) => {
  console.log('kyc.getItemList 실행됨', count)
  const param = {
    count: count,
    page: page,
  }

  try {
    return client.get('api/admin/kyc', {params: param})
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}



const kyc = {
  getItemList,
}

export default kyc