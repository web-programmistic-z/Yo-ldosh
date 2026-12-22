import { useState, useEffect, useRef } from 'react'
import './App.css'
import lingvoAiImage from './assets/lingvo-ai.png'
import PuzzleGame from './PuzzleGame'

const courseData = {
  ar: {
    name: 'Arab tili',
    flag: '🇸🇦',
    voiceCode: 'ar-SA',
    dir: 'rtl',
    accent: '#58cc02',
    accentDark: '#45a900',
    lessons: [
      { id: 1, title: '1-dars: Salomlashish', desc: 'Kundalik salomlashish va hol-ahvol so‘rash iboralari.' },
      { id: 2, title: '2-dars: Arab alifbosi', desc: 'Harflarning so‘z boshi, o‘rtasi va oxirida yozilishi.' },
      { id: 3, title: '3-dars: Oddiy gaplar', desc: 'O‘zini tanishtirish va savol berish qoidalari.' },
    ],
    words: [
      { category: 'Salomlashuv', word: 'مَرْحَبًا', read: 'Marhaban', meaning: 'Salom' },
      { category: 'Salomlashuv', word: 'شُكْرًا', read: 'Shukran', meaning: 'Rahmat' },
      { category: 'Maktab', word: 'كِتَابٌ', read: 'Kitabun', meaning: 'Kitob' },
      { category: 'Maktab', word: 'قَلَمٌ', read: 'Qalamun', meaning: 'Qalam' },
      { category: 'Maktab', word: 'مَدْرَسَةٌ', read: 'Madrasatun', meaning: 'Maktab' },
      { category: 'Maktab', word: 'مُدَرِّسٌ', read: 'Mudarrisun', meaning: 'O‘qituvchi' },
      { category: 'Maktab', word: 'طَبِيبٌ', read: 'Tabiibun', meaning: 'Shifokor' },
      { category: 'Kundalik', word: 'مَاءٌ', read: "Maa'un", meaning: 'Suv' },
      { category: 'Kundalik', word: 'بَيْتٌ', read: 'Baytun', meaning: 'Uy' },
      { category: 'Kundalik', word: 'صَدِيقٌ', read: 'Sadiiqun', meaning: "Do'st" },
      { category: 'Kundalik', word: 'طَعَامٌ', read: "Ta'aamun", meaning: 'Ovqat' },
      { category: 'Uy', word: 'بَابٌ', read: 'Baabun', meaning: 'Eshik' },
      { category: 'Uy', word: 'نَافِذَةٌ', read: 'Naafidzatun', meaning: 'Deraza' },
      { category: 'Kundalik', word: 'سَيَّارَةٌ', read: 'Sayyaaratun', meaning: 'Mashina' },
      { category: 'Ovqat', word: 'تُفَّاحٌ', read: 'Tuffaahun', meaning: 'Olma' },
      { category: 'Ovqat', word: 'لَبَنٌ', read: 'Labanun', meaning: 'Sut' },
      { category: 'Ovqat', word: 'خُبْزٌ', read: 'Khubzun', meaning: 'Non' },
      { category: 'Kundalik', word: 'يَوْمٌ', read: 'Yawmun', meaning: 'Kun' },
      { category: 'Kundalik', word: 'لَيْلٌ', read: 'Laylun', meaning: 'Tun' },
      { category: 'Tabiat', word: 'شَمْسٌ', read: 'Shamsun', meaning: 'Quyosh' },
      { category: 'Tabiat', word: 'قَمَرٌ', read: 'Qamarun', meaning: 'Oy' },
      { category: 'Tabiat', word: 'زَهْرَةٌ', read: 'Zahratun', meaning: 'Gul' },
      { category: 'Tabiat', word: 'خَرِيطَةٌ', read: 'Khariitatun', meaning: 'Xarita' },
      { category: 'Umumiy', word: 'عَدَدٌ', read: 'Adadun', meaning: 'Son' },
      { category: 'Tabiat', word: 'مَطَرٌ', read: 'Matarun', meaning: 'Yomg‘ir' },
      { category: 'Tabiat', word: 'جَبَلٌ', read: 'Jabalun', meaning: 'Tog‘' },
      { category: 'Ovqat', word: 'سَمَكٌ', read: 'Samakun', meaning: 'Baliq' },
      { category: 'Uy', word: 'كُرْسِيٌّ', read: 'Kursiyyun', meaning: 'Stul' },
      { category: 'Tabiat', word: 'حَدِيقَةٌ', read: 'Hadiiqatun', meaning: 'Bog‘' },
      { category: 'Tabiat', word: 'بَحْرٌ', read: 'Bahrun', meaning: 'Dengiz' },
      { category: 'Tabiat', word: 'نَجْمٌ', read: 'Najmun', meaning: 'Yulduz' },
      { category: 'Umumiy', word: 'أَخٌ', read: 'Akhun', meaning: 'Aka-uka' },
      { category: 'Umumiy', word: 'أُخْتٌ', read: 'Ukhtun', meaning: 'Opa-singil' },
      { category: 'Uy', word: 'مِفْتَاحٌ', read: 'Miftaahun', meaning: 'Kalit' },
      { category: 'Kundalik', word: 'مُوَظَّفٌ', read: 'Muwazzafun', meaning: 'Xodim' },
      { category: 'Kundalik', word: 'طَالِبٌ', read: 'Taalibun', meaning: 'Talaba' },
      { category: 'Kundalik', word: 'سُوقٌ', read: 'Suuqun', meaning: 'Bozor' },
      { category: 'Umumiy', word: 'سَعِيدٌ', read: 'Saidun', meaning: 'Xursand' },
      { category: 'Umumiy', word: 'حَزِينٌ', read: 'Haziynun', meaning: 'Xafa' },
      { category: 'Tabiat', word: 'طَرِيقٌ', read: 'Tariiqun', meaning: 'Yo‘l' },
      { category: 'Tabiat', word: 'وَرَقَةٌ', read: 'Waraqatun', meaning: 'Varraq' },
      { category: 'Uy', word: 'غُرْفَةٌ', read: 'Ghurfatun', meaning: 'Xona' },
      { category: 'Uy', word: 'سَرِيْرٌ', read: 'Sariirun', meaning: 'To‘shak' },
      { category: 'Ovqat', word: 'أَرُزٌ', read: 'Aruzzun', meaning: 'Guruch' },
      { category: 'Ovqat', word: 'لَحْمٌ', read: 'Lahmun', meaning: 'Go‘sht' },
      { category: 'Ovqat', word: 'شَايٌ', read: 'Shaayun', meaning: 'Choy' },
      { category: 'Tabiat', word: 'رَمَلٌ', read: 'Ramalun', meaning: 'Qum' },
      { category: 'Umumiy', word: 'زَمَنٌ', read: 'Zamanun', meaning: 'Vaqt' },
      { category: 'Umumiy', word: 'اِسْمٌ', read: 'Ismun', meaning: 'Ism' },
      { category: 'Umumiy', word: 'كَبِيْرٌ', read: 'Kabiyrun', meaning: 'Katta' },
      { category: 'Shahar', word: 'مَدِينَةٌ', read: 'Madiinatun', meaning: 'Shahar' },
      { category: 'Ovqat', word: 'قَهْوَةٌ', read: 'Qahwatun', meaning: 'Qahva' },
      { category: 'Kundalik', word: 'هَاتِفٌ', read: 'Haatifun', meaning: 'Telefon' },
      { category: 'Kundalik', word: 'حَقِيبَةٌ', read: 'Haqiibatun', meaning: 'Sumka' },
      { category: 'Joylar', word: 'مُسْتَشْفَى', read: 'Mustashfa', meaning: 'Kasalxona' },
    ],
    quizzes: [
      { q: '«شُكْرًا» so‘zining tarjimasi qaysi?', opts: ['Salom', 'Rahmat', 'Kitob'], ans: 'Rahmat' },
      { q: '«Kitob» arab tilida qanday aytiladi?', opts: ['قَلَمٌ', 'مَرْحَبًا', 'كِتَابٌ'], ans: 'كِتَابٌ' },
      { q: '«مَرْحَبًا» nimani anglatadi?', opts: ['Salom', 'Rahmat', 'Qalam'], ans: 'Salom' },
      { q: '«قَلَمٌ» so‘zining tarjimasi qaysi?', opts: ['Uy', 'Qalam', 'Kitob'], ans: 'Qalam' },
      { q: '«مَاءٌ» so‘zining ma’nosi nima?', opts: ['Suv', 'Ovqat', 'Maktab'], ans: 'Suv' },
      { q: '«Uy» arab tilida qanday aytiladi?', opts: ['صَدِيقٌ', 'بَيْتٌ', 'طَعَامٌ'], ans: 'بَيْتٌ' },
      { q: '«مَدْرَسَةٌ» nimani anglatadi?', opts: ['Do‘st', 'Maktab', 'Suv'], ans: 'Maktab' },
      { q: '«صَدِيقٌ» so‘zining tarjimasi qaysi?', opts: ['Do‘st', 'Ovqat', 'Qalam'], ans: 'Do‘st' },
      { q: '«Ovqat» arab tilida qanday aytiladi?', opts: ['مَاءٌ', 'طَعَامٌ', 'كِتَابٌ'], ans: 'طَعَامٌ' },
    ],
  },
  en: {
    name: 'Ingliz tili',
    flag: 'EN',
    voiceCode: 'en-US',
    dir: 'ltr',
    accent: '#3b82f6',
    accentDark: '#2563eb',
    lessons: [
      { id: 1, title: '1-dars: Tanishuv (Greetings)', desc: 'Salomlashish va o‘zingiz haqingizda qisqacha gapirish.' },
      { id: 2, title: '2-dars: To be fe’li', desc: 'Am, is, are qo‘shimchalarining to‘g‘ri ishlatilishi.' },
      { id: 3, title: '3-dars: Oddiy gaplar', desc: 'Oddiy kundalik gaplarni o‘rganish.' },
    ],
    words: [
      { category: 'Salomlashuv', word: 'Hello', read: 'Helou', meaning: 'Salom' },
      { category: 'Salomlashuv', word: 'Good morning', read: 'Gud morning', meaning: 'Xayrli tong' },
      { category: 'Salomlashuv', word: 'Goodbye', read: 'Gudbay', meaning: 'Xayr' },
      { category: 'Salomlashuv', word: 'Please', read: 'Pliiz', meaning: 'Iltimos' },
      { category: 'Salomlashuv', word: 'Thank you', read: 'Senkyu', meaning: 'Rahmat' },
      { category: 'Maktab', word: 'Book', read: 'Buk', meaning: 'Kitob' },
      { category: 'Maktab', word: 'Knowledge', read: 'Nolij', meaning: 'Bilim' },
      { category: 'Maktab', word: 'Student', read: 'Styudent', meaning: 'Talaba' },
      { category: 'Maktab', word: 'Teacher', read: 'Tichr', meaning: 'O‘qituvchi' },
      { category: 'Maktab', word: 'School', read: 'Skul', meaning: 'Maktab' },
      { category: 'Maktab', word: 'Pen', read: 'Pen', meaning: 'Ruchka' },
      { category: 'Maktab', word: 'Notebook', read: 'Noutbuk', meaning: 'Daftar' },
      { category: 'Umumiy', word: 'Success', read: 'Sakses', meaning: 'Muvaffaqiyat' },
      { category: 'Umumiy', word: 'Friend', read: 'Frend', meaning: "Do'st" },
      { category: 'Umumiy', word: 'Family', read: 'Familiy', meaning: 'Oila' },
      { category: 'Umumiy', word: 'Work', read: 'Vork', meaning: 'Ish' },
      { category: 'Umumiy', word: 'Time', read: 'Taym', meaning: 'Vaqt' },
      { category: 'Kundalik', word: 'Water', read: 'Uoter', meaning: 'Suv' },
      { category: 'Kundalik', word: 'House', read: 'Haus', meaning: 'Uy' },
      { category: 'Kundalik', word: 'Food', read: 'Fud', meaning: 'Ovqat' },
      { category: 'Kundalik', word: 'Apple', read: 'Eppl', meaning: 'Olma' },
      { category: 'Kundalik', word: 'Milk', read: 'Milk', meaning: 'Sut' },
      { category: 'Kundalik', word: 'Bread', read: 'Bred', meaning: 'Non' },
      { category: 'Kundalik', word: 'Road', read: 'Roud', meaning: 'Yo‘l' },
      { category: 'Kundalik', word: 'Car', read: 'Kar', meaning: 'Mashina' },
      { category: 'Tabiat', word: 'Sun', read: 'San', meaning: 'Quyosh' },
      { category: 'Tabiat', word: 'Moon', read: 'Mun', meaning: 'Oy' },
      { category: 'Tabiat', word: 'Flower', read: 'Flauor', meaning: 'Gul' },
      { category: 'Tabiat', word: 'Tree', read: 'Tri', meaning: 'Daraxt' },
      { category: 'Tabiat', word: 'Sky', read: 'Skay', meaning: 'Osmon' },
      { category: 'Tabiat', word: 'Rain', read: 'Reyn', meaning: 'Yomg‘ir' },
      { category: 'Tabiat', word: 'Mountain', read: 'Mauntin', meaning: 'Tog‘' },
      { category: 'Uy', word: 'Chair', read: 'Cher', meaning: 'Stul' },
      { category: 'Tabiat', word: 'Garden', read: 'Garden', meaning: 'Bog‘' },
      { category: 'Ovqat', word: 'Fish', read: 'Fish', meaning: 'Baliq' },
      { category: 'Tabiat', word: 'Sea', read: 'Sii', meaning: 'Dengiz' },
      { category: 'Tabiat', word: 'Star', read: 'Star', meaning: 'Yulduz' },
      { category: 'Umumiy', word: 'Brother', read: 'Brader', meaning: 'Aka-uka' },
      { category: 'Umumiy', word: 'Sister', read: 'Sister', meaning: 'Opa-singil' },
      { category: 'Uy', word: 'Key', read: 'Kii', meaning: 'Kalit' },
      { category: 'Umumiy', word: 'Happy', read: 'Hapi', meaning: 'Xursand' },
      { category: 'Umumiy', word: 'Sad', read: 'Sad', meaning: 'Xafa' },
      { category: 'Umumiy', word: 'Name', read: 'Neym', meaning: 'Ism' },
      { category: 'Umumiy', word: 'Big', read: 'Big', meaning: 'Katta' },
      { category: 'Umumiy', word: 'Small', read: 'Smol', meaning: 'Kichik' },
      { category: 'Uy', word: 'Room', read: 'Rum', meaning: 'Xona' },
      { category: 'Uy', word: 'Bed', read: 'Bed', meaning: 'To‘shak' },
      { category: 'Kundalik', word: 'Market', read: 'Markit', meaning: 'Bozor' },
      { category: 'Ovqat', word: 'Rice', read: 'Rays', meaning: 'Guruch' },
      { category: 'Ovqat', word: 'Tea', read: 'Tii', meaning: 'Choy' },
      { category: 'Shahar', word: 'City', read: 'Siti', meaning: 'Shahar' },
      { category: 'Ovqat', word: 'Coffee', read: 'Kofi', meaning: 'Qahva' },
      { category: 'Kundalik', word: 'Phone', read: 'Foun', meaning: 'Telefon' },
      { category: 'Kundalik', word: 'Bag', read: 'Beg', meaning: 'Sumka' },
      { category: 'Joylar', word: 'Hospital', read: 'Hospitl', meaning: 'Kasalxona' },
    ],
    quizzes: [
      { q: '«Knowledge» so‘zining ma’nosi nima?', opts: ['Kitob', 'Bilim', 'Maktab'], ans: 'Bilim' },
      { q: '«Muvaffaqiyat» ingliz tilida qanday yoziladi?', opts: ['Success', 'Hello', 'Book'], ans: 'Success' },
      { q: '«Hello» so‘zining tarjimasi qaysi?', opts: ['Salom', 'Rahmat', 'Suv'], ans: 'Salom' },
      { q: '«Book» so‘zi o‘zbek tilida nima degani?', opts: ['Uy', 'Kitob', 'Ovqat'], ans: 'Kitob' },
      { q: '«Suv» ingliz tilida qanday aytiladi?', opts: ['Food', 'Water', 'School'], ans: 'Water' },
      { q: '«House» so‘zining ma’nosi nima?', opts: ['Uy', 'Do‘st', 'Maktab'], ans: 'Uy' },
      { q: '«Do‘st» ingliz tilida qanday aytiladi?', opts: ['Friend', 'Food', 'Book'], ans: 'Friend' },
      { q: '«School» so‘zining tarjimasi qaysi?', opts: ['Ovqat', 'Maktab', 'Suv'], ans: 'Maktab' },
      { q: '«Ovqat» ingliz tilida qanday aytiladi?', opts: ['House', 'Water', 'Food'], ans: 'Food' },
    ],
  },
  ru: {
    name: 'Rus tili',
    flag: '🇷🇺',
    voiceCode: 'ru-RU',
    dir: 'ltr',
    accent: '#ef4444',
    accentDark: '#dc2626',
    lessons: [
      { id: 1, title: '1-dars: Приветствие', desc: 'Rasmiy va norasmiy salomlashish qoidalari.' },
      { id: 2, title: '2-dars: Rodlar (Jinslar)', desc: 'Мужской, женский va средний rodlarni ajratish.' },
      { id: 3, title: '3-dars: Oddiy gaplar', desc: 'Do‘konda va ko‘chada kerak bo‘ladigan iboralar.' },
    ],
    words: [
      { category: 'Salomlashuv', word: 'Привет', read: 'Privet', meaning: 'Salom' },
      { category: 'Salomlashuv', word: 'Доброе утро', read: 'Dobroye utro', meaning: 'Xayrli tong' },
      { category: 'Salomlashuv', word: 'До свидания', read: 'Do svidaniya', meaning: 'Xayr' },
      { category: 'Salomlashuv', word: 'Пожалуйста', read: 'Pozhaluysta', meaning: 'Iltimos' },
      { category: 'Salomlashuv', word: 'Спасибо', read: 'Spasibo', meaning: 'Rahmat' },
      { category: 'Maktab', word: 'Книга', read: 'Kniga', meaning: 'Kitob' },
      { category: 'Maktab', word: 'Урок', read: 'Urok', meaning: 'Dars' },
      { category: 'Maktab', word: 'Школа', read: 'Shkola', meaning: 'Maktab' },
      { category: 'Maktab', word: 'Учитель', read: 'Uchitel', meaning: 'O‘qituvchi' },
      { category: 'Maktab', word: 'Ученик', read: 'Uchenik', meaning: 'O‘quvchi' },
      { category: 'Maktab', word: 'Ручка', read: 'Ruchka', meaning: 'Ruchka' },
      { category: 'Maktab', word: 'Тетрадь', read: 'Tetrad', meaning: 'Daftar' },
      { category: 'Umumiy', word: 'Друг', read: 'Drug', meaning: "Do'st" },
      { category: 'Umumiy', word: 'Семья', read: 'Semya', meaning: 'Oila' },
      { category: 'Umumiy', word: 'Работа', read: 'Rabota', meaning: 'Ish' },
      { category: 'Umumiy', word: 'Успех', read: 'Uspeh', meaning: 'Muvaffaqiyat' },
      { category: 'Umumiy', word: 'Время', read: 'Vremya', meaning: 'Vaqt' },
      { category: 'Kundalik', word: 'Вода', read: 'Voda', meaning: 'Suv' },
      { category: 'Kundalik', word: 'Дом', read: 'Dom', meaning: 'Uy' },
      { category: 'Kundalik', word: 'Еда', read: 'Yeda', meaning: 'Ovqat' },
      { category: 'Kundalik', word: 'Яблоко', read: 'Yabloko', meaning: 'Olma' },
      { category: 'Kundalik', word: 'Молоко', read: 'Moloko', meaning: 'Sut' },
      { category: 'Kundalik', word: 'Хлеб', read: 'Hleb', meaning: 'Non' },
      { category: 'Kundalik', word: 'Дорога', read: 'Doroga', meaning: 'Yo‘l' },
      { category: 'Kundalik', word: 'Машина', read: 'Mashina', meaning: 'Mashina' },
      { category: 'Tabiat', word: 'Солнце', read: 'Solntse', meaning: 'Quyosh' },
      { category: 'Tabiat', word: 'Луна', read: 'Luna', meaning: 'Oy' },
      { category: 'Tabiat', word: 'Цветок', read: 'Tsvetok', meaning: 'Gul' },
      { category: 'Tabiat', word: 'Дерево', read: 'Derevo', meaning: 'Daraxt' },
      { category: 'Tabiat', word: 'Небо', read: 'Nebo', meaning: 'Osmon' },
      { category: 'Tabiat', word: 'Дождь', read: 'Dozhd', meaning: 'Yomg‘ir' },
      { category: 'Tabiat', word: 'Гора', read: 'Gora', meaning: 'Tog‘' },
      { category: 'Uy', word: 'Стул', read: 'Stul', meaning: 'Stul' },
      { category: 'Tabiat', word: 'Сад', read: 'Sad', meaning: 'Bog‘' },
      { category: 'Ovqat', word: 'Рыба', read: 'Ryba', meaning: 'Baliq' },
      { category: 'Tabiat', word: 'Море', read: 'More', meaning: 'Dengiz' },
      { category: 'Tabiat', word: 'Звезда', read: 'Zvezda', meaning: 'Yulduz' },
      { category: 'Umumiy', word: 'Брат', read: 'Brat', meaning: 'Aka-uka' },
      { category: 'Umumiy', word: 'Сестра', read: 'Sestra', meaning: 'Opa-singil' },
      { category: 'Uy', word: 'Ключ', read: 'Klyuch', meaning: 'Kalit' },
      { category: 'Umumiy', word: 'Счастливый', read: 'Schastlivyy', meaning: 'Xursand' },
      { category: 'Umumiy', word: 'Грустный', read: 'Grustnyy', meaning: 'Xafa' },
      { category: 'Umumiy', word: 'Имя', read: 'Imya', meaning: 'Ism' },
      { category: 'Umumiy', word: 'Большой', read: 'Bolshoy', meaning: 'Katta' },
      { category: 'Umumiy', word: 'Маленький', read: 'Malenkiy', meaning: 'Kichik' },
      { category: 'Uy', word: 'Комната', read: 'Komnata', meaning: 'Xona' },
      { category: 'Uy', word: 'Кровать', read: 'Krovat', meaning: 'To‘shak' },
      { category: 'Kundalik', word: 'Рынок', read: 'Rynok', meaning: 'Bozor' },
      { category: 'Ovqat', word: 'Рис', read: 'Ris', meaning: 'Guruch' },
      { category: 'Ovqat', word: 'Чай', read: 'Chay', meaning: 'Choy' },
      { category: 'Shahar', word: 'Город', read: 'Gorod', meaning: 'Shahar' },
      { category: 'Ovqat', word: 'Кофе', read: 'Kofe', meaning: 'Qahva' },
      { category: 'Kundalik', word: 'Телефон', read: 'Telefon', meaning: 'Telefon' },
      { category: 'Kundalik', word: 'Сумка', read: 'Sumka', meaning: 'Sumka' },
      { category: 'Joylar', word: 'Больница', read: 'Bolnitsa', meaning: 'Kasalxona' },
    ],
    quizzes: [
      { q: '«Книга» so‘zi o‘zbek tilida nima degani?', opts: ['Dars', 'Kitob', 'Salom'], ans: 'Kitob' },
      { q: '«Rahmat» rus tilida qanday aytiladi?', opts: ['Привет', 'Урок', 'Спасибо'], ans: 'Спасибо' },
      { q: '«Привет» so‘zining tarjimasi qaysi?', opts: ['Salom', 'Rahmat', 'Uy'], ans: 'Salom' },
      { q: '«Вода» so‘zi o‘zbek tilida nima degani?', opts: ['Maktab', 'Suv', 'Do‘st'], ans: 'Suv' },
      { q: '«Uy» rus tilida qanday aytiladi?', opts: ['Друг', 'Дом', 'Еда'], ans: 'Дом' },
      { q: '«Друг» so‘zining ma’nosi nima?', opts: ['Do‘st', 'Ovqat', 'Dars'], ans: 'Do‘st' },
      { q: '«Школа» so‘zining tarjimasi qaysi?', opts: ['Kitob', 'Maktab', 'Suv'], ans: 'Maktab' },
      { q: '«Ovqat» rus tilida qanday aytiladi?', opts: ['Вода', 'Еда', 'Дом'], ans: 'Еда' },
      { q: '«Еда» so‘zi o‘zbek tilida nima degani?', opts: ['Ovqat', 'Salom', 'Uy'], ans: 'Ovqat' },
    ],
  },
  uz: {
    name: "Yangi O'zbekcha",
    flag: '🇺🇿',
    voiceCode: 'uz-UZ',
    dir: 'ltr',
    accent: '#14b8a6',
    accentDark: '#0d9488',
    lessons: [
      { id: 1, title: '1-dars: Yangi alifbo harflari', desc: 'O‘ va G‘ harflarining yozilish qoidalari.' },
      { id: 2, title: '2-dars: Imlo qoidalari', desc: 'Qo‘shib va ajratib yoziladigan so‘zlar.' },
      { id: 3, title: '3-dars: Nutq madaniyati', desc: 'To‘g‘ri talaffuz va adabiy til me’yorlari.' },
    ],
    words: [
      { category: 'Umumiy', word: 'O‘zbekiston', read: 'O‘zbekiston', meaning: 'Vatanimiz' },
      { category: 'Umumiy', word: 'Ma’rifat', read: 'Ma’rifat', meaning: 'Bilim va ziyo' },
      { category: 'Umumiy', word: 'G‘alaba', read: 'G‘alaba', meaning: 'Zafar' },
      { category: 'Umumiy', word: 'Kitobxon', read: 'Kitobxon', meaning: 'Kitob o‘quvchi' },
      { category: 'Kundalik', word: 'Suv', read: 'Suv', meaning: 'Ichimlik' },
      { category: 'Uy', word: 'Uy', read: 'Uy', meaning: 'Yashash joyi' },
      { category: 'Umumiy', word: 'Do‘st', read: 'Do‘st', meaning: 'Yaqin inson' },
      { category: 'Maktab', word: 'Maktab', read: 'Maktab', meaning: 'Ta’lim maskani' },
      { category: 'Ovqat', word: 'Ovqat', read: 'Ovqat', meaning: 'Taom' },
      { category: 'Tabiat', word: 'Yomg‘ir', read: 'Yomg‘ir', meaning: 'Bulutlardan yog‘adigan suv' },
      { category: 'Tabiat', word: 'Tog‘', read: 'Tog‘', meaning: 'Baland tabiiy qir' },
      { category: 'Tabiat', word: 'Baliq', read: 'Baliq', meaning: 'Suvda yashaydigan jonivor' },
      { category: 'Tabiat', word: 'Bog‘', read: 'Bog‘', meaning: 'Mevali daraxtlar ekilgan joy' },
      { category: 'Uy', word: 'Stul', read: 'Stul', meaning: 'O‘tirish uchun jihoz' },
      { category: 'Tabiat', word: 'Dengiz', read: 'Dengiz', meaning: 'Katta sho‘r suv havzasi' },
      { category: 'Tabiat', word: 'Yulduz', read: 'Yulduz', meaning: 'Osmonda yorug‘ ko‘rinadigan osmon jismi' },
      { category: 'Umumiy', word: 'Aka', read: 'Aka', meaning: 'O‘zidan katta erkak tug‘ishgan' },
      { category: 'Umumiy', word: 'Opa', read: 'Opa', meaning: 'O‘zidan katta ayol tug‘ishgan' },
      { category: 'Uy', word: 'Kalit', read: 'Kalit', meaning: 'Qulfni ochadigan asbob' },
      { category: 'Salomlashuv', word: 'Salom', read: 'Salom', meaning: 'Tanishuv so‘zi' },
      { category: 'Salomlashuv', word: 'Rahmat', read: 'Rahmat', meaning: 'Minnatdorchilik so‘zi' },
      { category: 'Salomlashuv', word: 'Iltimos', read: 'Iltimos', meaning: 'Yaxshi so‘rov' },
      { category: 'Salomlashuv', word: 'Xayr', read: 'Xayr', meaning: 'Xayrlashish so‘zi' },
      { category: 'Maktab', word: 'Dars', read: 'Dars', meaning: 'O‘qish va o‘rganish vaqti' },
      { category: 'Maktab', word: 'O‘quvchi', read: 'O‘quvchi', meaning: 'Ta’lim olayotgan inson' },
      { category: 'Maktab', word: 'O‘qituvchi', read: 'O‘qituvchi', meaning: 'Bilim beruvchi inson' },
      { category: 'Maktab', word: 'Daftar', read: 'Daftar', meaning: 'Yozuv uchun kitobcha' },
      { category: 'Maktab', word: 'Ruchka', read: 'Ruchka', meaning: 'Yozish asbobi' },
      { category: 'Kundalik', word: 'Vaqt', read: 'Vaqt', meaning: 'Daqiqalar va soatlar o‘lchovi' },
      { category: 'Kundalik', word: 'Kun', read: 'Kun', meaning: 'Tongdan tonggacha davr' },
      { category: 'Kundalik', word: 'Tun', read: 'Tun', meaning: 'Qorong‘i davr' },
      { category: 'Kundalik', word: 'Mashina', read: 'Mashina', meaning: 'Yo‘lda yuruvchi transport' },
      { category: 'Kundalik', word: 'Yo‘l', read: 'Yo‘l', meaning: 'Harakatlanish yo‘lagi' },
      { category: 'Kundalik', word: 'Ish', read: 'Ish', meaning: 'Bajariladigan faoliyat' },
      { category: 'Umumiy', word: 'Oila', read: 'Oila', meaning: 'Qarindoshlar jamoasi' },
      { category: 'Umumiy', word: 'Muvaffaqiyat', read: 'Muvaffaqiyat', meaning: 'Maqsadga erishish' },
      { category: 'Umumiy', word: 'Ism', read: 'Ism', meaning: 'Shaxsni atash uchun so‘z' },
      { category: 'Umumiy', word: 'Katta', read: 'Katta', meaning: 'O‘lchami yoki yoshi katta' },
      { category: 'Umumiy', word: 'Kichik', read: 'Kichik', meaning: 'O‘lchami yoki yoshi kichik' },
      { category: 'Umumiy', word: 'Xursand', read: 'Xursand', meaning: 'Quvongan holat' },
      { category: 'Umumiy', word: 'Xafa', read: 'Xafa', meaning: 'Ko‘ngli siqilgan holat' },
      { category: 'Uy', word: 'Xona', read: 'Xona', meaning: 'Uy ichidagi bo‘lim' },
      { category: 'Uy', word: 'To‘shak', read: 'To‘shak', meaning: 'Yotish uchun jihoz' },
      { category: 'Kundalik', word: 'Bozor', read: 'Bozor', meaning: 'Savdo qilinadigan joy' },
      { category: 'Ovqat', word: 'Guruch', read: 'Guruch', meaning: 'Shudringdan tayyorlanadigan mahsulot' },
      { category: 'Ovqat', word: 'Choy', read: 'Choy', meaning: 'Issiq ichimlik' },
      { category: 'Ovqat', word: 'Olma', read: 'Olma', meaning: 'Qizil yoki yashil meva' },
      { category: 'Ovqat', word: 'Sut', read: 'Sut', meaning: 'Sut emizuvchi hayvonning ichimligi' },
      { category: 'Ovqat', word: 'Non', read: 'Non', meaning: 'Un va suvdan tayyorlangan taom' },
      { category: 'Tabiat', word: 'Daraxt', read: 'Daraxt', meaning: 'Katta, yog‘och tanali o‘simlik' },
      { category: 'Shahar', word: 'Shahar', read: 'Shahar', meaning: 'Odamlar yashaydigan katta manzil' },
      { category: 'Ovqat', word: 'Qahva', read: 'Qahva', meaning: 'Qovurilgan donlardan tayyorlanadigan ichimlik' },
      { category: 'Kundalik', word: 'Telefon', read: 'Telefon', meaning: 'Aloqa uchun ishlatiladigan qurilma' },
      { category: 'Kundalik', word: 'Sumka', read: 'Sumka', meaning: 'Buyum solib yuriladigan idish' },
      { category: 'Joylar', word: 'Kasalxona', read: 'Kasalxona', meaning: 'Bemorlar davolanadigan joy' },
    ],
    quizzes: [
      { q: 'Qaysi so‘z imlo jihatdan to‘g‘ri yozilgan?', opts: ["O'zbekiston", 'O‘zbekiston', 'Ozbekiston'], ans: 'O‘zbekiston' },
      { q: '«G‘alaba» so‘zida qaysi harf ishlatilgan?', opts: ['G‘', "G'", 'G'], ans: 'G‘' },
      { q: '«Suv» so‘zining ma’nosi nima?', opts: ['Ichimlik', 'Taom', 'Yashash joyi'], ans: 'Ichimlik' },
      { q: '«Uy» nima?', opts: ['Ta’lim maskani', 'Yashash joyi', 'Yaqin inson'], ans: 'Yashash joyi' },
      { q: '«Do‘st» kim?', opts: ['Kitob o‘quvchi', 'Yaqin inson', 'Taom'], ans: 'Yaqin inson' },
      { q: 'Ta’lim maskani qaysi?', opts: ['Maktab', 'Ovqat', 'Zafar'], ans: 'Maktab' },
      { q: '«Ovqat» so‘zining ma’nodoshi qaysi?', opts: ['Suv', 'Taom', 'Uy'], ans: 'Taom' },
      { q: '«Ma’rifat» nimani anglatadi?', opts: ['Bilim va ziyo', 'Yashash joyi', 'Ichimlik'], ans: 'Bilim va ziyo' },
      { q: '«Kitobxon» kim?', opts: ['Kitob o‘quvchi', 'Yaqin inson', 'Ta’lim maskani'], ans: 'Kitob o‘quvchi' },
    ],
  },
}

