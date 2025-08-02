let Upoints = 0;
let Rpoints = 0;
let obj = {
    r: 1,
    p: 2,
    s: 3
};
let cnt=0;

function solve(choice) {
    let box1 = document.querySelector(".point");
    let User = obj[choice];
    let min = 1;
    let max = 3;
    let Random = Math.floor(Math.random() * (max - min + 1)) + min;
    let S=document.getElementById("s");
    S.innerHTML+=`<p>${cnt}</p>`
    cnt++;
    let U=document.getElementById("u");
    if(User==1){
        U.innerHTML+=`<p>Rock</p>`
    }
    else if (User==2){
        U.innerHTML+=`<p>Paper</p>`
    }
    else{
        U.innerHTML+=` <p>Scissor</p>`
    }

    let C=document.getElementById("c");
    if(Random==1){
        C.innerHTML+=`<p>Rock</p>`
    }
    else if (Random==2){
        C.innerHTML+=`<p>Paper</p>`
    }
    else{
        C.innerHTML+=` <p>Scissor</p>`
    }
    let W=document.getElementById("w");
    if (User == Random) {

        box1.innerHTML = `
    <p>Match draw!</p>`
      W.innerHTML+=`<p>draw</p>`
    }
    else if ((User == 1 && Random == 3) || (User == 2 && Random == 1) || (User == 3 && Random == 2)) {
        Upoints++;
        box1.innerHTML = `
    <p>You win this round!</p>`
      W.innerHTML+=`<p>You</p>`
    }
    else {
        Rpoints++;
        box1.innerHTML = `
    <p>Compter win this round!</p>`
      W.innerHTML+=`<p>Computer</p>`
    }



    let box2 = document.querySelector(".Upoint");
    box2.innerHTML = `
    <p> ${Upoints} </p>
    `
    let box3 = document.querySelector(".Rpoint");
    box3.innerHTML = ` <p> ${Rpoints} </p>`



    let d = document.getElementsByClassName("opt")[Random - 1];
    let originalColor = d.style.backgroundColor;
    d.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
    d.style.backdropFilter = "blur(10px)";

    setTimeout(() => {
        d.style.backgroundColor = originalColor;
    }, 300);




}

// function points() {
//     let box1 = document.querySelector(".point");
//     if (Upoints == Rpoints) {
//         box1.innerHTML = `
//     <p>Match draw</p>`
//     }
//     else if (Upoints > Rpoints) {
//         box1.innerHTML = `
//     <p>You win overall!</p>`
//     }
//     else {
//         box1.innerHTML = `
//     <p>Computer win overall!</p>`
//     }
// }
