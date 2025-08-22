// // let month=["jan", "jul", "mar", "aug"];
// // console.log(month);

// // let arr=[1,2,3,4];
// // let stud={
// //     name: "aditysa",
    
// // }
// // function add(n) {
// //     let sum=0;
// //     for(i=0; i<=n; i++){
// //         sum=sum+i;
// //     }
// //       return (sum);
// // }
// let sum=0;
// function add(n) {
//     if(n>=0){
//         sum=sum+n;
//         add(n-1);
//     }
//     return (sum);
// }
// let s= add(6);
// console.log(s);
// const sum1 = function(a, b) {
//     return a+b;
// };
// console.log(sum1(1, 2));
// let num=[1,2,3,4];
// let newArr = num.map((el)=> {
//     return el*2;
// })
let arr=[1,2,3,4,5,6,7,8,9];
max=-1;
let s=arr.reduce((max, ele)=>{
   return max>ele? max: ele;
})
console.log(s);