const sections = [
  { id: 'lessons', icon: 'lessons', title: 'Darslar' },
  { id: 'dictionary', icon: 'dictionary', title: "Lug'at" },
  { id: 'quiz', icon: 'quiz', title: 'Testlar' },
  { id: 'notes', icon: 'notes', title: 'Yondaftarcha' },
]

const unitLessonNames = {
  0: [
    'Salom so‘zlari',
    'O‘zingni tanishtirish',
    'Hol-ahvolni so‘rash',
    'Minnatdorchilik',
    'Xayrlashish',
    'Sodda savollar',
    'Rasmiy salomlashish',
    'Norasmiy salomlashish',
    'Kichik suhbat',
    'Takrorlash testi',
  ],
  1: [
    'Alifbolar bilan tanishish',
    'Unli harflar',
    'Undosh harflar',
    'Harflar tovushi',
    'So‘z boshi',
    'So‘z o‘rtasi',
    'So‘z oxiri',
    'Qo‘sh harflar',
    'Oddiy o‘qish',
    'Alifbo testi',
  ],
  2: [
    'Sodda gap tuzilishi',
    'Men so‘zlari',
    'Sen so‘zlari',
    'Unda savol',
    'Bu / u so‘zlari',
    'Salbiy gap',
    'O‘zbekcha tarjima',
    'Kundalik gaplar',
    'Qisqa dialog',
    'Oddiy gaplar testi',
  ],
}

