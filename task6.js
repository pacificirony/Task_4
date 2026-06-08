function numCounter(...params){
    let count = 0;
    let sum = 0;
    for(const param of params){
        if(typeof param === "number" && !isNaN(param)){
            sum+=param;
            count++;
        }
    }
    if (count == 0){
        return "В данном наборе отсутствуют числа"
    }
    return sum/count;
}

alert(numCounter(true, false, "falkjf", "100", NaN))