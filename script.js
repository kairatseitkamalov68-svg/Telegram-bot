const lessons = {
  arduino: {
    kicker: "МАРШРУТ / 01 · ОСНОВА",
    title: "Arduino и микроконтроллеры",
    description: "Микроконтроллер — маленький компьютер, который читает сигналы с входов и управляет выходами. В этом маршруте ты соберёшь первые цепи и научишься загружать программы на плату.",
    items: [
      { title: "Знакомство с платой и пинами", time: "12 мин", body: "Arduino читает состояние входов и задаёт состояние выходов. На Uno цифровые пины работают с уровнями LOW и HIGH, а аналоговые входы измеряют напряжение. Плата и компьютер общаются через USB; код загружается из Arduino IDE.", example: "// Встроенный светодиод на Uno R3\nconst int ledPin =  LED_BUILTIN;" },
      { title: "Макетная плата, LED и резистор", time: "18 мин", body: "Макетная плата соединяет отверстия внутри групп, поэтому компоненты можно собирать без пайки. Светодиод подключают последовательно с резистором, который ограничивает ток. Для выхода 5 В и красного LED с падением около 2 В резистор 330 Ω даст ток примерно 9 мА: I = (5 − 2) / 330.", example: "5 V ── 330 Ω ──|>|── GND\n                 LED" },
      { title: "Первая программа: setup и loop", time: "20 мин", body: "setup() выполняется один раз после старта платы: здесь настраивают пины и связь. loop() запускается снова и снова. pinMode задаёт назначение пина, а digitalWrite включает или выключает цифровой выход. Не подключай мотор напрямую к пину: ему нужен драйвер.", example: "const int led = LED_BUILTIN;\n\nvoid setup() {\n  pinMode(led, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(led, HIGH);\n  delay(1000);\n  digitalWrite(led, LOW);\n  delay(1000);\n}" },
      { title: "Кнопка и цифровой вход", time: "22 мин", body: "Вход без определённого уровня может случайно считывать HIGH или LOW. Внутренняя подтяжка INPUT_PULLUP удерживает его в HIGH; кнопка соединяет вход с GND, поэтому нажатие читается как LOW. Это называется активным низким уровнем.", example: "const int button = 2;\n\nvoid setup() {\n  pinMode(button, INPUT_PULLUP);\n  pinMode(LED_BUILTIN, OUTPUT);\n}\n\nvoid loop() {\n  bool pressed = digitalRead(button) == LOW;\n  digitalWrite(LED_BUILTIN, pressed);\n}" }
    ]
  },
  electronics: {
    kicker: "МАРШРУТ / 02 · ФУНДАМЕНТ",
    title: "Электроника без загадок",
    description: "Начни понимать схемы, а не просто повторять их. Разберёмся, что измеряют мультиметром, почему нужен резистор и как не повредить компоненты.",
    items: [
      { title: "Напряжение, ток и сопротивление", time: "15 мин", body: "Напряжение — разность электрических потенциалов, ток — движение заряда, сопротивление ограничивает ток. Закон Ома связывает их: V = I × R. На практике напряжение измеряют параллельно элементу, а ток — в разрыв цепи.", example: "V = I × R\nI = V / R\nR = V / I" },
      { title: "Резистор и ограничение тока LED", time: "18 мин", body: "У светодиода есть полярность: длинная ножка обычно анод, короткая — катод. Ставь резистор последовательно. Для 5 В, красного LED (~2 В) и тока 10 мА: R = (5 − 2) / 0,01 = 300 Ω; стандартные 330 Ω подойдут для учебной цепи.", example: "Arduino pin ─ 330 Ω ─ LED ─ GND" },
      { title: "Последовательные и параллельные цепи", time: "16 мин", body: "В последовательной цепи через элементы течёт один и тот же ток, а напряжения складываются. В параллельной на ветвях одинаковое напряжение, а ток делится. Проверяй, какой ток потребляет вся сборка, прежде чем подключать её к плате или USB.", example: "Последовательно: Rобщ = R1 + R2\nПараллельно: 1/Rобщ = 1/R1 + 1/R2" },
      { title: "Мультиметр и безопасные измерения", time: "20 мин", body: "Перед измерением выбери режим и гнездо щупа. Напряжение измеряют параллельно; ток — только последовательно, начиная с подходящего диапазона. Не измеряй сопротивление в запитанной цепи. Не замыкай 5 V и GND напрямую.", example: "V⎓: измерить между 5V и GND\nΩ: только на отключённой схеме\nA⎓: включить прибор в разрыв" }
    ]
  },
  robotics: {
    kicker: "МАРШРУТ / 03 · ДВИЖЕНИЕ",
    title: "Роботы и автоматика",
    description: "Робот соединяет сенсор, программу и исполнительный механизм. Научись управлять моторами и превращать измерения окружающего мира в действия.",
    items: [
      { title: "Сигнал датчика и порог", time: "16 мин", body: "Датчик превращает свойство среды — расстояние, свет или температуру — в сигнал. Программа считывает его и сравнивает с порогом. Добавь небольшой диапазон нечувствительности, чтобы выход не переключался туда-сюда от шума.", example: "if (distanceCm < 20) {\n  stopMotors();\n}" },
      { title: "Почему мотору нужен драйвер", time: "20 мин", body: "Мотор потребляет больше тока и создаёт выбросы напряжения при переключении, чем может безопасно выдержать вывод Arduino. Используй H-мост или моторный драйвер, отдельное питание моторов и общую землю с логической платой. Не подключай мотор прямо к GPIO.", example: "Arduino PWM → драйвер IN\nБатарея → драйвер VM\nДрайвер OUT → мотор\nGND питания ─ GND Arduino" },
      { title: "Измерение расстояния ультразвуком", time: "18 мин", body: "HC-SR04 посылает короткий ультразвуковой импульс и измеряет время до эха. Расстояние в сантиметрах приблизительно равно длительности импульса в микросекундах, делённой на 58. Учитывай слепую зону и ложные отражения от мягких или наклонных поверхностей.", example: "distanceCm = echoMicroseconds / 58.0;" },
      { title: "Управление движением: состояния", time: "24 мин", body: "Запиши поведение как конечный автомат: ЕДЕТ, ПРОВЕРЯЕТ, ОБЪЕЗЖАЕТ. Каждое состояние задаёт моторы и условие перехода. Так код проще читать и менять, чем набор вложенных задержек.", example: "enum State { DRIVE, TURN };\nState state = DRIVE;" }
    ]
  },
  iot: {
    kicker: "МАРШРУТ / 04 · СВЯЗЬ",
    title: "IoT и умные устройства",
    description: "Интернет вещей соединяет датчики, микроконтроллеры и приложения. Создай путь данных от физического измерения до экрана и научись подключать устройство безопасно.",
    items: [
      { title: "Выбираем плату для сети", time: "14 мин", body: "Для первого сетевого прототипа часто берут ESP32 или плату Arduino со встроенным Wi-Fi. Сначала проверь рабочее напряжение GPIO, доступную память, питание и библиотечную поддержку. Названия DevKit встречаются у разных производителей, поэтому характеристики конкретной платы могут отличаться.", example: "Датчик → ESP32 → Wi-Fi → сервис / панель" },
      { title: "Подключение к Wi-Fi", time: "18 мин", body: "Устройство подключается к точке доступа и получает локальный IP-адрес. Секреты сети храни отдельно от публичного кода. Начинай с передачи данных в домашней сети и добавляй облачный доступ только когда понимаешь, как закрыть неиспользуемые порты.", example: "Wi-Fi.begin(ssid, password);\nwhile (Wi-Fi.status() != WL_CONNECTED) {\n  delay(250);\n}" },
      { title: "HTTP и MQTT простыми словами", time: "20 мин", body: "HTTP удобен для запросов к API: устройство отправляет значение, сервер отвечает. MQTT использует брокер и темы: датчик публикует показания, а подписчики получают их. MQTT экономнее для частых коротких сообщений и нестабильных соединений.", example: "home/room/temperature → 23.6" },
      { title: "Питание, перезапуск и надёжность", time: "21 мин", body: "Wi-Fi передаёт короткие всплески тока, поэтому слабый источник питания вызывает перезапуски. Обрабатывай потерю связи, ограничивай частоту отправки и сохраняй полезные данные локально. Не вшивай пароли в репозиторий и не открывай устройство в интернет без авторизации.", example: "if (!connected) {\n  reconnectWithBackoff();\n}" }
    ]
  },
  thermometer: {
    kicker: "ПРАКТИКУМ · ЭЛЕКТРОНИКА",
    title: "Комнатный термометр",
    description: "Собери простой измерительный прибор: датчик температуры, микроконтроллер и экран. Важный навык здесь — сверить напряжение питания и интерфейс каждого модуля.",
    items: [
      { title: "Подготовить детали и схему", time: "10 мин", body: "Выбери датчик температуры (например, цифровой I²C-модуль) и совместимый экран. Соедини GND с GND, питание — только в пределах спецификации модулей, линии SDA и SCL — с I²C-пинами платы. Проверь распиновку именно своей ревизии.", example: "VCC → питание модуля\nGND → GND\nSDA / SCL → шина I²C" },
      { title: "Прочитать температуру", time: "15 мин", body: "Установи библиотеку производителя датчика. Прочитай значение и выведи его в Serial Monitor. Сравни показание с комнатным термометром; не касайся датчика пальцами во время проверки — он быстро нагревается от руки.", example: 'Serial.print("Температура: ");\nSerial.println(tempC);' },
      { title: "Показать измерение на экране", time: "20 мин", body: "Добавь экран с той же I²C-шиной, если у него другой адрес. Обновляй показание раз в секунду, очищая или перезаписывая строку целиком. Так на дисплее не останутся символы от предыдущего значения.", example: 'display.setCursor(0, 0);\ndisplay.print(tempC, 1);\ndisplay.print(" C   ");' }
    ]
  },
  rover: {
    kicker: "ПРАКТИКУМ · РОБОТОТЕХНИКА",
    title: "Робот объезжает препятствия",
    description: "Собери шасси, которое замечает препятствие и меняет курс. Сначала проверь каждую часть отдельно: питание, моторный драйвер, датчик и алгоритм.",
    items: [
      { title: "Собрать шасси и питание", time: "25 мин", body: "Установи два мотора и колёса. Подключи их к моторному драйверу, батарею — к входу питания драйвера, а землю логики соедини с землёй драйвера. Не питай моторы от вывода 5 V платы.", example: "Battery → VM (driver)\nArduino → IN1, IN2, PWM\nCommon GND" },
      { title: "Проверить моторы по одному", time: "20 мин", body: "Подними колёса над столом и подай небольшой PWM-сигнал. Если мотор вращается в обратную сторону, поменяй направление сигналами драйвера или проводами мотора. Убедись, что драйвер не перегревается.", example: "analogWrite(ENA, 110);\ndigitalWrite(IN1, HIGH);\ndigitalWrite(IN2, LOW);" },
      { title: "Настроить объезд", time: "30 мин", body: "Измерь расстояние прямо перед роботом. Если оно меньше выбранного порога, остановись, немного отъедь и поверни. Подстрой скорость, задержку поворота и расстояние порога на открытом участке.", example: "if (distanceCm < 20) {\n  stop();\n  turnRight();\n} else {\n  driveForward();\n}" }
    ]
  },
  plant: {
    kicker: "ПРАКТИКУМ · IoT",
    title: "Умный помощник для растений",
    description: "Датчик сообщает, когда почва подсохла. Начни с одного измерения, откалибруй порог именно для своего грунта и только потом добавляй уведомления или автоматический полив.",
    items: [
      { title: "Подключить датчик влажности", time: "15 мин", body: "Ёмкостный датчик обычно устойчивее к коррозии, чем резистивные щупы. Питай его по спецификации и подключи аналоговый выход к входу ADC. Не вставляй электронику датчика глубоко в мокрую почву.", example: "Sensor VCC → 3.3 V / 5 V*\nSensor GND → GND\nSensor AO → A0\n*проверь маркировку модуля" },
      { title: "Откалибровать сухо и влажно", time: "20 мин", body: "Запиши ADC при сухой почве и после полива. Значение зависит от датчика, питания и земли; готовые проценты из интернета ненадёжны. Выбери порог между своими измерениями и добавь гистерезис, чтобы уведомление не мигало.", example: "if (rawValue > dryThreshold) {\n  showWaterNeeded();\n}" },
      { title: "Добавить индикатор или сеть", time: "25 мин", body: "Для первого устройства достаточно светодиода или сообщения в Serial Monitor. Для удалённого уведомления добавь плату с Wi-Fi и отправляй редкие показания. Автоматический насос подключай через подходящий драйвер/реле и отдельное питание.", example: "// Сначала проверь один сенсор.\n// Насосом управляй только через драйвер." }
    ]
  }
};

