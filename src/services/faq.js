import client from "./index";

/**
 * FAQ 정보 READ GET
 * @param {string} category 카테고리
 */
const getInfo = async (category) => {
  if(category === undefined) return;
  
  const param = {
    category: category
  }
  try {
    return client.get('/user/root/faq', {params: param} )
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}



/**
 * FAQ add POST
 * @param {string} question 질문
 * @param {string} answer 답변
 * @param {string} category 카테고리
 * @param {FileList} file
 */
const addByCategory = async (question, answer, category, file) => {
  const param = {
    QUESTION : question,
    ANSWER : answer,
    CATEGORY: category,
  }
  
  let formData = new FormData();
  Object.entries(param).forEach(item => formData.append(item[0], item[1]));
  
  for(let i = 0; i < file.length; i ++){
    formData.append("FILE", file[i]);
  }

  try {
    return client.post('/api/admin/faq', formData, {headers : {"Content-Type": "multipart/form-data"}})
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

/**
 * FAQ update POST
 * @param {number} pk pk
 * @param {string} question 질문
 * @param {string} answer 답변
 * @param {string} category 카테고리
 * @param {FileList} newFileList 추가된 파일
 * @param {string} oldFileList 삭제된 파일pk list
 */
const editByPk = async (pk, question, answer, category, newFileList, oldFileList) => {
  const param = {
    QUESTION : question,
    ANSWER : answer,
    CATEGORY: category,
    OLD_FILE: JSON.stringify(oldFileList)
  }

  let formData = new FormData();
  Object.entries(param).forEach(item => formData.append(item[0], item[1]));
  
  for(let i = 0; i < newFileList.length; i ++){
    formData.append("NEW_FILE", newFileList[i]);
  }

  try {
    return client.post(`/api/admin/faq/${pk}`, formData, {headers : {"Content-Type": "multipart/form-data"}})
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}


/**
 * FAQ delete
 * @param {number} pk pk
 */
const deleteByPk = async (pk) => {

  try {
    return client.delete(`/api/admin/faq/${pk}`)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}



/**
 * FAQ delete
 * @param {number} pk pk
 */
const getDetail = async (pk) => {

  try {
    return client.get(`/user/root/faq/${pk}`)
  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}




const faq = {
  getInfo, addByCategory, deleteByPk, editByPk, getDetail
}

export default faq