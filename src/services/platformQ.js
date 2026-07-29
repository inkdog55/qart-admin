import client from "./index";

/**
 * PlatformQ 정보 READ GET
 * @param {number} count
 * @param {number} page
 */
const getInfo = async (count, page) => {
  console.log('PlatformQ.getInfo 실행됨')
  const param = {
    count : count,
    page: page
  }
  try {
    return client.get('/api/admin/platform-q', {params: param} )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * 플렛폼Q 작가 및 기관 작품 내리기 POST
 * @param {number} userId
 * @param {number} userType
 */
const edit = async (userId, userType) => {
  console.log(`userID, userType :: ${userId}, ${userType}`)
  const param = {
    user_id : userId,
    user_type: userType
  }
  try {
    return client.post('/api/admin/platform-q/edit', param )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}





const platformQ = {
  getInfo, edit
}

export default platformQ