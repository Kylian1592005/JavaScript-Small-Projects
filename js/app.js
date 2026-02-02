const first = document.getElementById("first");
const second = document.getElementById("second");
const result = document.getElementById("result");

function calculate(operator) {
    switch(operator) {
        case '+': add(); break;
    }
}

function add() {
    result.value = Number(first.value) + Number(second.value);
}
