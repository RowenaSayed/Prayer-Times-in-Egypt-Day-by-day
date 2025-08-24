
let select = document.querySelector("select");
//   =============================================================
const egyptCities = {
    القاهرة: "Cairo",
    الجيزة: "Giza",
    الإسكندرية: "Alexandria",
    بنها: "Banha",
    طنطا: "Tanta",
    المنصورة: "Mansoura",
    الزقازيق: "Zagazig",
    دمنهور: "Damanhur",
    "كفر الشيخ": "Kafr El-Sheikh",
    بورسعيد: "Port Said",
    دمياط: "Damietta",
    الإسماعيلية: "Ismailia",
    السويس: "Suez",
    الفيوم: "Fayoum",
    "بني سويف": "Beni Suef",
    المنيا: "Minya",
    أسيوط: "Asyut",
    سوهاج: "Sohag",
    قنا: "Qena",
    الأقصر: "Luxor",
    أسوان: "Aswan",
    "الوادي الجديد": "New Valley",
    الغردقة: "Hurghada",
    "شرم الشيخ": "Sharm El-Sheikh",
    "مرسى مطروح": "Marsa Matruh",
    العريش: "Arish",
    الطور: "El Tor",
};
//   =============================================================

Object.entries(egyptCities).forEach(([arabic, english]) => {
    select.innerHTML += `<option class='text-center' value="${english}">${arabic}</option>`;
});
//   =============================================================

function getArabicName(english) {
    return Object.keys(egyptCities).find(
        (arabic) => egyptCities[arabic] === english
    );
}
//   =============================================================

function getPrayerTimes(city) {
    let nowDate = new Date();
    let year = nowDate.getFullYear();
    let month = nowDate.getMonth() + 1;
    let day = nowDate.getDate();
    let salah = document.getElementById("salah");
    let mustSalah = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Sunset", "Isha"];
    const salahArabic = {
        Fajr: "الفجر",
        Sunrise: "الشروق",
        Dhuhr: "الظهر",
        Asr: "العصر",
        Sunset: "المغرب",
        Maghrib: "المغرب",
        Isha: "العشاء",
    };

    axios
        .get(
            `https://api.aladhan.com/v1/calendarByCity?city=${city}&country=Egypt&method=2&month=${month}&year=${year}`
        )
        .then((res) => {
            let today = res.data.data[day - 1];
            let timings = today.timings;

            document.getElementById("cityName").innerText = getArabicName(city);
            document.getElementById("day").innerText =
                today.date.hijri.weekday.ar;
            document.getElementById("date").innerText =
                today.date.gregorian.date;

            salah.innerHTML = "";
            Object.entries(timings).forEach(([name, time]) => {
                if (mustSalah.includes(name)) {
                    salah.innerHTML += `
              <div class="col-md-4 col-sm-6 mb-3">
                <div class="salah-card">
                  <div class="salahName">${salahArabic[name] || name}</div>
                  <div class="salahTime">${time}</div>
                </div>
              </div>
            `;
                }
            });
        })
        .catch((err) => console.error(err));
}
//   =============================================================

select.value = "Cairo";
getPrayerTimes(select.value);

select.addEventListener("change", () => {
    getPrayerTimes(select.value);
});
