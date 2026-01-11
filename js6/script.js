// let element;
// // element=document.createTextNode("Bu oluşturulmuş bir metindir.");
// // document.body.appendChild(element);

// element=document.createElement("div");
// element.innerText="Bu bir div yapısıdır."
// element.id="divId";
// element.className="divClass";
// document.body.appendChild(element);

// let element2;
// element2=document.createElement("p");
// element2.innerText="Bu bir paragraftır."
// document.body.appendChild(element2);
// document.querySelector("#divId").appendChild(element2);
// element.appendChild(element2);

// let elementUl;

// elementUl=document.createElement("ul");
// document.body.appendChild(elementUl);
// let elementLi1;
// elementLi1=document.createElement("li");
// elementLi1.innerText="Birinci liste elemanı";
// elementUl.appendChild(elementLi1);
// let elementLi2;
// elementLi2=document.createElement("li");
// elementLi2.innerText="İkinci liste elemanı";
// elementUl.appendChild(elementLi2);
// let elementLi3
// elementLi3=document.createElement("li");
// elementLi3.innerText="Üçüncü liste elemanı";
// elementUl.appendChild(elementLi3);

// elementUl.insertBefore(elementLi3,elementLi2);

// // elementUl.remove();
// // elementLi1.remove();
// let element=document.querySelectorAll("li");
// console.log(element);

// for(let i=0; i<element.length; i++){
//     element[i].remove();
// }


let element=document.querySelector(".divClass");
element.removeAttribute("class");
element.className="divClass2";


function butonaBas(){
    alert("Butona basıldı 2")
}

let butonElement;
butonElement=document.querySelector("#btnId");
butonElement.addEventListener("click",butonaBas);