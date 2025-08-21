// Problem - 2

function  onlyCharacter( str ) {
  if (typeof str === 'string') {
    let result = str.replaceAll(' ', '').toUpperCase();
    return result;
  }else{
    return 'Invalid';
  }
}

let str = " ha ck m e 1 @ru.c  n  ";

console.log(onlyCharacter(str));