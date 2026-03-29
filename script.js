// This function runs when you click a button
function calc(operation) {
    // 1. Get the values from the boxes
    const val1 = parseFloat(document.getElementById('n1').value);
    const val2 = parseFloat(document.getElementById('n2').value);
    const resultElement = document.getElementById('answer');

    // 2. Check if the user typed numbers
    if (isNaN(val1) || isNaN(val2)) {
        alert("Please enter numbers in both boxes!");
        return;
    }

    // 3. Do the math
    let total = 0;
    if (operation === 'add') {
        total = val1 + val2;
    } else if (operation === 'sub') {
        total = val1 - val2;
    }

    // 4. Show the result
    resultElement.innerText = total;
    console.log("Calculation successful: " + total);
}