// let dizi=["Muz","Armut","Şeftali"];
// console.log(dizi);
// console.log(typeof dizi);

// let personel_fey={ad:"Feyza", soyad:"Balta", dogumTarihi:2005, dogumYeri:"kartal"};
// console.log(typeof personel_fey);

// dizi[0];
// personel_fey["dogumTarihi"];

//  let dizi2=new Array(10);

//  dizi2[0]="Ahmet";
//  personel_fey["soyad"]="Kelleci";

// let sayilar=[1,2,3,465,76,8,9,0,23];

// sayilar.push(1033);
// sayilar.pop();
// console.log(sayilar);
// sayilar.unshift("Feyza");
// console.log(sayilar);
// sayilar.shift("Feyza");
// console.log(sayilar);

// sayilar.sort();
// console.log(sayilar);
// let dizi=["Muz","Armut","Şeftali"];
// dizi.sort();
// console.log(dizi);




// function ekranaAdimiYaz(){
//     alert("Benim adım feyza!");
// }
// let kullaniciAdi;
// kullaniciAdi="Ahmet";

// function bugun(){
//     switch(new Date().getDay()){
//         case 0 :
//         console.log("Pazar");
//         break;
//         case 1 :
//         console.log("Pazartesi");
//         break;    
//         case 2 :   
//         console.log("Salı");       
//         break;
//         case 3 :
//         console.log("Çarşamba");
//         break;
//         case 4:
//         console.log("Perşembe");
//         break;
//         case 5 :
//         console.log("Cuma");
//         break;
//         case 6:
//         console.log("Cumartesi");
//         break;
// }
// }
//   bugun();




// let sayi=6;
// function karesiniAl(sayi,bolen){
//     return sayi/bolen;

// }

// // karesiniAl(52,4);
// console.log(karesiniAl(25,5)**6);

// let sehir="Washington"
// function toCelcius(fahrenheit){
//     return (fahrenheit-32)*5/9;
// }
// let text=`Hava sıcaklığının ${sehir}'daki bugünki değeri ${Math.round(toCelcius(101))}'dir.`;
// alert(text);


//1.yöntem callback fonksiyonları
let sayilar=[1,32,435,6,87,9];
function karesi(sayi){
console.log(sayi*sayi);
}
sayilar.forEach(karesi);
console.log("");
//2.yöntem anonmymous(isimsiz) fonksiyonlar
sayilar.forEach(function(sayi) {
    console.log(sayi*sayi);
})
//3.yöntem arrow fonksiyonları
console.log("");
sayilar.forEach(x=> console.log(x*x));