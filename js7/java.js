// function butonabas(){
//     alert("butona basıldı 2");
// }

// let element;
// element=document.querySelector("#btn");
// // element.addEventListener("click",
// // function(){
// //     alert("butona basıldı 3");
// // })
// element.addEventListener("click", butonabas);


// let element;
// element=document.querySelector("#anadiv");
// element.addEventListener("click",fonksiyon);

// function fonksiyon(e){
//     console.log(e.type, e.srcElement.id);
// }
// let element;
// element=document.querySelector("#anadiv");
// element.addEventListener("mousedown",fonksiyon);
// element.addEventListener("mouseup",fonksiyon);

// function fonksiyon(e){
//     console.log(e.type, e.srcElement.id);
// }
// let element;
// element=document.querySelector("#anadiv");
// element.addEventListener("mouseenter",fonksiyon);
// element.addEventListener("mouseleave",fonksiyon);

// function fonksiyon(e){
//     console.log(e.type, e.srcElement.id);
// }
// let element;
// element=document.querySelector("#anadiv");
// element.addEventListener("mousemove",fonksiyon);
// element.addEventListener("mouseout",fonksiyon);

// function fonksiyon(e){
//     console.log(e.type, e.srcElement.id);
// }

let element;
element=document.querySelector("#inptext")
// element.addEventListener("keydown",fonksiyon)
// element.addEventListener("keyup",fonksiyon)
function fonksiyon(e){
   console.log(e.type, e.target.value);
}