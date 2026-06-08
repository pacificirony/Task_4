function sign(number){
    if(number > 0){
        return 1;
    } 
    else if (number < 0){
        return -1;
    }
    else {
        return 0;
    }
}

let input = +prompt("Введите число");
alert(sign(input));