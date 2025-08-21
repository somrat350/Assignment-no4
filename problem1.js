// Problem - 1

function totalFine( fare ) {
  if (typeof fare === 'number' && fare > 0) {
    let totalFine = fare + (fare * 20 / 100) + 30;
    return totalFine;
  }else{
    return 'Invalid';
  }
}

let fare = 552;
console.log(totalFine(fare));