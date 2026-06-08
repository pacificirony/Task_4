function stringFrom(...params){
    let result = "";
    for(const param of params){
        result += String(param) + " ";
    }
    return result.trim();
}

let w1 = prompt("Введите 1/3 часть");
let w2 = prompt("Введите 2/3 часть");
let w3 = prompt("Введите 3/3 часть");

alert(stringFrom(w1,w2,w3));
