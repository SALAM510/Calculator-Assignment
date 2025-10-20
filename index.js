var result = document.getElementById("result");
function addinput(b){
    result.value += b;
}

function evalVal(){
    result.value = eval(result.value);
}

function clearAll(){
    result.value = "";
}

function del(){
    result.value = result.value.slice(0, -1);
}