(function(){
  const exprEl = document.getElementById('expr');
  const resultEl = document.getElementById('result');

  let current = "0";      // valor sendo digitado
  let previous = null;    // valor anterior armazenado
  let operator = null;    // operador pendente
  let justEvaluated = false;

  const opSymbol = { '+':'+', '-':'−', '*':'×', '/':'÷' };

  function formatNumber(numStr){
    if (numStr === "Erro") return numStr;
    let n = parseFloat(numStr);
    if (!isFinite(n)) return "Erro";
    let s = n.toString();
    if (s.length > 12){
      s = n.toPrecision(10).replace(/\.?0+$/,'').replace(/\.?0+e/, 'e');
    }
    return s.replace('.', ',');
  }

  function updateScreen(){
    resultEl.textContent = formatNumber(current);
    if (operator && previous !== null){
      exprEl.textContent = formatNumber(previous) + ' ' + opSymbol[operator];
    } else {
      exprEl.textContent = '\u00a0';
    }
  }

  function inputNumber(d){
    if (justEvaluated){
      current = "0";
      previous = null;
      operator = null;
      justEvaluated = false;
    }
    if (current === "0"){
      current = d;
    } else {
      current += d;
    }
    updateScreen();
  }

  function inputDecimal(){
    if (justEvaluated){
      current = "0";
      previous = null;
      operator = null;
      justEvaluated = false;
    }
    if (!current.includes('.')){
      current += '.';
      updateScreen();
    }
  }

  function clearAll(){
    current = "0";
    previous = null;
    operator = null;
    justEvaluated = false;
    updateScreen();
  }

  function backspace(){
    if (justEvaluated) return;
    current = current.length > 1 ? current.slice(0, -1) : "0";
    updateScreen();
  }

  function percent(){
    current = (parseFloat(current) / 100).toString();
    updateScreen();
  }

  function compute(a, b, op){
    switch(op){
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b === 0 ? NaN : a / b;
    }
  }

  function setOperator(op){
    if (operator && previous !== null && !justEvaluated){
      const res = compute(previous, parseFloat(current), operator);
      previous = res;
      current = isFinite(res) ? res.toString() : "Erro";
    } else {
      previous = parseFloat(current);
    }
    operator = op;
    justEvaluated = false;
    current = "0";
    updateScreen();
    resultEl.textContent = formatNumber(previous);
  }

  function equals(){
    if (operator === null || previous === null) return;
    const res = compute(previous, parseFloat(current), operator);
    current = isFinite(res) ? res.toString() : "Erro";
    previous = null;
    operator = null;
    justEvaluated = true;
    updateScreen();
  }

  document.querySelector('.grid').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === 'number') inputNumber(value);
    else if (action === 'decimal') inputDecimal();
    else if (action === 'clear') clearAll();
    else if (action === 'backspace') backspace();
    else if (action === 'percent') percent();
    else if (action === 'operator') setOperator(value);
    else if (action === 'equals') equals();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') inputNumber(e.key);
    else if (e.key === '.' || e.key === ',') inputDecimal();
    else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') setOperator(e.key);
    else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); equals(); }
    else if (e.key === 'Backspace') backspace();
    else if (e.key === 'Escape') clearAll();
    else if (e.key === '%') percent();
  });

  updateScreen();
})();
