// let number = 3;

// switch (number) {
//     case 1:
//         console.log("Girilen Sayı 1");
//         break;
//     case 2:
//         console.log("Girilen Sayı 2");
//         break;
//     case 3:
//         console.log("Girilen Sayı 3");
//         break;
//     case 4:
//         console.log("Girilen Sayı 4");
//         break;
//     default:
//         console.log("Girilen Sayı 4 Dışında");
// }

// let day = new Date().getDay();
// console.log(day);

// let day = 4;
// switch (day) {
//     case 0:
//         console.log("pazar");
//         break;
//     case 1:
//         console.log("pazartesi");
//         break;
//     case 2:
//         console.log("salı");
//         break;
//     case 3:
//         console.log("çarşamba");
//         break;
//     case 4:
//         console.log("perşembe");
//         break;
//     case 5:
//         console.log("cuma");
//         break;
//     case 6:
//         console.log("cumartesi");
//         break;
// }

  


// let dizi = [12, 343, 5, 67, 8, 9, 0, 123];
// console.log(dizi[3]);

// let dizi1 = new Array(10);
// dizi1[3] = "Ahmet";
// console.log(dizi1);


// for (let i = 0; i < dizi1.length; i++) {
//     console.log(dizi1[i]);
// }

// for (let i = 1; i <= 10; i++) {
//     for (let j = 1; j <= 10; j++) {
//         console.log(i * j);
//     }
//  console.log("");
 // }

 let i = 0;

// while(i<=10){
//     console.log("while döngüsü çalıştı");
//     i++;
// }

do {
    console.log("do-while çalıştı");
    i++;
} while(i <= 10)


let dgs = "34270817518";
console.log(typeof(dgs));

let dgs2 = Number(dgs);
console.log(typeof(dgs2));

let dgs3 = String(dgs2);
console.log(typeof(dgs3));

let dgs4 = dgs2.toString();
console.log(typeof(dgs4));

let x, y, z1, z2;
x = 10;
y = 20;
z1 = x + y;
console.log(z1);

z2 = x.toString() + y.toString();
console.log(z2);

let dgs5 = Number(true);
console.log(dgs5);

let dgs6 = 0;
let dgs7 = Boolean(dgs6);
console.log(dgs7);