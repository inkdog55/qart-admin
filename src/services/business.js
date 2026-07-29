import client from "./index";

/**
 * 기관 사업자 승인 리스트 조회
 * @param {number} businessStatus 0 : 승인 전 기관 조회, 1 : 승인된 기관 조회, 2 : 거부된 기관 조회, 그 외 : 0,1,2 전체 조회
 */
const getList = async (businessStatus) => {
  const param = {
    businessStatus: businessStatus,
  }
  const res = await client.get(`/api/admin/business`, {params: param});
  return res.data
}

/**
 * 기관 사업자 승인/거부
 * @param {number} businessStatus 0 : 승인 전 기관 조회, 1 : 승인된 기관 조회, 2 : 거부된 기관 조회, 그 외 : 0,1,2 전체 조회
 */
const action = async (type, id) => {
    const postData = {
        business_status: type,
    }
    const res = await client.post(`/api/admin/business/${id}`, postData);
    return res.data
  }

  const business = {
    getList, action
  }

  export default business;