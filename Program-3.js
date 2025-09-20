// odd series number
function oddSeriesNumber(x) {
    let result = [];
    for(let i= 1; i<=x; i+=2){
        result.push(i)
    }
    return result;
}

// solution
console.log(oddSeriesNumber(2));