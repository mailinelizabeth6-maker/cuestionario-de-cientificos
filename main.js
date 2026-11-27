let boton = document.getElementById("enviar");
boton.addEventListener("click",()=>{
    console.log("funciona")
    let conta =0;
let r1 = document.getElementById("Albert2").checked;
let r2 = document.getElementById("Alexander7").checked;
let r3 = document.getElementById("Charles10").checked;
let r4 =document.getElementById("Isaac13").checked;
let r5 =document.getElementById("Marie19").checked;
let r6 =document.getElementById("Nikola22").checked;
let r7 =document.getElementById("Antonie26").checked;
let r8 =document.getElementById("Gregor30").checked;
let r9 =document.getElementById("Galileo35").checked;
let r10 =document.getElementById("Stephen38").checked;
let r11 =document.getElementById("Nicolas42").checked;
let r12 =document.getElementById("Edward46").checked;

let ri1 = document.getElementById("Isaac1").checked;

let ri3 = document.getElementById("Nikola3").checked;

let ri4 = document.getElementById("Charles4").checked;

let ri5 = document.getElementById("Louis5").checked;

let ri6 = document.getElementById("Gregor6").checked;

let ri8 = document.getElementById("Marie8").checked;

let ri9 = document.getElementById("Galileo9").checked;

let ri11 = document.getElementById("Albert11").checked;

let ri12 = document.getElementById("Johannes12").checked;

let ri13 = document.getElementById("Nikola14").checked;

let ri14 = document.getElementById("Stephen15").checked;

let ri15 = document.getElementById("Michael16").checked;

let ri16 = document.getElementById("Rosalind17").checked;

let ri17 = document.getElementById("Ada18").checked;

let ri19 = document.getElementById("Jane20").checked;

let ri20 = document.getElementById("Thomas21").checked;

let ri21 = document.getElementById("Alexander23").checked;

let ri22 = document.getElementById("James24").checked;

let ri23 = document.getElementById("Robert25").checked;

let ri25 = document.getElementById("Louis27").checked;

let ri26 = document.getElementById("Gregor28").checked;

let ri27 = document.getElementById("Louis29").checked;

let ri29 = document.getElementById("Charles31").checked;
let ri30 = document.getElementById("Galileo32").checked;
let ri31 = document.getElementById("Johannes33").checked;
let ri32 = document.getElementById("Nicolas34").checked;
let ri34 = document.getElementById("Isaac36").checked;
let ri35 = document.getElementById("Carl37").checked;
let ri37 = document.getElementById("Edwin39").checked;
let ri38 = document.getElementById("Niels40").checked;
let ri39 = document.getElementById("Galileo41").checked;
let ri40 = document.getElementById("Johannes43").checked;
let ri41 = document.getElementById("tycho44").checked;
let ri42 = document.getElementById("Louis45").checked;
let ri44 = document.getElementById("Alexander47").checked;
let ri45 = document.getElementById("Robert48").checked;

    if(r1 == true)
    {
        conta++;
    }
    if(r2 == true)
    {
        conta++;
    }
    if(r3 == true)
    {
        conta++;
    }
   if(r4 == true)
    {
        conta++;
    }
    if(r5 == true)
    {
        conta++;
    }
    if(r6 == true)
    {
        conta++;
    }
    if(r7 == true)
    {
        conta++;
    }
    if(r8 == true)
    {
        conta++;
    }
    if(r9 == true)
    {
        conta++;
    }
    if(r10 == true)
    {
        conta++;
    }
    if(r11 == true)
    {
        conta++;
    }if(r12== true)
    {
        conta++;
    }
    console.log(conta);
    let incorrectas = 12 - conta;
    localStorage.setItem("correctas", conta);
    localStorage.setItem("incorrectas", incorrectas);

    localStorage.setItem("ri1",ri1);
    
    localStorage.setItem("ri3",ri3);
   
    localStorage.setItem("ri4",ri4);
     
    localStorage.setItem("ri5",ri5);
    
    localStorage.setItem("ri6",ri6);
    
    localStorage.setItem("ri8",ri8);
    
    localStorage.setItem("ri9",ri9);
    
    localStorage.setItem("ri11",ri11);
    
    localStorage.setItem("ri12",ri12);
    
    localStorage.setItem("ri13",ri13);
    
    localStorage.setItem("ri14",ri14);
    
    localStorage.setItem("ri15",ri15);
     
    localStorage.setItem("ri16",ri16);
   
    localStorage.setItem("ri17",ri17);
    
    localStorage.setItem("ri19",ri19);
    
    localStorage.setItem("ri20",ri20);
    
    localStorage.setItem("ri21",ri21);
    
    localStorage.setItem("ri22",ri22);
    
    localStorage.setItem("ri23",ri23);
    
    localStorage.setItem("ri25",ri25);
    
    localStorage.setItem("ri26",ri26);
    
    localStorage.setItem("ri27",ri27);
    
    localStorage.setItem("ri29",ri29);
    
    localStorage.setItem("ri30",ri30);
    
    localStorage.setItem("ri31",ri31);
    
    localStorage.setItem("ri32",ri32);
    
    localStorage.setItem("ri34",ri34);
    
    localStorage.setItem("ri35",ri35);
    
    localStorage.setItem("ri37",ri37);
    
    localStorage.setItem("ri38",ri38);
    
    localStorage.setItem("ri39",ri39);
    
    localStorage.setItem("ri40",ri40);
    
    localStorage.setItem("ri41",ri41);
    
    localStorage.setItem("ri42",ri42);
    
    localStorage.setItem("ri44",ri44);
    
    localStorage.setItem("ri45",ri45);
    
    window.location.href = "resultados.html";    
})