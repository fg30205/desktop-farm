let money = 0;
let incomePerSecond = 0;

// DOM 元素
const moneyEl = document.getElementById('money');
const incomeEl = document.getElementById('income');
const harvestBtn = document.getElementById('harvest-btn');
const buyFarmBtn = document.getElementById('buy-farm-btn');
const buyAutoBtn = document.getElementById('buy-auto-btn');

const COSTS = {
    farm: 50,
    auto: 200
};

// 更新畫面與按鈕狀態
function updateDisplay() {
    moneyEl.innerText = money;
    incomeEl.innerText = incomePerSecond;

    buyFarmBtn.disabled = money < COSTS.farm;
    buyAutoBtn.disabled = money < COSTS.auto;
}

// 點擊收成 (主動收入)
harvestBtn.addEventListener('click', () => {
    money += 10;
    updateDisplay();
});

// 購買農舍
buyFarmBtn.addEventListener('click', () => {
    if (money >= COSTS.farm) {
        money -= COSTS.farm;
        incomePerSecond += 1; // 每秒賺 1 元

        // 費用遞增機制 (可選)
        COSTS.farm = Math.floor(COSTS.farm * 1.5);
        buyFarmBtn.innerText = `🏠 買農舍 ($${COSTS.farm})`;

        updateDisplay();
    }
});

// 購買自動收穫機
buyAutoBtn.addEventListener('click', () => {
    if (money >= COSTS.auto) {
        money -= COSTS.auto;
        incomePerSecond += 5; // 每秒賺 5 元

        COSTS.auto = Math.floor(COSTS.auto * 1.5);
        buyAutoBtn.innerText = `🤖 自動收穫機 ($${COSTS.auto})`;

        updateDisplay();
    }
});

// 被動收入循環 (每秒執行)
setInterval(() => {
    if (incomePerSecond > 0) {
        money += incomePerSecond;
        updateDisplay();
    }
}, 1000);

// 初始化
updateDisplay();
