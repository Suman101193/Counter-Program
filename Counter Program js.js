const incrementButton = document.getElementById("increment-button");
const decrementButton= document.getElementById("decrement-button"); 
const resetButton= document.getElementById("reset-button");
const counting = document.getElementById("counter-result-space");
let count=0;

incrementButton.onclick=function increment() {
    count++;
    counting.innerText = count;
}

decrementButton.onclick =function decrement() {
    count--;
    if(count<0){
        count=0;
    }
    counting.innerText = count;
}

resetButton.onclick =function reset() {
    count=0;
    counting.innerText = count;
}