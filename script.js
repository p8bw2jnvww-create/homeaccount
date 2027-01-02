(function () {
  "use strict";

  const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

  const clockTimeEl = document.getElementById("clock-time");
  const clockDateEl = document.getElementById("clock-date");
  const closeBtnEl = document.getElementById("btn-close");
  const entryBtnEl = document.querySelector('[data-action="entry"]');
  const codesBtnEl = document.querySelector('[data-action="codes"]');

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function updateClock() {
    const now = new Date();
    const hours = pad(now.getHours());
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());

    const year = now.getFullYear();
    const month = pad(now.getMonth() + 1);
    const day = pad(now.getDate());
    const weekday = WEEKDAYS[now.getDay()];

    if (clockTimeEl) {
      clockTimeEl.textContent = `${hours}:${minutes}:${seconds}`;
    }
    if (clockDateEl) {
      clockDateEl.textContent = `${year}/${month}/${day} 星期${weekday}`;
    }
  }

  // 初始化並每秒更新時鐘
  updateClock();
  setInterval(updateClock, 1000);

  // 明細輸入按鈕：開啟新分頁
  if (entryBtnEl) {
    entryBtnEl.addEventListener("click", function () {
      window.open("list_input.html", "_blank");
    });
  }

  // 代碼維護按鈕：開啟新分頁
  if (codesBtnEl) {
    codesBtnEl.addEventListener("click", function () {
      window.open("code_mod.html", "_blank");
    });
  }

  // 關閉畫面按鈕
  if (closeBtnEl) {
    closeBtnEl.addEventListener("click", function () {
      window.close();
    });
  }
})();
