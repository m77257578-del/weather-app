const STORAGE_KEY = "samaa-weather-cache-v1";
const FAVORITES_KEY = "samaa-favorite-cities-v1";
const LANGUAGE_KEY = "samaa-weather-language-v1";
const THEME_KEY = "samaa-weather-theme-v1";
const MAX_FAVORITES = 5;
const MESSAGES = {
  ar: {
    brandName: "الطقس حولك", brandAria: "الطقس حولك - الرئيسية", topbarNote: "الطقس أوضح، أينما كنت",
    unitAria: "تغيير وحدة الحرارة", switchLanguage: "Switch language to English",
    themeSwitchLight: "التبديل إلى الوضع الفاتح", themeSwitchDark: "التبديل إلى الوضع الداكن",
    themeChangedLight: "تم تفعيل الوضع الفاتح.", themeChangedDark: "تم تفعيل الوضع الداكن.",
    themeSaveFailed: "تعذر حفظ إعداد المظهر على هذا الجهاز.",
    installApp: "ثبّت التطبيق", installAccepted: "بدأ تثبيت الطقس حولك.",
    installDismissed: "يمكنك تثبيت التطبيق لاحقًا من قائمة المتصفح.",
    installFailed: "تعذر بدء التثبيت؛ استخدم قائمة المتصفح لإضافة التطبيق.",
    appInstalled: "تم تثبيت الطقس حولك بنجاح.",
    pageEyebrow: "نظرة سريعة على يومك", pageTitle: "كيف يبدو الطقس؟", introCopy: "ابحث عن مدينة أو اعرف حالة الطقس في موقعك الحالي.",
    searchSection: "البحث عن مدينة", searchLabel: "ابحث عن مدينة", searchPlaceholder: "ابحث عن مدينة أو عنوان أو قرية...",
    searchButton: "بحث", searchResults: "نتائج البحث", locationButton: "استخدم موقعي",
    locationHint: "سيستخدم المتصفح موقعك عند الضغط على الزر. فعّلي خدمات الموقع في الجهاز لتحسين الدقة.",
    favoritesTitle: "مدنك المفضلة", favoritesHint: "وصول سريع للطقس", compareButton: "قارن الطقس",
    compareDisabledTitle: "أضيفي مدينتين على الأقل للمقارنة", compareEnabledTitle: "اعرضي الطقس الحالي في مدنك المفضلة",
    comparisonTitle: "مقارنة الطقس الآن", loadingWeather: "جارٍ تحميل الطقس...", weatherLabel: "حالة الطقس",
    weatherPlaceholder: "الطقس في مدينتك", waitingWeather: "بانتظار بيانات الطقس", shareAria: "مشاركة حالة الطقس",
    favoriteAdd: "أضف المدينة للمفضلة", favoriteRemove: "إزالة المدينة من المفضلة",
    favoriteAddTitle: "أضف للمفضلة", favoriteRemoveTitle: "إزالة من المفضلة", feelsLabel: "المحسوسة",
    weatherDetails: "تفاصيل الطقس", humidity: "الرطوبة", wind: "الرياح", airQuality: "جودة الهواء",
    pressure: "الضغط", uvIndex: "مؤشر UV", sunTimes: "مواعيد الشمس", sunrise: "الشروق", sunset: "الغروب",
    basedOnForecasts: "مبني على توقعات مدينتك", insightsTitle: "نصائح اليوم", insightLoading: "ستظهر نصائح الطقس بعد تحميل البيانات.",
    rainEyebrow: "نظرة للساعات القادمة", rainTitle: "مؤشر المطر", rainLoading: "سيظهر ملخص المطر بعد تحميل البيانات.",
    nearestRain: "أقرب فرصة مطر", highestChance: "أعلى احتمال", rain24h: "الإجمالي خلال 24 ساعة",
    outingEyebrow: "تخطيط ذكي ليومك", outingTitle: "أفضل وقت للخروج", outingLoading: "سيظهر الترشيح بعد تحميل التوقعات.",
    suggestedPeriod: "الفترة المقترحة", maxRainChance: "أقصى احتمال مطر", feelsTemperature: "الحرارة المحسوسة",
    outingNote: "ترشيح تقريبي من بيانات الطقس، وليس تحذيرًا رسميًا.", weatherTrends: "اتجاهات الطقس",
    chartTitle: "منحنى الحرارة", nextHours: "خلال الساعات القادمة", chartEmpty: "سيظهر الرسم بعد تحميل البيانات.",
    hourlyEyebrow: "الساعات القادمة", hourlyTitle: "توقعات اليوم", next24h: "على مدار 24 ساعة",
    hourlyEmpty: "ستظهر التوقعات هنا بعد تحميل البيانات.", weeklyPlan: "خطط لأسبوعك", dailyTitle: "توقعات 14 يومًا",
    distantLessAccurate: "الفترة الأبعد أقل دقة", dailyEmpty: "ستظهر التوقعات هنا بعد تحميل البيانات.",
    forecastDetails: "تفاصيل التوقع", weatherDetailsTitle: "تفاصيل الطقس", closeDetails: "إغلاق التفاصيل",
    metricGroup: "اختر مقياس درجة الحرارة", metricMean: "المتوسط", metricMax: "العظمى",
    metricMin: "الصغرى", expectedTemperature: "درجة الحرارة المتوقعة", footerData: "بيانات الطقس من Open-Meteo",
    offlineAuto: "تحديث تلقائي عند توفر الإنترنت", documentTitle: "الطقس حولك",
    documentDescription: "تابع حالة الطقس الآن وتوقعات الأيام القادمة في مدينتك.",
    notAvailable: "غير متاح", today: "اليوم", tomorrow: "غدًا", weatherVariable: "حالة جوية متغيرة",
    celsiusSymbol: "°م", fahrenheitSymbol: "°ف", windKm: "كم/س", windMile: "ميل/س", millimeters: "مم",
    good: "جيد", moderate: "متوسط", sensitiveUnhealthy: "غير صحي للحساسين", unhealthy: "غير صحي",
    veryUnhealthy: "سيئ جدًا", hazardous: "خطير", low: "منخفض", high: "مرتفع", veryHigh: "مرتفع جدًا", severe: "شديد",
    savedFavoritesRead: "تعذر استعادة المدن المفضلة المحفوظة.", savedFavoritesWrite: "تعذر حفظ المدن المفضلة على هذا الجهاز.",
    compareAtLeastTwo: "أضيفي مدينتين على الأقل للمقارنة", compareWeatherNow: "اعرضي الطقس الحالي في مدنك المفضلة",
    updatedAt: "آخر تحديث {time}", removeFavorite: "إزالة {name} من المفضلة", weatherFor: "عرض الطقس في {name}",
    comparisonNeedTwo: "أضيفي مدينتين على الأقل إلى المفضلة للمقارنة.", comparing: "جارٍ المقارنة...",
    loadingSavedCities: "جارٍ تحميل الطقس في المدن المحفوظة...", incompleteComparison: "استجابة مقارنة المدن غير مكتملة.",
    comparisonUnavailable: "تعذر الاتصال بخدمة الطقس لمقارنة المدن.", comparisonFailed: "تعذرت مقارنة المدن.",
    comparisonUpdated: "تم تحديث مقارنة المدن المفضلة.", feelsShort: "محسوسة {temperature}{unit}",
    uvShort: "UV {value}", removeFromFavorites: "إزالة المدينة من المفضلة", addToFavorites: "أضف المدينة للمفضلة",
    savedCityRemoved: "تمت إزالة {name} من مدنك المفضلة.", favoriteLimit: "يمكنك حفظ {count} مدن كحد أقصى. أزل مدينة أولًا لإضافة أخرى.",
    savedCity: "تم حفظ {name} في مدنك المفضلة.", chartNoData: "لا توجد بيانات كافية لرسم منحنى الحرارة.",
    chartLabel: "تغير الحرارة خلال 24 ساعة، من {min} إلى {max}", hourLabel: "الساعة {time}",
    hourlyDetails: "تفاصيل التوقع الساعي", hourlySamples: "متوسط / عظمى / صغرى خلال الساعة من قراءات كل 15 دقيقة",
    noHourlySamples: "درجة الحرارة المتوقعة لهذه الساعة؛ لا تتوفر قراءات تفصيلية",
    feelsLike: "الحرارة المحسوسة", windSpeed: "سرعة الرياح", rainChance: "احتمال المطر",
    expectedRain: "الهطول المتوقع", maxUv: "أقصى مؤشر UV", dailyDetails: "تفاصيل التوقع اليومي",
    chooseDailyMetric: "اختر المتوسط أو العظمى أو الصغرى لهذا اليوم", totalExpectedRain: "إجمالي الهطول المتوقع",
    thunderAdvice: "توجد عواصف رعدية متوقعة؛ تابع تحديثات الطقس قبل الخروج.",
    heatAdvice: "الجو حار جدًا؛ اشرب الماء وخفف التعرض للشمس وقت الظهيرة.",
    coldAdvice: "الجو بارد؛ ارتدِ طبقة دافئة عند الخروج.",
    airAdvice: "جودة الهواء منخفضة؛ قلل المجهود الطويل في الخارج، خصوصًا للفئات الحساسة.",
    uvAdvice: "الأشعة فوق البنفسجية قوية؛ استخدم واقيًا من الشمس وابحث عن الظل.",
    rainAdvice: "احتمال المطر يصل إلى {chance}٪؛ خذ مظلتك معك.",
    windAdvice: "الرياح نشطة؛ انتبه عند القيادة أو ممارسة الأنشطة الخارجية.",
    stableAdvice: "الأجواء مستقرة حاليًا؛ استمتع بيومك وتابع التوقعات قبل أي مشوار.",
    rainForecastUnavailable: "لا تتوفر توقعات مطر للساعات القادمة.",
    rainMayStart: "قد يبدأ الهطول قرابة {time}.",
    noRainExpected: "لا توجد أمطار مرجحة خلال الساعات الأربع والعشرين القادمة.",
    rainNotExpected: "غير متوقع", outingUnavailable: "لا تتوفر ساعات كافية لاقتراح فترة مناسبة.",
    outingComfortable: "هذه الفترة تجمع بين مطر أقل وحرارة ورياح ألطف.",
    outingBestAvailable: "هذه أفضل فترة متاحة نسبيًا؛ راجعي الظروف المعروضة قبل الخروج.",
    outingDuration: "{day} · {time} لمدة 3 ساعات", shareText: "{description} في {name}: {temperature}{unit}، والمحسوسة {feels}{unit}.",
    shareTitle: "الطقس في {name}", shareUnsupported: "المشاركة غير مدعومة في هذا المتصفح.",
    shareCopied: "تم نسخ حالة الطقس والرابط للمشاركة.", shareFailed: "تعذرت مشاركة حالة الطقس. حاول مرة أخرى.",
    hourlyUnavailable: "لا توجد توقعات ساعية متاحة.", now: "الآن", dailyForecast: "تفاصيل توقع {day}",
    lastUpdated: "آخر تحديث {time}", offlineSaved: "تعرض بيانات محفوظة من آخر اتصال",
    savedWeatherRead: "تعذر قراءة بيانات الطقس المحفوظة على هذا الجهاز.",
    weatherHttpError: "تعذر الاتصال بخدمة الطقس (HTTP {status}).", reverseLookupError: "تعذر تحديد اسم الموقع",
    weatherLoadingCoordinates: "جارٍ تحميل الطقس باستخدام إحداثيات موقعك...",
    weatherLoadingCity: "جارٍ تحميل طقس {name}...", weatherIncomplete: "استجابة خدمة الطقس غير مكتملة.",
    offlineSaveFailed: "تعذر حفظ نسخة للاستخدام دون اتصال", locationNameUnavailable: "تعذر تحديد اسم المكان؛ تظهر إحداثيات موقعك بدلًا منه",
    airDataUnavailable: "بيانات جودة الهواء غير متاحة الآن", weatherUpdatedWarnings: "تم تحديث الطقس، لكن {warnings}.",
    weatherUpdated: "تم تحديث بيانات الطقس.", weatherOffline: "تعذر الاتصال الآن؛ تعرض آخر بيانات محفوظة.",
    weatherStaleCity: "تعذر تحميل طقس {name}؛ ما زالت البيانات السابقة لـ{nameSaved} معروضة.",
    weatherConnectionFailed: "تعذر الاتصال بخدمة الطقس. تحقق من اتصال الإنترنت وحاول مجددًا.",
    weatherLoadFailed: "تعذر تحميل بيانات الطقس.", searchingPlaces: "جارٍ البحث عن المكان والعنوان...",
    placeSearchError: "تعذر البحث في خريطة OpenStreetMap", invalidPlaceResponse: "استجابة البحث عن الأماكن غير صحيحة.",
    noPlacesFound: "لم نعثر على هذا المكان. جرّبي اسمًا آخر أو أضيفي المنطقة القريبة.",
    choosePlace: "اختر المكان المطابق من النتائج.", searchTimeout: "استغرق البحث وقتًا طويلًا. حاول مرة أخرى.",
    searchConnectionFailed: "تعذر الاتصال بخدمة البحث. تحقق من الإنترنت وحاول مجددًا.",
    searchFailed: "تعذر البحث عن المكان.", myLocation: "موقعي ({latitude}, {longitude})",
    approximateLocation: "تم تحميل الطقس من موقع تقريبي بدقة ±{accuracy} كم. فعّل خدمات الموقع الدقيقة في جهازك لتحسين النتيجة.",
    geolocationUnsupported: "تحديد الموقع غير مدعوم في هذا المتصفح.", locating: "جارٍ تحديد موقعك بدقة...",
    refiningLocation: "جارٍ تحسين دقة موقعك الحالي...",
    locationDenied: "لم يتم السماح بالوصول إلى الموقع. يمكنك البحث عن مدينتك بدلًا من ذلك.",
    locationTimeout: "استغرق تحديد الموقع وقتًا طويلًا. حاول مرة أخرى.",
    locationFailed: "تعذر تحديد موقعك. تحقق من إعدادات الموقع وحاول مجددًا.",
    serviceWorkerFailed: "تعذر تفعيل وضع التثبيت والعمل دون اتصال في هذا المتصفح.",
    languageSaveFailed: "تعذر حفظ اختيار اللغة على هذا الجهاز.", languageChanged: "تم تغيير لغة التطبيق.",
    defaultCity: "القاهرة، مصر", hourSuffix: "ص", hourAfternoon: "م",
  },
  en: {
    brandName: "Weather Around You", brandAria: "Weather Around You - Home", topbarNote: "Clearer forecasts, wherever you are",
    unitAria: "Change temperature unit", switchLanguage: "Change language to Arabic",
    themeSwitchLight: "Switch to light mode", themeSwitchDark: "Switch to dark mode",
    themeChangedLight: "Light mode is on.", themeChangedDark: "Dark mode is on.",
    themeSaveFailed: "Could not save the theme preference on this device.",
    installApp: "Install app", installAccepted: "Weather Around You is being installed.",
    installDismissed: "You can install the app later from your browser menu.",
    installFailed: "Could not start installation. Use your browser menu to install the app.",
    appInstalled: "Weather Around You was installed successfully.",
    pageEyebrow: "A quick look at your day", pageTitle: "What is the weather like?",
    introCopy: "Search for a place or check the weather at your current location.",
    searchSection: "Search for a place", searchLabel: "Search for a place",
    searchPlaceholder: "Search for a city, address, village, or landmark...",
    searchButton: "Search", searchResults: "Search results", locationButton: "Use my location",
    locationHint: "Your browser will use your location when you press the button. Enable device location services for better accuracy.",
    favoritesTitle: "Favorite places", favoritesHint: "Quick access to local weather", compareButton: "Compare weather",
    compareDisabledTitle: "Add at least two places to compare", compareEnabledTitle: "Compare current weather in your favorite places",
    comparisonTitle: "Current weather comparison", loadingWeather: "Loading weather...",
    weatherLabel: "Current conditions", weatherPlaceholder: "Weather in your area", waitingWeather: "Waiting for weather data",
    shareAria: "Share current weather", favoriteAdd: "Add place to favorites", favoriteRemove: "Remove place from favorites",
    favoriteAddTitle: "Add to favorites", favoriteRemoveTitle: "Remove from favorites", feelsLabel: "Feels like",
    weatherDetails: "Weather details", humidity: "Humidity", wind: "Wind", airQuality: "Air quality",
    pressure: "Pressure", uvIndex: "UV index", sunTimes: "Sun times", sunrise: "Sunrise", sunset: "Sunset",
    basedOnForecasts: "Based on your local forecast", insightsTitle: "Today's insights",
    insightLoading: "Weather tips will appear after the data loads.",
    rainEyebrow: "Looking ahead", rainTitle: "Rain outlook", rainLoading: "The rain summary will appear after the data loads.",
    nearestRain: "Next chance of rain", highestChance: "Highest chance", rain24h: "Total over 24 hours",
    outingEyebrow: "Plan your day", outingTitle: "Best time to go out",
    outingLoading: "A recommendation will appear after the forecast loads.",
    suggestedPeriod: "Suggested period", maxRainChance: "Peak rain chance", feelsTemperature: "Feels-like temperature",
    outingNote: "An approximate suggestion based on forecast data, not an official warning.",
    weatherTrends: "Weather trends", chartTitle: "Temperature trend", nextHours: "Over the coming hours",
    chartEmpty: "The chart will appear after the data loads.", hourlyEyebrow: "Coming hours",
    hourlyTitle: "Today's forecast", next24h: "Next 24 hours",
    hourlyEmpty: "The forecast will appear here after the data loads.", weeklyPlan: "Plan your week",
    dailyTitle: "14-day forecast", distantLessAccurate: "Longer-range forecasts are less reliable",
    dailyEmpty: "The forecast will appear here after the data loads.",
    forecastDetails: "Forecast details", weatherDetailsTitle: "Weather details", closeDetails: "Close details",
    metricGroup: "Choose a temperature metric", metricMean: "Mean", metricMax: "High",
    metricMin: "Low", expectedTemperature: "Forecast temperature", footerData: "Weather data from Open-Meteo",
    offlineAuto: "Updates automatically when online", documentTitle: "Weather Around You",
    documentDescription: "Check current conditions and the forecast for the coming days in your area.",
    notAvailable: "Unavailable", today: "Today", tomorrow: "Tomorrow", weatherVariable: "Variable conditions",
    celsiusSymbol: "°C", fahrenheitSymbol: "°F", windKm: "km/h", windMile: "mph", millimeters: "mm",
    good: "Good", moderate: "Moderate", sensitiveUnhealthy: "Unhealthy for sensitive groups", unhealthy: "Unhealthy",
    veryUnhealthy: "Very unhealthy", hazardous: "Hazardous", low: "Low", high: "High", veryHigh: "Very high", severe: "Extreme",
    savedFavoritesRead: "Could not restore saved favorite places.", savedFavoritesWrite: "Could not save favorites on this device.",
    compareAtLeastTwo: "Add at least two places to compare", compareWeatherNow: "Compare current weather in your favorites",
    updatedAt: "Updated {time}", removeFavorite: "Remove {name} from favorites", weatherFor: "Show weather for {name}",
    comparisonNeedTwo: "Add at least two favorite places before comparing.", comparing: "Comparing...",
    loadingSavedCities: "Loading weather for saved places...", incompleteComparison: "The city comparison response was incomplete.",
    comparisonUnavailable: "Could not connect to the weather service to compare places.", comparisonFailed: "Could not compare places.",
    comparisonUpdated: "Favorite-place comparison updated.", feelsShort: "Feels like {temperature}{unit}",
    uvShort: "UV {value}", removeFromFavorites: "Remove place from favorites", addToFavorites: "Add place to favorites",
    savedCityRemoved: "Removed {name} from your favorites.", favoriteLimit: "You can save up to {count} places. Remove one before adding another.",
    savedCity: "Saved {name} to your favorites.", chartNoData: "There is not enough data to draw the temperature chart.",
    chartLabel: "Temperature over the next 24 hours, from {min} to {max}", hourLabel: "{time}",
    hourlyDetails: "Hourly forecast details", hourlySamples: "Hourly mean / high / low from 15-minute readings",
    noHourlySamples: "Forecast temperature for this hour; detailed readings are unavailable",
    feelsLike: "Feels like", windSpeed: "Wind speed", rainChance: "Chance of rain",
    expectedRain: "Expected precipitation", maxUv: "Maximum UV index", dailyDetails: "Daily forecast details",
    chooseDailyMetric: "Choose the mean, high, or low temperature for this day",
    totalExpectedRain: "Total expected precipitation", thunderAdvice: "Thunderstorms are forecast; check updates before heading out.",
    heatAdvice: "It is very hot. Drink water and limit midday sun exposure.",
    coldAdvice: "It is cold. Wear a warm layer when going outside.",
    airAdvice: "Air quality is poor. Limit prolonged outdoor exertion, especially for sensitive groups.",
    uvAdvice: "UV levels are strong. Use sunscreen and seek shade.",
    rainAdvice: "Rain chance reaches {chance}%; take an umbrella.",
    windAdvice: "Winds are strong. Take care when driving or doing outdoor activities.",
    stableAdvice: "Conditions are currently stable. Enjoy your day and check the forecast before heading out.",
    rainForecastUnavailable: "No rain forecast is available for the coming hours.",
    rainMayStart: "Precipitation may begin around {time}.",
    noRainExpected: "No rain is expected over the next 24 hours.",
    rainNotExpected: "Not expected", outingUnavailable: "Not enough hours are available to suggest a suitable period.",
    outingComfortable: "This period combines lower rain chances with milder temperatures and winds.",
    outingBestAvailable: "This is the best available period; review the conditions before heading out.",
    outingDuration: "{day} · {time} for 3 hours",
    shareText: "{description} in {name}: {temperature}{unit}, feels like {feels}{unit}.",
    shareTitle: "Weather in {name}", shareUnsupported: "Sharing is not supported in this browser.",
    shareCopied: "Weather and link copied for sharing.", shareFailed: "Could not share the weather. Please try again.",
    hourlyUnavailable: "No hourly forecast is available.", now: "Now", dailyForecast: "{day} forecast details",
    lastUpdated: "Last updated {time}", offlineSaved: "Showing data saved from the last connection",
    weatherHttpError: "Could not connect to the weather service (HTTP {status}).",
    reverseLookupError: "Could not find the location name",
    weatherLoadingCoordinates: "Loading weather for your coordinates...",
    weatherLoadingCity: "Loading weather for {name}...", weatherIncomplete: "The weather service returned incomplete data.",
    offlineSaveFailed: "Could not save an offline copy", locationNameUnavailable: "Could not identify the place; showing your coordinates instead",
    airDataUnavailable: "Air-quality data is currently unavailable",
    weatherUpdatedWarnings: "Weather updated, but {warnings}.", weatherUpdated: "Weather data updated.",
    weatherOffline: "Could not connect; showing the last saved weather data.",
    weatherStaleCity: "Could not load weather for {name}; still showing the previous data for {nameSaved}.",
    weatherConnectionFailed: "Could not connect to the weather service. Check your internet connection and try again.",
    weatherLoadFailed: "Could not load weather data.", searchingPlaces: "Searching for places and addresses...",
    placeSearchError: "Could not search OpenStreetMap", invalidPlaceResponse: "The place search returned an invalid response.",
    noPlacesFound: "No matching places found. Try another name or add a nearby area.",
    choosePlace: "Choose the matching place from the results.", searchTimeout: "Search took too long. Please try again.",
    searchConnectionFailed: "Could not connect to search. Check your internet connection and try again.",
    searchFailed: "Could not search for this place.", myLocation: "My location ({latitude}, {longitude})",
    approximateLocation: "Weather loaded for an approximate location (±{accuracy} km). Enable precise location services on your device for better accuracy.",
    geolocationUnsupported: "Location is not supported in this browser.", locating: "Finding your exact location...",
    refiningLocation: "Refining your exact location...",
    locationDenied: "Location access was denied. You can search for your place instead.",
    locationTimeout: "Location lookup took too long. Please try again.",
    locationFailed: "Could not determine your location. Check your location settings and try again.",
    serviceWorkerFailed: "Could not enable installation and offline support in this browser.",
    languageSaveFailed: "Could not save your language choice on this device.", languageChanged: "App language changed.",
    defaultCity: "Cairo, Egypt", hourSuffix: "AM", hourAfternoon: "PM",
  },
};

