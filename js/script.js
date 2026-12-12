/* =========================================================
   Qadam Finance — общий JavaScript.
   Один файл подключён ко всем страницам.
   Каждый блок сначала проверяет, есть ли его элемент на странице,
   поэтому код не ломается там, где элемента нет.
   ========================================================= */

/* ---- 1. Мобильное меню (шапка) ---- */
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", function () {
    mainNav.classList.toggle("open");
    const isOpen = mainNav.classList.contains("open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

/* ---- 2. Совет недели (только на главной) ----
   Текст выбирается по номеру недели, поэтому меняется сам. */
const tipText = document.querySelector("#tip-text");

if (tipText) {
  const tips = [
    "Записывай каждую трату каждый день. Так ты увидишь, куда уходят деньги.",
    "Откладывай сразу после того, как получил деньги, а не в конце месяца.",
    "Перед покупкой подожди 24 часа. Часто желание купить проходит.",
    "Сравни цену с количеством часов работы. Это помогает решить, нужно ли это тебе.",
    "Поставь цель на 3 месяца. Короткая цель мотивирует лучше, чем далёкая.",
    "Проверь подписки и отключи те, которыми не пользуешься.",
    "Оставь немного денег на непредвиденное. Даже 2 000 тг уже помогают."
  ];

  // Номер недели считаем от начала года
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const days = Math.floor((now - startOfYear) / 86400000);
  const week = Math.floor(days / 7);
  tipText.textContent = tips[week % tips.length];
}

/* ---- 3. Мини-тест на главной (только на index.html) ---- */
const quizForm = document.querySelector("#quiz-form");
const quizResult = document.querySelector("#quiz-result");

if (quizForm && quizResult) {
  quizForm.addEventListener("submit", function (event) {
    event.preventDefault(); // не отправляем форму на сервер

    let score = 0;
    let answered = 0;

    // 5 вопросов, у каждого выбран один вариант
    for (let question = 1; question <= 5; question++) {
      const checked = quizForm.querySelector('input[name="q' + question + '"]:checked');
      if (checked) {
        score += Number(checked.value);
        answered++;
      }
    }

    if (answered < 5) {
      quizResult.innerHTML = "<b>Ответь на все 5 вопросов.</b> Так результат будет точнее.";
      quizResult.classList.add("show");
      return;
    }

    let title = "";
    let advice = "";

    if (score <= 3) {
      title = "Стоит начать с бюджета";
      advice = 'Ты пока не следишь за деньгами. Начни с простой таблицы доходов и расходов на странице <a href="budgettemirnator.html">«Планирование бюджета»</a>.';
    } else if (score <= 6) {
      title = "Хороший старт";
      advice = 'Ты уже понимаешь основы. Добавь цель и откладывай часть денег — инструкция на странице <a href="savingstemirnator.html">«Сбережения»</a>.';
    } else {
      title = "Отличный уровень";
      advice = 'Ты хорошо обращаешься с деньгами. Осталось закрепить привычку и помогать другим.';
    }

    quizResult.innerHTML = "<b>Твой результат: " + score + " из 10.</b> " + title + ". " + advice;
    quizResult.classList.add("show");
  });
}

/* ---- 4. Калькулятор цели (только на savingstemirnator.html) ---- */
const calcButton = document.querySelector("#calc-btn");

if (calcButton) {
  const calcName = document.querySelector("#goal-name");
  const calcCost = document.querySelector("#goal-cost");
  const calcMonthly = document.querySelector("#goal-monthly");
  const calcResult = document.querySelector("#calc-result");
  const calcError = document.querySelector("#calc-error");
  const calcMonths = document.querySelector("#calc-months");

  calcButton.addEventListener("click", function () {
    const cost = Number(calcCost.value);
    const monthly = Number(calcMonthly.value);
    const goal = calcName.value.trim() || "твоя цель";

    // Проверка данных
    if (!cost || !monthly || cost <= 0 || monthly <= 0) {
      calcResult.classList.remove("show");
      calcError.textContent = "Впиши стоимость цели и сумму, которую откладываешь в месяц.";
      calcError.classList.add("show");
      return;
    }

    if (monthly >= cost) {
      calcResult.classList.remove("show");
      calcError.textContent = "Ты откладываешь больше стоимости цели — хватит одного месяца.";
      calcError.classList.add("show");
      return;
    }

    calcError.classList.remove("show");

    // Округляем вверх: если нужно 9,2 месяца, значит нужно 10
    const months = Math.ceil(cost / monthly);
    const years = Math.floor(months / 12);
    const restMonths = months % 12;

    let timeText = months + " мес.";
    if (years > 0) {
      timeText = years + " г." + (restMonths > 0 ? " и " + restMonths + " мес." : "");
    }

    calcMonths.textContent = months;

    calcResult.querySelector(".calc-answer").innerHTML =
      "Чтобы купить «" + goal + "», нужно накопить " +
      cost.toLocaleString("ru-RU") + " тг. Если откладывать по " +
      monthly.toLocaleString("ru-RU") + " тг в месяц, понадобится <b>" + timeText + "</b>";

    calcResult.classList.add("show");
  });
}

/* ---- 5. Форма обратной связи (только на contacttemirnator.html) ---- */
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const success = document.querySelector("#form-success");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    // Поля: имя, email, тема, сообщение
    const fields = [
      { input: document.querySelector("#name"), min: 2 },
      { input: document.querySelector("#email"), min: 5 },
      { input: document.querySelector("#message"), min: 10 }
    ];

    fields.forEach(function (field) {
      const error = field.input.parentElement.querySelector(".field-error");
      const value = field.input.value.trim();

      if (value.length < field.min) {
        isValid = false;
        if (error) error.classList.add("show");
        field.input.style.borderColor = "#be123c";
      } else {
        if (error) error.classList.remove("show");
        field.input.style.borderColor = "";
      }
    });

    // Отдельная проверка email: должна быть «собака» и точка
    const email = document.querySelector("#email");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      isValid = false;
      const emailError = email.parentElement.querySelector(".field-error");
      if (emailError) emailError.classList.add("show");
      email.style.borderColor = "#be123c";
    }

    if (!isValid) {
      success.classList.remove("show");
      return;
    }

    // Демо-отправка: сервера нет, поэтому показываем сообщение
    success.textContent = "Спасибо, " + document.querySelector("#name").value.trim() +
      "! Вопрос отправлен. Мы ответим на email в течение одного рабочего дня.";
    success.classList.add("show");
    contactForm.reset();
    window.scrollTo({ top: success.getBoundingClientRect().top + window.scrollY - 120, behavior: "smooth" });
  });
}
