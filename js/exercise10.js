function square() {
    function multiply(num) {
        return num*num;
    }
    return multiply;
}

function squareNum() {
    let input = document.getElementById("numberInput").value;

    let closureSquare = square();
    let result = closureSquare(input);

    document.getElementById("output").textContent = `Square of ${input} is ${result}`;
}
