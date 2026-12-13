/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function (s) {
    let result = [...s];
    for (let i = 0; i < result.length; i++) {
        if (i % 2 === 1) {
            let charCode = result[i - 1].charCodeAt(0) + Number(result[i]);
            result[i] = String.fromCharCode(charCode)
        }
    }
    return result.join("")
};