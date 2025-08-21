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

console.log(resultReport(['hj']));