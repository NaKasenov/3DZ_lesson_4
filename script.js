function logTask(taskNumber, taskName, initialArray, resultArray) {
  console.log("=================================================");
  console.log(`ЗАДАЧА ${taskNumber}: ${taskName}`);
  console.log("-------------------------------------------------");
  console.log("Исходный массив:", initialArray);
  console.log("РЕЗУЛЬТАТ:", resultArray);
  console.log("=================================================\n");
}

const dollars = [100, 150, 200, 250, 300, 350];
const exchangeRate = 88;

const soms = dollars.map((dollarAmount) => dollarAmount * exchangeRate);

logTask(1, "Доллары в Сомы (map) - Курс 1$ = 88 Сом", dollars, soms);

const grades = [5, 4, 3, 4, 5, 3, 4, 3, 4, 5, 5];

const gradeMap = {
  5: "A",
  4: "B",
  3: "C",
};

const europeanGrades = grades.map((grade) => gradeMap[grade] || "X");

logTask(
  2,
  "Оценки в Европейский Формат (map) - 5=A, 4=B, 3=C",
  grades,
  europeanGrades
);

const phoneNumbersWithFlags = [
  "🇺🇸4155552671",
  "🇩🇪0301234567",
  "🇰🇬312123456",
  "🇷🇺4951234567",
];

const flagToCode = {
  "🇺🇸": "+1",
  "🇩🇪": "+49",
  "🇰🇬": "+996",
  "🇷🇺": "+7",
};

const internationalNumbers = phoneNumbersWithFlags.map((phoneNumber) => {
  for (const flag in flagToCode) {
    if (phoneNumber.startsWith(flag)) {
      return phoneNumber.replace(flag, flagToCode[flag]);
    }
  }

  return phoneNumber;
});

logTask(
  3,
  "Замена Флагов на Коды (map)",
  phoneNumbersWithFlags,
  internationalNumbers
);

const allNumbers = [
  "0700 123 456",
  "0770 234 567",
  "0550 345 678",
  "0551 456 789",
  "0555 567 890",
  "0705 678 901",
  "0707 789 012",
  "0755 890 123",
  "0500 901 234",
  "0505 012 345",
];

const megaNumbers = allNumbers.filter((number) => {
  const cleanNumber = number.split(" ").join("");

  return cleanNumber[2] === "5";
});

logTask(
  4,
  "Фильтрация Номеров МЕГА (filter) - Третья цифра 5",
  allNumbers,
  megaNumbers
);

const carPlates = [
  "01 KG 123 ABC",
  "02 KG 456 DEF",
  "03 KG 789 GHI",
  "01 KG 321 JKL",
  "05 KG 654 MNO",
  "06 KG 987 PQR",
  "07 KG 111 STU",
  "01 KG 222 VWX",
  "09 KG 333 YZA",
  "01 KG 444 BCD",
];

const bishkekPlates = carPlates.filter((plate) => plate.startsWith("01"));

logTask(
  5,
  "Фильтрация Номеров Бишкека (filter) - Начинаются на 01",
  carPlates,
  bishkekPlates
);
