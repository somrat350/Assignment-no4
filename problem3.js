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

let player1 = [];
let player2 = [];

console.log(bestTeam(player1,player2));