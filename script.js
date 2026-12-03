const names = [
["اللَّهُ","Allah","اللہ، معبودِ برحق","Allah, The One True God"],
["الرَّحْمَٰنُ","Ar-Rahman","نہایت مہربان","The Most Merciful"],
["الرَّحِيمُ","Ar-Raheem","بہت رحم کرنے والا","The Especially Merciful"],
["الْمَلِكُ","Al-Malik","حقیقی بادشاہ","The King"],
["الْقُدُّوسُ","Al-Quddus","نہایت پاک","The Most Holy"],
["السَّلَامُ","As-Salam","سلامتی دینے والا","The Source of Peace"],
["الْمُؤْمِنُ","Al-Mumin","امن دینے والا","The Giver of Security"],
["الْمُهَيْمِنُ","Al-Muhaymin","نگہبان","The Guardian"],
["الْعَزِيزُ","Al-Aziz","سب پر غالب","The Almighty"],
["الْجَبَّارُ","Al-Jabbar","زبردست اقتدار والا","The Compeller"],
["الْمُتَكَبِّرُ","Al-Mutakabbir","عظمت والا","The Supreme"],
["الْخَالِقُ","Al-Khaliq","پیدا کرنے والا","The Creator"],
["الْبَارِئُ","Al-Bari","وجود میں لانے والا","The Originator"],
["الْمُصَوِّرُ","Al-Musawwir","صورت بنانے والا","The Fashioner"],
["الْغَفَّارُ","Al-Ghaffar","بہت بخشنے والا","The Constant Forgiver"],
["الْقَهَّارُ","Al-Qahhar","سب پر غالب","The Subduer"],
["الْوَهَّابُ","Al-Wahhab","بہت عطا کرنے والا","The Bestower"],
["الرَّزَّاقُ","Ar-Razzaq","رزق دینے والا","The Provider"],
["الْفَتَّاحُ","Al-Fattah","کھولنے والا","The Opener"],
["الْعَلِيمُ","Al-Alim","سب کچھ جاننے والا","The All-Knowing"],
["الْقَابِضُ","Al-Qabid","تنگ کرنے والا","The Withholder"],
["الْبَاسِطُ","Al-Basit","کشادگی دینے والا","The Expander"],
["الْخَافِضُ","Al-Khafid","پست کرنے والا","The Abaser"],
["الرَّافِعُ","Ar-Rafi","بلند کرنے والا","The Exalter"],
["الْمُعِزُّ","Al-Muizz","عزت دینے والا","The Giver of Honor"],
["الْمُذِلُّ","Al-Mudhill","ذلت دینے والا","The Humiliator"],
["السَّمِيعُ","As-Sami","سب کچھ سننے والا","The All-Hearing"],
["الْبَصِيرُ","Al-Basir","سب کچھ دیکھنے والا","The All-Seeing"],
["الْحَكَمُ","Al-Hakam","فیصلہ کرنے والا","The Judge"],
["الْعَدْلُ","Al-Adl","انصاف کرنے والا","The Just"],
["اللَّطِيفُ","Al-Latif","نہایت مہربان","The Subtle and Kind"],
["الْخَبِيرُ","Al-Khabir","ہر بات سے باخبر","The All-Aware"],
["الْحَلِيمُ","Al-Halim","بردبار","The Forbearing"],
["الْعَظِيمُ","Al-Azim","بڑی عظمت والا","The Magnificent"],
["الْغَفُورُ","Al-Ghafur","بہت بخشنے والا","The All-Forgiving"],
["الشَّكُورُ","Ash-Shakur","قدر فرمانے والا","The Appreciative"],
["الْعَلِيُّ","Al-Ali","سب سے بلند","The Most High"],
["الْكَبِيرُ","Al-Kabir","سب سے بڑا","The Most Great"],
["الْحَفِيظُ","Al-Hafiz","حفاظت کرنے والا","The Preserver"],
["الْمُقِيتُ","Al-Muqit","روزی اور قوت دینے والا","The Sustainer"],
["الْحَسِيبُ","Al-Hasib","حساب لینے والا","The Reckoner"],
["الْجَلِيلُ","Al-Jalil","جلال والا","The Majestic"],
["الْكَرِيمُ","Al-Karim","بہت کرم کرنے والا","The Generous"],
["الرَّقِيبُ","Ar-Raqib","نگرانی کرنے والا","The Watchful"],
["الْمُجِيبُ","Al-Mujib","دعا قبول کرنے والا","The Responsive"],
["الْوَاسِعُ","Al-Wasi","بڑی وسعت والا","The All-Encompassing"],
["الْحَكِيمُ","Al-Hakim","حکمت والا","The All-Wise"],
["الْوَدُودُ","Al-Wadud","محبت کرنے والا","The Most Loving"],
["الْمَجِيدُ","Al-Majeed","بزرگی والا","The Glorious"],
["الْبَاعِثُ","Al-Baith","دوبارہ اٹھانے والا","The Resurrector"],
["الشَّهِيدُ","Ash-Shahid","گواہ","The Witness"],
["الْحَقُّ","Al-Haqq","برحق","The Truth"],
["الْوَكِيلُ","Al-Wakil","کارساز","The Trustee"],
["الْقَوِيُّ","Al-Qawiyy","طاقتور","The Most Strong"],
["الْمَتِينُ","Al-Matin","مضبوط","The Firm"],
["الْوَلِيُّ","Al-Waliyy","حمایت کرنے والا","The Protecting Friend"],
["الْحَمِيدُ","Al-Hamid","تعریف کے لائق","The Praiseworthy"],
["الْمُحْصِي","Al-Muhsi","شمار کرنے والا","The Accounter"],
["الْمُبْدِئُ","Al-Mubdi","پہلی بار پیدا کرنے والا","The Originator"],
["الْمُعِيدُ","Al-Muid","دوبارہ پیدا کرنے والا","The Restorer"],
["الْمُحْيِي","Al-Muhyi","زندگی دینے والا","The Giver of Life"],
["الْمُمِيتُ","Al-Mumit","موت دینے والا","The Creator of Death"],
["الْحَيُّ","Al-Hayy","ہمیشہ زندہ","The Ever-Living"],
["الْقَيُّومُ","Al-Qayyum","سب کو قائم رکھنے والا","The Self-Subsisting"],
["الْوَاجِدُ","Al-Wajid","سب کچھ پانے والا","The Finder"],
["الْمَاجِدُ","Al-Maajid","بزرگی والا","The Noble"],
["الْوَاحِدُ","Al-Wahid","ایک، یکتا","The One"],
["الصَّمَدُ","As-Samad","بے نیاز، سب کا سہارا","The Eternal Refuge"],
["الْقَادِرُ","Al-Qadir","قدرت والا","The All-Powerful"],
["الْمُقْتَدِرُ","Al-Muqtadir","مکمل قدرت والا","The All-Determiner"],
["الْمُقَدِّمُ","Al-Muqaddim","آگے کرنے والا","The Expediter"],
["الْمُؤَخِّرُ","Al-Muakhkhir","پیچھے کرنے والا","The Delayer"],
["الْأَوَّلُ","Al-Awwal","سب سے پہلے","The First"],
["الْآخِرُ","Al-Akhir","سب کے بعد باقی رہنے والا","The Last"],
["الظَّاهِرُ","Az-Zahir","ظاہر","The Manifest"],
["الْبَاطِنُ","Al-Batin","پوشیدہ","The Hidden"],
["الْوَالِي","Al-Wali","حکمران اور سرپرست","The Governor"],
["الْمُتَعَالِي","Al-Mutaali","سب سے بلند مرتبہ","The Most Exalted"],
["الْبَرُّ","Al-Barr","نیکی کرنے والا","The Source of Goodness"],
["التَّوَّابُ","At-Tawwab","توبہ قبول کرنے والا","The Accepter of Repentance"],
["الْمُنْتَقِمُ","Al-Muntaqim","انصاف کے مطابق بدلہ لینے والا","The Avenger"],
["الْعَفُوُّ","Al-Afuww","درگزر کرنے والا","The Pardoner"],
["الرَّؤُوفُ","Ar-Ra'uf","نہایت شفقت کرنے والا","The Most Kind"],
["مَالِكُ الْمُلْكِ","Malik-ul-Mulk","تمام ملک کا مالک","Owner of All Sovereignty"],
["ذُو الْجَلَالِ وَالْإِكْرَامِ","Dhul-Jalali wal-Ikram","جلال اور اکرام والا","Lord of Majesty and Honor"],
["الْمُقْسِطُ","Al-Muqsit","انصاف کرنے والا","The Equitable"],
["الْجَامِعُ","Al-Jami","جمع کرنے والا","The Gatherer"],
["الْغَنِيُّ","Al-Ghani","بے نیاز","The Self-Sufficient"],
["الْمُغْنِي","Al-Mughni","غنی کرنے والا","The Enricher"],
["الْمَانِعُ","Al-Mani","روکنے والا","The Preventer"],
["الضَّارُّ","Ad-Darr","نقصان پر قدرت رکھنے والا","The Distresser"],
["النَّافِعُ","An-Nafi","نفع دینے والا","The Benefactor"],
["النُّورُ","An-Nur","نور دینے والا","The Light"],
["الْهَادِي","Al-Hadi","ہدایت دینے والا","The Guide"],
["الْبَدِيعُ","Al-Badi","بے مثال پیدا کرنے والا","The Incomparable Originator"],
["الْبَاقِي","Al-Baqi","ہمیشہ باقی رہنے والا","The Everlasting"],
["الْوَارِثُ","Al-Warith","سب کا وارث","The Inheritor"],
["الرَّشِيدُ","Ar-Rashid","سیدھا راستہ دکھانے والا","The Guide to the Right Path"],
["الصَّبُورُ","As-Sabur","بہت صبر والا","The Patient"]
];

