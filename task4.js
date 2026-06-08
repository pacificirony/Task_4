function returnLeast(...params){
    let least = params[0];
    for(const param of params){
        if (typeof param !== 'number' || Number.isNaN(param)){
            return NaN;
        }
        if(param < least){
            least = param;
        }
    }
    return least;
}

let itm1 = +prompt("Введите 1/3 часть");
let itm2 = +prompt("Введите 2/3 часть");
let itm3 = +prompt("Введите 3/3 часть");

alert(returnLeast(itm1,itm2,itm3));