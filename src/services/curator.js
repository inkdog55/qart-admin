import client from "./index";

/**
 * FAQ add POST
 * @param {string} pkString pk 작품의 PK를 쉼표로 구분을 지어서 보내면 됨 ex) 35,60,70
 */
const addByPkString = async (pkString) => {
  const param = {
    WORK: pkString
  }

  try {
    return client.post('/api/admin/curator', param)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}



const curator = {
  addByPkString,
}

export default curator