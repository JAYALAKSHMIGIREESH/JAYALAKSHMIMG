// odd series-count
function oddSeriesCount(x) {
    let result = [];
    for (let i=0 ;  i<x; i++) {
        result.push(2*i+1)
    }
    return result
}

// solution
console.log(oddSeriesCount(4));