const profileFrames = [
  { id: 1, name: 'Instagram', gradient: 'linear-gradient(135deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)' },
  { id: 2, name: 'Okean', gradient: 'linear-gradient(135deg, #67e8f9, #2563eb, #7c3aed)' },
  { id: 3, name: 'Quyosh botishi', gradient: 'linear-gradient(135deg, #facc15, #f97316, #ec4899)' },
  { id: 4, name: 'Zumrad', gradient: 'linear-gradient(135deg, #a3e635, #10b981, #0f766e)' },
  { id: 5, name: 'Aurora', gradient: 'linear-gradient(135deg, #22d3ee, #8b5cf6, #f472b6)' },
  { id: 6, name: 'Olov', gradient: 'linear-gradient(135deg, #fef08a, #f97316, #dc2626)' },
  { id: 7, name: 'Muz', gradient: 'linear-gradient(135deg, #e0f2fe, #38bdf8, #6366f1)' },
  { id: 8, name: 'Konfet', gradient: 'linear-gradient(135deg, #f0abfc, #ec4899, #8b5cf6)' },
  { id: 9, name: 'Bahor', gradient: 'linear-gradient(135deg, #4ade80, #facc15, #fb7185)' },
  { id: 10, name: 'Kamalak', gradient: 'linear-gradient(135deg, #ef4444, #f97316, #eab308, #22c55e, #3b82f6, #8b5cf6)' },
]

const flatIconArt = {
  brand: (
    <>
      <path d="M4.2 16.8 14.9 6.1a2.15 2.15 0 0 1 3.04 0l1.96 1.96a2.15 2.15 0 0 1 0 3.04L9.2 21.4l-5.55.55z" fill="#10b981" />
      <path d="m14.9 6.1 4.1 4.1M9.2 21.4l-1.55-4.9M7.65 16.5l12.25-12.25" fill="none" stroke="#064e3b" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10.65" cy="18.15" r=".85" fill="#ffffff" />
      <path d="M3.1 21.95c2.25-.3 3.7-.05 5.15.75-2.25.8-4.15.75-5.15-.75z" fill="#60a5fa" />
    </>
  ),
  lessons: (
    <>
      <path fill="#60a5fa" d="M3 5.5c3.2-.8 6.2.1 9 2.5v11c-2.8-2.4-5.8-3.3-9-2.5z" />
      <path fill="#34d399" d="M21 5.5c-3.2-.8-6.2.1-9 2.5v11c2.8-2.4 5.8-3.3 9-2.5z" />
      <path d="M12 8v11" fill="none" stroke="#fff" strokeWidth="1.5" />
    </>
  ),
  dictionary: (
    <>
      <rect x="3" y="4" width="8" height="16" rx="2" fill="#f59e0b" />
      <rect x="13" y="6" width="8" height="14" rx="2" fill="#8b5cf6" />
      <path d="M5.5 8h3M5.5 11h3M15.5 10h3M15.5 13h3" stroke="#fff" strokeLinecap="round" strokeWidth="1.5" />
    </>
  ),
  quiz: (
    <>
      <rect x="4" y="4" width="16" height="18" rx="3" fill="#60a5fa" />
      <rect x="8" y="2" width="8" height="5" rx="2" fill="#fbbf24" />
      <path d="m7.5 12 1.5 1.5 2.5-3M13.5 12H17M7.5 17l1.5 1.5 2.5-3M13.5 17H17" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </>
  ),
  notes: (
    <>
      <path fill="#a78bfa" d="M6 2h8l5 5v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2" />
      <path fill="#ddd6fe" d="M14 2v5h5" />
      <path fill="#fbbf24" d="m8 16 6.8-6.8 2 2L10 18H8z" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3.2" fill="#f8fafc" />
      <path fill="#94a3b8" d="m20.5 13.2.1-1.2-.1-1.2-2.1-.7a7.8 7.8 0 0 0-.7-1.7l1.1-1.9-1.7-1.7-1.9 1.1a7.8 7.8 0 0 0-1.7-.7L12.8 3h-1.6l-.7 2.1a7.8 7.8 0 0 0-1.7.7L6.9 4.7 5.2 6.4l1.1 1.9a7.8 7.8 0 0 0-.7 1.7l-2.1.7.1 1.2-.1 1.2 2.1.7c.2.6.4 1.2.7 1.7l-1.1 1.9 1.7 1.7 1.9-1.1c.5.3 1.1.5 1.7.7l.7 2.1h1.6l.7-2.1c.6-.2 1.2-.4 1.7-.7l1.9 1.1 1.7-1.7-1.1-1.9c.3-.5.5-1.1.7-1.7z" />
      <circle cx="12" cy="12" r="3.2" fill="#fff" />
    </>
  ),
  statistics: (
    <>
      <rect x="3" y="11" width="4" height="9" rx="1" fill="#60a5fa" />
      <rect x="10" y="7" width="4" height="13" rx="1" fill="#34d399" />
      <rect x="17" y="3" width="4" height="17" rx="1" fill="#a78bfa" />
      <path d="m3 8 5-4 4 3 7-5" fill="none" stroke="#22c55e" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </>
  ),
  book: (
    <>
      <path d="M3 5.5c3.2-.8 6.2.1 9 2.5v13c-2.8-2.4-5.8-3.3-9-2.5z" fill="#60a5fa" />
      <path d="M21 5.5c-3.2-.8-6.2.1-9 2.5v13c2.8-2.4 5.8-3.3 9-2.5z" fill="#34d399" />
      <path d="M12 8v13" stroke="#e2e8f0" strokeWidth="1.2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" fill="#60a5fa" />
      <path d="M7 3v5M17 3v5" fill="none" stroke="#93c5fd" strokeLinecap="round" strokeWidth="2" />
      <path d="M3 10h18" stroke="#dbeafe" strokeWidth="1.5" />
      <rect x="7" y="13" width="3" height="3" rx=".5" fill="#dbeafe" />
      <rect x="14" y="13" width="3" height="3" rx=".5" fill="#dbeafe" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" fill="#60a5fa" />
      <ellipse cx="12" cy="12" rx="4.5" ry="9" fill="none" stroke="#dbeafe" strokeWidth="1.5" />
      <path d="M3 12h18M5.5 7h13M5.5 17h13" fill="none" stroke="#dbeafe" strokeWidth="1.2" />
    </>
  ),
  graduation: (
    <>
      <path fill="#34d399" d="m2 8 10-5 10 5-10 5z" />
      <path fill="#60a5fa" d="M5 10v5c4.2 3.2 9.8 3.2 14 0v-5l-7 3.5z" />
      <path d="M21 8v7" stroke="#f59e0b" strokeLinecap="round" strokeWidth="2" />
      <circle cx="21" cy="16.5" r="1.5" fill="#f59e0b" />
    </>
  ),
  trophy: (
    <>
      <path fill="#fbbf24" d="M7 3h10v5a5 5 0 0 1-10 0z" />
      <path fill="#f59e0b" d="M7 5H3v2a5 5 0 0 0 5 5V9a4 4 0 0 1-1-4m10 0h4v2a5 5 0 0 1-5 5V9a4 4 0 0 0 1-4" />
      <path fill="#d97706" d="M10 12h4v5h-4zM7 18h10v3H7z" />
    </>
  ),
  audio: (
    <>
      <path fill="#60a5fa" d="M3 9v6h4l5 4V5L7 9z" />
      <path d="M15 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12" fill="none" stroke="#34d399" strokeLinecap="round" strokeWidth="2" />
    </>
  ),
  correct: (
    <>
      <circle cx="12" cy="12" r="10" fill="#10b981" />
      <path d="m7 12 3.2 3.2L17.5 8" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
    </>
  ),
  incorrect: (
    <>
      <circle cx="12" cy="12" r="10" fill="#ef6a58" />
      <path d="m8.5 8.5 7 7m0-7-7 7" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="2.2" />
    </>
  ),
}

