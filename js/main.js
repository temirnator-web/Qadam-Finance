// Qadam Finance — маленький скрипт для двух кнопок.
// Он подключён только на двух страницах:
// на «Сбережениях» (калькулятор) и на главной (мини-тест).

// ===== 1. Калькулятор цели на странице «Сбережения» =====

// Находим кнопку по её id.
let calcBtn = document.getElementById("calcBtn");

// Если кнопки на этой странице нет, блок пропускается.
if (calcBtn) {
  // addEventListener — «слушай нажатие». Когда нажмут кнопку,
  // выполнится функция внутри фигурных скобок.
  calcBtn.addEventListener("click", function () {
    // Берём текст, который человек написал в три поля.
    let goal = document.getElementById("goal").value;
    let price = document.getElementById("price").value;
    let month = document.getElementById("month").value;

    // В полях пишут с пробелами: "250 000". Убираем пробелы,
    // а Number() превращает текст в число.
    price = Number(price.replace(/\s/g, ""));
    month = Number(month.replace(/\s/g, ""));

    // Строка с результатом: находим её по id="calc".
    let out = document.getElementById("calc");

    // Проверка: поле пустое, текст не число или стоит 0.
    // Тогда просим ввести числа и выходим из функции (return).
    if (!price || !month || price <= 0 || month <= 0) {
      out.textContent = "Введите стоимость и сумму в месяц числами, например 250 000 и 25 000.";
      return;
    }

    // Срок = стоимость делим на сумму в месяц.
    // Math.ceil округляет вверх: 250 000 / 25 000 = 10 месяцев.
    let months = Math.ceil(price / month);

    // Если название цели не написали, пишем просто «Цель».
    if (goal === "") {
      goal = "Цель";
    }

    // Записываем ответ в строку результата.
    out.textContent = "Результат: «" + goal + "» — " + months + " мес. (" + price + " ₸ ÷ " + month + " ₸ в месяц).";
  });
}

// ===== 2. Кнопка «Начать тест» на главной странице =====

let quizBtn = document.getElementById("quizBtn");

if (quizBtn) {
  quizBtn.addEventListener("click", function () {
    // Показываем вопросы: hidden = false значит «показать».
    // Кнопку прячем: hidden = true значит «спрятать».
    document.getElementById("quizList").hidden = false;
    quizBtn.hidden = true;
  });
}
