function headWrtr(quantity){
    for(let i = 1; i<=quantity; i++){
        document.writeln(`<h2>Header ${i}</h2>`);
    }
}

let qty = +prompt("Введите количество элементов");
headWrtr(qty);