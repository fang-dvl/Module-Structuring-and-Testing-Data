function getOrdinalNumber(num) {
    if (String(num).slice(-1)==="1" && String(num).slice(-2)!=="11") return `${num}st`;
    if (String(num).slice(-1)==="2" && String(num).slice(-2)!=="12") return `${num}nd`; 
    if (String(num).slice(-1)==="3") return `${num}rd`;
    else return `${num}th`;
}

module.exports = getOrdinalNumber;