const boards = {
  uno: { kicker: "СПРАВОЧНИК ПЛАТ · ARDUINO", title: "Arduino Uno R3", description: "Классическая стартовая плата на ATmega328P с логикой 5 В. Хороший выбор для макетных цепей, базовых датчиков и большинства вводных уроков.", items: ["14 цифровых пинов, 6 из них поддерживают PWM", "6 аналоговых входов, тактовая частота 16 MHz", "Подойдёт для первого знакомства с электроникой", "GPIO не рассчитаны на прямое управление моторами"] },
  nano: { kicker: "СПРАВОЧНИК ПЛАТ · ARDUINO", title: "Arduino Nano", description: "Компактный формат классической Uno для встраиваемых сборок. У старых и новых ревизий Nano различаются микроконтроллеры и разъёмы — проверь маркировку перед установкой платы в Arduino IDE.", items: ["Небольшой размер для макетной платы и корпуса", "Классические версии построены на ATmega328P", "Проверь тип USB-разъёма и USB-чип конкретной версии", "Уточни рабочее напряжение своей ревизии"] },
  mega: { kicker: "СПРАВОЧНИК ПЛАТ · ARDUINO", title: "Arduino Mega 2560", description: "Плата с большим количеством выводов на ATmega2560. Удобна для проектов с множеством модулей, дисплеев и приводов.", items: ["54 цифровых пина и 16 аналоговых входов", "256 KB Flash и логика 5 В", "Библиотеки для Uno часто работают и на Mega, но проверяй пины", "Моторы подключай через драйвер"] },
  leonardo: { kicker: "СПРАВОЧНИК ПЛАТ · ARDUINO", title: "Arduino Leonardo", description: "Микроконтроллер ATmega32U4 поддерживает USB напрямую. Благодаря этому плата может представляться компьютеру как клавиатура, мышь или другое USB HID-устройство.", items: ["Встроенный USB HID", "Полезна для учебных контроллеров и макропадов", "Неправильный HID-код может мешать управлению компьютером", "Сначала проверяй проект на тестовом профиле"] },
  esp32: { kicker: "СПРАВОЧНИК ПЛАТ · IoT", title: "ESP32 DevKit", description: "Название DevKit используют разные платы на базе ESP32, поэтому расположение пинов и детали питания могут отличаться. В целом семейство удобно для Wi-Fi, Bluetooth и сетевых прототипов.", items: ["Проверь точную модель ESP32 на модуле", "3.3 V логика: подавай на GPIO только допустимые уровни", "Хороший старт для Wi-Fi и Bluetooth-проектов", "Сверяй маркировку пинов с документацией своей платы"] },
  sense: { kicker: "СПРАВОЧНИК ПЛАТ · СЕНСОРЫ", title: "Arduino Nano 33 BLE Sense", description: "Компактная плата с Bluetooth Low Energy и встроенным набором сенсоров. Состав сенсоров может отличаться между ревизиями, поэтому ориентируйся на документацию конкретной версии.", items: ["Микроконтроллер nRF52840", "Удобна для движения, звука и простых TinyML-экспериментов", "GPIO работают с уровнем 3.3 V", "Сверяй ревизию и доступные сенсорные библиотеки"] },
  "uno-r4-wifi": { kicker: "СПРАВОЧНИК ПЛАТ · ARDUINO", title: "Arduino Uno R4 WiFi", description: "Плата объединяет Renesas RA4M1 и сопроцессор ESP32-S3 для беспроводной связи. Сохраняет знакомый формат Uno и добавляет LED-матрицу.", items: ["RA4M1, 32-битный микроконтроллер, 48 MHz", "Wi-Fi и Bluetooth через ESP32-S3", "Встроенная LED-матрица 12 × 8", "Проверь совместимость библиотек при переходе со старой Uno"] },
  "uno-r4-minima": { kicker: "СПРАВОЧНИК ПЛАТ · ARDUINO", title: "Arduino Uno R4 Minima", description: "Современная 32-битная плата в формате Uno. У неё тот же RA4M1, что и у Uno R4 WiFi, без беспроводного сопроцессора и LED-матрицы.", items: ["RA4M1 на частоте 48 MHz", "Рабочая логика 5 V для совместимости с Uno-экосистемой", "Есть встроенный 12-битный DAC", "Проверь совместимость шилдов и библиотек"] },
  due: { kicker: "СПРАВОЧНИК ПЛАТ · ARDUINO", title: "Arduino Due", description: "Более мощная плата на базе ARM Cortex-M3. Она работает с логикой 3.3 V, поэтому 5-вольтовые сигналы могут повредить входы.", items: ["SAM3X8E, 84 MHz", "54 цифровых I/O и 12 аналоговых входов", "12-битный DAC", "Не подавай 5 V на цифровые входы"] },
  "nano-esp32": { kicker: "СПРАВОЧНИК ПЛАТ · IoT", title: "Arduino Nano ESP32", description: "Компактная плата Arduino на ESP32-S3 с Wi-Fi и Bluetooth LE. Сохраняет привычный формат Nano, но требует учитывать 3.3-вольтовую логику GPIO.", items: ["Чип ESP32-S3", "Wi-Fi и Bluetooth Low Energy", "GPIO несовместимы с 5-вольтовыми сигналами напрямую", "Проверь настройки платы и USB при выборе профиля в IDE"] },
  "mkr-wifi": { kicker: "СПРАВОЧНИК ПЛАТ · IoT", title: "Arduino MKR WiFi 1010", description: "Плата с низким энергопотреблением для сетевых и IoT-экспериментов. Радиомодуль NINA-W102 добавляет Wi-Fi и Bluetooth.", items: ["SAMD21 с логикой 3.3 V", "Радиомодуль NINA-W102", "Есть криптографический сопроцессор для безопасной идентификации", "Перед питанием от аккумулятора сверяй напряжение с документацией"] },
  giga: { kicker: "СПРАВОЧНИК ПЛАТ · ARDUINO", title: "Arduino GIGA R1 WiFi", description: "Мощная плата для сложных интерфейсов и многозадачных проектов: микроконтроллер STM32H747 с двумя ядрами и беспроводной связью.", items: ["Два ядра Cortex-M7 и Cortex-M4", "Wi-Fi и Bluetooth через радиомодуль", "Большое число пинов для крупных прототипов", "Учитывай питание, уровни GPIO и требования библиотек"] }
};

