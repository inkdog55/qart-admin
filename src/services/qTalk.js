import client from "./index";

/**
 * 큐톡 리스트
 * @param {string} page 현재 페이지
 * @param {string} count 리스트 갯수
 */
const getList = async (page, count) => {
    const param = {
        page: page,
        count: count
    }
    try {
        const res = await client.get('/user/root/q-talk', { params: param });
        return res.data;
    } catch (err) {
        // console.log('<POST> auth.setInfo')
        // console.log(err)
    }
}


/**
 * 큐톡 상세페이지
 * @param {string} pk 
 */
const getDetail = async (pk) => {
    try {
        const res = await client.get(`/user/root/q-talk/${pk}`);
        return res.data;
    } catch (err) {
        // console.log('<POST> auth.setInfo')
        // console.log(err)
    }
}

/**
 * 큐톡 리스트 삭제
 * @param {number} pk 큐톡 pk
 */
const deleteItem = async (pk) => {
    try {
        const res = await client.delete(`/api/admin/q-talk/${pk}`);
        return res.data;
    } catch (err) {
        // console.log('<POST> auth.setInfo')
        // console.log(err)
    }
}



/**
 * 큐톡 리스트 추가
 * @param {String} title 내용
 * @param {number} state 1: 사용함, 0: 사용안함
 * @param {String} webContent 내용
 * @param {String} appContent 내용
 * @param {File} image 이미지
 */
const addItem = async (title, state, webContent, appContent, image) => {
    try {
          let formData = new FormData();
          formData.append("TITLE", title);
          formData.append("STATE", state);
          formData.append("CONTENT", webContent);
          formData.append("CONTENT_M", appContent);
          formData.append("THUMBNAIL", image);

        const res = await client.post(`/api/admin/q-talk`, formData, {headers : {"Content-Type": "multipart/form-data"}});
        return res.data;
    } catch (err) {
        // console.log('<POST> auth.setInfo')
        // console.log(err)
    }
}

/**
 * 큐톡 리스트 수정
 * @param {number} pk 큐톡 pk
 * @param {number} state 1: 사용함, 0: 사용안함
 * @param {String} title 내용
 * @param {String} webContent 내용
 * @param {String} appContent 내용
 * @param {*} image 이미지
 */
const editItem = async (pk, state, title, webContent, appContent, image) => {
    try {
          let formData = new FormData();
          formData.append("TITLE", title);
          formData.append("STATE", state);
          formData.append("CONTENT", webContent);
          formData.append("CONTENT_M", appContent);
          if(image !== undefined){
            formData.append("THUMBNAIL", image);
            }else{
                formData.append("THUMBNAIL", '');
            }

        const res = await client.post(`/api/admin/q-talk/${pk}`, formData, {headers : {"Content-Type": "multipart/form-data"}});
        return res.data;
    } catch (err) {
        // console.log('<POST> auth.setInfo')
        // console.log(err)
    }
}




const qTalk = {
    getList, deleteItem,
    addItem, editItem,
    getDetail
}

export default qTalk