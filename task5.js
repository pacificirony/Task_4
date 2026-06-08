function numCounter(...params){
    let count = 0;
    for(const param of params){
        if(typeof param === "number" && !isNaN(param)){
            count++;
        }
    }
    return count;
}

alert(numCounter(true, 2, false, "falkjf", "100", NaN))