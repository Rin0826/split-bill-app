function calculate() {
    // 入力値の取得（空欄の場合は0として扱う）
    const food = parseFloat(document.getElementById('food').value) || 0;
    const dailyGoods = parseFloat(document.getElementById('daily-goods').value) || 0;
    const utility = parseFloat(document.getElementById('utility').value) || 0;
    const monthDays = parseFloat(document.getElementById('month-days').value) || 1; // 0割防止のため最低1
    const visitDays = parseFloat(document.getElementById('visit-days').value) || 0;
    
    // 立て替えた人を取得
    const payerElements = document.getElementsByName('payer');
    let payer = 'girlfriend';
    for (let i = 0; i < payerElements.length; i++) {
        if (payerElements[i].checked) {
            payer = payerElements[i].value;
            break;
        }
    }

    // 計算ロジック
    const totalExpenses = food + dailyGoods + utility;
    const costPerDay = totalExpenses / monthDays;
    const targetAmount = (costPerDay / 2) * visitDays;

    // 小数点以下を四捨五入
    const finalAmount = Math.round(targetAmount);

    // 結果の表示
    const resultBox = document.getElementById('result-box');
    const resultText = document.getElementById('result-text');
    const resultAmount = document.getElementById('result-amount');

    if (payer === 'girlfriend') {
        resultText.innerHTML = "私 <span style='font-size:1.5rem;'>→</span> 彼女";
    } else {
        resultText.innerHTML = "彼女 <span style='font-size:1.5rem;'>→</span> 私";
    }
    
    // カンマ区切りで表示
    resultAmount.textContent = finalAmount.toLocaleString() + " 円";
    resultBox.style.display = "block";
}