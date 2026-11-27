function calculateTax(amount){
    let taxAmount = amount*0.1;
    return taxAmount;
}

function convertToUpperCase(text){
    let result = text.toUpperCase();
    return result;
}
function findMaximum(num1, num2){
    let maxNum = Math.max(num1,num2);
    return maxNum;
}
function isPalindrome(word) {
  let normalized = word.toLowerCase();
  let reversedWord = normalized.split("").reverse().join("");
  return normalized === reversedWord;
}

function calculateDiscountedPrice(originalPrice,discountPercentage){
    let discount= originalPrice*(discountPercentage/100);
    let sellingPrice= originalPrice-discount;
    return sellingPrice
}



// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };