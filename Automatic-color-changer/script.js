const randomColor = function(){
    let color = "#";
    const code = "0123456789ABCDEF";
    for(let i=0; i<6; i++){
        color += code[Math.floor(Math.random() * 16)];
    }
    return color;
}

let startChanging;
const startChangingColor = function(){

    const changeColor = function(){
        document.body.style.backgroundColor = randomColor();
    }
    if(!startChanging){
        startChanging = setInterval(changeColor, 500);
    }
    
}
const stopChangingColor = function(){
    clearInterval(startChanging);
    startChanging = null;
}

document.querySelector('#start').addEventListener('click', startChangingColor);
document.querySelector('#stop').addEventListener('click', stopChangingColor);
