function poisson(k, lambda) {
    return Math.exp(-lambda) * Math.pow(lambda, k) / factorial(k);
}
function factorial(n) {
    if (n === 0) return 1;
    let x = 1;
    for (let i = 1; i <= n; i++) x *= i;
    return x;
}
function calculate() {
    const lamH = parseFloat(document.getElementById("lambdaHome").value);
    const lamA = parseFloat(document.getElementById("lambdaAway").value);
    const threshold = parseFloat(document.getElementById("threshold").value);

    let prob = 0;
    const maxGoals = 10;

    for (let i = 0; i <= maxGoals; i++) {
        for (let j = 0; j <= maxGoals; j++) {
            if (i + j > threshold) prob += poisson(i, lamH) * poisson(j, lamA);
        }
    }

    const res = document.getElementById("result");
    res.style.display = "block";
    res.innerHTML = `ความน่าจะเป็น Over ${threshold}: <h2>${(prob * 100).toFixed(2)}%</h2>`;
}