const FlatIcon = ({ name, className = '' }) => (
  <svg
    className={`flat-icon ${className}`}
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    {flatIconArt[name]}
  </svg>
)

const playQuizSound = (isCorrect, enabled = true, audioContextRef) => {
  if (!enabled) return

  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return

  if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
    audioContextRef.current = new AudioContextClass()
  }
  const audioContext = audioContextRef.current

  const playTone = () => {
    if (audioContext.state !== 'running') return

    const oscillator = audioContext.createOscillator()
    const gain = audioContext.createGain()
    const startTime = audioContext.currentTime

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(isCorrect ? 520 : 330, startTime)
    oscillator.frequency.exponentialRampToValueAtTime(isCorrect ? 880 : 165, startTime + 0.18)
    gain.gain.setValueAtTime(0.0001, startTime)
    gain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.22)
    oscillator.connect(gain)
    gain.connect(audioContext.destination)
    oscillator.addEventListener('ended', () => {
      oscillator.disconnect()
      gain.disconnect()
    }, { once: true })
    oscillator.start(startTime)
    oscillator.stop(startTime + 0.23)
  }

  if (audioContext.state !== 'running') {
    void audioContext.resume()
      .then(playTone)
      .catch((error) => console.error('Test ovozini ishga tushirib bo‘lmadi:', error))
    return
  }

  playTone()
}

const getLocalDateKey = (date) => [
  date.getFullYear(),
  String(date.getMonth() + 1).padStart(2, '0'),
  String(date.getDate()).padStart(2, '0'),
].join('-')

const optimizeProfileImage = (file) => new Promise((resolve, reject) => {
  const imageUrl = URL.createObjectURL(file)
  const image = new Image()

  image.onload = () => {
    URL.revokeObjectURL(imageUrl)
    try {
      if (!image.naturalWidth || !image.naturalHeight) {
        throw new Error('Tanlangan rasm o‘lchami noto‘g‘ri.')
      }

      const maxSize = 512
      const scale = Math.min(1, maxSize / Math.max(image.naturalWidth, image.naturalHeight))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))

      const context = canvas.getContext('2d')
      if (!context) throw new Error('Rasmni qayta ishlash uchun canvas ochilmadi.')

      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      resolve(canvas.toDataURL('image/jpeg', 0.82))
    } catch (error) {
      reject(error)
    }
  }

  image.onerror = () => {
    URL.revokeObjectURL(imageUrl)
    reject(new Error('Tanlangan rasmni ochib bo‘lmadi.'))
  }

  image.src = imageUrl
})

const shuffleItems = (items) => {
  const shuffledItems = [...items]
  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    const item = shuffledItems[index]
    shuffledItems[index] = shuffledItems[randomIndex]
    shuffledItems[randomIndex] = item
  }

  return shuffledItems
}

const shuffleQuizQuestions = (questions, previousFirstQuestion) => {
  const shuffledQuestions = shuffleItems(questions)
  if (shuffledQuestions.length > 1 && shuffledQuestions[0].q === previousFirstQuestion) {
    const firstQuestion = shuffledQuestions[0]
    shuffledQuestions[0] = shuffledQuestions[1]
    shuffledQuestions[1] = firstQuestion
  }

  return shuffledQuestions
}

const selectQuizWords = (words, usedIndices, questionCount) => {
  const indexedWords = words.map((word, index) => ({ word, index }))
  const used = new Set(usedIndices)
  const unusedWords = shuffleItems(indexedWords.filter(({ index }) => !used.has(index)))
  const selectedFresh = unusedWords.slice(0, questionCount)
  const selectedIndices = new Set(selectedFresh.map(({ index }) => index))
  const refillWords = shuffleItems(indexedWords.filter(({ index }) => !selectedIndices.has(index)))
  const selectedWords = [
    ...selectedFresh,
    ...refillWords.slice(0, questionCount - selectedFresh.length),
  ]
  const nextUsedIndices = new Set([...used, ...selectedFresh.map(({ index }) => index)])

  return {
    selectedWords,
    nextUsedIndices: nextUsedIndices.size >= indexedWords.length ? [] : [...nextUsedIndices],
  }
}

const makeWordQuizQuestion = (word, questionType, language) => {
  const questionForms = {
    ar: [
      { q: `«${word.word}» so‘zining o‘zbekcha ma’nosi qaysi?`, opts: [word.meaning], ans: word.meaning },
      { q: `«${word.meaning}» arab tilida qanday yoziladi?`, opts: [word.word], ans: word.word },
      { q: `«${word.read}» o‘qilishiga mos arabcha so‘zni tanlang.`, opts: [word.word], ans: word.word },
    ],
    en: [
      { q: `«${word.word}» inglizcha so‘zining ma’nosi nima?`, opts: [word.meaning], ans: word.meaning },
      { q: `«${word.meaning}» ingliz tilida qanday aytiladi?`, opts: [word.word], ans: word.word },
      { q: `«${word.word}» so‘zining talaffuzini tanlang.`, opts: [word.read], ans: word.read },
    ],
    ru: [
      { q: `«${word.word}» ruscha so‘zining o‘zbekcha ma’nosi qaysi?`, opts: [word.meaning], ans: word.meaning },
      { q: `«${word.meaning}» rus tilida qanday yoziladi?`, opts: [word.word], ans: word.word },
      { q: `«${word.read}» talaffuziga mos ruscha so‘zni tanlang.`, opts: [word.word], ans: word.word },
    ],
    uz: [
      { q: `«${word.word}» so‘zining izohi qaysi?`, opts: [word.meaning], ans: word.meaning },
      { q: `«${word.meaning}» qaysi o‘zbekcha so‘zga mos?`, opts: [word.word], ans: word.word },
      { q: `«${word.word}» so‘zining yozilishini tanlang.`, opts: [word.word], ans: word.word },
    ],
  }

  return questionForms[language][questionType]
}

