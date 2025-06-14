export const makeBase64 = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
});

/**
 * 
 * @param {File} file 
 * @returns {Promise<string>} base64 payload
 */
export const toBase64 = async file => {
    if(!file) return '';
    
    try {
        return await makeBase64(file)
    } catch(err) {
        console.error('Failed to make base64', err);
        return ''
    }
};