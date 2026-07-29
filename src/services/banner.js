import client from "./index";

/**
 * 새소식&이슈플러스 CREATE POST
 * @param {number} state 1 활성화, 0 비활성화
 * @param {string} code
 * @param {string} address
 * @param {File} webImage
 * @param {File} appImage
 * @param {String} type
 */
const add = async (state, code, address, webImage, appImage, type) => {
  const param = {
    state: state,
    code : code,
    address: address,
    web: webImage,
    mobile: appImage,
    type: type
  }

  let formData = new FormData();
  Object.entries(param).forEach(item => formData.append(item[0], item[1]));

  let entries = formData.entries();
  for (const pair of entries) {
    console.log(pair[0]+ ', ' + pair[1]);
  }
  console.log(`createNewsPost 작동`)

  try {
    return client.post(`/api/admin/banner`, formData, {headers : {"Content-Type": "multipart/form-data"}})
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

const banner = {
  add
}

export default banner