function App() {
  const [selectedLang, setSelectedLang] = useState('ar')
  const quizAudioContextRef = useRef(null)
  const [activeTab, setActiveTab] = useState('lessons')
  const [introVisible, setIntroVisible] = useState(true)
  const [wordCategory, setWordCategory] = useState('Barchasi')
  const [dictionaryAudioNotice, setDictionaryAudioNotice] = useState('')
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('osontil_theme')
    return ['white', 'gray', 'dark'].includes(savedTheme) ? savedTheme : 'white'
  })
  const [score, setScore] = useState(() => Number(localStorage.getItem('osontil_score')) || 0)
  const [qIndex, setQIndex] = useState(0)
  const [quizQuestions, setQuizQuestions] = useState([])
  const [feedback, setFeedback] = useState('')
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [notes, setNotes] = useState(() => localStorage.getItem('osontil_notes') || '')
  const [hearts, setHearts] = useState(() => Number(localStorage.getItem('osontil_hearts')) || 5)
  const [streak, setStreak] = useState(() => Number(localStorage.getItem('osontil_streak')) || 0)
  const [lessonIndex, setLessonIndex] = useState(null)
  const [lessonQuestionIndex, setLessonQuestionIndex] = useState(0)
  const [lessonAnswer, setLessonAnswer] = useState('')
  const [lessonFeedback, setLessonFeedback] = useState('')
  const [lessonFinished, setLessonFinished] = useState(false)
  const [activeUnitIndex, setActiveUnitIndex] = useState(null)
  const [quizFinished, setQuizFinished] = useState(false)
  const [quizHearts, setQuizHearts] = useState(5)
  const [quizCorrect, setQuizCorrect] = useState(0)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [dailyActivityOpen, setDailyActivityOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileImageInputRef = useRef(null)
  const [profileImage, setProfileImage] = useState(() =>
    localStorage.getItem('osontil_profile_image') || ''
  )
  const [profileFrameId, setProfileFrameId] = useState(() => {
    const savedFrameId = Number(localStorage.getItem('osontil_profile_frame'))
    return profileFrames.some((frame) => frame.id === savedFrameId) ? savedFrameId : 0
  })
  const [dailyGiftOpenedDate, setDailyGiftOpenedDate] = useState(() =>
    localStorage.getItem('osontil_daily_gift_opened_date') || ''
  )
  const [profileImageError, setProfileImageError] = useState('')
  const [profileName, setProfileName] = useState(() =>
    localStorage.getItem('osontil_profile_name')?.trim() || 'Oson_Til'
  )
  const [profileTagline, setProfileTagline] = useState(() =>
    (localStorage.getItem('osontil_profile_tagline') || "Til o‘rganaman").slice(0, 15)
  )
  const [namePromptOpen, setNamePromptOpen] = useState(() => {
    const savedName = localStorage.getItem('osontil_profile_name')?.trim()
    return (!savedName || savedName === 'Oson_Til')
      && localStorage.getItem('osontil_name_prompt_dismissed') !== 'true'
  })
  const [namePromptDraft, setNamePromptDraft] = useState(() =>
    localStorage.getItem('osontil_profile_name')?.trim() || 'Oson_Til'
  )
  const [profileEditing, setProfileEditing] = useState(false)
  const [profileDraftName, setProfileDraftName] = useState(profileName)
  const [profileDraftTagline, setProfileDraftTagline] = useState(profileTagline)
  const [lastLessonDate, setLastLessonDate] = useState(() =>
    localStorage.getItem('osontil_last_lesson_date') || getLocalDateKey(new Date())
  )
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [assistantInput, setAssistantInput] = useState('')
  const [assistantHelp, setAssistantHelp] = useState(null)
  const [assistantLoading, setAssistantLoading] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [assistantMessages, setAssistantMessages] = useState([
    {
      role: 'assistant',
      text: 'Salom! Men Lingvo AI yordamchisiman. Sayt, darslar yoki lug‘at bo‘yicha savolingizni yozing.',
    },
  ])
  const [quizSoundEnabled, setQuizSoundEnabled] = useState(() =>
    localStorage.getItem('osontil_quiz_sound') !== 'false'
  )
  const [lessonLockEnabled, setLessonLockEnabled] = useState(() =>
    localStorage.getItem('osontil_lesson_lock') !== 'false'
  )
  const [today, setToday] = useState(() => getLocalDateKey(new Date()))
  const [activityDays, setActivityDays] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('osontil_activity_days')) || []
      return saved.includes(today) ? saved : [...saved, today]
    } catch {
      return [today]
    }
  })
  const [dailyXp, setDailyXp] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('osontil_daily_goal')) || {}
    return saved.date === today ? Number(saved.xp) || 0 : 0
  })
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('osontil_completed_lessons')) || {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem('osontil_score', score)
  }, [score])

  useEffect(() => {
    localStorage.setItem('osontil_notes', notes)
  }, [notes])

  useEffect(() => {
    localStorage.setItem('osontil_hearts', hearts)
  }, [hearts])

  useEffect(() => {
    localStorage.setItem('osontil_streak', streak)
  }, [streak])

  useEffect(() => {
    localStorage.setItem('osontil_completed_lessons', JSON.stringify(completedLessons))
  }, [completedLessons])

  useEffect(() => {
    localStorage.setItem('osontil_daily_goal', JSON.stringify({ date: today, xp: dailyXp }))
  }, [today, dailyXp])

  useEffect(() => {
    localStorage.setItem('osontil_activity_days', JSON.stringify(activityDays))
  }, [activityDays])

  useEffect(() => {
    const dateCheck = window.setInterval(() => {
      const nextDate = getLocalDateKey(new Date())
      if (nextDate === today) return

      setToday(nextDate)
      setDailyXp(0)
      setActivityDays((days) => days.includes(nextDate) ? days : [...days, nextDate])
    }, 60_000)

    return () => window.clearInterval(dateCheck)
  }, [today])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('osontil_theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('osontil_lesson_lock', lessonLockEnabled ? 'true' : 'false')
  }, [lessonLockEnabled])

  useEffect(() => {
    localStorage.setItem('osontil_quiz_sound', quizSoundEnabled ? 'true' : 'false')
  }, [quizSoundEnabled])

  useEffect(() => {
    localStorage.setItem('osontil_profile_name', profileName)
  }, [profileName])

  useEffect(() => {
    localStorage.setItem('osontil_profile_tagline', profileTagline)
  }, [profileTagline])

  useEffect(() => {
    if (profileImage) {
      localStorage.setItem('osontil_profile_image', profileImage)
    } else {
      localStorage.removeItem('osontil_profile_image')
    }
  }, [profileImage])

  useEffect(() => {
    localStorage.setItem('osontil_profile_frame', String(profileFrameId))
  }, [profileFrameId])

  useEffect(() => {
    localStorage.setItem('osontil_daily_gift_opened_date', dailyGiftOpenedDate)
  }, [dailyGiftOpenedDate])

  useEffect(() => {
    localStorage.setItem('osontil_last_lesson_date', lastLessonDate)
  }, [lastLessonDate])

  useEffect(() => {
    const updateScrollTopVisibility = () => setShowScrollTop(window.scrollY > 240)
    updateScrollTopVisibility()
    window.addEventListener('scroll', updateScrollTopVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollTopVisibility)
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroVisible(false), 3000)
    return () => window.clearTimeout(timer)
  }, [])

  const current = courseData[selectedLang]
  const selectedProfileFrame = profileFrames.find((frame) => frame.id === profileFrameId)
  const quizQuestionCount = quizQuestions.length || current.quizzes.length
  const activeQuestion = quizQuestions[qIndex] || current.quizzes[qIndex]
  const getFourQuizOptions = (question) => {
    const options = [...new Set([...question.opts, question.ans])].slice(0, 4)
    const fields = ['word', 'read', 'meaning']
    const matchingField = fields.find((field) =>
      current.words.some((item) => item[field] === question.ans))
    const optionFieldMatches = fields
      .map((field) => ({
        field,
        matches: options.filter((option) => current.words.some((item) => item[field] === option)).length,
      }))
      .sort((a, b) => b.matches - a.matches)
    const bestField = matchingField || (optionFieldMatches[0]?.matches ? optionFieldMatches[0].field : null)
    const getScript = (value) => {
      if (/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(value)) return 'arabic'
      if (/[\u0400-\u04FF]/.test(value)) return 'cyrillic'
      return 'latin'
    }
    const candidates = bestField
      ? current.words.map((item) => item[bestField])
      : [
        ...current.quizzes.flatMap((item) => [...item.opts, item.ans]),
        ...current.words.flatMap((item) => [item.word, item.read, item.meaning]),
      ].filter((candidate) => getScript(candidate) === getScript(question.ans))

    for (const candidate of candidates) {
      if (!options.includes(candidate)) options.push(candidate)
      if (options.length === 4) break
    }

    return options.slice(0, 4)
  }
  const [questionLead, ...questionRest] = activeQuestion.q.split(' ')
  const wordCategories = [
    'Barchasi',
    ...new Set(current.words.map((item) => item.category || 'Umumiy')),
  ]
  const visibleWords = wordCategory === 'Barchasi'
    ? current.words
    : current.words.filter((item) => (item.category || 'Umumiy') === wordCategory)

  // Ovozli o'qish funksiyasi
  const speakWord = (text, langCode) => {
    let spokenText = text
    let speechLang = langCode

    if (speechLang.startsWith('uz')) {
      spokenText = text
        .replace(/o(?:‘|’|ʻ|')/gi, 'у')
        .replace(/g(?:‘|’|ʻ|')/gi, 'г')
        .replace(/sh/gi, 'ш')
        .replace(/ch/gi, 'ч')
        .replace(/x/gi, 'х')
        .replace(/a/gi, 'а')
        .replace(/b/gi, 'б')
        .replace(/d/gi, 'д')
        .replace(/e/gi, 'э')
        .replace(/f/gi, 'ф')
        .replace(/g/gi, 'г')
        .replace(/h/gi, 'х')
        .replace(/i/gi, 'и')
        .replace(/j/gi, 'дж')
        .replace(/k/gi, 'к')
        .replace(/l/gi, 'л')
        .replace(/m/gi, 'м')
        .replace(/n/gi, 'н')
        .replace(/o/gi, 'о')
        .replace(/p/gi, 'п')
        .replace(/q/gi, 'к')
        .replace(/r/gi, 'р')
        .replace(/s/gi, 'с')
        .replace(/t/gi, 'т')
        .replace(/u/gi, 'у')
        .replace(/v/gi, 'в')
        .replace(/y/gi, 'й')
        .replace(/z/gi, 'з')
      speechLang = 'ru-RU'
    }

    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setDictionaryAudioNotice('Bu brauzer ovozli o‘qishni qo‘llamaydi.')
      return
    }

    const synthesis = window.speechSynthesis
    synthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(spokenText)
    const normalizedLang = speechLang.toLowerCase()
    const shortLang = normalizedLang.split('-')[0]
    const voices = synthesis.getVoices()
    const voice = voices.find((item) =>
      item.lang.toLowerCase().replace('_', '-') === normalizedLang
    ) || voices.find((item) =>
      item.lang.toLowerCase().startsWith(shortLang)
    )

    if (!voice && voices.length) {
      const languageNames = { ar: 'Arabcha', en: 'Inglizcha', ru: 'Ruscha', uz: 'O‘zbekcha' }
      setDictionaryAudioNotice(
        `${languageNames[langCode.split('-')[0]] || langCode} ovozi qurilmada topilmadi. Windows sozlamalaridan shu til uchun nutq ovozini o‘rnating.`
      )
      return
    }

    setDictionaryAudioNotice('')
    utterance.lang = speechLang
    utterance.rate = 0.85
    utterance.pitch = 1
    if (voice) utterance.voice = voice
    synthesis.speak(utterance)
  }

  const handleLangChange = (id) => {
    setSelectedLang(id)
    setDictionaryAudioNotice('')
    setQuizQuestions([])
    setQIndex(0)
    setFeedback('')
    setSelectedAnswer('')
    setWordCategory('Barchasi')
    setActiveUnitIndex(null)
    setQuizFinished(false)
    setQuizHearts(5)
    setQuizCorrect(0)
  }

  const startQuiz = () => {
    const historyKey = `osontil_seen_quiz_words_${selectedLang}`
    let usedIndices = []
    try {
      const savedIndices = JSON.parse(localStorage.getItem(historyKey) || '[]')
      if (Array.isArray(savedIndices)) {
        usedIndices = savedIndices.filter((index) =>
          Number.isInteger(index) && index >= 0 && index < current.words.length
        )
      }
    } catch {
      usedIndices = []
    }

    const { selectedWords, nextUsedIndices } = selectQuizWords(
      current.words,
      usedIndices,
      current.quizzes.length,
    )
    localStorage.setItem(historyKey, JSON.stringify(nextUsedIndices))
    const questions = selectedWords.map(({ word }, index) =>
      makeWordQuizQuestion(word, index % 3, selectedLang)
    )
    setQuizQuestions(shuffleQuizQuestions(questions, quizQuestions[0]?.q))
    setQIndex(0)
    setFeedback('')
    setSelectedAnswer('')
    setQuizFinished(false)
    setQuizHearts(5)
    setQuizCorrect(0)
    setActiveTab('quiz')
  }

  const awardXp = (amount) => {
    setScore((value) => value + amount)
    setDailyXp((value) => value + amount)
    setActivityDays((days) => days.includes(today) ? days : [...days, today])
  }

  const getQuizExplanation = () => {
    const answer = activeQuestion.ans
    const matchingWord = current.words.find((item) =>
      item.word === answer || item.read === answer || item.meaning === answer
    )

    if (!matchingWord) return `«${answer}» — bu savolga to‘g‘ri javob.`
    return `«${matchingWord.word}» — ${matchingWord.meaning}.`
  }

  const checkAnswer = (opt) => {
    if (feedback) return
    const correctAns = activeQuestion.ans
    const isCorrect = opt === correctAns
    setSelectedAnswer(opt)
    playQuizSound(isCorrect, quizSoundEnabled, quizAudioContextRef)

    if (isCorrect) {
      setFeedback("To'g'ri javob! +10 ball")
      awardXp(10)
      setQuizCorrect((value) => value + 1)
      setStreak((value) => value + 1)
    } else {
      setFeedback(`Noto'g'ri. To'g'ri javob: ${correctAns}`)
      setQuizHearts((value) => Math.max(0, value - 1))
    }
  }

  const nextQuestion = () => {
    if (qIndex + 1 >= quizQuestionCount || quizHearts === 0) {
      setQuizFinished(true)
      setFeedback('')
      setSelectedAnswer('')
      return
    }
    setFeedback('')
    setSelectedAnswer('')
    setQIndex((prev) => prev + 1)
  }

  const sectionIndex = Math.min(activeUnitIndex ?? 0, Object.keys(unitLessonNames).length - 1)
  const lessonStartIndex = sectionIndex * unitLessonNames[sectionIndex].length + (lessonIndex ?? 0)
  const lessonWords = lessonIndex !== null
    ? Array.from({ length: 3 }, (_, offset) =>
      current.words[(lessonStartIndex * 3 + offset) % current.words.length]
    )
    : []
  const lessonExercises = lessonWords.map((word, index) =>
    makeWordQuizQuestion(word, index, selectedLang)
  )
  const startProfileEditing = () => {
    setProfileDraftName(profileName)
    setProfileDraftTagline(profileTagline)
    setProfileEditing(true)
  }
  const saveProfileEditing = () => {
    const nextName = profileDraftName.trim()
    if (nextName) setProfileName(nextName)
    setProfileTagline((profileDraftTagline.trim() || "Til o‘rganaman").slice(0, 15))
    setProfileEditing(false)
  }
  const dismissNamePrompt = () => {
    localStorage.setItem('osontil_name_prompt_dismissed', 'true')
    setNamePromptOpen(false)
  }
  const savePromptName = (event) => {
    event.preventDefault()
    const nextName = namePromptDraft.trim()
    if (!nextName) return
    setProfileName(nextName.slice(0, 10))
    dismissNamePrompt()
  }
  const handleProfileImageChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    setProfileImageError('')
    if ((file.type && !file.type.startsWith('image/')) || file.size > 20 * 1024 * 1024) {
      setProfileImageError('20 MB dan kichik rasm faylini tanlang.')
      event.target.value = ''
      return
    }

    try {
      const optimizedImage = await optimizeProfileImage(file)
      setProfileImage(optimizedImage)
    } catch (error) {
      console.error('Profil rasmini yuklab bo‘lmadi.', error)
      setProfileImageError('Rasmni yuklab bo‘lmadi. Boshqa rasm tanlab ko‘ring.')
    } finally {
      event.target.value = ''
    }
  }
  const markLessonVisit = () => setLastLessonDate(getLocalDateKey(new Date()))
  const startLesson = (index) => {
    markLessonVisit()
    if (hearts === 0) setHearts(5)
    setLessonIndex(index)
    setLessonQuestionIndex(0)
    setLessonAnswer('')
    setLessonFeedback('')
    setLessonFinished(false)
    setActiveTab('lesson-practice')
  }

  const checkLessonAnswer = (option) => {
    if (lessonFeedback || lessonFinished) return

    const exercise = lessonExercises[lessonQuestionIndex]
    const isCorrect = option === exercise.ans
    setLessonAnswer(option)
    playQuizSound(isCorrect, quizSoundEnabled, quizAudioContextRef)

    if (isCorrect) {
      setLessonFeedback('correct')
      awardXp(5)
      setStreak((value) => value + 1)
    } else {
      setLessonFeedback('incorrect')
      setHearts((value) => Math.max(0, value - 1))
    }
  }

  const nextLessonQuestion = () => {
    if (lessonQuestionIndex + 1 >= lessonExercises.length) {
      setLessonFinished(true)
      setCompletedLessons((value) => ({
        ...value,
        [`${selectedLang}-${activeUnitIndex}-${lessonIndex}`]: true,
      }))
      awardXp(20)
      setLessonFeedback('')
      return
    }

    setLessonQuestionIndex((value) => value + 1)
    setLessonAnswer('')
    setLessonFeedback('')
  }

  const exitLesson = () => {
    setActiveTab('lessons')
    setLessonIndex(null)
    setLessonFinished(false)
  }

  const openDailyGift = () => {
    if (dailyGiftOpenedDate === today) return

    const availableFrames = profileFrames.filter((frame) => frame.id !== profileFrameId)
    const reward = availableFrames[Math.floor(Math.random() * availableFrames.length)]
    setProfileFrameId(reward.id)
    setDailyGiftOpenedDate(today)
  }

  const getAssistantReply = (question) => {
    const query = question.toLocaleLowerCase()

    if (/qanday|qanaqa|qanqa|how/.test(query)) {
      const helpTopics = [
        {
          match: /sozlama|settings|mavzu|theme/,
          action: 'settings',
          guide: 'O‘ng yuqoridagi ⚙️ tugmasini bosing. Sozlamalarda mavzu, dars qulfi va test ovozini o‘zgartirasiz.',
        },
        {
          match: /lug'at|lug‘at|lugat|dictionary|tarjima|so'z|soz/,
          action: 'dictionary',
          guide: 'Yuqoridagi “Lug‘at” bo‘limini oching. Kerakli tilni tanlab, so‘z ma’nosi va talaffuzini ko‘ring.',
        },
        {
          match: /test|quiz/,
          action: 'quiz',
          guide: '“Testlar” bo‘limiga o‘ting va to‘g‘ri javobni tanlang. Har bir to‘g‘ri javob ball beradi.',
        },
        {
          match: /qayd|eslatma|yondaftarcha|note/,
          action: 'notes',
          guide: '“Yondaftarcha” bo‘limini ochib, qaydlaringizni yozing. Ular avtomatik saqlanadi.',
        },
        {
          match: /dars|lesson/,
          action: 'lessons',
          guide: '“Darslar” bo‘limini tanlang, so‘ng kerakli bo‘lim kartasini bosing.',
        },
      ]
      const helpTopic = helpTopics.find((topic) => topic.match.test(query))
      setAssistantHelp(helpTopic || {
        action: null,
        guide: 'O‘ngdagi robot yordamchisidan foydalanib, saytdagi darslar, lug‘at, testlar, qaydlar yoki sozlamalar haqida so‘rashingiz mumkin.',
      })
      return 'Qaysi usul qulay? Men kerakli bo‘limni o‘zim ochib beraman yoki qadam-baqadam o‘rgataman.'
    }

    setAssistantHelp(null)

    if (/sozlama|settings|mavzu|theme/.test(query)) {
      setSettingsOpen(true)
      return 'Sozlamalarni ochdim. Bu yerdan sayt mavzusini, darslar qulflanishini va test ovozini o‘zgartirishingiz mumkin.'
    }

    if (/lug'at|lug‘at|lugat|dictionary/.test(query)) {
      setWordCategory('Barchasi')
      setActiveTab('dictionary')
      return `“${current.name}” lug‘atini ochdim. So‘zlarni qidirib, tarjima va talaffuzini ko‘rishingiz mumkin.`
    }

    if (/test|quiz/.test(query)) {
      startQuiz()
      return 'Testlar bo‘limini ochdim. Javob variantini tanlab, bilimingizni tekshiring!'
    }

    if (/qayd|eslatma|yondaftarcha|note/.test(query)) {
      setActiveTab('notes')
      return 'Yondaftarchani ochdim. Qaydlaringiz avtomatik saqlanadi.'
    }

    if (/dars|lesson/.test(query)) {
      setActiveTab('lessons')
      return `“${current.name}” darslari ochildi. Dars bo‘limini tanlab, o‘rganishni boshlang.`
    }

    if (/ball|xp|score/.test(query)) {
      return `Sizda hozir ${score} ball bor. Dars va testlarni bajarib, yana ball to‘plashingiz mumkin.`
    }

    const requestedCourse = Object.entries(courseData).find(([, course]) =>
      query.includes(course.name.toLocaleLowerCase())
    )?.[1] || current
    const matchingWord = requestedCourse.words.find((item) =>
      [item.word, item.read, item.meaning].some((value) =>
        query.includes(value.toLocaleLowerCase())
      )
    )

    if (matchingWord) {
      return `${matchingWord.word} (${matchingWord.read}) — ${matchingWord.meaning}.`
    }

    if (/til|language/.test(query)) {
      const languages = Object.values(courseData).map((course) => course.name).join(', ')
      return `Saytda quyidagi kurslar bor: ${languages}. Chap menyudan tilni tanlashingiz mumkin.`
    }

    return 'Men Oson Til saytidan foydalanishda yordam beraman: darslar, lug‘at, testlar, yondaftarcha va sozlamalar haqida so‘rashingiz mumkin. Masalan, “kitob tarjimasi” yoki “testlarni och”.'
  }

  const chooseAssistantHelp = (choice) => {
    if (!assistantHelp) return

    if (choice === 'open') {
      switch (assistantHelp.action) {
        case 'settings':
          setSettingsOpen(true)
          break
        case 'dictionary':
          setWordCategory('Barchasi')
          setActiveTab('dictionary')
          break
        case 'quiz':
          startQuiz()
          break
        case 'notes':
          setActiveTab('notes')
          break
        case 'lessons':
          setActiveTab('lessons')
          break
        default:
          break
      }
    }

    const reply = choice === 'guide'
      ? assistantHelp.guide
      : assistantHelp.action
        ? 'Kerakli bo‘limni ochdim. Endi davom etishingiz mumkin.'
        : 'Qaysi bo‘limni ochay: darslar, lug‘at, testlar, yondaftarcha yoki sozlamalar?'
    setAssistantMessages((messages) => [...messages, { role: 'assistant', text: reply }])
    setAssistantHelp(null)
  }

  const findDictionaryTranslation = (question) => {
    const query = question.toLocaleLowerCase()
    const courses = [current, ...Object.values(courseData).filter((course) => course !== current)]
    const match = courses
      .flatMap((course) => course.words)
      .find((item) =>
        [item.word, item.read, item.meaning].some((value) =>
          value.length > 1 && query.includes(value.toLocaleLowerCase())
        )
      )

    return match ? `${match.word} (${match.read}) — ${match.meaning}.` : null
  }

  const translateWithMyMemory = async (question) => {
    const query = question.toLocaleLowerCase()
    const isArabic = /[\u0600-\u06FF]/.test(question)
    const isCyrillic = /[\u0400-\u04FF]/.test(question)
    const fromHint = query.match(/(?:from\s+)?(ingliz(?:cha)?|english|rus(?:cha)?|russian|arab(?:cha)?|arabic|o['‘’ʻ]?zbek(?:cha)?|uzbek)(?:\s+tili)?dan/)
    const toHint = query.match(/(?:to\s+|into\s+|)(ingliz(?:cha)?|english|rus(?:cha)?|russian|arab(?:cha)?|arabic|o['‘’ʻ]?zbek(?:cha)?|uzbek)(?:\s+tili)?(?:ga|iga|dan)?/)
    const languageCode = (hint) => (
      /ingliz|english/.test(hint) ? 'en'
        : /rus|russian/.test(hint) ? 'ru'
          : /arab/.test(hint) ? 'ar'
            : 'uz'
    )

    let sourceLanguage = fromHint ? languageCode(fromHint[1]) : null
    let targetLanguage = toHint && /(?:ga|iga|into|to)/.test(query) ? languageCode(toHint[1]) : null

    if (!sourceLanguage) {
      if (isArabic) sourceLanguage = 'ar'
      else if (isCyrillic) sourceLanguage = 'ru'
      else {
        const cleanedQuery = query
          .replace(/[^a-z\u00C0-\u024F\s]/gi, ' ')
          .trim()
        const words = cleanedQuery.split(/\s+/).filter(Boolean)
        const matchesSelectedLanguage = words.some((word) =>
          current.words.some((item) =>
            [item.word, item.read].some((value) =>
              value && value.toLocaleLowerCase() === word
            )
          )
        )
        sourceLanguage = matchesSelectedLanguage ? selectedLang : 'uz'
      }
    }

    if (!targetLanguage) {
      targetLanguage = sourceLanguage === 'uz' ? selectedLang : 'uz'
    }

    if (sourceLanguage === targetLanguage) {
      sourceLanguage = targetLanguage === 'uz' ? (selectedLang === 'uz' ? 'en' : selectedLang) : 'uz'
    }

    const translationText = question
      .replace(/(?:tarjimasini|tarjimasi|tarjima|translate|translation|meaning|ma['‘’ʻ]?nosi|nimani anglatadi|nima degani|nima|degani|qil(?:ib)?|ber|so['‘’ʻ]?zining|so['‘’ʻ]?zi|word|what does|what is|please|iltimos)/gi, ' ')
      .replace(/(?:from|into|to|ingliz(?:cha)?|english|rus(?:cha)?|russian|arab(?:cha)?|arabic|o['‘’ʻ]?zbek(?:cha)?|uzbek)(?:ga|dan)?|tilidan|tiliga|tili/gi, ' ')
      .replace(/[?!.,:;"“”]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()

    if (!translationText) {
      throw new Error('Tarjima qilinadigan so‘z yoki jumlani yozing.')
    }

    if (new TextEncoder().encode(translationText).length > 500) {
      throw new Error('MyMemory bitta so‘rovda 500 baytgacha tarjima qiladi.')
    }

    const params = new URLSearchParams({
      q: translationText,
      langpair: `${sourceLanguage}|${targetLanguage}`,
    })
    const response = await fetch(`https://api.mymemory.translated.net/get?${params.toString()}`)
    if (!response.ok) {
      throw new Error('MyMemory xizmatiga ulanib bo‘lmadi. Internetni tekshirib qayta urinib ko‘ring.')
    }

    const result = await response.json()
    if (result.quotaFinished) {
      throw new Error('MyMemory bepul kunlik 5 000 belgilik limit tugadi.')
    }
    if (result.responseStatus !== 200 || !result.responseData?.translatedText) {
      throw new Error('Bu so‘z uchun tarjima topilmadi.')
    }

    const translatedText = result.responseData.translatedText.trim()
    if (translatedText.toLocaleLowerCase() === translationText.toLocaleLowerCase()) {
      throw new Error('MyMemory bu so‘z uchun mos tarjima topmadi.')
    }

    return `${translationText} — ${translatedText}`
  }

  const sendAssistantMessage = async (event) => {
    event.preventDefault()
    const question = assistantInput.trim()
    if (!question) return

    setAssistantInput('')
    setAssistantHelp(null)
    const userMessage = { role: 'user', text: question }

    if (/tarjima|translate|translation|meaning|ma['‘’ʻ]?nosi|nima\s+degani|inglizcha[?‘’ʻ]?si|ruscha[?‘’ʻ]?si|arabcha[?‘’ʻ]?si|o['‘’ʻ]?zbekcha[?‘’ʻ]?si/.test(question.toLocaleLowerCase())
      && !/qanday|qanaqa|qanqa|how/.test(question.toLocaleLowerCase())
    ) {
      setAssistantMessages((messages) => [...messages, userMessage])
      const targetIsExplicit = /ingliz(?:cha)?ga|ingliz\s+tiliga|to\s+english|into\s+english|english\s+to|rus(?:cha)?ga|rus\s+tiliga|to\s+russian|into\s+russian|arab(?:cha)?ga|arab\s+tiliga|to\s+arabic|into\s+arabic/.test(question.toLocaleLowerCase())
      const localTranslation = targetIsExplicit ? null : findDictionaryTranslation(question)
      if (localTranslation) {
        setAssistantMessages((messages) => [
          ...messages,
          { role: 'assistant', text: localTranslation },
        ])
        return
      }

      setAssistantLoading(true)
      try {
        const translation = await translateWithMyMemory(question)
        setAssistantMessages((messages) => [...messages, { role: 'assistant', text: translation }])
      } catch (error) {
        const reason = error instanceof Error ? error.message : 'Noma’lum xatolik yuz berdi.'
        setAssistantMessages((messages) => [
          ...messages,
          { role: 'assistant', text: `Tarjima bajarilmadi: ${reason}` },
        ])
      } finally {
        setAssistantLoading(false)
      }
      return
    }

    const reply = getAssistantReply(question)
    setAssistantMessages((messages) => [
      ...messages,
      userMessage,
      { role: 'assistant', text: reply },
    ])
  }

  const weekdayLabels = ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh']
  const activityWeek = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(`${today}T12:00:00`)
    date.setDate(date.getDate() - (6 - index))
    const dateKey = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-')
    return {
      dateKey,
      day: date.getDate(),
      label: weekdayLabels[date.getDay()],
      completed: activityDays.includes(dateKey),
      isToday: dateKey === today,
    }
  })

  return (
    <>
      {namePromptOpen && !introVisible && (
        <div className="name-prompt-overlay">
          <section className="name-prompt" role="dialog" aria-modal="true" aria-labelledby="name-prompt-title">
            <h2 id="name-prompt-title">Iltimos, nomingizni o‘zgartiring</h2>
            <form onSubmit={savePromptName}>
              <input
                value={namePromptDraft}
                maxLength={10}
                onChange={(event) => setNamePromptDraft(event.target.value.slice(0, 10))}
                aria-label="Yangi ism"
                placeholder="Ismingiz"
                required
              />
              <button type="submit">Saqlash</button>
            </form>
            <button type="button" className="name-prompt-skip" onClick={dismissNamePrompt}>
              Hozir emas
            </button>
          </section>
        </div>
      )}
      {introVisible && (
        <div className="intro-splash" role="status" aria-label="Oson Til">
          <div className="intro-brand">
            <FlatIcon name="brand" />
            <svg className="intro-name" viewBox="0 0 500 120" role="img" aria-label="Oson Til">
              <text
                className="intro-name-outline"
                x="250"
                y="78"
                textAnchor="middle"
                pathLength="100"
              >
                Oson Til
              </text>
              <text
                className="intro-name-fill"
                x="250"
                y="78"
                textAnchor="middle"
              >
                Oson Til
              </text>
              <circle className="intro-pen" cx="42" cy="78" r="4" />
            </svg>
          </div>
        </div>
      )}
      <div
        className="lms-container"
        style={{
          '--lang-accent': current.accent,
          '--lang-accent-dark': current.accentDark,
          '--brand-blue': '#60a5fa',
        }}
      >
      {/* CHAP TOMONDAGI MENYU */}
      <aside className="sidebar">
        <div className="brand-logo">
          <FlatIcon name="brand" />
          <span className="brand-name">Oson Til</span>
        </div>

        <div className="menu-label">Tillar</div>
        <div className="menu-list">
          {Object.keys(courseData).map((key) => (
            <button
              key={key}
              onClick={() => handleLangChange(key)}
              className={`nav-item ${selectedLang === key ? 'active' : ''}`}
            >
              <span>{courseData[key].flag}</span>
              <span>{courseData[key].name}</span>
            </button>
          ))}
        </div>

        <div className="menu-label desktop-only">Bo'limlar</div>
        <div className="menu-list desktop-only">
          {[...sections]
            .filter((sec) => sec.id !== 'notes')
            .sort((first, second) => {
              if (first.id === 'quiz') return 1
              if (second.id === 'quiz') return -1
              return 0
            })
            .map((sec) => (
              <button
                key={sec.id}
                onClick={() => {
                  if (sec.id === 'quiz') startQuiz()
                  else {
                    if (sec.id === 'lessons') markLessonVisit()
                    setActiveTab(sec.id)
                  }
                }}
                className={`nav-item ${activeTab === sec.id ? 'active' : ''}`}
              >
                <FlatIcon name={sec.icon} />
                <span>{sec.title}</span>
              </button>
            ))}
          <button
            type="button"
            className={`nav-item puzzle-menu-item ${activeTab === 'puzzle' ? 'active' : ''}`}
            onClick={() => setActiveTab('puzzle')}
          >
            <i
              className="fa-solid fa-puzzle-piece fa-fade"
              style={{ color: 'rgb(72, 173, 13)' }}
              aria-hidden="true"
            />
            <span>Puzzle</span>
          </button>
        </div>

        <div className="score-badge">
          <FlatIcon name="trophy" />
          Ball: {score}
        </div>

        <div className="sidebar-footer">
          <a href="https://github.com" target="_blank" rel="noreferrer">
            by Zizu
          </a>
        </div>

        <button
          type="button"
          className="settings-button desktop-settings"
          onClick={() => setProfileOpen(true)}
          aria-label="Profilni ochish"
        >
          <i className="fi fi-bs-user-gear settings-user-icon" aria-hidden="true" />
          <span>Profil</span>
        </button>
      </aside>

      {/* ASOSIY ISHCHI MAYDON */}
      <main className={`main-area ${activeTab === 'quiz' ? 'quiz-active' : ''}`}>
        <header className="page-header">
          <h1>
            {current.flag} {current.name}
          </h1>
          <div className="header-actions">
            <div className="theme-switcher" aria-label="Sayt mavzusi">
              {[
                ['white', 'Oq'],
                ['gray', 'Kulrang'],
                ['dark', 'Qora'],
              ].map(([themeId, label]) => (
                <button
                  key={themeId}
                  type="button"
                  className={`theme-btn ${theme === themeId ? 'active' : ''}`}
                  onClick={() => setTheme(themeId)}
                  aria-pressed={theme === themeId}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="header-score">
              <FlatIcon name="trophy" />
              {score} ball
            </span>
          </div>
        </header>

        {/* Mobil ekranda bo'lim tanlash tugmalari */}
        <div className="mobile-tabs">
          {sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => {
                if (sec.id === 'quiz') startQuiz()
                else {
                  if (sec.id === 'lessons') markLessonVisit()
                  setActiveTab(sec.id)
                }
              }}
              className={`tab-pill ${activeTab === sec.id ? 'active' : ''}`}
            >
              <FlatIcon name={sec.icon} />
              {sec.title}
            </button>
          ))}
        </div>

        <div className="mobile-profile-actions">
          <button
            type="button"
            className="mobile-profile-puzzle"
            onClick={() => setActiveTab('puzzle')}
            aria-label="Puzzle o‘yinini ochish"
          >
            <i
              className="fa-solid fa-puzzle-piece fa-fade"
              style={{ color: 'rgb(72, 173, 13)' }}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            className="settings-button mobile-settings"
            onClick={() => setProfileOpen(true)}
            aria-label="Profilni ochish"
          >
            <i className="fi fi-bs-user-gear settings-user-icon" aria-hidden="true" />
          </button>
        </div>

        {profileOpen && (
          <div
            className="profile-overlay"
            role="presentation"
            onMouseDown={() => setProfileOpen(false)}
          >
            <section
              className={`profile-page ${settingsOpen ? 'profile-background-blur' : ''}`}
              role="dialog"
              aria-modal="true"
              aria-label="Profil"
              onMouseDown={(event) => event.stopPropagation()}
            >
            <header className="profile-header">
              <button
                type="button"
                className="profile-back"
                onClick={() => {
                  setProfileOpen(false)
                }}
                aria-label="Profilni yopish"
              >
                ←
              </button>
              <h2>Profil</h2>
              <button
                type="button"
                className="profile-settings"
                onClick={() => setSettingsOpen(true)}
                aria-label="Sozlamalarni ochish"
              >
                <i className="fi fi-bs-user-gear settings-user-icon" aria-hidden="true" />
              </button>
            </header>

            <div className={`profile-identity ${profileEditing ? 'editing' : ''}`}>
              <button
                type="button"
                className={`profile-avatar ${lastLessonDate === today ? 'active' : 'inactive'} ${selectedProfileFrame ? 'reward-frame' : ''}`}
                style={selectedProfileFrame ? { '--profile-frame-gradient': selectedProfileFrame.gradient } : undefined}
                onClick={() => profileImageInputRef.current?.click()}
                aria-label="Galereyadan profil rasmi tanlash"
                title="Rasm tanlash"
              >
                <img className="profile-avatar-face" src={profileImage || lingvoAiImage} alt="" />
                <span className="profile-status" />
              </button>
              <input
                ref={profileImageInputRef}
                className="profile-image-input"
                type="file"
                accept="image/*"
                onChange={handleProfileImageChange}
                aria-label="Profil rasmi fayli"
              />
              <div className="profile-name-row">
                {profileEditing ? (
                  <form
                    className="profile-edit-fields"
                    onSubmit={(event) => {
                      event.preventDefault()
                      saveProfileEditing()
                    }}
                  >
                    <input
                      value={profileDraftName}
                      maxLength={10}
                      onChange={(event) => setProfileDraftName(event.target.value.slice(0, 10))}
                      aria-label="Profil ismi"
                      placeholder="Profil nomi"
                    />
                    <input
                      value={profileDraftTagline}
                      maxLength={15}
                      onChange={(event) => setProfileDraftTagline(event.target.value.slice(0, 15))}
                      aria-label="Profil tavsifi"
                      placeholder="Profil tavsifi"
                    />
                  </form>
                ) : (
                  <div className="profile-edit-current">
                    <strong>{profileName}</strong>
                    <p>{profileTagline}</p>
                  </div>
                )}
                <button
                  type="button"
                  className={`profile-edit ${profileEditing ? 'saving' : ''}`}
                  onClick={profileEditing ? saveProfileEditing : startProfileEditing}
                  aria-label={profileEditing ? 'Profilni saqlash' : 'Profilni tahrirlash'}
                >
                  {profileEditing ? '✓' : <i className="fi fi-sc-pen-swirl" aria-hidden="true" />}
                </button>
              </div>
            </div>
            {profileImageError && (
              <p className="profile-image-error" role="alert">{profileImageError}</p>
            )}

            <div className="profile-stats">
              <div><span>⭐</span><strong>{score}</strong><small>XP</small></div>
              <div><span>🔥</span><strong>{streak}</strong><small>Streak</small></div>
              <div><span>❤️</span><strong>{hearts}</strong><small>Jon</small></div>
            </div>

            <div className="profile-menu">
              <button type="button" onClick={() => {
                setActiveTab('lessons')
                setProfileOpen(false)
              }}>
                <span><FlatIcon name="statistics" /></span><strong>O‘qish statistikasi</strong><b>›</b>
              </button>
              <button type="button" onClick={() => {
                setActiveTab('lessons')
                setProfileOpen(false)
              }}>
                <span><FlatIcon name="book" /></span><strong>Mening darslarim</strong><b>›</b>
              </button>
              <button type="button">
                <span><FlatIcon name="trophy" /></span><strong>Yutuqlarim</strong><b>›</b>
              </button>
              <button type="button" onClick={() => setDailyActivityOpen(true)}>
                <span><FlatIcon name="calendar" /></span><strong>Kunlik faollik</strong><b>›</b>
              </button>
              <button type="button" onClick={() => setSettingsOpen(true)}>
                <span><FlatIcon name="globe" /></span><strong>Til darajasi</strong><b>A1</b>
              </button>
            </div>
            <button
              type="button"
              className="profile-logout"
              onClick={() => {
                setProfileName('Oson_Til')
                setProfileTagline("Til o‘rganaman")
                setProfileEditing(false)
                setActiveTab('lessons')
                setProfileOpen(false)
              }}
            >
              ⏻ <strong>Hisobdan chiqish</strong>
            </button>
            </section>
          </div>
        )}

        {/* 1. DARSLAR BO'LIMI */}
        {activeTab === 'lessons' && (
          <>
            <div className="learning-stats">
              <div className="learning-stat">
                <span className="learning-stat-icon">🔥</span>
                <span><strong>{streak}</strong> streak</span>
              </div>
              <div className="learning-stat">
                <span className="learning-stat-icon">❤️</span>
                <span><strong>{hearts}</strong> jon</span>
              </div>
              <div className="learning-stat">
                <span className="learning-stat-icon">⭐</span>
                <span><strong>{score}</strong> XP</span>
              </div>
            </div>
            <section className="daily-goal" aria-label="Kundalik bosqich">
              <div className="daily-goal-heading">
                <div>
                  <span className="daily-goal-kicker">KUNDALIK BOSQICH</span>
                  <h3>Bugun 30 XP yig‘ing</h3>
                </div>
                <span className="daily-goal-count">{Math.min(dailyXp, 30)} / 30 XP</span>
              </div>
              <div className="daily-goal-track">
                <span style={{ width: `${Math.min((dailyXp / 30) * 100, 100)}%` }} />
              </div>
              <div className="daily-steps" aria-label="Kundalik XP bosqichlari">
                {[10, 20, 30].map((step) => (
                  <div
                    key={step}
                    className={`daily-step ${dailyXp >= step ? 'completed' : ''}`}
                  >
                    <span>{dailyXp >= step ? '✓' : step}</span>
                    <small>{step === 30 ? 'Maqsad' : `${step} XP`}</small>
                  </div>
                ))}
              </div>
            </section>
            <section className="course-map" aria-label="Darslar xaritasi">
              <div className="unit-banner">
                <button
                  type="button"
                  className="unit-back"
                  aria-label="Orqaga"
                  onClick={() => setActiveUnitIndex(null)}
                >
                  ←
                </button>
                <div>
                  <span>{activeUnitIndex === null ? 'DARS BO‘LIMLARI' : `${activeUnitIndex + 1}-BO‘LIM`}</span>
                  <h2>
                    {activeUnitIndex === null
                      ? 'Bo‘limni tanlang'
                      : `${current.lessons[activeUnitIndex].title.replace(/^\d+-dars:\s*/, '')} darslari`}
                  </h2>
                </div>
              </div>

              <div className="unit-divider">
                <span>{current.name}</span>
              </div>

              {activeUnitIndex === null ? (
                <div className="unit-grid">
                  {current.lessons.map((lesson, index) => (
                    <button
                      key={lesson.id}
                      type="button"
                      className="unit-card"
                      onClick={() => setActiveUnitIndex(index)}
                    >
                      <span className="unit-card-number">{index + 1}</span>
                      <span className="unit-card-icon">★</span>
                      <strong>{lesson.title.replace(/^\d+-dars:\s*/, '')}</strong>
                      <small>{lesson.desc}</small>
                      <span className="unit-card-action">10 darsni ochish →</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="lesson-path ten-lesson-path">
                  {unitLessonNames[activeUnitIndex].map((lessonName, index) => {
                    const completionKey = `${selectedLang}-${activeUnitIndex}-${index}`
                    const isComplete = completedLessons[completionKey]
                    const previousComplete = index === 0 || completedLessons[`${selectedLang}-${activeUnitIndex}-${index - 1}`]
                    const isUnlocked = !lessonLockEnabled || previousComplete
                    const isCurrent = isUnlocked && !isComplete
                    return (
                      <div
                        key={lessonName}
                        className={`path-stop stop-${index % 5} ${isComplete ? 'complete' : ''} ${isCurrent ? 'current' : ''} ${isUnlocked ? '' : 'locked'}`}
                      >
                        {isCurrent && (
                          <div className="start-label">
                            {index === 0 ? 'BOSHLASH' : 'DAVOM ETISH'}
                            <span />
                          </div>
                        )}
                        <button
                          type="button"
                          className="lesson-node"
                          onClick={() => isUnlocked && startLesson(index)}
                          disabled={!isUnlocked}
                          aria-label={`${index + 1}-dars: ${lessonName}${isUnlocked ? '' : ' - qulflangan'}`}
                        >
                          {isComplete ? '★' : isUnlocked ? '★' : '🔒'}
                        </button>
                        <span className="path-stop-title">{index + 1}-dars: {lessonName}</span>
                        {index < 9 && <div className="path-line" />}
                      </div>
                    )
                  })}
                </div>
              )}
            </section>
          </>
        )}

        {activeTab === 'lesson-practice' && lessonIndex !== null && (
          <section className="lesson-practice" aria-live="polite">
            <div className="practice-header">
              <button type="button" className="practice-close" onClick={exitLesson}>×</button>
              <div className="practice-progress">
                <span style={{ width: `${((lessonQuestionIndex + 1) / lessonExercises.length) * 100}%` }} />
              </div>
              <div className="practice-hearts">❤️ {hearts} jon</div>
            </div>

            {lessonFinished ? (
              <div className="lesson-result">
                <div className="lesson-result-badge">🏆</div>
                <h2>Dars tugadi!</h2>
                <p>Ajoyib ish — o‘qish davom ettirilmoqda.</p>
                <div className="result-stats">
                  <span><strong>+20</strong> XP</span>
                  <span><strong>{streak}</strong> streak</span>
                </div>
                <button type="button" className="next-btn" onClick={exitLesson}>
                  Davom etish
                </button>
              </div>
            ) : (
              <>
                <div className="practice-copy">
                  <span className="quiz-kicker">MASHQ {lessonQuestionIndex + 1}/{lessonExercises.length}</span>
                  <h2>{lessonExercises[lessonQuestionIndex].q}</h2>
                </div>
                <div className="lesson-options">
                  {getFourQuizOptions(lessonExercises[lessonQuestionIndex]).map((option) => {
                    const exercise = lessonExercises[lessonQuestionIndex]
                    const optionState = lessonFeedback
                      ? option === exercise.ans
                        ? 'correct'
                        : option === lessonAnswer
                          ? 'incorrect'
                          : 'muted'
                      : ''
                    return (
                      <button
                        key={option}
                        type="button"
                        className={`lesson-option ${optionState}`}
                        onClick={() => checkLessonAnswer(option)}
                        disabled={Boolean(lessonFeedback)}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
                {lessonFeedback && (
                  <div className={`lesson-feedback ${lessonFeedback}`}>
                    <strong>{lessonFeedback === 'correct' ? 'To‘g‘ri!' : 'Xato!'}</strong>
                    {lessonFeedback === 'incorrect' && ` To‘g‘ri javob: ${lessonExercises[lessonQuestionIndex].ans}`}
                    <button type="button" onClick={nextLessonQuestion}>
                      Davom etish →
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {/* 2. LUG'AT VA OVOZLI O'QISH BO'LIMI */}
        {activeTab === 'dictionary' && (
          <>
            {wordCategories.length > 1 && (
              <div className="word-category-tabs" aria-label="So‘z bo‘limlari">
                {wordCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`word-category-btn ${wordCategory === category ? 'active' : ''}`}
                    onClick={() => setWordCategory(category)}
                    aria-pressed={wordCategory === category}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
            {dictionaryAudioNotice && (
              <p className="dictionary-audio-notice" role="status">{dictionaryAudioNotice}</p>
            )}
            <div className="words-grid">
              {visibleWords.map((item, idx) => (
                <div key={idx} className="word-card" dir={current.dir}>
                  <div className="word-main">{item.word}</div>
                  <div className="word-read">{item.read}</div>
                  <div className="word-meaning">{item.meaning}</div>
                  <button
                    className="audio-btn"
                    onClick={() => speakWord(item.word, current.voiceCode)}
                  >
                    <FlatIcon name="audio" />
                    Eshitish
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'notes' && (
          <section className="notes-section" aria-labelledby="notes-title">
            <div className="notes-header">
              <div>
                <h2 id="notes-title">Mening yondaftarcham</h2>
                <p>Kerakli so‘zlar, qoidalar va eslatmalaringizni yozib qo‘ying.</p>
              </div>
              <span className="notes-saved">Avtomatik saqlanadi</span>
            </div>
            <textarea
              className="notes-input"
              aria-label="Shaxsiy qaydlar"
              placeholder="Qaydlaringizni shu yerga yozing..."
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </section>
        )}

        {dailyActivityOpen && (
          <div
            className="settings-overlay activity-overlay"
            role="presentation"
            onMouseDown={() => setDailyActivityOpen(false)}
          >
            <section
              className="daily-activity-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="activity-title"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <header className="daily-activity-header">
                <div className="daily-activity-title">
                  <span className="daily-activity-calendar"><FlatIcon name="calendar" /></span>
                  <div>
                    <h2 id="activity-title">Kunlik faollik</h2>
                    <p>Har kuni dars bajarib, streakni davom ettiring!</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="daily-activity-close"
                  onClick={() => setDailyActivityOpen(false)}
                  aria-label="Kunlik faollikni yopish"
                >
                  ×
                </button>
              </header>

              <div className="daily-activity-summary">
                <div>
                  <span className="activity-flame">🔥</span>
                  <strong>{streak}-kun</strong>
                  <small>Ketma-ket kun</small>
                </div>
                <div>
                  <button
                    type="button"
                    className={`activity-gift-button ${dailyGiftOpenedDate === today ? 'opened' : ''}`}
                    onClick={openDailyGift}
                    disabled={dailyGiftOpenedDate === today}
                    aria-label={dailyGiftOpenedDate === today ? 'Bugungi sovg‘a ochilgan' : 'Bugungi sovg‘ani ochish'}
                    title={dailyGiftOpenedDate === today ? 'Sovg‘a bugun ochilgan' : 'Sovg‘ani ochish'}
                  >
                    <span className="activity-gift">{dailyGiftOpenedDate === today ? '🎉' : '🎁'}</span>
                  </button>
                  <strong>+{dailyXp} XP</strong>
                  <small>{dailyGiftOpenedDate === today ? 'Ramka olindi' : 'Sovg‘ani oching'}</small>
                </div>
              </div>

              {dailyGiftOpenedDate === today && selectedProfileFrame && (
                <div className="activity-gift-reward" role="status">
                  <span
                    className="activity-gift-reward-avatar"
                    style={{ '--profile-frame-gradient': selectedProfileFrame.gradient }}
                  >
                    <img src={profileImage || lingvoAiImage} alt="" />
                  </span>
                  <span>
                    <strong>{selectedProfileFrame.name} ramkasi ochildi!</strong>
                    <small>Profil avataringizga qo‘shildi</small>
                  </span>
                </div>
              )}

              <div className="daily-activity-week">
                {activityWeek.map((item) => (
                  <div key={item.dateKey} className={item.isToday ? 'today' : ''}>
                    <span>{item.label}</span>
                    <button
                      type="button"
                      className={item.completed ? 'completed' : ''}
                      aria-label={`${item.day} ${item.completed ? 'faol kun' : 'haligacha faol emas'}`}
                    >
                      {item.completed ? '✓' : ''}
                    </button>
                    <small>{item.day}</small>
                  </div>
                ))}
              </div>

              <div className="weekly-goal">
                <div className="weekly-goal-heading">
                  <span>🏆</span>
                  <strong>7 kun ketma-ket — yangi daraja!</strong>
                  <b>{Math.min(activityWeek.filter((item) => item.completed).length, 7)}/7</b>
                </div>
                <div className="weekly-goal-track">
                  <span style={{ width: `${Math.min(activityWeek.filter((item) => item.completed).length / 7 * 100, 100)}%` }} />
                </div>
              </div>
            </section>
          </div>
        )}

        {settingsOpen && (
          <div
            className={`settings-overlay ${profileOpen ? 'profile-settings-overlay' : ''}`}
            role="presentation"
            onMouseDown={() => setSettingsOpen(false)}
          >
            <section
              className="settings-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="settings-title"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="settings-header">
                <div>
                  <span className="settings-kicker">QURILMA</span>
                  <h2 id="settings-title">Sozlamalar</h2>
                </div>
                <button
                  type="button"
                  className="settings-close"
                  onClick={() => setSettingsOpen(false)}
                  aria-label="Sozlamalarni yopish"
                >
                  ×
                </button>
              </div>
              <div className="settings-row">
                <div>
                  <strong>Sayt mavzusi</strong>
                  <p>Oq, kulrang yoki qora rejimni tanlang.</p>
                </div>
                <div className="settings-theme-list">
                  {[
                    ['white', 'Oq'],
                    ['gray', 'Kulrang'],
                    ['dark', 'Qora'],
                  ].map(([themeId, label]) => (
                    <button
                      key={themeId}
                      type="button"
                      className={`settings-theme ${theme === themeId ? 'active' : ''}`}
                      onClick={() => setTheme(themeId)}
                      aria-pressed={theme === themeId}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="settings-row">
                <div>
                  <strong>Darslarni qulflash</strong>
                  <p>Ketma-ket ochilish yoki barcha darslar ochiq bo‘lishini tanlang.</p>
                </div>
                <button
                  type="button"
                  className={`settings-lock-toggle ${lessonLockEnabled ? 'active' : ''}`}
                  onClick={() => setLessonLockEnabled((value) => !value)}
                  role="switch"
                  aria-checked={lessonLockEnabled}
                >
                  <span />
                  {lessonLockEnabled ? 'Qulflangan' : 'Qulfsiz'}
                </button>
              </div>
              <div className="settings-row">
                <div>
                  <strong>Test ovozi</strong>
                  <p>To‘g‘ri yoki noto‘g‘ri javob ovozini yoqing yoki o‘chiring.</p>
                </div>
                <button
                  type="button"
                  className={`settings-lock-toggle ${quizSoundEnabled ? 'active' : ''}`}
                  onClick={() => setQuizSoundEnabled((value) => !value)}
                  role="switch"
                  aria-checked={quizSoundEnabled}
                >
                  <span />
                  {quizSoundEnabled ? 'Yoniq' : 'O‘chiq'}
                </button>
              </div>
              <div className="settings-credit">
                by Zizu · <a href="https://www.flaticon.com/uicons" target="_blank" rel="noreferrer">Pen-swirl icon by Flaticon</a>
              </div>
            </section>
          </div>
        )}

        {/* 3. INTERAKTIV TEST BO'LIMI */}
        {activeTab === 'quiz' && (
          quizFinished ? (
            <section className="quiz-result" aria-live="polite">
              <div className="lesson-result-badge">{quizCorrect >= quizQuestionCount ? '🏆' : '⭐'}</div>
              <h2>Test yakunlandi</h2>
              <p>
                {quizCorrect} / {quizQuestionCount} javob to‘g‘ri
              </p>
              <div className="result-stats">
                <span><strong>{quizCorrect * 10}</strong> XP</span>
                <span><strong>{quizHearts}</strong> jon</span>
              </div>
              <div className="quiz-result-actions">
                <button type="button" className="next-btn" onClick={startQuiz}>
                  Qayta ishlash
                </button>
                <button type="button" className="practice-close" onClick={() => setActiveTab('lessons')}>
                  Darslarga qaytish
                </button>
              </div>
            </section>
          ) : (
            <section className="quiz-box" aria-labelledby="quiz-question">
              <div className="quiz-heading">
                <span className="quiz-kicker">TO‘G‘RI JAVOBNI TANLANG</span>
                <div className="quiz-status">
                  <span className="quiz-progress">{qIndex + 1} / {quizQuestionCount}</span>
                  <span className="quiz-hearts">❤️ {quizHearts} jon</span>
                </div>
              </div>
              <div className="quiz-progress-track">
                <span style={{ width: `${((qIndex + 1) / quizQuestionCount) * 100}%` }} />
              </div>
              <h2 className="quiz-question" id="quiz-question">
                <span className="quiz-question-accent">{questionLead}</span>
                {questionRest.length > 0 && ` ${questionRest.join(' ')}`}
              </h2>
              <div className="quiz-options">
                {getFourQuizOptions(activeQuestion).map((opt, i) => {
                  const isCorrectOption = opt === activeQuestion.ans
                  const isSelectedOption = opt === selectedAnswer
                  const optionState = feedback
                    ? isCorrectOption
                      ? 'correct'
                      : isSelectedOption
                        ? 'incorrect'
                        : 'muted'
                    : ''

                  return (
                    <button
                      key={i}
                      className={`quiz-opt ${optionState}`}
                      onClick={() => checkAnswer(opt)}
                      disabled={Boolean(feedback)}
                    >
                      <span className="quiz-opt-letter">{String.fromCharCode(65 + i)}</span>
                      {opt}
                    </button>
                  )
                })}
              </div>
              {feedback && (
                <>
                  <div
                    className={`quiz-feedback ${selectedAnswer === activeQuestion.ans ? 'correct' : 'incorrect'
                      }`}
                    role="status"
                  >
                    <FlatIcon
                      name={selectedAnswer === activeQuestion.ans ? 'correct' : 'incorrect'}
                    />
                    <span>
                      {feedback}
                      <br />
                      <strong>Tushuntirish:</strong> {getQuizExplanation()}
                    </span>
                  </div>
                  <button className="next-btn" onClick={nextQuestion}>
                    {qIndex + 1 >= quizQuestionCount || quizHearts === 0
                      ? 'Natijani ko‘rish'
                      : 'Keyingi savol →'}
                  </button>
                </>
              )}
            </section>
          )
        )}

        {activeTab === 'puzzle' && (
          <PuzzleGame key={selectedLang} language={selectedLang} onComplete={awardXp} />
        )}

        {assistantOpen && (
          <section
            id="lingvo-ai-chat"
            className="lingvo-chat"
            role="dialog"
            aria-label="Lingvo AI yordamchisi"
          >
            <header className="lingvo-chat-header">
              <img src={lingvoAiImage} alt="" />
              <div>
                <strong>Lingvo AI</strong>
                <span>Sayt yordamchisi</span>
              </div>
              <button
                type="button"
                className="lingvo-chat-close"
                onClick={() => setAssistantOpen(false)}
                aria-label="Lingvo AI oynasini yopish"
              >
                ×
              </button>
            </header>
            <div className="lingvo-chat-messages" aria-live="polite">
              {assistantMessages.map((message, index) => (
                <p key={`${message.role}-${index}`} className={`lingvo-message ${message.role}`}>
                  {message.text}
                </p>
              ))}
              {assistantHelp && (
                <div className="lingvo-chat-options">
                  <button type="button" onClick={() => chooseAssistantHelp('open')}>
                    AI o‘zi ochib bersin
                  </button>
                  <button type="button" onClick={() => chooseAssistantHelp('guide')}>
                    Qadam-baqadam o‘rgat
                  </button>
                </div>
              )}
              {assistantLoading && (
                <p className="lingvo-message assistant" role="status">
                  Tarjima qidirilmoqda...
                </p>
              )}
            </div>
            <form className="lingvo-chat-form" onSubmit={sendAssistantMessage}>
              <input
                type="text"
                value={assistantInput}
                onChange={(event) => setAssistantInput(event.target.value)}
                placeholder="Savolingizni yozing..."
                aria-label="Lingvo AI uchun savol"
                disabled={assistantLoading}
              />
              <button type="submit" aria-label="Savolni yuborish" disabled={assistantLoading}>➤</button>
            </form>
          </section>
        )}

        <button
          type="button"
          className="lingvo-launcher"
          onClick={() => setAssistantOpen((open) => !open)}
          aria-expanded={assistantOpen}
          aria-controls="lingvo-ai-chat"
          aria-label="Lingvo AI yordamchisi"
        >
          <span className="lingvo-launcher-label" aria-hidden="true">Lingvo AI</span>
          <img src={lingvoAiImage} alt="" />
        </button>

        {activeTab === 'dictionary' && showScrollTop && (
          <button
            type="button"
            className="dictionary-scroll-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Sahifa boshiga qaytish"
            title="Yuqoriga"
          >
            ↑
          </button>
        )}
      </main>
      {activeTab !== 'notes' && !profileOpen && (
        <aside className="desktop-notes-rail" aria-label="Yondaftarcha">
          <section className="desktop-notes-card">
            <header>
              <FlatIcon name="notes" />
              <div>
                <h2>Yondaftarcha</h2>
                <p>Qaydlaringiz shu yerda saqlanadi</p>
              </div>
            </header>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="So‘z, qoida yoki eslatma yozing..."
              aria-label="Yondaftarcha qaydlari"
            />
            <button type="button" onClick={() => setActiveTab('notes')}>
              To‘liq yondaftarchani ochish →
            </button>
          </section>
        </aside>
      )}
      </div>
    </>
  )
}

export default App
