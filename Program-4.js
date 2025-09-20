// count multiples
function multiples(arr) {
let counts = {}  
for (let i =1 ; i<=9; i++){
    counts[i]=arr.filter(num => num%i === 0).length;
}
return counts;
}

// solution
let input = [1,2,8,9,12,46,76,82,15,20,30];
console.log(multiples(input));
