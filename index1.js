const flun=(a)=> a!==0?a*flun(a-1):1;

console.log(flun(5));