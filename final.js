// Problem - 1

function totalFine( fare ) {
  if (typeof fare === 'number' && fare > 0) {
    let totalFine = fare + (fare * 20 / 100) + 30;
    return totalFine;
  }else{
    return 'Invalid';
  }
}





// Problem - 2

function  onlyCharacter( str ) {
  if (typeof str === 'string') {
    let result = str.replaceAll(' ', '').toUpperCase();
    return result;
  }else{
    return 'Invalid';
  }
}





// Problem - 3

function  bestTeam( player1, player2 ) {

  if(typeof player1 === 'object' && typeof player2 === 'object' && player1 !== null && player2 !== null && !Array.isArray(player1) && !Array.isArray(player2)){

    let player1Fare = player1.foul + player1.cardR + player1.cardY;
    let player2Fare = player2.foul + player2.cardR + player2.cardY;

    if (player1Fare < player2Fare) {
      return player1.name;
    }else if (player1Fare > player2Fare) {
      return player2.name;
    }else{
      return 'Tie';
    }

  }else{
    return 'Invalid';
  }

}





// Problem - 4

function  isSame(arr1 , arr2 ) {

  if (Array.isArray(arr1) && Array.isArray(arr2)) {
    
    if (arr1.length === arr2.length) {

      for(let i = 0; i < arr1.length; i++){

        if(arr1[i] !== arr2[i]){
          return false;
        }

      }

      return true;

    }else{
      return false;
    }

  }else{
    return 'Invalid';
  }

}





// Problem - 5

function  resultReport( marks ) {

  if (Array.isArray(marks)) {

    let finalScore = 0;
    let pass = 0;
    let fail = 0;

    if (marks.length > 0) {

      let totalScore = 0;
      
      for (const mark of marks) {
        totalScore += mark;
        
        if (mark >= 40) {
          pass++;
        }else{
          fail++;
        }
      }

      finalScore = Math.round(totalScore / marks.length);

    }

    let result = {
      finalScore: finalScore,
      pass: pass,
      fail: fail
    }

    return result;

  }else{
    return 'Invalid';
  }

}