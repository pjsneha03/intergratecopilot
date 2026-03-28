document.getElementById('calculate').addEventListener('click', () => {
    const number = document.getElementById('number').value;
    const result = number * number;
    document.getElementById('result').textContent = `The square is: ${result}`;
});