const dialog = document.getElementById("lesson-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogKicker = document.getElementById("dialog-kicker");
const dialogDescription = document.getElementById("dialog-description");
const dialogExample = document.getElementById("dialog-example");
const dialogLessons = document.getElementById("dialog-lessons");
const dialogStart = document.getElementById("dialog-start");
const progressText = document.getElementById("dialog-progress-text");
const progressBar = document.getElementById("dialog-progress-bar");
const toast = document.getElementById("toast");
let activeRoute = null;
let selectedLesson = 0;
let toastTimer;

function readProgress() {
  try { return JSON.parse(localStorage.getItem("plata-progress-v1") || "{}"); }
  catch { return {}; }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function renderRoute(route, routeId, isBoard = false) {
  activeRoute = { ...route, id: routeId, isBoard };
  const progress = readProgress();
  const completed = new Set(progress[routeId] || []);
  const items = route.items.map(item => typeof item === "string" ? { title: item, time: "СПРАВКА", body: route.description } : item);
  selectedLesson = isBoard ? 0 : items.findIndex((_, index) => !completed.has(index));
  if (selectedLesson < 0) selectedLesson = Math.max(0, items.length - 1);
  dialogKicker.textContent = route.kicker;
  dialogTitle.textContent = route.title;
  renderLessonContent(items, completed);
  dialog.showModal();
}

function renderLessonContent(items, completed = new Set(readProgress()[activeRoute.id] || [])) {
  const item = items[selectedLesson];
  dialogDescription.textContent = activeRoute.isBoard ? activeRoute.description : item.body;
  if (!activeRoute.isBoard && item.example) {
    dialogExample.hidden = false;
    dialogExample.textContent = item.example;
  } else {
    dialogExample.hidden = true;
    dialogExample.textContent = "";
  }

  document.querySelector(".dialog-progress").hidden = activeRoute.isBoard;
  dialogLessons.replaceChildren();
  items.forEach((lesson, index) => {
    const row = document.createElement(activeRoute.isBoard ? "div" : "button");
    if (!activeRoute.isBoard) row.type = "button";
    row.className = `dialog-lesson-row${activeRoute.isBoard ? " reference-row" : index === selectedLesson ? " selected" : ""}`;
    row.setAttribute("aria-current", index === selectedLesson ? "step" : "false");
    const number = document.createElement("span");
    number.className = "lesson-index";
    number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("span");
    title.textContent = lesson.title;
    const time = document.createElement("span");
    time.className = "lesson-time";
    time.textContent = lesson.time || "";
    const check = document.createElement("span");
    check.className = "lesson-check";
    check.setAttribute("aria-label", activeRoute.isBoard ? "Характеристика" : completed.has(index) ? "Пройдено" : "Не пройдено");
    check.textContent = activeRoute.isBoard ? "·" : completed.has(index) ? "✓" : "";
    row.append(number, title, time, check);
    if (!activeRoute.isBoard) row.addEventListener("click", () => {
      selectedLesson = index;
      renderLessonContent(items, completed);
    });
    dialogLessons.append(row);
  });

  if (activeRoute.isBoard) {
    dialogStart.disabled = false;
    dialogStart.innerHTML = "Закрыть справку <span>×</span>";
    dialogStart.classList.remove("is-complete");
    document.getElementById("dialog-progress-note").textContent = "Сверяй характеристики с документацией конкретной ревизии.";
    return;
  }

  const percent = Math.round((completed.size / items.length) * 100);
  progressText.textContent = `${completed.size} / ${items.length} уроков пройдено`;
  progressBar.style.width = `${percent}%`;
  const alreadyDone = completed.has(selectedLesson);
  dialogStart.disabled = alreadyDone;
  dialogStart.innerHTML = alreadyDone ? "Урок пройден ✓" : "Отметить урок завершённым <span>→</span>";
  dialogStart.classList.toggle("is-complete", alreadyDone);
  document.getElementById("dialog-progress-note").textContent = activeRoute.isBoard ? "Справочник помогает выбрать плату для проекта." : "Прогресс сохраняется только в этом браузере.";
}

document.querySelectorAll("[data-course]").forEach(button => {
  button.addEventListener("click", () => {
    const routeId = button.dataset.course;
    if (lessons[routeId]) renderRoute(lessons[routeId], routeId);
  });
});

document.querySelectorAll("[data-board]").forEach(button => {
  button.addEventListener("click", () => {
    const board = boards[button.dataset.board];
    if (board) renderRoute(board, `board-${button.dataset.board}`, true);
  });
});

dialogStart.addEventListener("click", () => {
  if (!activeRoute) return;
  if (activeRoute.isBoard) { dialog.close(); return; }
  const progress = readProgress();
  const completed = new Set(progress[activeRoute.id] || []);
  if (completed.has(selectedLesson)) return;
  completed.add(selectedLesson);
  progress[activeRoute.id] = [...completed].sort((a, b) => a - b);
  let progressSaved = true;
  try { localStorage.setItem("plata-progress-v1", JSON.stringify(progress)); }
  catch { progressSaved = false; }
  const items = activeRoute.items.map(item => typeof item === "string" ? { title: item, time: "СПРАВКА", body: activeRoute.description } : item);
  const next = items.findIndex((_, index) => !completed.has(index));
  if (next >= 0) selectedLesson = next;
  renderLessonContent(items, completed);
  showToast(!progressSaved ? "Браузер не разрешил сохранить прогресс после закрытия страницы." : next < 0 ? "Маршрут пройден целиком — можешь повторить любой урок." : "Урок отмечен. Хорошая работа!");
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

const filterTabs = [...document.querySelectorAll(".filter-tab")];
let activeFilter = "all";
const boardCards = [...document.querySelectorAll(".board-card")];
const trackCards = [...document.querySelectorAll(".track-card")];
const projectCards = [...document.querySelectorAll(".project-card")];
const emptyState = document.getElementById("search-empty");
const searchInput = document.getElementById("site-search");

function applyFilters() {
  const query = searchInput.value.trim().toLocaleLowerCase("ru");
  let visible = 0;
  boardCards.forEach(card => {
    const matchesKind = activeFilter === "all" || card.dataset.kind.split(" ").includes(activeFilter);
    const matchesText = !query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("ru").includes(query);
    card.hidden = !(matchesKind && matchesText);
    if (!card.hidden) visible++;
  });
  [trackCards, projectCards].forEach(cards => cards.forEach(card => {
    const matches = !query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("ru").includes(query);
    card.hidden = !matches;
    if (!card.hidden) visible++;
  }));
  emptyState.hidden = visible > 0;
}

filterTabs.forEach(tab => tab.addEventListener("click", () => {
  filterTabs.forEach(item => item.classList.remove("active"));
  tab.classList.add("active");
  activeFilter = tab.dataset.filter;
  applyFilters();
}));
searchInput.addEventListener("input", applyFilters);

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  mainNav.classList.toggle("open", open);
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  mainNav.classList.remove("open");
}));

const runButton = document.getElementById("run-sim");
const simLed = document.getElementById("sim-led");
let signalOn = false;
runButton.addEventListener("click", () => {
  signalOn = !signalOn;
  simLed.classList.toggle("on", signalOn);
  document.getElementById("sim-voltage").textContent = signalOn ? "5.0 V" : "0.0 V";
  document.getElementById("run-label").textContent = signalOn ? "Остановить сигнал" : "Запустить сигнал";
  document.getElementById("sim-hint").textContent = signalOn ? "HIGH: на светодиод подано напряжение" : "LOW: выход выключен, светодиод не горит";
  runButton.setAttribute("aria-pressed", String(signalOn));
});

document.addEventListener("keydown", event => {
  if (event.key === "/" && !event.target.matches("input,textarea")) {
    event.preventDefault();
    searchInput.focus();
  }
});
