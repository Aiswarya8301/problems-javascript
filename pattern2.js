// 15 14 13 12
// 11 10 9
// 8 7
// 6
let number = 15;
for (let row = 4; row >= 1; row--) {
  let rowStr = "";

  for (let col = 1; col <= row; col++) {
    rowStr += number + " ";
    number--;
  }
  console.log(rowStr);
}
