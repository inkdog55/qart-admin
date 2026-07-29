const userSize = 10;
const unit = 1024 ** 2; // 1MB


export const checkSize = (size) => {
    const maxSize = userSize * unit // 5MB

    if(size > maxSize){
        alert(`${userSize}MB 이내로 등록 가능합니다.`)
        return false
    }
    return true
};
