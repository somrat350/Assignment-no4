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

let arr1 = [2 , 5 , 6] ;
let arr2 = 256;

console.log(isSame(arr1,arr2));