let currentLanguage = "ar";
try {
  currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "ar";
} catch (error) {
  console.error("Could not read the saved language preference.", error);
}

let currentTheme = "dark";
try {
  currentTheme = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
} catch (error) {
  console.error("Could not read the saved theme preference.", error);
}

let deferredInstallPrompt = null;

function t(key, values = {}) {
  const message = MESSAGES[currentLanguage][key] || MESSAGES.ar[key] || key;
  return message.replace(/\{(\w+)\}/g, (match, name) => (
    Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match
  ));
}

function temperatureUnit() {
  return t(useFahrenheit ? "fahrenheitSymbol" : "celsiusSymbol");
}

function defaultLocation() {
  return { name: t("defaultCity"), latitude: 30.0444, longitude: 31.2357 };
}

function displayLocationName(location) {
  const isDefaultCity = Math.abs(location.latitude - 30.0444) < 0.00001
    && Math.abs(location.longitude - 31.2357) < 0.00001;
  return isDefaultCity ? t("defaultCity") : location.name;
}

const elements = {
  searchForm: document.querySelector("#search-form"),
  searchInput: document.querySelector("#city-search"),
  searchResults: document.querySelector("#search-results"),
  favoritesPanel: document.querySelector("#favorites-panel"),
  favoriteList: document.querySelector("#favorite-list"),
  compareFavorites: document.querySelector("#compare-favorites"),
  favoritesComparison: document.querySelector("#favorites-comparison"),
  comparisonUpdated: document.querySelector("#comparison-updated"),
  comparisonGrid: document.querySelector("#comparison-grid"),
  favoriteCurrent: document.querySelector("#favorite-current"),
  shareWeather: document.querySelector("#share-weather"),
  locationButton: document.querySelector("#location-button"),
  unitButton: document.querySelector("#unit-button"),
  languageButton: document.querySelector("#language-button"),
  themeButton: document.querySelector("#theme-button"),
  installButton: document.querySelector("#install-button"),
  themeColorMeta: document.querySelector("#theme-color-meta"),
  status: document.querySelector("#status-message"),
  location: document.querySelector("#weather-location"),
  description: document.querySelector("#weather-description"),
  symbol: document.querySelector("#weather-symbol"),
  temperature: document.querySelector("#temperature"),
  temperatureUnit: document.querySelector("#temperature-unit"),
  feelsLike: document.querySelector("#feels-like"),
  humidity: document.querySelector("#humidity"),
  wind: document.querySelector("#wind"),
  airQuality: document.querySelector("#air-quality"),
  pressure: document.querySelector("#pressure"),
  uvIndex: document.querySelector("#uv-index"),
  sunrise: document.querySelector("#sunrise"),
  sunset: document.querySelector("#sunset"),
  insights: document.querySelector("#insights-list"),
  rainSummary: document.querySelector("#rain-summary"),
  rainNext: document.querySelector("#rain-next"),
  rainPeak: document.querySelector("#rain-peak"),
  rainTotal: document.querySelector("#rain-total"),
  outingSummary: document.querySelector("#outing-summary"),
  outingWindow: document.querySelector("#outing-window"),
  outingRain: document.querySelector("#outing-rain"),
  outingFeels: document.querySelector("#outing-feels"),
  outingWind: document.querySelector("#outing-wind"),
  outingUv: document.querySelector("#outing-uv"),
  temperatureChart: document.querySelector("#temperature-chart"),
  updatedAt: document.querySelector("#updated-at"),
  hourly: document.querySelector("#hourly-list"),
  daily: document.querySelector("#daily-list"),
  forecastDialog: document.querySelector("#forecast-dialog"),
  detailClose: document.querySelector("#detail-close"),
  detailKind: document.querySelector("#detail-kind"),
  detailTitle: document.querySelector("#detail-title"),
  detailSubtitle: document.querySelector("#detail-subtitle"),
  detailIcon: document.querySelector("#detail-icon"),
  detailDescription: document.querySelector("#detail-description"),
  metricCaption: document.querySelector("#metric-caption"),
  detailTemperature: document.querySelector("#detail-temperature"),
  detailUnit: document.querySelector("#detail-unit"),
  detailFacts: document.querySelector("#detail-facts"),
  metricButtons: [...document.querySelectorAll("[data-temperature-metric]")],
  offlineNote: document.querySelector("#offline-note"),
};

