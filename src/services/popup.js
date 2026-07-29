import client from "./index";

/**
 * 팝업 리스트
 * @param {string} page 현재 페이지
 * @param {string} count 리스트 갯수
 */
const getList = async (page, count) => {
    const param = {
        page: page,
        count: count
    }
    try {
        const res = await client.get('/user/root/popup', { params: param });
        return res.data;
    } catch (err) {
        // console.log('<POST> auth.setInfo')
        // console.log(err)
    }
}


/**
 * 팝업 상세페이지
 * @param {string} pk 
 */
const getDetail = async (pk) => {
    try {
        const res = await client.get(`/user/root/popup/${pk}`);
        return res.data;
    } catch (err) {
        // console.log('<POST> auth.setInfo')
        // console.log(err)
    }
}

/**
 * 팝업 리스트 삭제
 * @param {number} pk
 */
const deleteItem = async (pk) => {
    try {
        const res = await client.delete(`/api/admin/popup/${pk}`);
        return res.data;
    } catch (err) {
        // console.log('<POST> auth.setInfo')
        // console.log(err)
    }
}



/**
 * 팝업 리스트 추가/수정
 * @param {String} title 내용
 * @param {number} state 1: 사용함, 0: 사용안함
 * @param {String} webContent 내용
 * @param {String} appContent 내용
 */
const addItem = async (title, state, webContent, appContent) => {
    try {
        const postData = {
            title: title,
            state: state,
            content: webContent,
            contentM: appContent,
        }
          
        const res = await client.post(`/api/admin/popup`, postData);
        return res.data;
    } catch (err) {
        // console.log('<POST> auth.setInfo')
        // console.log(err)
    }
}

/**
 * 팝업 리스트 추가/수정
 * @param {number} pk
 * @param {String} title 내용
 * @param {number} state 1: 사용함, 0: 사용안함
 * @param {String} webContent 내용
 * @param {String} appContent 내용
 */
const editItem = async (pk, title, state, webContent, appContent) => {
    try {
        const postData = {
            pk: pk,
            title: title,
            state: state,
            content: webContent,
            contentM: appContent,
        }
          
        const res = await client.post(`/api/admin/popup`, postData);
        return res.data;
    } catch (err) {
        // console.log('<POST> auth.setInfo')
        // console.log(err)
    }
}




const popup = {
    getList, deleteItem,
    addItem, editItem,
    getDetail
}

export default popup