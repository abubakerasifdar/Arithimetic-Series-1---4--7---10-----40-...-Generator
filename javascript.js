// 35 line of code 10 is logical and other is the general code 
document.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        myFunction();
    }
})
function myFunction() {
    let input = Number(document.getElementById('input').value);
    let result = "";
    let count = 1;
    let Series = ''
    let i = 0
    do {
        count = count + 3;
        Series += count + ","
        console.log("1," + Series);
        i++
    } while (count < input)
    let finalSeries = "1," + Series;
    let array = finalSeries.split(',')
    let len = array.length;
    for (k = 0; k < len - 1; k++) {
        if(k%2==0){
                   result += array[k] + "<br>"; 
        }
        else{
            result += "-" + array[k] + "<br>";
      }
            console.log(array[k]);
            console.log(result);
     }

    result = `Your Entered ${input} & Your Arithimetic Series is following: <br> ${result}`;
    document.getElementById('output').style.display = "flex";
    document.getElementById('output').innerHTML = result;
}