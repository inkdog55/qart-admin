import client from "./index";

/**
 * 추가한 작가 리스트 가져오기
 */
const getArtistList = async () => {
  try {
    const res = await client.get(`/api/admin/artsynapse`);
    return res.data;

  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}


/**
 * 작가 추가하기
  * @param {String} birthday
  * @param {String} koName
  * @param {String} enName
  * @param {String} koNickname
  * @param {String} enNickname
  * @param {number} useName
  * @param {String} country
 */
const pushArtistList = async (birthday, koName, enName, koNickname, enNickname, useName, country) => {
    try {
        const postData = {
            USE_NAME: useName,
            BIRTHDAY: birthday,
            KOR_NAME: koName.replaceAll(' ',''),
            ENG_NAME: enName.replaceAll(' ',''),
            KOR_NICK_NAME: koNickname.replaceAll(' ',''),
            ENG_NICK_NAME: enNickname.replaceAll(' ',''),
            COUNTRY: country
        }
      const res = await client.post(`/api/admin/artsynapse`, postData);
      return res.data;
  
    } catch (err) {
      // console.log('<POST> auth.setInfo')
      // console.log(err)
    }
  }



/**
 * 작가에 작품 추가하기
  * @param {String} userId  getArtistList 작가 pk
  * @param {String} mainImage
  * @param {String} subImage
  * @param {String} title
  * @param {String} engTitle
  * @param {String} dateType // 고미술 근현대
  * @param {String} workType // 작품 유형
  * @param {String} startCreate
  * @param {String} endCreate
  * @param {String} material
  * @param {String} unit
  * @param {String} sizeX
  * @param {String} sizeY
  * @param {String} sizeW
  * @param {String} edition
  * @param {String} editionTotal
  * @param {String} collection
  * @param {String} detailNote // 상세설명
  * @param {String} market
  * @param {String} price
  * @param {String} priceUnit
  * @param {String} view
  * @param {String} history
*/
const pushWorkList = async (userId,mainImage,subImage,title,engTitle,dateType,workType,startCreate,endCreate,material,unit,sizeX,sizeY,sizeW,edition,editionTotal,collection,detailNote,market,price,priceUnit,view,history) => {
    try {
        const postData = {
            ARTSYNAPSE_USER_ID: userId,
            COLLECTION: collection,
            DATE_TYPE: dateType,
            DETAIL_NOTE: detailNote,
            EDITION: edition,
            EDITION_TOTAL: editionTotal,
            END_CREATE: endCreate,
            ENG_TITLE: engTitle,
            // EXHIBIT_HISTORY: history.length === 0 ? '[]' : history,
            // EXHIBIT_HISTORY: JSON.stringify(history),
            MAIN_IMAGE: mainImage,
            MARKET: market,
            MATERIAL: material,
            PRICE: price,
            PRICE_UNIT: priceUnit,
            SIZE_X: sizeX,
            SIZE_Y: sizeY,
            SIZE_W: sizeW,
            START_CREATE: startCreate,
            SUB_IMAGE: subImage,
            TITLE: title,
            UNIT: unit,
            VIEW: view,
            WORK_TYPE_PK: workType,
        }

      let formData = new FormData();
      Object.entries(postData).forEach(item => formData.append(item[0], item[1]));
      formData.append("EXHIBIT_HISTORY", JSON.stringify(history)); 

      const res = await client.post(`/api/admin/artsynapse/work`, formData, {headers : {"Content-Type": "multipart/form-data"}});
      return res.data;
  
    } catch (err) {
      // console.log('<POST> auth.setInfo')
      // console.log(err)
    }
  }



/**
 * 기관 추가하기
  * @param {File} file
 */
const pushGalleryList = async (file) => {
  try {
      
    let formData = new FormData();
    formData.append("file", file);


    const res = await client.post(`/api/admin/excel/agency`, formData, {headers : {"Content-Type": "multipart/form-data"}});
    return res.data;

  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}




/**
  * 기관에 작품 추가하기
  * @param {String} userId  getArtistList 기관 pk
  * @param {String} mainImage
  * @param {String} subImage
  * @param {String} title
  * @param {String} engTitle
  * @param {String} koArtist
  * @param {String} enArtist
  * @param {String} birthday
  * @param {String} deathday
  * @param {String} dateType // 고미술 근현대
  * @param {String} workType // 작품 유형
  * @param {String} startCreate
  * @param {String} endCreate
  * @param {String} material
  * @param {String} unit
  * @param {String} sizeX
  * @param {String} sizeY
  * @param {String} sizeW
  * @param {String} edition
  * @param {String} editionTotal
  * @param {String} collection
  * @param {String} detailNote // 상세설명
  * @param {String} market
  * @param {String} price
  * @param {String} priceUnit
  * @param {String} view
  * @param {String} history
*/
const pushGalleryWorkList = async (userId,mainImage,subImage,title,engTitle,
  koArtist,
  enArtist,
  birthday,
  deathday, dateType,workType,startCreate,endCreate,material,unit,sizeX,sizeY,sizeW,edition,editionTotal,collection,detailNote,market,price,priceUnit,view,history) => {
  try {
      const postData = {
        ARTIST_NAME: koArtist,
        ARTIST_ENG_NAME: enArtist,
        BIRTHDAY: birthday,
        DEATH_DAY: deathday,
          ARTSYNAPSE_USER_ID: userId,
          COLLECTION: collection,
          DATE_TYPE: dateType,
          DETAIL_NOTE: detailNote,
          EDITION: edition,
          EDITION_TOTAL: editionTotal,
          END_CREATE: endCreate,
          ENG_TITLE: engTitle,
          // EXHIBIT_HISTORY: history.length === 0 ? '[]' : history,
          // EXHIBIT_HISTORY: JSON.stringify(history),
          MAIN_IMAGE: mainImage,
          MARKET: market,
          MATERIAL: material,
          PRICE: price,
          PRICE_UNIT: priceUnit,
          SIZE_X: sizeX,
          SIZE_Y: sizeY,
          SIZE_W: sizeW,
          START_CREATE: startCreate,
          SUB_IMAGE: subImage,
          TITLE: title,
          UNIT: unit,
          VIEW: view,
          WORK_TYPE_PK: workType,
      }

    let formData = new FormData();
    Object.entries(postData).forEach(item => formData.append(item[0], item[1]));
    formData.append("EXHIBIT_HISTORY", JSON.stringify(history)); 

    const res = await client.post(`/api/admin/artsynapse/work/agency`, formData, {headers : {"Content-Type": "multipart/form-data"}});
    return res.data;

  } catch (err) {
    // console.log('<POST> auth.setInfo')
    // console.log(err)
  }
}

const pushData = {
  getArtistList, pushArtistList, pushWorkList,
  pushGalleryList, pushGalleryWorkList
}

export default pushData