// Create all 99 cards
const container = document.getElementById("names-container");
const search = document.getElementById("search");

function displayNames(list) {
    container.innerHTML = "";

    if (list.length === 0) {
        container.textContent = "No names found.";
        return;
    }

    list.forEach((name) => {
        const card = document.createElement("div");
        card.className = "name-card";

        const number = document.createElement("p");
        number.textContent = "Name " + name.number;

        const arabic = document.createElement("div");
        arabic.className = "arabic";
        arabic.textContent = name.arabic;

        const title = document.createElement("h3");
        title.textContent = name.transliteration;

        const urdu = document.createElement("p");
        urdu.textContent = name.urdu;
        urdu.dir = "rtl";

        const english = document.createElement("p");
        english.textContent = name.english;

        const button = document.createElement("button");
        button.className = "audio-btn";
        button.textContent = "🔊 Listen";

        button.addEventListener("click", () => {
            if (!("speechSynthesis" in window)) {
                alert("Audio is not supported in this browser.");
                return;
            }

            window.speechSynthesis.cancel();

            const speech = new SpeechSynthesisUtterance(name.arabic);
            speech.lang = "ar-SA";
            speech.rate = 0.75;

            window.speechSynthesis.speak(speech);
        });

const pauseBtn = document.createElement("button");
pauseBtn.textContent = "⏸ Pause";
pauseBtn.className = "audio-btn";

const resumeBtn = document.createElement("button");
resumeBtn.textContent = "▶ Resume";
resumeBtn.className = "audio-btn";

const stopBtn = document.createElement("button");
stopBtn.textContent = "⏹ Stop";
stopBtn.className = "audio-btn";

pauseBtn.addEventListener("click", () => {
    speechSynthesis.pause();
});

resumeBtn.addEventListener("click", () => {
    speechSynthesis.resume();
});

stopBtn.addEventListener("click", () => {
    speechSynthesis.cancel();
});

card.append(
    number, arabic, title, urdu, english,
    button, pauseBtn, resumeBtn, stopBtn
);
             container.appendChild(card);
    });
}

// Add numbers automatically
const allNames = names.map((item, index) => ({
    number: index + 1,
    arabic: item[0],
    transliteration: item[1],
    urdu: item[2],
    english: item[3]
}));

// Search system
search.addEventListener("input", () => {
    const value = search.value.trim().toLowerCase();

    const filtered = allNames.filter(name =>
        name.arabic.includes(value) ||
        name.transliteration.toLowerCase().includes(value) ||
        name.urdu.includes(value) ||
        name.english.toLowerCase().includes(value)
    );

    displayNames(filtered);
});

// Show all 99 names
displayNames(allNames);