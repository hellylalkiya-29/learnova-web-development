document.getElementById('convertBtn').addEventListener('click', function() {
    const inputVal = document.getElementById('degreeInput').value.trim();
    const currentUnit = document.getElementById('unitSelect').value;
    const errorMsg = document.getElementById('error-msg');
    const resultText = document.getElementById('resultText');

    if (inputVal === '' || isNaN(inputVal)) {
        errorMsg.classList.remove('error-hidden');
        resultText.innerText = "Execution halted due to bad input.";
        return;
    }
    
    errorMsg.classList.add('error-hidden');
    const temp = parseFloat(inputVal);
    let c, f, k;

    if (currentUnit === 'C') {
        c = temp;
        f = (c * 9/5) + 32;
        k = c + 273.15;
    } else if (currentUnit === 'F') {
        f = temp;
        c = (f - 32) * 5/9;
        k = c + 273.15;
    } else if (currentUnit === 'K') {
        k = temp;
        c = k - 273.15;
        f = (c * 9/5) + 32;
    }

    resultText.innerHTML = `
        <strong>${c.toFixed(2)} °C</strong><br>
        <strong>${f.toFixed(2)} °F</strong><br>
        <strong>${k.toFixed(2)} K</strong>
    `;
});