let useFahrenheit = false;
let currentSnapshot = null;
let favoriteLocations = [];
let currentFavoriteComparison = null;
let activeForecastDetail = null;
let activeTemperatureMetric = "mean";
let lastNominatimRequestAt = 0;
let nominatimRequestQueue = Promise.resolve();
let latestWeatherRequestId = 0;
let activeWeatherController = null;
let activeLocationRequestId = 0;
let activeLocationWatchId = null;
let activeLocationTimerId = null;
const reverseLocationCache = new Map();
const placeSearchCache = new Map();

function applyLanguage(notify = true) {
  const isEnglish = currentLanguage === "en";
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = isEnglish ? "ltr" : "rtl";
  document.title = t("documentTitle");
  document.querySelector("#page-description").content = t("documentDescription");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = t(element.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  elements.languageButton.setAttribute("aria-label", t("switchLanguage"));
  elements.languageButton.title = t("switchLanguage");
  applyTheme();
  elements.unitButton.firstChild.textContent = `${temperatureUnit()} `;
  elements.searchResults.replaceChildren();
  renderFavorites();
  if (currentSnapshot) renderWeather(currentSnapshot, !navigator.onLine);
  if (currentFavoriteComparison) {
    elements.favoritesComparison.hidden = false;
    renderFavoriteComparison();
  }
  if (elements.forecastDialog.open) renderForecastDetail();
  if (notify) setStatus(t("languageChanged"), "success");
}

function applyTheme() {
  const isDark = currentTheme === "dark";
  document.documentElement.dataset.theme = currentTheme;
  elements.themeButton.setAttribute("aria-label", t(isDark ? "themeSwitchLight" : "themeSwitchDark"));
  elements.themeButton.title = t(isDark ? "themeSwitchLight" : "themeSwitchDark");
  elements.themeColorMeta.content = isDark ? "#101b3b" : "#f4f7fc";
}

const WEATHER_CODES = {
  0: ["سماء صافية", "Clear sky", "☀️"],
  1: ["صحو غالبًا", "Mainly clear", "🌤️"],
  2: ["غائم جزئيًا", "Partly cloudy", "⛅"],
  3: ["غائم", "Overcast", "☁️"],
  45: ["ضباب", "Fog", "🌫️"],
  48: ["ضباب متجمد", "Depositing rime fog", "🌫️"],
  51: ["رذاذ خفيف", "Light drizzle", "🌦️"],
  53: ["رذاذ متوسط", "Moderate drizzle", "🌦️"],
  55: ["رذاذ كثيف", "Dense drizzle", "🌧️"],
  56: ["رذاذ متجمد خفيف", "Light freezing drizzle", "🌧️"],
  57: ["رذاذ متجمد كثيف", "Dense freezing drizzle", "🌧️"],
  61: ["مطر خفيف", "Light rain", "🌦️"],
  63: ["مطر متوسط", "Moderate rain", "🌧️"],
  65: ["مطر غزير", "Heavy rain", "🌧️"],
  66: ["مطر متجمد خفيف", "Light freezing rain", "🌧️"],
  67: ["مطر متجمد غزير", "Heavy freezing rain", "🌧️"],
  71: ["ثلوج خفيفة", "Light snow", "🌨️"],
  73: ["ثلوج متوسطة", "Moderate snow", "🌨️"],
  75: ["ثلوج كثيفة", "Heavy snow", "❄️"],
  77: ["حبيبات ثلجية", "Snow grains", "🌨️"],
  80: ["زخات مطر خفيفة", "Light rain showers", "🌦️"],
  81: ["زخات مطر متوسطة", "Moderate rain showers", "🌧️"],
  82: ["زخات مطر قوية", "Violent rain showers", "⛈️"],
  85: ["زخات ثلجية خفيفة", "Light snow showers", "🌨️"],
  86: ["زخات ثلجية قوية", "Heavy snow showers", "❄️"],
  95: ["عاصفة رعدية", "Thunderstorm", "⛈️"],
  96: ["عاصفة رعدية مع برد", "Thunderstorm with hail", "⛈️"],
  99: ["عاصفة رعدية قوية مع برد", "Severe thunderstorm with hail", "⛈️"],
};

function setStatus(message, kind = "") {
  elements.status.textContent = message;
  elements.status.dataset.kind = kind;
}

function getWeather(code) {
  const weather = WEATHER_CODES[code];
  return weather
    ? [currentLanguage === "en" ? weather[1] : weather[0], weather[2]]
    : [t("weatherVariable"), "🌤️"];
}

function toTemperature(celsius) {
  if (!Number.isFinite(celsius)) return t("notAvailable");
  const temperature = useFahrenheit ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(temperature)}°`;
}

function formatWind(kilometersPerHour) {
  const speed = useFahrenheit ? kilometersPerHour / 1.60934 : kilometersPerHour;
  const unit = t(useFahrenheit ? "windMile" : "windKm");
  return `${Math.round(speed)} ${unit}`;
}

function formatHour(time) {
  const hour = Number(time.slice(11, 13));
  const minute = time.slice(14, 16);
  const displayHour = hour % 12 || 12;
  if (currentLanguage === "en") return `${displayHour}:${minute} ${hour < 12 ? "AM" : "PM"}`;
  return `${displayHour}:${minute} ${hour < 12 ? t("hourSuffix") : t("hourAfternoon")}`;
}

function formatDay(date, index) {
  if (index === 0) return t("today");
  if (index === 1) return t("tomorrow");
  const dateValue = new Date(`${date}T12:00:00`);
  const locale = currentLanguage === "en" ? "en-US" : "ar";
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "long" }).format(dateValue);
  if (index < 7) return weekday;
  const dayAndMonth = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" }).format(dateValue);
  return `${weekday} ${dayAndMonth}`;
}

function airQualityLabel(value) {
  if (!Number.isFinite(value)) return t("notAvailable");
  const level = value <= 50 ? "good"
    : value <= 100 ? "moderate"
      : value <= 150 ? "sensitiveUnhealthy"
        : value <= 200 ? "unhealthy"
          : value <= 300 ? "veryUnhealthy" : "hazardous";
  return `${Math.round(value)} · ${t(level)}`;
}

function uvIndexLabel(value) {
  if (!Number.isFinite(value)) return t("notAvailable");
  const level = value <= 2 ? "low" : value <= 5 ? "moderate" : value <= 7 ? "high" : value <= 10 ? "veryHigh" : "severe";
  return `${Math.round(value)} · ${t(level)}`;
}

function isSameLocation(first, second) {
  return Math.abs(first.latitude - second.latitude) < 0.01
    && Math.abs(first.longitude - second.longitude) < 0.01;
}

function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    if (!Array.isArray(saved)) throw new Error("Saved favorites are not a list.");
    return saved.filter((location) => (
      typeof location?.name === "string"
      && Number.isFinite(location.latitude)
      && Number.isFinite(location.longitude)
    )).slice(0, MAX_FAVORITES);
  } catch (error) {
    console.error("Could not read saved favorite cities.", error);
    setStatus(t("savedFavoritesRead"), "error");
    return [];
  }
}

function persistFavorites(nextFavorites) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(nextFavorites));
    favoriteLocations = nextFavorites;
    currentFavoriteComparison = null;
    elements.favoritesComparison.hidden = true;
    elements.comparisonGrid.replaceChildren();
    elements.comparisonUpdated.textContent = "";
    renderFavorites();
    updateFavoriteButton();
    return true;
  } catch (error) {
    console.error("Could not save favorite cities.", error);
    setStatus(t("savedFavoritesWrite"), "error");
    return false;
  }
}

function renderFavorites() {
  elements.favoritesPanel.hidden = favoriteLocations.length === 0;
  elements.compareFavorites.disabled = favoriteLocations.length < 2;
  elements.compareFavorites.title = t(favoriteLocations.length < 2 ? "compareDisabledTitle" : "compareEnabledTitle");
  elements.favoriteList.replaceChildren(...favoriteLocations.map((location, index) => {
    const chip = document.createElement("div");
    chip.className = "favorite-chip";
    const select = document.createElement("button");
    select.type = "button";
    select.className = "favorite-select";
    select.textContent = displayLocationName(location);
    select.addEventListener("click", () => loadWeather(location));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "favorite-remove";
    remove.textContent = "×";
    remove.setAttribute("aria-label", t("removeFavorite", { name: displayLocationName(location) }));
    remove.addEventListener("click", () => {
      const next = favoriteLocations.filter((_, itemIndex) => itemIndex !== index);
      if (persistFavorites(next)) setStatus(t("savedCityRemoved", { name: location.name }), "success");
    });

    chip.append(select, remove);
    return chip;
  }));
}

function renderFavoriteComparison() {
  if (!currentFavoriteComparison) return;

  const { locations, forecasts, updatedAt } = currentFavoriteComparison;
  const unit = temperatureUnit().replace("°", "");
  const locale = currentLanguage === "en" ? "en-US" : "ar";
  elements.comparisonUpdated.textContent = t("updatedAt", {
    time: new Intl.DateTimeFormat(locale, { timeStyle: "short" }).format(updatedAt),
  });
  elements.comparisonGrid.replaceChildren(...locations.map((location, index) => {
    const current = forecasts[index].current;
    const [description, icon] = getWeather(current.weather_code);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "comparison-card";
    card.setAttribute("aria-label", t("weatherFor", { name: displayLocationName(location) }));

    const name = document.createElement("strong");
    name.className = "comparison-city";
    name.textContent = displayLocationName(location);
    const condition = document.createElement("span");
    condition.className = "comparison-condition";
    condition.textContent = `${icon} ${description}`;
    const temperature = document.createElement("span");
    temperature.className = "comparison-temperature";
    temperature.textContent = `${toTemperature(current.temperature_2m)}${unit}`;
    const details = document.createElement("span");
    details.className = "comparison-details";
    details.textContent = `${t("feelsShort", { temperature: toTemperature(current.apparent_temperature), unit })} · ${formatWind(current.wind_speed_10m)}`;
    const uv = document.createElement("span");
    uv.className = "comparison-uv";
    uv.textContent = t("uvShort", { value: uvIndexLabel(current.uv_index) });
    card.append(name, condition, temperature, details, uv);
    card.addEventListener("click", () => loadWeather(location));
    return card;
  }));
}

async function compareFavoriteCities() {
  const locations = [...favoriteLocations];
  if (locations.length < 2) {
    setStatus(t("comparisonNeedTwo"), "error");
    return;
  }

  elements.compareFavorites.disabled = true;
  elements.compareFavorites.textContent = t("comparing");
  elements.favoritesComparison.hidden = false;
  elements.comparisonUpdated.textContent = "";
  const loading = document.createElement("p");
  loading.className = "empty-state";
  loading.textContent = t("loadingSavedCities");
  elements.comparisonGrid.replaceChildren(loading);

  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: locations.map(({ latitude }) => latitude).join(","),
    longitude: locations.map(({ longitude }) => longitude).join(","),
    current: "temperature_2m,apparent_temperature,weather_code,wind_speed_10m,uv_index",
    timezone: "auto",
  });

  try {
    const result = await fetchJson(url);
    const forecasts = Array.isArray(result) ? result : [result];
    if (forecasts.length !== locations.length || forecasts.some(({ current }) => !current)) {
      throw new Error(t("incompleteComparison"));
    }

    currentFavoriteComparison = { locations, forecasts, updatedAt: new Date() };
    renderFavoriteComparison();
    setStatus(t("comparisonUpdated"), "success");
  } catch (error) {
    console.error("Could not compare favorite cities.", error);
    elements.comparisonGrid.replaceChildren();
    const message = error instanceof TypeError
      ? t("comparisonUnavailable")
      : error instanceof Error ? error.message : t("comparisonFailed");
    setStatus(message, "error");
  } finally {
    elements.compareFavorites.textContent = t("compareButton");
    elements.compareFavorites.disabled = favoriteLocations.length < 2;
  }
}

function updateFavoriteButton() {
  if (!currentSnapshot) return;
  const saved = favoriteLocations.some((location) => isSameLocation(location, currentSnapshot.location));
  elements.favoriteCurrent.disabled = false;
  elements.favoriteCurrent.textContent = saved ? "★" : "☆";
  elements.favoriteCurrent.classList.toggle("is-saved", saved);
  elements.favoriteCurrent.setAttribute("aria-pressed", String(saved));
  elements.favoriteCurrent.setAttribute(
    "aria-label",
    t(saved ? "favoriteRemove" : "favoriteAdd"),
  );
  elements.favoriteCurrent.title = t(saved ? "favoriteRemoveTitle" : "favoriteAddTitle");
}

function toggleCurrentFavorite() {
  if (!currentSnapshot) return;
  const location = currentSnapshot.location;
  const existingIndex = favoriteLocations.findIndex((saved) => isSameLocation(saved, location));
  if (existingIndex >= 0) {
    const next = favoriteLocations.filter((_, index) => index !== existingIndex);
    if (persistFavorites(next)) setStatus(t("savedCityRemoved", { name: location.name }), "success");
    return;
  }
  if (favoriteLocations.length >= MAX_FAVORITES) {
    setStatus(t("favoriteLimit", { count: MAX_FAVORITES }), "error");
    return;
  }
  if (persistFavorites([...favoriteLocations, location])) {
    setStatus(t("savedCity", { name: location.name }), "success");
  }
}

function svgElement(name, attributes = {}, text = "") {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  if (text) node.textContent = text;
  return node;
}

function renderTemperatureChart(hourly) {
  const currentTime = currentSnapshot.weather.current.time;
  const values = hourly.time
    .map((time, index) => ({ time, temperature: hourly.temperature_2m[index] }))
    .filter((point) => point.time >= currentTime && Number.isFinite(point.temperature))
    .slice(0, 24);

  if (values.length < 2) {
    elements.temperatureChart.replaceChildren(Object.assign(document.createElement("p"), {
      className: "empty-state",
      textContent: t("chartNoData"),
    }));
    return;
  }

  const width = 760;
  const height = 220;
  const left = 44;
  const right = 18;
  const top = 20;
  const bottom = 38;
  const min = Math.min(...values.map((point) => point.temperature));
  const max = Math.max(...values.map((point) => point.temperature));
  const range = max - min || 1;
  const points = values.map((point, index) => ({
    ...point,
    x: left + (index / (values.length - 1)) * (width - left - right),
    y: top + ((max - point.temperature) / range) * (height - top - bottom),
  }));
  const pointList = points.map((point) => `${point.x},${point.y}`).join(" ");
  const svg = svgElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
    "aria-label": t("chartLabel", { min: toTemperature(min), max: toTemperature(max) }),
    preserveAspectRatio: "none",
  });
  const defs = svgElement("defs");
  const gradient = svgElement("linearGradient", { id: "temperature-gradient", x1: "0", x2: "0", y1: "0", y2: "1" });
  gradient.append(
    svgElement("stop", { offset: "0%", "stop-color": "#f8cc72", "stop-opacity": ".28" }),
    svgElement("stop", { offset: "100%", "stop-color": "#f8cc72", "stop-opacity": "0" }),
  );
  defs.append(gradient);
  svg.append(defs);

  for (let tick = 0; tick <= 2; tick += 1) {
    const y = top + ((height - top - bottom) / 2) * tick;
    const temperature = max - (range / 2) * tick;
    svg.append(
      svgElement("line", { x1: left, x2: width - right, y1: y, y2: y, class: "chart-grid" }),
      svgElement("text", { x: left - 10, y: y + 4, class: "chart-axis-label", "text-anchor": "end" }, toTemperature(temperature)),
    );
  }

  const area = `${left},${height - bottom} ${pointList} ${width - right},${height - bottom}`;
  svg.append(
    svgElement("polygon", { points: area, fill: "url(#temperature-gradient)" }),
    svgElement("polyline", { points: pointList, class: "chart-line" }),
  );

  const labelIndices = [...new Set([0, Math.round((values.length - 1) / 3), Math.round(((values.length - 1) * 2) / 3), values.length - 1])];
  for (const index of labelIndices) {
    const point = points[index];
    svg.append(
      svgElement("circle", { cx: point.x, cy: point.y, r: 4, class: "chart-point" }),
      svgElement("text", { x: point.x, y: height - 11, class: "chart-time-label", "text-anchor": "middle" }, formatHour(point.time)),
    );
  }

  elements.temperatureChart.replaceChildren(svg);
}

function makeDetailFact(label, value) {
  const fact = document.createElement("article");
  fact.className = "detail-fact";
  const factLabel = document.createElement("span");
  factLabel.textContent = label;
  const factValue = document.createElement("strong");
  factValue.textContent = value;
  fact.append(factLabel, factValue);
  return fact;
}

function getHourlyTemperatureStats(hourlyIndex) {
  const hourly = currentSnapshot.weather.hourly;
  const minutely = currentSnapshot.weather.minutely_15;
  const hourKey = hourly.time[hourlyIndex].slice(0, 13);
  const samples = minutely?.time
    ?.map((time, index) => ({ time, temperature: minutely.temperature_2m[index] }))
    .filter((point) => point.time.slice(0, 13) === hourKey && Number.isFinite(point.temperature)) || [];
  const temperatures = samples.length
    ? samples.map((point) => point.temperature)
    : [hourly.temperature_2m[hourlyIndex]];
  const mean = temperatures.reduce((sum, temperature) => sum + temperature, 0) / temperatures.length;

  return {
    mean,
    max: samples.length ? Math.max(...temperatures) : null,
    min: samples.length ? Math.min(...temperatures) : null,
    samples,
  };
}

function renderForecastDetail() {
  if (!activeForecastDetail || !currentSnapshot) return;

  const { type, index } = activeForecastDetail;
  const { hourly, daily } = currentSnapshot.weather;
  let metrics;
  let facts;
  let weatherCode;
  let title;
  let subtitle;

  if (type === "hour") {
    const time = hourly.time[index];
    const dayIndex = Math.max(0, daily.time.findIndex((date) => time.startsWith(date)));
    const hourlyStats = getHourlyTemperatureStats(index);
    const hourSamples = hourlyStats.samples;
    const rainAmount = hourSamples.reduce(
      (total, sample) => total + (Number(minutelyValue(currentSnapshot.weather.minutely_15, sample.time, "precipitation")) || 0),
      0,
    );
    metrics = { mean: hourlyStats.mean, max: hourlyStats.max, min: hourlyStats.min };
    weatherCode = hourly.weather_code[index];
    title = t("hourLabel", { time: formatHour(time) });
    subtitle = `${displayLocationName(currentSnapshot.location)} · ${formatDay(daily.time[dayIndex], dayIndex)}`;
    elements.detailKind.textContent = t("hourlyDetails");
    elements.metricCaption.textContent = hourSamples.length
      ? t("hourlySamples")
      : t("noHourlySamples");
    facts = [
      [t("feelsLike"), toTemperature(hourly.apparent_temperature?.[index])],
      [t("humidity"), `${hourly.relative_humidity_2m?.[index] ?? t("notAvailable")}%`],
      [t("windSpeed"), Number.isFinite(hourly.wind_speed_10m?.[index]) ? formatWind(hourly.wind_speed_10m[index]) : t("notAvailable")],
      [t("rainChance"), `${hourly.precipitation_probability[index] ?? 0}%`],
      [t("expectedRain"), `${rainAmount.toFixed(1)} ${t("millimeters")}`],
      [t("uvIndex"), uvIndexLabel(hourly.uv_index?.[index])],
    ];
  } else {
    const date = daily.time[index];
    metrics = {
      mean: daily.temperature_2m_mean?.[index],
      max: daily.temperature_2m_max[index],
      min: daily.temperature_2m_min[index],
    };
    weatherCode = daily.weather_code[index];
    title = formatDay(date, index);
    subtitle = `${displayLocationName(currentSnapshot.location)} · ${date}`;
    elements.detailKind.textContent = t("dailyDetails");
    elements.metricCaption.textContent = t("chooseDailyMetric");
    facts = [
      [t("rainChance"), `${daily.precipitation_probability_max[index] ?? 0}%`],
      [t("totalExpectedRain"), Number.isFinite(daily.precipitation_sum?.[index]) ? `${daily.precipitation_sum[index].toFixed(1)} ${t("millimeters")}` : t("notAvailable")],
      [t("maxUv"), uvIndexLabel(daily.uv_index_max?.[index])],
      [t("sunrise"), formatHour(daily.sunrise[index])],
      [t("sunset"), formatHour(daily.sunset[index])],
    ];
  }

  const [description, icon] = getWeather(weatherCode);
  elements.detailTitle.textContent = title;
  elements.detailSubtitle.textContent = subtitle;
  elements.detailIcon.textContent = icon;
  elements.detailDescription.textContent = description;
  elements.detailUnit.textContent = temperatureUnit();
  elements.metricButtons.forEach((button) => {
    const metric = button.dataset.temperatureMetric;
    const available = Number.isFinite(metrics[metric]);
    button.disabled = !available;
    button.setAttribute("aria-pressed", String(metric === activeTemperatureMetric));
    button.classList.toggle("is-active", metric === activeTemperatureMetric);
  });
  const selectedTemperature = metrics[activeTemperatureMetric];
  elements.detailTemperature.textContent = Number.isFinite(selectedTemperature)
    ? toTemperature(selectedTemperature).replace("°", "")
    : "--";
  elements.detailFacts.replaceChildren(...facts.map(([label, value]) => makeDetailFact(label, value)));
}

function openForecastDetail(type, index) {
  activeForecastDetail = { type, index };
  activeTemperatureMetric = "mean";
  renderForecastDetail();
  if (!elements.forecastDialog.open) elements.forecastDialog.showModal();
}

function minutelyValue(minutely, time, field) {
  if (!minutely?.time || !Array.isArray(minutely[field])) return 0;
  const index = minutely.time.indexOf(time);
  return index < 0 ? 0 : minutely[field][index];
}

function renderInsights(snapshot) {
  const { current, hourly } = snapshot.weather;
  const insights = [];
  const nextRainProbability = Math.max(...hourly.precipitation_probability.slice(0, 24).filter(Number.isFinite), 0);
  const airQuality = snapshot.air?.current?.us_aqi;

  if (current.weather_code >= 95) {
    insights.push(["⛈️", t("thunderAdvice")]);
  }
  if (current.temperature_2m >= 35) {
    insights.push(["🌡️", t("heatAdvice")]);
  } else if (current.temperature_2m <= 8) {
    insights.push(["🧥", t("coldAdvice")]);
  }
  if (Number.isFinite(airQuality) && airQuality > 100) {
    insights.push(["🌿", t("airAdvice")]);
  }
  if (Number.isFinite(current.uv_index) && current.uv_index >= 6) {
    insights.push(["🧴", t("uvAdvice")]);
  }
  if (nextRainProbability >= 50) {
    insights.push(["☂️", t("rainAdvice", { chance: Math.round(nextRainProbability) })]);
  }
  if (current.wind_speed_10m >= 35) {
    insights.push(["💨", t("windAdvice")]);
  }
  if (insights.length === 0) {
    insights.push(["✨", t("stableAdvice")]);
  }

  elements.insights.replaceChildren(...insights.slice(0, 3).map(([icon, text]) => {
    const item = document.createElement("li");
    item.className = "insight-item";
    const symbol = document.createElement("span");
    symbol.className = "insight-icon";
    symbol.setAttribute("aria-hidden", "true");
    symbol.textContent = icon;
    const message = document.createElement("span");
    message.textContent = text;
    item.append(symbol, message);
    return item;
  }));
}

function renderRainOutlook(hourly) {
  const now = currentSnapshot.weather.current.time;
  const upcoming = hourly.time
    .map((time, index) => ({ time, index }))
    .filter(({ time }) => time >= now)
    .slice(0, 24);

  if (upcoming.length === 0) {
    elements.rainSummary.textContent = t("rainForecastUnavailable");
    elements.rainNext.textContent = "--";
    elements.rainPeak.textContent = "--";
    elements.rainTotal.textContent = "--";
    return;
  }

  const nextRain = upcoming.find(({ index }) => (
    (hourly.precipitation_probability[index] ?? 0) >= 30
    || (hourly.precipitation?.[index] ?? 0) > 0
  ));
  const peak = upcoming.reduce((highest, item) => (
    (hourly.precipitation_probability[item.index] ?? 0)
      > (hourly.precipitation_probability[highest.index] ?? 0)
      ? item
      : highest
  ), upcoming[0]);
  const total = upcoming.reduce(
    (amount, { index }) => amount + (hourly.precipitation?.[index] ?? 0),
    0,
  );
  const peakProbability = Math.round(hourly.precipitation_probability[peak.index] ?? 0);

  elements.rainSummary.textContent = nextRain
    ? t("rainMayStart", { time: formatHour(nextRain.time) })
    : t("noRainExpected");
  elements.rainNext.textContent = nextRain ? formatHour(nextRain.time) : t("rainNotExpected");
  elements.rainPeak.textContent = `${peakProbability}% · ${formatHour(peak.time)}`;
  elements.rainTotal.textContent = `${total.toFixed(1)} ${t("millimeters")}`;
}

function renderOutdoorWindow(hourly) {
  const now = currentSnapshot.weather.current.time;
  const upcoming = hourly.time
    .map((time, index) => ({ time, index }))
    .filter(({ time }) => time >= now)
    .slice(0, 24);
  let bestWindow = null;

  for (let start = 0; start <= upcoming.length - 3; start += 1) {
    const hours = upcoming.slice(start, start + 3);
    const temperatures = hours.map(({ index }) => (
      hourly.apparent_temperature?.[index] ?? hourly.temperature_2m[index]
    ));
    const averageFeelsLike = temperatures.reduce((sum, value) => sum + value, 0) / temperatures.length;
    const rainProbability = Math.max(...hours.map(({ index }) => hourly.precipitation_probability[index] ?? 0));
    const windSpeed = Math.max(...hours.map(({ index }) => hourly.wind_speed_10m[index] ?? 0));
    const uvIndex = Math.max(...hours.map(({ index }) => hourly.uv_index[index] ?? 0));
    const temperaturePenalty = averageFeelsLike < 18
      ? (18 - averageFeelsLike) * 2
      : Math.max(0, averageFeelsLike - 30) * 2;
    const score = rainProbability * 1.5
      + Math.max(0, windSpeed - 15) * 1.2
      + Math.max(0, uvIndex - 4) * 5
      + temperaturePenalty;

    if (!bestWindow || score < bestWindow.score) {
      bestWindow = { hours, averageFeelsLike, rainProbability, windSpeed, uvIndex, score };
    }
  }

  if (!bestWindow) {
    elements.outingSummary.textContent = t("outingUnavailable");
    elements.outingWindow.textContent = "--";
    elements.outingRain.textContent = "--";
    elements.outingFeels.textContent = "--";
    elements.outingWind.textContent = "--";
    elements.outingUv.textContent = "--";
    return;
  }

  const startTime = bestWindow.hours[0].time;
  const dateIndex = currentSnapshot.weather.daily.time.indexOf(startTime.slice(0, 10));
  const day = formatDay(startTime.slice(0, 10), Math.max(0, dateIndex));
  const isComfortable = bestWindow.rainProbability <= 30
    && bestWindow.averageFeelsLike >= 18
    && bestWindow.averageFeelsLike <= 30
    && bestWindow.windSpeed <= 25
    && bestWindow.uvIndex <= 7;

  elements.outingSummary.textContent = isComfortable
    ? t("outingComfortable")
    : t("outingBestAvailable");
  elements.outingWindow.textContent = t("outingDuration", { day, time: formatHour(startTime) });
  elements.outingRain.textContent = `${Math.round(bestWindow.rainProbability)}%`;
  elements.outingFeels.textContent = `${toTemperature(bestWindow.averageFeelsLike)}${useFahrenheit ? t("fahrenheitSymbol").slice(1) : t("celsiusSymbol").slice(1)}`;
  elements.outingWind.textContent = formatWind(bestWindow.windSpeed);
  elements.outingUv.textContent = `${Math.round(bestWindow.uvIndex * 10) / 10}`;
}

async function shareWeather() {
  if (!currentSnapshot) return;

  const { location, weather } = currentSnapshot;
  const [description] = getWeather(weather.current.weather_code);
  const unit = temperatureUnit();
  const temperature = toTemperature(weather.current.temperature_2m).replace("°", "");
  const feelsLike = toTemperature(weather.current.apparent_temperature).replace("°", "");
  const text = t("shareText", {
    description,
    name: displayLocationName(location),
    temperature,
    unit,
    feels: feelsLike,
  });

  try {
    if (navigator.share) {
      await navigator.share({
        title: t("shareTitle", { name: location.name }),
        text,
        url: window.location.href,
      });
      return;
    }

    if (!navigator.clipboard?.writeText) {
      setStatus(t("shareUnsupported"), "error");
      return;
    }

    await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
    setStatus(t("shareCopied"), "success");
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return;
    console.error("Could not share the current weather.", error);
    setStatus(t("shareFailed"), "error");
  }
}

function renderHourly(hourly) {
  const now = currentSnapshot.weather.current.time;
  const upcomingIndices = hourly.time
    .map((time, index) => ({ time, index }))
    .filter(({ time }) => time >= now)
    .slice(0, 24);

  if (upcomingIndices.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = t("hourlyUnavailable");
    elements.hourly.replaceChildren(empty);
    return;
  }

  elements.hourly.replaceChildren(...upcomingIndices.map(({ time, index }) => {
    const [description, icon] = getWeather(hourly.weather_code[index]);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "hour-card";
    card.setAttribute("aria-label", `${formatHour(time)} · ${description}`);
    card.innerHTML = `
      <span class="hour-time">${index === upcomingIndices[0].index ? t("now") : formatHour(time)}</span>
      <span class="hour-icon" aria-hidden="true">${icon}</span>
      <strong class="hour-temp">${toTemperature(hourly.temperature_2m[index])}</strong>
      <span class="hour-rain">☂ ${hourly.precipitation_probability[index] ?? 0}%</span>
    `;
    card.addEventListener("click", () => openForecastDetail("hour", index));
    return card;
  }));
}

function renderDaily(daily) {
  elements.daily.replaceChildren(...daily.time.map((date, index) => {
    const [description, icon] = getWeather(daily.weather_code[index]);
    const row = document.createElement("button");
    row.type = "button";
    row.className = "daily-row";
    row.innerHTML = `
      <span class="daily-day">${formatDay(date, index)}</span>
      <span class="daily-condition"><span aria-hidden="true">${icon}</span><span>${description}</span></span>
      <span class="daily-range">
        <strong class="daily-high">${toTemperature(daily.temperature_2m_max[index])}</strong>
        <span class="daily-low">${toTemperature(daily.temperature_2m_min[index])}</span>
      </span>
      <span class="daily-rain">☂ ${daily.precipitation_probability_max[index] ?? 0}%</span>
    `;
    row.setAttribute("aria-label", t("dailyForecast", { day: formatDay(date, index) }));
    row.addEventListener("click", () => openForecastDetail("day", index));
    return row;
  }));
}

function renderWeather(snapshot, offline = false) {
  currentSnapshot = snapshot;
  const { current } = snapshot.weather;
  const [description, icon] = getWeather(current.weather_code);
  const unit = temperatureUnit();
  const aqi = snapshot.air?.current?.us_aqi;

  elements.location.textContent = displayLocationName(snapshot.location);
  elements.description.textContent = description;
  elements.symbol.textContent = icon;
  elements.temperature.textContent = toTemperature(current.temperature_2m).replace("°", "");
  elements.temperatureUnit.textContent = unit;
  elements.feelsLike.textContent = `${toTemperature(current.apparent_temperature)}${unit.replace("°", "")}`;
  elements.humidity.textContent = `${Math.round(current.relative_humidity_2m)}%`;
  elements.wind.textContent = formatWind(current.wind_speed_10m);
  elements.airQuality.textContent = airQualityLabel(aqi);
  elements.pressure.textContent = `${Math.round(current.surface_pressure)} hPa`;
  elements.uvIndex.textContent = uvIndexLabel(current.uv_index);
  elements.sunrise.textContent = formatHour(snapshot.weather.daily.sunrise[0]);
  elements.sunset.textContent = formatHour(snapshot.weather.daily.sunset[0]);
  const locale = currentLanguage === "en" ? "en-US" : "ar";
  elements.updatedAt.textContent = offline
    ? t("lastUpdated", { time: new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(snapshot.savedAt)) })
    : t("lastUpdated", { time: formatHour(current.time) });
  elements.offlineNote.textContent = offline ? t("offlineSaved") : t("offlineAuto");
  updateFavoriteButton();
  elements.shareWeather.disabled = false;
  renderHourly(snapshot.weather.hourly);
  renderDaily(snapshot.weather.daily);
  renderTemperatureChart(snapshot.weather.hourly);
  renderInsights(snapshot);
  renderRainOutlook(snapshot.weather.hourly);
  renderOutdoorWindow(snapshot.weather.hourly);
  if (elements.forecastDialog.open) renderForecastDetail();
}

function saveSnapshot(snapshot) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    return true;
  } catch (error) {
    console.error("Could not save the latest weather snapshot.", error);
    return false;
  }
}

function readSnapshot() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    const snapshot = JSON.parse(saved);
    if (
      !snapshot.location?.name
      || !Number.isFinite(snapshot.location.latitude)
      || !Number.isFinite(snapshot.location.longitude)
      || !snapshot.weather?.current
      || !Array.isArray(snapshot.weather?.hourly?.time)
      || !Array.isArray(snapshot.weather?.daily?.time)
      || typeof snapshot.savedAt !== "string"
    ) {
      throw new Error("Saved weather snapshot is incomplete.");
    }
    return snapshot;
  } catch (error) {
    console.error("Could not read the saved weather snapshot.", error);
    setStatus(t("savedWeatherRead"), "error");
    return null;
  }
}

async function fetchJson(url, signal) {
  const response = await fetch(url, signal ? { signal } : undefined);
  if (!response.ok) throw new Error(t("weatherHttpError", { status: response.status }));
  return response.json();
}

function requestNominatim(url, errorLabel) {
  const request = nominatimRequestQueue.then(async () => {
    const delay = Math.max(1000 - (Date.now() - lastNominatimRequestAt), 0);
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      lastNominatimRequestAt = Date.now();
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`${errorLabel} (HTTP ${response.status}).`);
      return response.json();
    } finally {
      clearTimeout(timeout);
    }
  });

  nominatimRequestQueue = request.then(() => undefined, () => undefined);
  return request;
}

async function reverseGeocode(latitude, longitude) {
  const cacheKey = `${currentLanguage}:${latitude.toFixed(4)},${longitude.toFixed(4)}`;
  if (reverseLocationCache.has(cacheKey)) return reverseLocationCache.get(cacheKey);

  const url = new URL("https://nominatim.openstreetmap.org/reverse");
  url.search = new URLSearchParams({
    format: "jsonv2",
    lat: latitude,
    lon: longitude,
    zoom: "16",
    addressdetails: "1",
    "accept-language": currentLanguage,
  });

  const result = await requestNominatim(url, t("reverseLookupError"));

  const address = result.address || {};
  const locality = address.neighbourhood
    || address.quarter
    || address.suburb
    || address.village
    || address.town
    || address.city_district
    || address.city
    || address.municipality
    || address.hamlet
    || address.county
    || address.state_district;
  const region = address.state || address.province || address.region;
  const name = [...new Set([locality, region, address.country].filter(Boolean))]
    .join(currentLanguage === "en" ? ", " : "، ");
  const resolvedName = name || null;
  reverseLocationCache.set(cacheKey, resolvedName);
  return resolvedName;
}

function snapshotMatchesLocation(snapshot, location) {
  return Math.abs(snapshot.location.latitude - location.latitude) <= 0.01
    && Math.abs(snapshot.location.longitude - location.longitude) <= 0.01;
}

function cancelPendingWeatherRequest() {
  latestWeatherRequestId += 1;
  if (activeWeatherController) {
    activeWeatherController.abort();
    activeWeatherController = null;
  }
}

async function loadWeather(location, locationNameUnavailable = false, fromGeolocation = false) {
  if (!fromGeolocation) {
    activeLocationRequestId += 1;
    stopLocationWatch();
  }
  cancelPendingWeatherRequest();
  const requestId = latestWeatherRequestId;
  const controller = new AbortController();
  activeWeatherController = controller;

  setStatus(
    locationNameUnavailable ? t("weatherLoadingCoordinates") : t("weatherLoadingCity", { name: location.name }),
  );
  elements.searchResults.replaceChildren();
  elements.favoriteCurrent.disabled = true;

  const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
  forecastUrl.search = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,surface_pressure,uv_index",
    hourly: "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,uv_index",
    minutely_15: "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,wind_speed_10m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,temperature_2m_mean,precipitation_sum,precipitation_probability_max,uv_index_max,sunrise,sunset",
    timezone: "auto",
    forecast_days: "14",
  });

  const airUrl = new URL("https://air-quality-api.open-meteo.com/v1/air-quality");
  airUrl.search = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    current: "us_aqi,pm2_5,pm10",
    timezone: "auto",
  });

  try {
    const [weather, airResult] = await Promise.all([
      fetchJson(forecastUrl, controller.signal),
      fetchJson(airUrl, controller.signal).then((air) => ({ air }), (error) => ({ error })),
    ]);

    if (requestId !== latestWeatherRequestId) return;

    if (!weather.current || !weather.hourly || !weather.daily) {
      throw new Error(t("weatherIncomplete"));
    }

    const snapshot = {
      location,
      weather,
      air: airResult.air || null,
      savedAt: new Date().toISOString(),
    };
    const savedSuccessfully = saveSnapshot(snapshot);
    renderWeather(snapshot);

    const warnings = [];
    if (!savedSuccessfully) warnings.push(t("offlineSaveFailed"));
    if (locationNameUnavailable) warnings.push(t("locationNameUnavailable"));
    if (airResult.error) {
      console.error("Could not load air-quality data.", airResult.error);
      warnings.push(t("airDataUnavailable"));
    }
    setStatus(
      warnings.length
        ? t("weatherUpdatedWarnings", { warnings: warnings.join(currentLanguage === "en" ? ", " : "، و") })
        : t("weatherUpdated"),
      warnings.length ? "error" : "success",
    );
  } catch (error) {
    if (requestId !== latestWeatherRequestId || (error instanceof DOMException && error.name === "AbortError")) {
      return;
    }
    console.error("Could not load weather data.", error);
    const saved = readSnapshot();
    if (saved && snapshotMatchesLocation(saved, location)) {
      renderWeather(saved, true);
      setStatus(t("weatherOffline"), "error");
    } else {
      setStatus(
        saved
          ? t("weatherStaleCity", { name: location.name, nameSaved: saved.location.name })
          : error instanceof TypeError
            ? t("weatherConnectionFailed")
            : error instanceof Error ? error.message : t("weatherLoadFailed"),
        "error",
      );
    }
  } finally {
    if (activeWeatherController === controller) {
      activeWeatherController = null;
    }
  }
}

async function searchCities(query) {
  setStatus(t("searchingPlaces"));
  elements.searchResults.replaceChildren();
  const cacheKey = `${currentLanguage}:${query.normalize("NFC").trim().toLocaleLowerCase()}`;

  try {
    let places = placeSearchCache.get(cacheKey);
    if (!places) {
      const url = new URL("https://nominatim.openstreetmap.org/search");
      url.search = new URLSearchParams({
        q: query,
        format: "jsonv2",
        addressdetails: "1",
        limit: "6",
        "accept-language": currentLanguage,
      });
      places = await requestNominatim(url, t("placeSearchError"));
      if (!Array.isArray(places)) throw new Error(t("invalidPlaceResponse"));
      placeSearchCache.set(cacheKey, places);
    }

    const results = places.filter((place) => (
      place.display_name
      && Number.isFinite(Number(place.lat))
      && Number.isFinite(Number(place.lon))
    ));
    if (results.length === 0) {
      setStatus(t("noPlacesFound"), "error");
      return;
    }

    elements.searchResults.replaceChildren(...results.map((place) => {
      const button = document.createElement("button");
      const label = place.display_name;
      button.type = "button";
      button.className = "search-result";
      button.setAttribute("role", "option");
      button.setAttribute("aria-label", t("weatherFor", { name: label }));
      button.title = label;
      button.textContent = label;
      button.addEventListener("click", () => {
        elements.searchInput.value = label;
        loadWeather({ name: label, latitude: Number(place.lat), longitude: Number(place.lon) });
      });
      return button;
    }));
    setStatus(t("choosePlace"), "success");
  } catch (error) {
    console.error("Could not search OpenStreetMap places.", error);
    const message = error instanceof DOMException && error.name === "AbortError"
      ? t("searchTimeout")
      : error instanceof TypeError
        ? t("searchConnectionFailed")
        : error instanceof Error ? error.message : t("searchFailed");
    setStatus(message, "error");
  }
}

function stopLocationWatch() {
  if (activeLocationWatchId !== null && "geolocation" in navigator) {
    navigator.geolocation.clearWatch(activeLocationWatchId);
    activeLocationWatchId = null;
  }
  if (activeLocationTimerId !== null) {
    clearTimeout(activeLocationTimerId);
    activeLocationTimerId = null;
  }
}

async function loadCurrentLocation(coords, locationRequestId = activeLocationRequestId) {
  let name = null;
  try {
    name = await reverseGeocode(coords.latitude, coords.longitude);
  } catch (error) {
    console.error("Could not resolve the current location name.", error);
  }

  if (locationRequestId !== activeLocationRequestId) return;

  const locationNameUnavailable = !name;
  const location = {
    name: name || t("myLocation", {
      latitude: coords.latitude.toFixed(4),
      longitude: coords.longitude.toFixed(4),
    }),
    latitude: coords.latitude,
    longitude: coords.longitude,
  };
  await loadWeather(location, locationNameUnavailable, true);
  if (locationRequestId !== activeLocationRequestId) return;
  if (Number.isFinite(coords.accuracy) && coords.accuracy > 2000) {
    const accuracyInKilometers = Math.max(1, Math.round(coords.accuracy / 1000));
    setStatus(
      t("approximateLocation", { accuracy: accuracyInKilometers }),
    );
  }
}

function useCurrentLocation() {
  if (!("geolocation" in navigator)) {
    setStatus(t("geolocationUnsupported"), "error");
    return;
  }

  stopLocationWatch();
  cancelPendingWeatherRequest();
  const requestId = ++activeLocationRequestId;
  setStatus(t("locating"));

  const DESIRED_ACCURACY_METERS = 150;
  const REFINEMENT_WINDOW_MS = 7000;
  let bestCoords = null;
  let settled = false;

  const settle = (coords) => {
    if (settled || requestId !== activeLocationRequestId) return;
    settled = true;
    stopLocationWatch();
    loadCurrentLocation(coords, requestId);
  };

  activeLocationWatchId = navigator.geolocation.watchPosition(
    ({ coords }) => {
      if (settled || requestId !== activeLocationRequestId) return;
      const accuracy = Number.isFinite(coords.accuracy) ? coords.accuracy : Infinity;
      const bestAccuracy = bestCoords && Number.isFinite(bestCoords.accuracy)
        ? bestCoords.accuracy
        : Infinity;

      if (!bestCoords || accuracy < bestAccuracy) {
        bestCoords = coords;
      }

      if (accuracy <= DESIRED_ACCURACY_METERS) {
        settle(bestCoords);
        return;
      }

      if (activeLocationTimerId === null) {
        setStatus(t("refiningLocation"));
        activeLocationTimerId = setTimeout(() => {
          if (bestCoords) settle(bestCoords);
        }, REFINEMENT_WINDOW_MS);
      }
    },
    (error) => {
      if (settled || requestId !== activeLocationRequestId) return;
      if (bestCoords && error.code === error.TIMEOUT) {
        settle(bestCoords);
        return;
      }
      settled = true;
      stopLocationWatch();
      const message = error.code === error.PERMISSION_DENIED
        ? t("locationDenied")
        : error.code === error.TIMEOUT
          ? t("locationTimeout")
          : t("locationFailed");
      setStatus(message, "error");
    },
    { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 },
  );
}

elements.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = elements.searchInput.value.trim();
  if (query) searchCities(query);
});

elements.locationButton.addEventListener("click", useCurrentLocation);
elements.compareFavorites.addEventListener("click", compareFavoriteCities);
elements.favoriteCurrent.addEventListener("click", toggleCurrentFavorite);
elements.shareWeather.addEventListener("click", shareWeather);
elements.detailClose.addEventListener("click", () => elements.forecastDialog.close());
elements.forecastDialog.addEventListener("close", () => {
  activeForecastDetail = null;
});
elements.forecastDialog.addEventListener("click", (event) => {
  if (event.target === elements.forecastDialog) elements.forecastDialog.close();
});
elements.metricButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeTemperatureMetric = button.dataset.temperatureMetric;
    renderForecastDetail();
  });
});

elements.unitButton.addEventListener("click", () => {
  useFahrenheit = !useFahrenheit;
  elements.unitButton.firstChild.textContent = `${temperatureUnit()} `;
  if (currentSnapshot) renderWeather(currentSnapshot, !navigator.onLine);
  if (elements.forecastDialog.open) renderForecastDetail();
  if (currentFavoriteComparison) renderFavoriteComparison();
});

elements.languageButton.addEventListener("click", () => {
  currentLanguage = currentLanguage === "ar" ? "en" : "ar";
  try {
    localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    applyLanguage();
  } catch (error) {
    console.error("Could not save the selected language.", error);
    applyLanguage(false);
    setStatus(t("languageSaveFailed"), "error");
  }
});

elements.themeButton.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(THEME_KEY, currentTheme);
    applyTheme();
    setStatus(t(currentTheme === "light" ? "themeChangedLight" : "themeChangedDark"), "success");
  } catch (error) {
    console.error("Could not save the selected theme.", error);
    applyTheme();
    setStatus(t("themeSaveFailed"), "error");
  }
});

elements.installButton.addEventListener("click", async () => {
  const promptEvent = deferredInstallPrompt;
  if (!promptEvent) {
    elements.installButton.hidden = true;
    setStatus(t("installDismissed"));
    return;
  }

  deferredInstallPrompt = null;
  elements.installButton.hidden = true;
  try {
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    setStatus(
      choice.outcome === "accepted" ? t("installAccepted") : t("installDismissed"),
      choice.outcome === "accepted" ? "success" : "",
    );
  } catch (error) {
    console.error("Could not start the app installation prompt.", error);
    setStatus(t("installFailed"), "error");
  }
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  elements.installButton.hidden = false;
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  elements.installButton.hidden = true;
  setStatus(t("appInstalled"), "success");
});

window.addEventListener("online", () => {
  if (currentSnapshot) loadWeather(currentSnapshot.location);
});

window.addEventListener("offline", () => {
  setStatus(t("weatherOffline"), "error");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed.", error);
      setStatus(t("serviceWorkerFailed"), "error");
    });
  });
}

favoriteLocations = readFavorites();
applyLanguage(false);
loadWeather(defaultLocation());
