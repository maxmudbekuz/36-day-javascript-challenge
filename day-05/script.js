'use strict';

// day-05 · Takrorlash: mini-loyiha "Baholar hisoblagichi"
// 1–4-kunda o'rganilganlar: massiv, obyekt, funksiya, sikl, shart, template literal

const students = [
  { name: 'Ali', scores: [85, 92, 78] },
  { name: 'Vali', scores: [95, 88, 91] },
  { name: 'Hasan', scores: [60, 72, 58] },
  { name: 'Husan', scores: [45, 50, 61] },
  { name: 'Zarina', scores: [99, 94, 97] },
];

// 1) O'rtacha baho: yig'indini topib, soniga bo'lamiz
const calcAverage = function (scores) {
  let sum = 0;
  for (let i = 0; i < scores.length; i++) sum += scores[i];
  return sum / scores.length;
};

// 2) O'rtachaga qarab harf. return ishlagach, funksiya to'xtaydi, else shart emas
const getGrade = function (avg) {
  if (avg >= 90) return 'A';
  if (avg >= 75) return 'B';
  if (avg >= 60) return 'C';
  return 'F';
};

// 3) Har bir talabaga yangi xossalar qo'shamiz va eng yaxshisini topamiz
let best = students[0];
for (let i = 0; i < students.length; i++) {
  const student = students[i];
  student.average = calcAverage(student.scores);
  student.grade = getGrade(student.average);
  if (student.average > best.average) best = student;
  console.log(`${student.name}: ${student.average.toFixed(1)} → ${student.grade}`);
}
// Ali: 85.0 → B, Vali: 91.3 → A, Hasan: 63.3 → C, Husan: 52.0 → F, Zarina: 96.7 → A

console.log(`🏆 Eng yaxshi talaba: ${best.name} (${best.average.toFixed(1)})`); // Zarina (96.7)
