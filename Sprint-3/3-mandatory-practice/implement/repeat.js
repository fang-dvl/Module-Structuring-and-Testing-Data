function repeat(str,count) {
    if (count>1) return str.repeat(count);
    if (count===1) return str;
    if (count===0) return "";
    if (count<0) return "Negative counts are not valid";
}

module.exports = repeat;