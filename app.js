const STORAGE_KEY = "samaa-weather-cache-v1";
const FAVORITES_KEY = "samaa-favorite-cities-v1";
const RECENT_SEARCHES_KEY = "samaa-recent-searches-v1";
const UNIT_PREFS_KEY = "samaa-weather-units-v1";
const LAST_LOCATION_KEY = "samaa-last-location-v1";
const LANGUAGE_KEY = "samaa-weather-language-v1";
const THEME_KEY = "samaa-weather-theme-v1";
const MAX_FAVORITES = 5;
const MAX_RECENT_SEARCHES = 5;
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
    searchButton: "بحث", clearSearch: "مسح البحث", searchResults: "نتائج البحث", locationButton: "استخدم موقعي",
    locationHint: "سيستخدم المتصفح موقعك عند الضغط على الزر. فعّل خدمات الموقع في الجهاز لتحسين الدقة.",
    favoritesTitle: "مدنك المفضلة", favoritesHint: "وصول سريع للطقس", compareButton: "قارن الطقس",
    compareDisabledTitle: "أضف مدينتين على الأقل للمقارنة", compareEnabledTitle: "اعرض الطقس الحالي في مدنك المفضلة",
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
    celsiusSymbol: "°م", fahrenheitSymbol: "°ف", windKm: "كم/س", windMs: "م/ث", windMile: "ميل/س", windKnots: "عقدة", millimeters: "مم",
    unitTempLabel: "الحرارة", unitWindLabel: "الرياح", unitPressureLabel: "الضغط",
    quickNavAria: "التنقل السريع", navNow: "الآن", navRadar: "الرادار", navChart: "المنحنى", navHourly: "بالساعة", navDaily: "14 يومًا",
    refreshAria: "تحديث الطقس الآن", localTimeLabel: "الوقت هناك {time}",
    chooseDayScope: "اختر اليوم", scopeNext24: "24 ساعة", scrollHoursAria: "تحريك الساعات",
    prevHours: "الساعات السابقة", nextHoursAria: "الساعات التالية",
    viewDayHours: "عرض توقعات هذا اليوم بالساعة",
    recentSearchesTitle: "عمليات البحث الأخيرة", clearHistory: "مسح السجل",
    distanceFromHere: "يبعد {distance} · {direction}",
    good: "جيد", moderate: "متوسط", sensitiveUnhealthy: "غير صحي للحساسين", unhealthy: "غير صحي",
    veryUnhealthy: "سيئ جدًا", hazardous: "خطير", low: "منخفض", high: "مرتفع", veryHigh: "مرتفع جدًا", severe: "شديد",
    savedFavoritesRead: "تعذر استعادة المدن المفضلة المحفوظة.", savedFavoritesWrite: "تعذر حفظ المدن المفضلة على هذا الجهاز.",
    compareAtLeastTwo: "أضف مدينتين على الأقل للمقارنة", compareWeatherNow: "اعرض الطقس الحالي في مدنك المفضلة",
    updatedAt: "آخر تحديث {time}", removeFavorite: "إزالة {name} من المفضلة", weatherFor: "عرض الطقس في {name}",
    comparisonNeedTwo: "أضف مدينتين على الأقل إلى المفضلة للمقارنة.", comparing: "جارٍ المقارنة...",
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
    outingBestAvailable: "هذه أفضل فترة متاحة نسبيًا؛ راجع الظروف المعروضة قبل الخروج.",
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
    noPlacesFound: "لم نعثر على هذا المكان. جرّب اسمًا آخر أو أضف المنطقة القريبة.",
    choosePlace: "اختر المكان المطابق من النتائج.",
    searchResultsCount: "{count} نتائج مطابقة — اضغط على المكان لعرض الطقس",
    searchTimeout: "استغرق البحث وقتًا طويلًا. حاول مرة أخرى.",
    placeKindCity: "مدينة",
    placeKindVillage: "قرية / بلدة",
    placeKindDistrict: "حي / منطقة",
    placeKindRegion: "محافظة / دولة",
    placeKindLandmark: "معلم / عنوان",
    placeKindCoords: "إحداثيات",
    searchConnectionFailed: "تعذر الاتصال بخدمة البحث. تحقق من الإنترنت وحاول مجددًا.",
    searchFailed: "تعذر البحث عن المكان.", myLocation: "خط عرض {latitude}° · خط طول {longitude}°",
    approximateLocation: "تم تحميل الطقس من موقع تقريبي بدقة ±{accuracy} كم. فعّل خدمات الموقع الدقيقة في جهازك لتحسين النتيجة.",
    geolocationUnsupported: "تحديد الموقع غير مدعوم في هذا المتصفح.", locating: "جارٍ تحديد موقعك بدقة...",
    refiningLocation: "جارٍ تحسين دقة موقعك الحالي...",
    locationDenied: "لم يتم السماح بالوصول إلى الموقع. يمكنك البحث عن مدينتك بدلًا من ذلك.",
    locationTimeout: "استغرق تحديد الموقع وقتًا طويلًا. حاول مرة أخرى.",
    locationFailed: "تعذر تحديد موقعك. تحقق من إعدادات الموقع وحاول مجددًا.",
    serviceWorkerFailed: "تعذر تفعيل وضع التثبيت والعمل دون اتصال في هذا المتصفح.",
    languageSaveFailed: "تعذر حفظ اختيار اللغة على هذا الجهاز.", languageChanged: "تم تغيير لغة التطبيق.",
    defaultCity: "القاهرة، مصر", hourSuffix: "ص", hourAfternoon: "م",
    visibility: "الرؤية", dewPoint: "نقطة الندى", cloudCover: "الغيوم",
    astronomyAria: "الشمس والقمر", sunTrackerEyebrow: "مسار الشمس اليوم", daylightDuration: "ساعات النهار",
    moonEyebrow: "التقويم القمري", moonTitle: "طور القمر",
    lifestyleEyebrow: "توصيات مخصصة لوقتك", lifestyleTitle: "اللبس والأنشطة اليومية",
    lifestyleNote: "محسوبة من الطقس وجودة الهواء", wearLabel: "ماذا ترتدي",
    sportLabel: "الرياضة بالخارج", driveLabel: "القيادة والرؤية", breathLabel: "راحة التنفس",
    aqiEyebrow: "تحليل الغلاف الجوي", aqiTitle: "تفاصيل جودة الهواء", euAqi: "المؤشر الأوروبي",
    radarEyebrow: "خريطة حية للأمطار والسحب", radarTitle: "خريطة ورادار الطقس التفاعلية",
    radarLayerGroup: "طبقة الخريطة", radarLayerRain: "الأمطار", radarLayerClouds: "السحب",
    mapStyleGroup: "شكل الخريطة", mapStyleStreet: "خريطة", mapStyleSat: "أقمار صناعية",
    pickLocationBtn: "📍 حدّد موقعي من الخريطة",
    confirmPickedLocation: "اعتماد الموقع",
    cancelPick: "إلغاء",
    pickResolving: "جارٍ تحديد اسم النقطة...",
    expandMap: "توسيع الخريطة", collapseMap: "تصغير حجم الخريطة",
    loadSpotWeather: "اعتماد كموقعي وعرض الطقس",
    radarTapHint: "قرّب وباعد بإصبعين للتكبير، اسحب للتنقل، أو حدّد موقعك بنفسك على الخريطة.",
    rainMinutelyTitle: "توقعات المطر خلال الساعتين القادمتين (كل 15 دقيقة)",
    accuracyHigh: "دقة GPS عالية ±{meters} م",
    accuracyMedium: "دقة الموقع ±{meters} م",
    accuracyCoarse: "موقع تقريبي ±{km} كم",
    locatingAccuracy: "جارٍ تحسين دقة الموقع (±{meters} م)...",
    warmerYesterday: "أدفأ بـ {diff} عن أمس",
    coolerYesterday: "أبرد بـ {diff} عن أمس",
    sameYesterday: "مشابه لحرارة أمس",
    pressureRising: "↗ يرتفع",
    pressureFalling: "↘ ينخفض",
    pressureSteady: "→ مستقر",
    inspectLoading: "جارٍ جلب الطقس لهذه النقطة...",
    inspectPinLabel: "نقطة محددة على الخريطة",
    radarMapAria: "خريطة رادار الطقس", zoomIn: "تكبير الخريطة", zoomOut: "تصغير الخريطة",
    recenterMap: "العودة للموقع", radarLight: "خفيف", radarHeavy: "غزير",
    radarPlay: "تشغيل حركة الرادار", radarPause: "إيقاف حركة الرادار", radarTimeline: "الخط الزمني للرادار",
    chartMetricGroup: "مقياس الرسم البياني", chartTemp: "الحرارة", chartRain: "الأمطار",
    chartWind: "الرياح", chartUv: "UV", chartTitle: "منحنى الطقس التفاعلي",
    gustsShort: "هبّات {speed}", dirN: "شمال", dirNE: "شمال شرق", dirE: "شرق", dirSE: "جنوب شرق",
    dirS: "جنوب", dirSW: "جنوب غرب", dirW: "غرب", dirNW: "شمال غرب",
    kmUnit: "كم", meterUnit: "م", hoursMinutes: "{h}س {m}د",
    untilSunset: "متبقي للغروب {time}", untilSunrise: "ليلاً · الشروق {sunrise}",
    moonNew: "محاق", moonWaxCrescent: "هلال متزايد", moonFirstQuarter: "تربيع أول",
    moonWaxGibbous: "أحدب متزايد", moonFull: "بدر مكتمل", moonWanGibbous: "أحدب متناقص",
    moonLastQuarter: "تربيع ثانٍ", moonWanCrescent: "هلال متناقص",
    moonAgeText: "عمر القمر {days} يوم",
    alertStormTitle: "تنبيه عواصف رعدية", alertStormText: "توجد خلايا رعدية متوقعة. يُفضل البقاء في أماكن مغلقة وتجنب المناطق المكشوفة.",
    alertHeatTitle: "تحذير حرارة شديدة", alertHeatText: "درجات الحرارة مرتفعة جدًا. تجنب الشمس المباشرة وأكثر من شرب الماء.",
    alertColdTitle: "تحذير طقس شديد البرودة", alertColdText: "انخفاض حاد في الحرارة. ارتدِ ملابس ثقيلة خاصة في ساعات الليل والصباح الباكر.",
    alertWindTitle: "تنبيه رياح قوية", alertWindText: "هبّات الرياح نشطة وقوية؛ توخَّ الحذر أثناء القيادة والأعمال الخارجية.",
    alertAqiTitle: "تنبيه جودة هواء منخفضة", alertAqiText: "مستوى التلوث مرتفع حاليًا؛ قلل الأنشطة المجهدة بالخارج.",
    alertFogTitle: "تحذير انخفاض الرؤية", alertFogText: "الضباب يقلل مدى الرؤية الأفقية. التزم بالهدوء أثناء القيادة.",
    wearCold: "معطف ثقيل وطبقات دافئة", wearColdDesc: "الجو بارد؛ يُنصح بارتداء جاكيت شتوي ووشاح.",
    wearCool: "جاكيت خفيف أو كاجوال", wearCoolDesc: "برودة لطيفة؛ طبقة إضافية مناسبة للمساء.",
    wearMild: "ملابس قطنية مريحة", wearMildDesc: "أجواء معتدلة ومناسبة لمعظم الأنشطة.",
    wearHot: "ملابس خفيفة وفاتحة اللون", wearHotDesc: "الجو حار؛ اختر أقمشة قطنية تسمح بالتهوية.",
    wearRainSuffix: " ولا تنسَ المظلة.",
    sportGreat: "ممتاز للرياضة", sportGreatDesc: "حرارة معتدلة وهواء مريح للجري أو المشي.",
    sportFair: "مقبول مع الحذر", sportFairDesc: "اختر أوقات الصباح أو المساء وتجنب ذروة الحرارة أو الرياح.",
    sportPoor: "يفضل التمرين بالداخل", sportPoorDesc: "الظروف الجوية أو جودة الهواء غير مناسبة للمجهود الشاق.",
    driveClear: "رؤية ممتازة", driveClearDesc: "الطرق واضحة ومدى الرؤية واسع وآمن للقيادة.",
    driveCaution: "انتبه أثناء القيادة", driveCautionDesc: "أمطار أو رياح نشطة قد تؤثر على ثبات السيارة.",
    driveFog: "رؤية محدودة", driveFogDesc: "ضباب أو تدنٍ في الرؤية؛ خفف السرعة واستخدم مصابيح الضباب.",
    breathGood: "هواء نقي ومريح", breathGoodDesc: "معدل الجسيمات الدقيقة منخفض وآمن للجميع.",
    breathMod: "مقبول عمومًا", breathModDesc: "مناسب لأغلب الأشخاص؛ قد يشعر الحساسون بانزعاج طفيف.",
    breathPoor: "تجنب المجهود الطويل", breathPoorDesc: "ارتفاع في الجسيمات العالقة؛ يُفضل تقليل البقاء خارجًا.",
    radarUnavailable: "تعذّر تحميل طبقات الرادار حاليًا",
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
    searchButton: "Search", clearSearch: "Clear search", searchResults: "Search results", locationButton: "Use my location",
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
    celsiusSymbol: "°C", fahrenheitSymbol: "°F", windKm: "km/h", windMs: "m/s", windMile: "mph", windKnots: "kn", millimeters: "mm",
    unitTempLabel: "Temperature", unitWindLabel: "Wind", unitPressureLabel: "Pressure",
    quickNavAria: "Quick navigation", navNow: "Now", navRadar: "Radar", navChart: "Chart", navHourly: "Hourly", navDaily: "14 Days",
    refreshAria: "Refresh weather now", localTimeLabel: "Local time {time}",
    chooseDayScope: "Select day", scopeNext24: "24h", scrollHoursAria: "Scroll hourly cards",
    prevHours: "Previous hours", nextHoursAria: "Next hours",
    viewDayHours: "View hourly forecast for this day",
    recentSearchesTitle: "Recent searches", clearHistory: "Clear history",
    distanceFromHere: "{distance} away · {direction}",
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
    savedWeatherRead: "Could not read the weather data saved on this device.",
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
    choosePlace: "Choose the matching place from the results.",
    searchResultsCount: "{count} matching places — choose one to view weather",
    searchTimeout: "Search took too long. Please try again.",
    placeKindCity: "City",
    placeKindVillage: "Town / Village",
    placeKindDistrict: "District / Area",
    placeKindRegion: "Region / Country",
    placeKindLandmark: "Place / Address",
    placeKindCoords: "Coordinates",
    searchConnectionFailed: "Could not connect to search. Check your internet connection and try again.",
    searchFailed: "Could not search for this place.", myLocation: "Lat {latitude}° · Lon {longitude}°",
    approximateLocation: "Weather loaded for an approximate location (±{accuracy} km). Enable precise location services on your device for better accuracy.",
    geolocationUnsupported: "Location is not supported in this browser.", locating: "Finding your exact location...",
    refiningLocation: "Refining your exact location...",
    locationDenied: "Location access was denied. You can search for your place instead.",
    locationTimeout: "Location lookup took too long. Please try again.",
    locationFailed: "Could not determine your location. Check your location settings and try again.",
    serviceWorkerFailed: "Could not enable installation and offline support in this browser.",
    languageSaveFailed: "Could not save your language choice on this device.", languageChanged: "App language changed.",
    defaultCity: "Cairo, Egypt", hourSuffix: "AM", hourAfternoon: "PM",
    visibility: "Visibility", dewPoint: "Dew point", cloudCover: "Cloud cover",
    astronomyAria: "Sun and Moon", sunTrackerEyebrow: "Today's solar path", daylightDuration: "Daylight",
    moonEyebrow: "Lunar calendar", moonTitle: "Moon phase",
    lifestyleEyebrow: "Tailored to your conditions", lifestyleTitle: "Clothing & Daily Indices",
    lifestyleNote: "Calculated from weather & air quality", wearLabel: "What to wear",
    sportLabel: "Outdoor workout", driveLabel: "Driving & visibility", breathLabel: "Breathing comfort",
    aqiEyebrow: "Atmospheric breakdown", aqiTitle: "Air Quality Details", euAqi: "EU AQI",
    radarEyebrow: "Live precipitation & cloud map", radarTitle: "Interactive Weather Map & Radar",
    radarLayerGroup: "Map layer", radarLayerRain: "Rain", radarLayerClouds: "Clouds",
    mapStyleGroup: "Map style", mapStyleStreet: "Map", mapStyleSat: "Satellite",
    pickLocationBtn: "📍 Pick location on map",
    confirmPickedLocation: "Confirm location",
    cancelPick: "Cancel",
    pickResolving: "Finding place name...",
    expandMap: "Expand map", collapseMap: "Exit expanded map",
    loadSpotWeather: "Set as my location",
    radarTapHint: "Pinch with two fingers to zoom, drag to pan, or pick your exact spot on the map.",
    rainMinutelyTitle: "Precipitation over the next 2 hours (15-min intervals)",
    accuracyHigh: "High GPS accuracy ±{meters} m",
    accuracyMedium: "Location accuracy ±{meters} m",
    accuracyCoarse: "Approx. location ±{km} km",
    locatingAccuracy: "Refining GPS accuracy (±{meters} m)...",
    warmerYesterday: "{diff} warmer than yesterday",
    coolerYesterday: "{diff} cooler than yesterday",
    sameYesterday: "Same as yesterday",
    pressureRising: "↗ Rising",
    pressureFalling: "↘ Falling",
    pressureSteady: "→ Steady",
    inspectLoading: "Fetching weather for this point...",
    inspectPinLabel: "Pinned map location",
    radarMapAria: "Live weather radar map", zoomIn: "Zoom in", zoomOut: "Zoom out",
    recenterMap: "Recenter map", radarLight: "Light", radarHeavy: "Heavy",
    radarPlay: "Play radar loop", radarPause: "Pause radar loop", radarTimeline: "Radar timeline",
    chartMetricGroup: "Chart metric", chartTemp: "Temp", chartRain: "Rain",
    chartWind: "Wind", chartUv: "UV", chartTitle: "Interactive Weather Curve",
    gustsShort: "Gusts {speed}", dirN: "N", dirNE: "NE", dirE: "E", dirSE: "SE",
    dirS: "S", dirSW: "SW", dirW: "W", dirNW: "NW",
    kmUnit: "km", meterUnit: "m", hoursMinutes: "{h}h {m}m",
    untilSunset: "{time} until sunset", untilSunrise: "Night · Sunrise {sunrise}",
    moonNew: "New Moon", moonWaxCrescent: "Waxing Crescent", moonFirstQuarter: "First Quarter",
    moonWaxGibbous: "Waxing Gibbous", moonFull: "Full Moon", moonWanGibbous: "Waning Gibbous",
    moonLastQuarter: "Last Quarter", moonWanCrescent: "Waning Crescent",
    moonAgeText: "Lunar age: {days} days",
    alertStormTitle: "Thunderstorm Advisory", alertStormText: "Storm activity detected nearby. Stay indoors and avoid open areas.",
    alertHeatTitle: "Extreme Heat Warning", alertHeatText: "Dangerously high temperatures. Stay hydrated and avoid midday sun.",
    alertColdTitle: "Freeze / Cold Advisory", alertColdText: "Very cold temperatures expected. Wear layered thermal clothing.",
    alertWindTitle: "Strong Wind Advisory", alertWindText: "Strong gusts expected. Use caution when driving or outdoors.",
    alertAqiTitle: "Poor Air Quality Alert", alertAqiText: "Elevated air pollution levels. Limit prolonged outdoor exertion.",
    alertFogTitle: "Low Visibility Warning", alertFogText: "Dense fog reduces visibility. Drive slowly and use fog lights.",
    wearCold: "Heavy coat & warm layers", wearColdDesc: "Chilly conditions; wear a winter jacket and scarf.",
    wearCool: "Light jacket or layered outfit", wearCoolDesc: "Crisp air; bring an extra layer for the evening.",
    wearMild: "Comfortable breathable layers", wearMildDesc: "Mild temperatures ideal for most daily plans.",
    wearHot: "Light, airy cotton clothing", wearHotDesc: "Hot weather; choose light colors and stay hydrated.",
    wearRainSuffix: " Bring an umbrella.",
    sportGreat: "Great for outdoor workouts", sportGreatDesc: "Comfortable temperature and clean air for running or cycling.",
    sportFair: "Moderate — pick cooler hours", sportFairDesc: "Best early morning or evening away from peak heat or wind.",
    sportPoor: "Prefer indoor workouts", sportPoorDesc: "Weather or air quality is tough for intense outdoor exercise.",
    driveClear: "Clear visibility", driveClearDesc: "Roads have wide visibility and calm conditions.",
    driveCaution: "Drive with care", driveCautionDesc: "Rain or strong gusts may reduce traction and stability.",
    driveFog: "Reduced visibility", driveFogDesc: "Fog or mist lowers visibility; slow down and keep safe distance.",
    breathGood: "Fresh & clean air", breathGoodDesc: "Low particulate levels; comfortable for everyone.",
    breathMod: "Generally acceptable", breathModDesc: "Sensitive individuals may notice mild air irritation.",
    breathPoor: "Limit outdoor exertion", breathPoorDesc: "Elevated particulates detected; keep windows closed if sensitive.",
    radarUnavailable: "Radar layers are temporarily unavailable",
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
  try {
    const saved = JSON.parse(localStorage.getItem(LAST_LOCATION_KEY) || "null");
    if (saved && typeof saved.name === "string" && Number.isFinite(saved.latitude) && Number.isFinite(saved.longitude)) {
      return saved;
    }
  } catch {
    // Ignore storage read failure
  }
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
  searchClear: document.querySelector("#search-clear"),
  searchResults: document.querySelector("#search-results"),
  favoritesPanel: document.querySelector("#favorites-panel"),
  favoriteList: document.querySelector("#favorite-list"),
  compareFavorites: document.querySelector("#compare-favorites"),
  favoritesComparison: document.querySelector("#favorites-comparison"),
  comparisonUpdated: document.querySelector("#comparison-updated"),
  comparisonGrid: document.querySelector("#comparison-grid"),
  favoriteCurrent: document.querySelector("#favorite-current"),
  shareWeather: document.querySelector("#share-weather"),
  refreshWeather: document.querySelector("#refresh-weather"),
  locationButton: document.querySelector("#location-button"),
  unitButton: document.querySelector("#unit-button"),
  unitPanel: document.querySelector("#unit-panel"),
  unitTempButtons: [...document.querySelectorAll("[data-unit-temp]")],
  unitWindButtons: [...document.querySelectorAll("[data-unit-wind]")],
  unitPressureButtons: [...document.querySelectorAll("[data-unit-pressure]")],
  languageButton: document.querySelector("#language-button"),
  themeButton: document.querySelector("#theme-button"),
  installButton: document.querySelector("#install-button"),
  themeColorMeta: document.querySelector("#theme-color-meta"),
  status: document.querySelector("#status-message"),
  weatherAlert: document.querySelector("#weather-alert"),
  alertBadge: document.querySelector("#alert-badge"),
  alertTitle: document.querySelector("#alert-title"),
  alertText: document.querySelector("#alert-text"),
  weatherCard: document.querySelector("#weather-card"),
  location: document.querySelector("#weather-location"),
  description: document.querySelector("#weather-description"),
  symbol: document.querySelector("#weather-symbol"),
  temperature: document.querySelector("#temperature"),
  temperatureUnit: document.querySelector("#temperature-unit"),
  feelsLike: document.querySelector("#feels-like"),
  yesterdayDelta: document.querySelector("#yesterday-delta"),
  localTime: document.querySelector("#local-time"),
  locationCoords: document.querySelector("#location-coords"),
  locationAccuracyPill: document.querySelector("#location-accuracy-pill"),
  humidity: document.querySelector("#humidity"),
  wind: document.querySelector("#wind"),
  windMeta: document.querySelector("#wind-meta"),
  airQuality: document.querySelector("#air-quality"),
  pressure: document.querySelector("#pressure"),
  pressureTrend: document.querySelector("#pressure-trend"),
  uvIndex: document.querySelector("#uv-index"),
  visibility: document.querySelector("#visibility"),
  dewPoint: document.querySelector("#dew-point"),
  cloudCover: document.querySelector("#cloud-cover"),
  sunrise: document.querySelector("#sunrise"),
  sunset: document.querySelector("#sunset"),
  daylightDuration: document.querySelector("#daylight-duration"),
  daylightRemaining: document.querySelector("#daylight-remaining"),
  solarArcVisual: document.querySelector("#solar-arc-visual"),
  moonIcon: document.querySelector("#moon-icon"),
  moonPhase: document.querySelector("#moon-phase"),
  moonIllumination: document.querySelector("#moon-illumination"),
  moonAge: document.querySelector("#moon-age"),
  wearAdvice: document.querySelector("#wear-advice"),
  wearDetail: document.querySelector("#wear-detail"),
  sportAdvice: document.querySelector("#sport-advice"),
  sportDetail: document.querySelector("#sport-detail"),
  driveAdvice: document.querySelector("#drive-advice"),
  driveDetail: document.querySelector("#drive-detail"),
  breathAdvice: document.querySelector("#breath-advice"),
  breathDetail: document.querySelector("#breath-detail"),
  aqiScore: document.querySelector("#aqi-score"),
  aqiCategory: document.querySelector("#aqi-category"),
  aqiMarker: document.querySelector("#aqi-marker"),
  aqiPm25: document.querySelector("#aqi-pm25"),
  aqiPm10: document.querySelector("#aqi-pm10"),
  aqiO3: document.querySelector("#aqi-o3"),
  aqiNo2: document.querySelector("#aqi-no2"),
  aqiEu: document.querySelector("#aqi-eu"),
  radarShell: document.querySelector("#radar-shell"),
  radarViewport: document.querySelector("#radar-viewport"),
  radarStage: document.querySelector("#radar-stage"),
  radarTilesBase: document.querySelector("#radar-tiles-base"),
  radarTilesOverlay: document.querySelector("#radar-tiles-overlay"),
  radarTilesLabels: document.querySelector("#radar-tiles-labels"),
  radarAccuracyRing: document.querySelector("#radar-accuracy-ring"),
  radarPin: document.querySelector("#radar-pin"),
  radarInspectPin: document.querySelector("#radar-inspect-pin"),
  radarCrosshair: document.querySelector("#radar-crosshair"),
  radarHud: document.querySelector("#radar-hud"),
  hudWindArrow: document.querySelector("#hud-wind-arrow"),
  hudInfo: document.querySelector("#hud-info"),
  radarInspectCard: document.querySelector("#radar-inspect-card"),
  inspectClose: document.querySelector("#inspect-close"),
  inspectIcon: document.querySelector("#inspect-icon"),
  inspectName: document.querySelector("#inspect-name"),
  inspectCoords: document.querySelector("#inspect-coords"),
  inspectWeather: document.querySelector("#inspect-weather"),
  inspectLoadBtn: document.querySelector("#inspect-load-btn"),
  radarPickBtn: document.querySelector("#radar-pick-btn"),
  radarPickBar: document.querySelector("#radar-pick-bar"),
  pickSpotName: document.querySelector("#pick-spot-name"),
  pickSpotCoords: document.querySelector("#pick-spot-coords"),
  pickConfirmBtn: document.querySelector("#pick-confirm-btn"),
  pickCancelBtn: document.querySelector("#pick-cancel-btn"),
  radarLegend: document.querySelector("#radar-legend"),
  radarZoomIn: document.querySelector("#radar-zoom-in"),
  radarZoomOut: document.querySelector("#radar-zoom-out"),
  radarRecenter: document.querySelector("#radar-recenter"),
  radarExpand: document.querySelector("#radar-expand"),
  radarPlay: document.querySelector("#radar-play"),
  radarScrubber: document.querySelector("#radar-scrubber"),
  radarTime: document.querySelector("#radar-time"),
  mapStyleButtons: [...document.querySelectorAll("[data-map-style]")],
  radarLayerButtons: [...document.querySelectorAll("[data-radar-layer]")],
  chartMetricButtons: [...document.querySelectorAll("[data-chart-metric]")],
  chartTooltip: document.querySelector("#chart-tooltip"),
  insights: document.querySelector("#insights-list"),
  rainSummary: document.querySelector("#rain-summary"),
  rainNext: document.querySelector("#rain-next"),
  rainPeak: document.querySelector("#rain-peak"),
  rainTotal: document.querySelector("#rain-total"),
  rainMinutely: document.querySelector("#rain-minutely"),
  rainBars: document.querySelector("#rain-bars"),
  outingSummary: document.querySelector("#outing-summary"),
  outingWindow: document.querySelector("#outing-window"),
  outingRain: document.querySelector("#outing-rain"),
  outingFeels: document.querySelector("#outing-feels"),
  outingWind: document.querySelector("#outing-wind"),
  outingUv: document.querySelector("#outing-uv"),
  temperatureChart: document.querySelector("#temperature-chart"),
  updatedAt: document.querySelector("#updated-at"),
  hourlyTitle: document.querySelector("#hourly-title"),
  hourlyDayButtons: [...document.querySelectorAll("[data-hourly-day]")],
  hourlyDay2Btn: document.querySelector("#hourly-day-2"),
  hourlyPrevBtn: document.querySelector("#hourly-prev"),
  hourlyNextBtn: document.querySelector("#hourly-next"),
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
  dialogViewHours: document.querySelector("#dialog-view-hours"),
  metricButtons: [...document.querySelectorAll("[data-temperature-metric]")],
  offlineNote: document.querySelector("#offline-note"),
};

let useFahrenheit = false;
let windUnit = "kmh";
let pressureUnit = "hpa";
try {
  const savedUnits = JSON.parse(localStorage.getItem(UNIT_PREFS_KEY) || "null");
  if (savedUnits) {
    if (savedUnits.temp === "f") useFahrenheit = true;
    if (["kmh", "ms", "mph", "kn"].includes(savedUnits.wind)) windUnit = savedUnits.wind;
    if (["hpa", "inhg"].includes(savedUnits.pressure)) pressureUnit = savedUnits.pressure;
  }
} catch {
  // Ignore unit preference read errors
}
let currentSnapshot = null;
let favoriteLocations = [];
let currentFavoriteComparison = null;
let activeForecastDetail = null;
let activeTemperatureMetric = "mean";
let activeChartMetric = "temperature";
let activeHourlyDayScope = "next24";
let lastNominatimRequestAt = 0;
let nominatimRequestQueue = Promise.resolve();
let latestWeatherRequestId = 0;
let activeWeatherController = null;
let activeLocationRequestId = 0;
let activeLocationWatchId = null;
let activeLocationTimerId = null;
let radarData = null;
let mapStyle = "osm";
let radarLayerType = "radar";
let radarFrameIndex = 0;
let radarPlayTimer = null;
const MIN_MAP_ZOOM = 3;
const MAX_MAP_ZOOM = 21;
let radarState = { lat: 30.0444, lon: 31.2357, centerLat: 30.0444, centerLon: 31.2357, zoom: 8 };
let lastRadarLocationKey = "";
let inspectSpot = null;
let inspectRequestSeq = 0;
let isPickMode = false;
let pickedLocationName = null;
let pickLookupSeq = 0;
let pickLookupTimer = null;
let searchDebounceTimer = null;
let activeSearchSeq = 0;
let activeSearchAbortController = null;
let renderedSearchResults = [];
let activeSearchResultIndex = -1;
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
  syncUnitControlsUi();
  elements.searchResults.replaceChildren();
  renderedSearchResults = [];
  activeSearchResultIndex = -1;
  elements.searchInput.removeAttribute("aria-activedescendant");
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
  if (currentSnapshot) renderRadarTiles();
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

function windSpeedValue(kilometersPerHour) {
  if (!Number.isFinite(kilometersPerHour)) return 0;
  if (windUnit === "ms") return kilometersPerHour / 3.6;
  if (windUnit === "mph") return kilometersPerHour / 1.60934;
  if (windUnit === "kn") return kilometersPerHour / 1.852;
  return kilometersPerHour;
}

function windUnitLabel() {
  if (windUnit === "ms") return t("windMs");
  if (windUnit === "mph") return t("windMile");
  if (windUnit === "kn") return t("windKnots");
  return t("windKm");
}

function formatWind(kilometersPerHour) {
  if (!Number.isFinite(kilometersPerHour)) return t("notAvailable");
  const speed = windSpeedValue(kilometersPerHour);
  const rounded = windUnit === "ms" ? speed.toFixed(1) : Math.round(speed);
  return `${rounded} ${windUnitLabel()}`;
}

function formatPressure(hpa) {
  if (!Number.isFinite(hpa)) return t("notAvailable");
  if (pressureUnit === "inhg") return `${(hpa * 0.02953).toFixed(2)} inHg`;
  return `${Math.round(hpa)} hPa`;
}

function syncUnitControlsUi() {
  elements.unitButton.firstChild.textContent = `${temperatureUnit()} `;
  const tempKey = useFahrenheit ? "f" : "c";
  elements.unitTempButtons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.unitTemp === tempKey));
  elements.unitWindButtons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.unitWind === windUnit));
  elements.unitPressureButtons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.unitPressure === pressureUnit));
}

function persistAndApplyUnits() {
  try {
    localStorage.setItem(UNIT_PREFS_KEY, JSON.stringify({
      temp: useFahrenheit ? "f" : "c",
      wind: windUnit,
      pressure: pressureUnit,
    }));
  } catch {
    // Ignore storage error
  }
  syncUnitControlsUi();
  if (currentSnapshot) renderWeather(currentSnapshot, !navigator.onLine);
  if (elements.forecastDialog.open) renderForecastDetail();
  if (currentFavoriteComparison) renderFavoriteComparison();
}

function haversineDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * (Math.sin(dLon / 2) ** 2);
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function bearingDegrees(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const y = Math.sin(toRad(lon2 - lon1)) * Math.cos(toRad(lat2));
  const x = Math.cos(toRad(lat1)) * Math.sin(toRad(lat2))
    - Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(toRad(lon2 - lon1));
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

function formatDistanceFromCurrent(lat, lon) {
  if (!currentSnapshot?.location) return "";
  const cur = currentSnapshot.location;
  const km = haversineDistanceKm(cur.latitude, cur.longitude, lat, lon);
  if (km < 0.05) return "";
  const distText = km < 1
    ? `${Math.round(km * 1000)} ${t("meterUnit")}`
    : `${km < 10 ? km.toFixed(1) : Math.round(km)} ${t("kmUnit")}`;
  const dir = windDirectionLabel(bearingDegrees(cur.latitude, cur.longitude, lat, lon));
  return t("distanceFromHere", { distance: distText, direction: dir });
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

function selectHourlyScopeIndices(hourly) {
  const currentTime = currentSnapshot.weather.current.time;
  const allPoints = hourly.time.map((time, index) => ({ time, index }));
  if (activeHourlyDayScope === "next24") {
    return allPoints.filter(({ time }) => time >= currentTime).slice(0, 24);
  }
  const dayOffset = Number(activeHourlyDayScope);
  const daily = currentSnapshot.weather.daily;
  const todayStr = currentTime.slice(0, 10);
  const todayIdx = Math.max(0, daily.time.indexOf(todayStr));
  const targetDate = daily.time[todayIdx + dayOffset];
  if (!targetDate) {
    return allPoints.filter(({ time }) => time >= currentTime).slice(0, 24);
  }
  return allPoints.filter(({ time }) => time.startsWith(targetDate));
}

function syncHourlyScopeUi() {
  if (!currentSnapshot) return;
  const daily = currentSnapshot.weather.daily;
  const todayIdx = Math.max(0, daily.time.indexOf(currentSnapshot.weather.current.time.slice(0, 10)));
  if (elements.hourlyDay2Btn && daily.time[todayIdx + 2]) {
    elements.hourlyDay2Btn.textContent = formatDay(daily.time[todayIdx + 2], 2);
  }
  elements.hourlyDayButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.hourlyDay === activeHourlyDayScope);
  });
  if (elements.hourlyTitle) {
    if (activeHourlyDayScope === "next24") {
      elements.hourlyTitle.textContent = t("hourlyTitle");
    } else {
      const offset = Number(activeHourlyDayScope);
      const targetDate = daily.time[todayIdx + offset];
      elements.hourlyTitle.textContent = targetDate ? formatDay(targetDate, offset) : t("hourlyTitle");
    }
  }
}

function renderTemperatureChart(hourly) {
  const scoped = selectHourlyScopeIndices(hourly);
  const upcoming = scoped.map(({ time, index }) => ({
    time,
    temperature: hourly.temperature_2m[index],
    rain: hourly.precipitation_probability?.[index] ?? 0,
    wind: hourly.wind_speed_10m?.[index] ?? 0,
    uv: hourly.uv_index?.[index] ?? 0,
  }));

  const metricExtract = {
    temperature: (point) => point.temperature,
    rain: (point) => point.rain,
    wind: (point) => windSpeedValue(point.wind),
    uv: (point) => point.uv,
  };
  const metricFormat = {
    temperature: (val) => toTemperature(val),
    rain: (val) => `${Math.round(val)}%`,
    wind: (val) => `${windUnit === "ms" ? val.toFixed(1) : Math.round(val)} ${windUnitLabel()}`,
    uv: (val) => `${Math.round(val * 10) / 10}`,
  };
  const metricColors = {
    temperature: "#f8cc72",
    rain: "#6bb9ff",
    wind: "#7ce0c3",
    uv: "#ff9b6a",
  };

  const values = upcoming
    .map((point) => ({ time: point.time, value: metricExtract[activeChartMetric](point) }))
    .filter((point) => Number.isFinite(point.value));

  elements.chartTooltip.hidden = true;
  if (values.length < 2) {
    elements.temperatureChart.replaceChildren(Object.assign(document.createElement("p"), {
      className: "empty-state",
      textContent: t("chartNoData"),
    }));
    return;
  }

  const width = 760;
  const height = 220;
  const left = 54;
  const right = 20;
  const top = 22;
  const bottom = 38;
  const min = activeChartMetric === "rain" || activeChartMetric === "uv" ? 0 : Math.min(...values.map((p) => p.value));
  const rawMax = Math.max(...values.map((p) => p.value));
  const max = activeChartMetric === "rain" ? Math.max(100, rawMax) : rawMax;
  const range = max - min || 1;
  const color = metricColors[activeChartMetric];

  const points = values.map((point, index) => ({
    ...point,
    x: left + (index / (values.length - 1)) * (width - left - right),
    y: top + ((max - point.value) / range) * (height - top - bottom),
  }));

  const buildSmoothPath = (pts) => {
    if (pts.length < 2) return "";
    let d = `M ${pts[0].x},${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i += 1) {
      const p0 = pts[i === 0 ? 0 : i - 1];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
    }
    return d;
  };

  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x},${height - bottom} L ${points[0].x},${height - bottom} Z`;
  const formatter = metricFormat[activeChartMetric];

  const svg = svgElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
    "aria-label": t("chartLabel", { min: formatter(min), max: formatter(max) }),
    preserveAspectRatio: "none",
  });
  const defs = svgElement("defs");
  const gradient = svgElement("linearGradient", { id: "temperature-gradient", x1: "0", x2: "0", y1: "0", y2: "1" });
  gradient.append(
    svgElement("stop", { offset: "0%", "stop-color": color, "stop-opacity": ".3" }),
    svgElement("stop", { offset: "100%", "stop-color": color, "stop-opacity": "0" }),
  );
  defs.append(gradient);
  svg.append(defs);

  for (let tick = 0; tick <= 2; tick += 1) {
    const y = top + ((height - top - bottom) / 2) * tick;
    const val = max - (range / 2) * tick;
    svg.append(
      svgElement("line", { x1: left, x2: width - right, y1: y, y2: y, class: "chart-grid" }),
      svgElement("text", { x: left - 10, y: y + 4, class: "chart-axis-label", "text-anchor": "end" }, formatter(val)),
    );
  }

  svg.append(
    svgElement("path", { d: areaPath, fill: "url(#temperature-gradient)" }),
    svgElement("path", { d: linePath, class: "chart-line", style: `stroke: ${color}` }),
  );

  const labelIndices = [...new Set([0, Math.round((values.length - 1) / 3), Math.round(((values.length - 1) * 2) / 3), values.length - 1])];
  for (const index of labelIndices) {
    const point = points[index];
    svg.append(
      svgElement("circle", { cx: point.x, cy: point.y, r: 4, class: "chart-point", style: `fill: ${color}` }),
      svgElement("text", { x: point.x, y: height - 11, class: "chart-time-label", "text-anchor": "middle" }, formatHour(point.time)),
    );
  }

  const guideLine = svgElement("line", { x1: 0, x2: 0, y1: top, y2: height - bottom, class: "chart-guide", visibility: "hidden" });
  const hoverDot = svgElement("circle", { cx: 0, cy: 0, r: 6, class: "chart-point", style: `fill: ${color}`, visibility: "hidden" });
  svg.append(guideLine, hoverDot);

  const handlePointer = (clientX) => {
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;
    const svgX = ((clientX - rect.left) / rect.width) * width;
    let nearest = points[0];
    let bestDist = Infinity;
    for (const pt of points) {
      const dist = Math.abs(pt.x - svgX);
      if (dist < bestDist) {
        bestDist = dist;
        nearest = pt;
      }
    }
    guideLine.setAttribute("x1", nearest.x);
    guideLine.setAttribute("x2", nearest.x);
    guideLine.setAttribute("visibility", "visible");
    hoverDot.setAttribute("cx", nearest.x);
    hoverDot.setAttribute("cy", nearest.y);
    hoverDot.setAttribute("visibility", "visible");
    elements.chartTooltip.textContent = `${formatHour(nearest.time)} · ${formatter(nearest.value)}`;
    elements.chartTooltip.hidden = false;
  };

  svg.addEventListener("pointermove", (e) => handlePointer(e.clientX));
  svg.addEventListener("pointerdown", (e) => handlePointer(e.clientX));
  svg.addEventListener("pointerleave", () => {
    guideLine.setAttribute("visibility", "hidden");
    hoverDot.setAttribute("visibility", "hidden");
    elements.chartTooltip.hidden = true;
  });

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

  const todayIdx = Math.max(0, daily.time.indexOf(currentSnapshot.weather.current.time.slice(0, 10)));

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
    subtitle = `${displayLocationName(currentSnapshot.location)} · ${formatDay(daily.time[dayIndex], Math.max(0, dayIndex - todayIdx))}`;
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
    title = formatDay(date, Math.max(0, index - todayIdx));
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
  if (type === "day") {
    const dayOffset = index - todayIdx;
    const dayDate = daily.time[index];
    const hasHours = hourly.time.some((time) => time.startsWith(dayDate));
    elements.dialogViewHours.hidden = !(dayOffset >= 0 && hasHours);
    elements.dialogViewHours.dataset.dayOffset = String(dayOffset);
  } else {
    elements.dialogViewHours.hidden = true;
  }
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

  const minutely = currentSnapshot.weather.minutely_15;
  if (minutely?.time && Array.isArray(minutely.precipitation)) {
    const nextSteps = minutely.time
      .map((time, idx) => ({ time, mm: minutely.precipitation[idx] ?? 0 }))
      .filter((item) => item.time >= now)
      .slice(0, 8);
    if (nextSteps.length > 0) {
      const maxMm = Math.max(0.5, ...nextSteps.map((s) => s.mm));
      elements.rainMinutely.hidden = false;
      elements.rainBars.replaceChildren(...nextSteps.map((step) => {
        const col = document.createElement("div");
        col.className = "rain-bar-col";
        const track = document.createElement("div");
        track.className = "rain-bar-track";
        const fill = document.createElement("div");
        fill.className = "rain-bar-fill";
        const pct = step.mm > 0 ? Math.max(14, Math.round((step.mm / maxMm) * 100)) : 5;
        fill.style.height = `${pct}%`;
        fill.style.opacity = step.mm > 0 ? "1" : "0.28";
        track.title = `${formatHour(step.time)} · ${step.mm.toFixed(1)} ${t("millimeters")}`;
        track.append(fill);
        const label = document.createElement("span");
        label.className = "rain-bar-time";
        label.textContent = step.time.slice(11, 16);
        col.append(track, label);
        return col;
      }));
    } else {
      elements.rainMinutely.hidden = true;
    }
  } else {
    elements.rainMinutely.hidden = true;
  }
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
  const dailyTimes = currentSnapshot.weather.daily.time;
  const todayIndex = Math.max(0, dailyTimes.indexOf(now.slice(0, 10)));
  const dateIndex = dailyTimes.indexOf(startTime.slice(0, 10));
  const day = formatDay(startTime.slice(0, 10), Math.max(0, dateIndex - todayIndex));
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
  syncHourlyScopeUi();
  const upcomingIndices = selectHourlyScopeIndices(hourly);
  const currentHourPrefix = currentSnapshot.weather.current.time.slice(0, 13);

  if (upcomingIndices.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = t("hourlyUnavailable");
    elements.hourly.replaceChildren(empty);
    return;
  }

  elements.hourly.replaceChildren(...upcomingIndices.map(({ time, index }) => {
    const [description, icon] = getWeather(hourly.weather_code[index]);
    const isCurrentHour = time.slice(0, 13) === currentHourPrefix;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "hour-card";
    card.setAttribute("aria-label", `${formatHour(time)} · ${description}`);
    card.innerHTML = `
      <span class="hour-time">${isCurrentHour ? t("now") : formatHour(time)}</span>
      <span class="hour-icon" aria-hidden="true">${icon}</span>
      <strong class="hour-temp">${toTemperature(hourly.temperature_2m[index])}</strong>
      <span class="hour-rain">☂ ${hourly.precipitation_probability[index] ?? 0}%</span>
    `;
    card.addEventListener("click", () => openForecastDetail("hour", index));
    return card;
  }));
}

function windDirectionLabel(degrees) {
  if (!Number.isFinite(degrees)) return "";
  const dirs = ["dirN", "dirNE", "dirE", "dirSE", "dirS", "dirSW", "dirW", "dirNW"];
  const index = Math.round((((degrees % 360) + 360) % 360) / 45) % 8;
  return t(dirs[index]);
}

function formatVisibility(meters) {
  if (!Number.isFinite(meters)) return t("notAvailable");
  if (meters >= 1000) return `${(meters / 1000).toFixed(meters >= 10000 ? 0 : 1)} ${t("kmUnit")}`;
  return `${Math.round(meters)} ${t("meterUnit")}`;
}

function weatherConditionMood(code, isDay) {
  if (code >= 95) return "storm";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if (code === 45 || code === 48) return "fog";
  if (code >= 2 && code <= 3) return "cloudy";
  return isDay === 0 ? "clear-night" : "clear-day";
}

function renderWeatherAlert(snapshot) {
  const { current, hourly } = snapshot.weather;
  const aqi = snapshot.air?.current?.us_aqi;
  const maxRainNext24 = Math.max(...(hourly.precipitation_probability || []).slice(0, 24).filter(Number.isFinite), 0);
  let alert = null;

  if (current.weather_code >= 95) {
    alert = { severity: "critical", badge: "⛈️", title: t("alertStormTitle"), text: t("alertStormText") };
  } else if (current.temperature_2m >= 40) {
    alert = { severity: "critical", badge: "🔥", title: t("alertHeatTitle"), text: t("alertHeatText") };
  } else if (current.temperature_2m <= 2) {
    alert = { severity: "advisory", badge: "❄️", title: t("alertColdTitle"), text: t("alertColdText") };
  } else if ((current.wind_gusts_10m ?? current.wind_speed_10m) >= 50) {
    alert = { severity: "advisory", badge: "💨", title: t("alertWindTitle"), text: t("alertWindText") };
  } else if (Number.isFinite(aqi) && aqi > 150) {
    alert = { severity: "critical", badge: "😷", title: t("alertAqiTitle"), text: t("alertAqiText") };
  } else if (Number.isFinite(current.visibility) && current.visibility < 1000) {
    alert = { severity: "advisory", badge: "🌫️", title: t("alertFogTitle"), text: t("alertFogText") };
  } else if (maxRainNext24 >= 85 && current.weather_code >= 63) {
    alert = { severity: "advisory", badge: "🌧️", title: t("alertWindTitle"), text: t("rainAdvice", { chance: Math.round(maxRainNext24) }) };
  }

  if (!alert) {
    elements.weatherAlert.hidden = true;
    return;
  }
  elements.weatherAlert.hidden = false;
  elements.weatherAlert.dataset.severity = alert.severity;
  elements.alertBadge.textContent = alert.badge;
  elements.alertTitle.textContent = alert.title;
  elements.alertText.textContent = alert.text;
}

function getMoonDetails(dateIso) {
  const date = dateIso ? new Date(`${dateIso.slice(0, 10)}T12:00:00Z`) : new Date();
  const synodicMonth = 29.53058867;
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
  const daysSince = (date.getTime() - knownNewMoon) / 86400000;
  const age = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const phaseRatio = age / synodicMonth;
  const illumination = Math.round(((1 - Math.cos(phaseRatio * 2 * Math.PI)) / 2) * 100);

  let icon = "🌑";
  let key = "moonNew";
  if (phaseRatio < 0.0625 || phaseRatio >= 0.9375) { icon = "🌑"; key = "moonNew"; }
  else if (phaseRatio < 0.1875) { icon = "🌒"; key = "moonWaxCrescent"; }
  else if (phaseRatio < 0.3125) { icon = "🌓"; key = "moonFirstQuarter"; }
  else if (phaseRatio < 0.4375) { icon = "🌔"; key = "moonWaxGibbous"; }
  else if (phaseRatio < 0.5625) { icon = "🌕"; key = "moonFull"; }
  else if (phaseRatio < 0.6875) { icon = "🌖"; key = "moonWanGibbous"; }
  else if (phaseRatio < 0.8125) { icon = "🌗"; key = "moonLastQuarter"; }
  else { icon = "🌘"; key = "moonWanCrescent"; }

  return { icon, name: t(key), illumination, age: Math.round(age) };
}

function renderSolarAndMoon(snapshot) {
  const { current, daily } = snapshot.weather;
  const todayIndex = Math.max(0, daily.time.indexOf(current.time.slice(0, 10)));
  const sunriseStr = daily.sunrise?.[todayIndex];
  const sunsetStr = daily.sunset?.[todayIndex];
  elements.sunrise.textContent = sunriseStr ? formatHour(sunriseStr) : "--:--";
  elements.sunset.textContent = sunsetStr ? formatHour(sunsetStr) : "--:--";

  const parseMinutes = (iso) => {
    if (!iso || iso.length < 16) return null;
    return Number(iso.slice(11, 13)) * 60 + Number(iso.slice(14, 16));
  };
  const srMin = parseMinutes(sunriseStr);
  const ssMin = parseMinutes(sunsetStr);
  const nowMin = parseMinutes(current.time);

  let progress = 0.5;
  if (Number.isFinite(srMin) && Number.isFinite(ssMin) && ssMin > srMin) {
    const totalMin = ssMin - srMin;
    elements.daylightDuration.textContent = t("hoursMinutes", {
      h: Math.floor(totalMin / 60),
      m: totalMin % 60,
    });
    if (Number.isFinite(nowMin)) {
      if (nowMin >= srMin && nowMin <= ssMin) {
        progress = (nowMin - srMin) / totalMin;
        const rem = ssMin - nowMin;
        elements.daylightRemaining.textContent = t("untilSunset", {
          time: t("hoursMinutes", { h: Math.floor(rem / 60), m: rem % 60 }),
        });
      } else {
        progress = nowMin < srMin ? 0 : 1;
        elements.daylightRemaining.textContent = t("untilSunrise", { sunrise: formatHour(sunriseStr) });
      }
    }
  } else {
    elements.daylightDuration.textContent = "--";
    elements.daylightRemaining.textContent = "--";
  }

  const w = 320;
  const h = 84;
  const padX = 20;
  const horizonY = 68;
  const rx = (w - padX * 2) / 2;
  const ry = 54;
  const cx = w / 2;
  const angle = Math.PI * (1 - progress);
  const sunX = cx + rx * Math.cos(angle);
  const sunY = horizonY - ry * Math.sin(angle);

  const svg = svgElement("svg", { viewBox: `0 0 ${w} ${h}` });
  svg.append(
    svgElement("line", { x1: 8, x2: w - 8, y1: horizonY, y2: horizonY, stroke: "rgba(215,225,255,.18)", "stroke-width": 1.2 }),
    svgElement("path", {
      d: `M ${padX},${horizonY} A ${rx},${ry} 0 0 1 ${w - padX},${horizonY}`,
      fill: "none",
      stroke: "rgba(248,204,114,.28)",
      "stroke-width": 2,
      "stroke-dasharray": "4 4",
    }),
  );
  if (progress > 0 && progress < 1) {
    const largeArc = 0;
    svg.append(
      svgElement("path", {
        d: `M ${padX},${horizonY} A ${rx},${ry} 0 ${largeArc} 1 ${sunX},${sunY}`,
        fill: "none",
        stroke: "#f8cc72",
        "stroke-width": 2.5,
      }),
      svgElement("circle", { cx: sunX, cy: sunY, r: 9, fill: "rgba(248,204,114,.24)" }),
      svgElement("circle", { cx: sunX, cy: sunY, r: 5, fill: "#ffd76a", stroke: "#fff", "stroke-width": 1.5 }),
    );
  }
  elements.solarArcVisual.replaceChildren(svg);

  const moon = getMoonDetails(current.time);
  elements.moonIcon.textContent = moon.icon;
  elements.moonPhase.textContent = moon.name;
  elements.moonIllumination.textContent = `${moon.illumination}%`;
  elements.moonAge.textContent = t("moonAgeText", { days: moon.age });
}

function renderLifestyle(snapshot) {
  const { current, hourly } = snapshot.weather;
  const aqi = snapshot.air?.current?.us_aqi ?? 30;
  const feels = current.apparent_temperature ?? current.temperature_2m;
  const rainChance = Math.max(...(hourly.precipitation_probability || []).slice(0, 8).filter(Number.isFinite), 0);
  const rainSuffix = rainChance >= 40 ? t("wearRainSuffix") : "";

  if (feels <= 12) {
    elements.wearAdvice.textContent = t("wearCold");
    elements.wearDetail.textContent = t("wearColdDesc") + rainSuffix;
  } else if (feels <= 20) {
    elements.wearAdvice.textContent = t("wearCool");
    elements.wearDetail.textContent = t("wearCoolDesc") + rainSuffix;
  } else if (feels <= 29) {
    elements.wearAdvice.textContent = t("wearMild");
    elements.wearDetail.textContent = t("wearMildDesc") + rainSuffix;
  } else {
    elements.wearAdvice.textContent = t("wearHot");
    elements.wearDetail.textContent = t("wearHotDesc") + rainSuffix;
  }

  if (current.weather_code >= 80 || aqi > 150 || feels >= 38 || feels <= 3 || current.wind_speed_10m >= 40) {
    elements.sportAdvice.textContent = t("sportPoor");
    elements.sportDetail.textContent = t("sportPoorDesc");
  } else if (rainChance >= 40 || feels >= 31 || current.uv_index >= 7 || aqi > 100) {
    elements.sportAdvice.textContent = t("sportFair");
    elements.sportDetail.textContent = t("sportFairDesc");
  } else {
    elements.sportAdvice.textContent = t("sportGreat");
    elements.sportDetail.textContent = t("sportGreatDesc");
  }

  const vis = current.visibility ?? 10000;
  if (vis < 2000 || current.weather_code === 45 || current.weather_code === 48) {
    elements.driveAdvice.textContent = t("driveFog");
    elements.driveDetail.textContent = t("driveFogDesc");
  } else if (current.weather_code >= 55 || (current.wind_gusts_10m ?? 0) >= 45) {
    elements.driveAdvice.textContent = t("driveCaution");
    elements.driveDetail.textContent = t("driveCautionDesc");
  } else {
    elements.driveAdvice.textContent = t("driveClear");
    elements.driveDetail.textContent = t("driveClearDesc");
  }

  if (aqi <= 50) {
    elements.breathAdvice.textContent = t("breathGood");
    elements.breathDetail.textContent = t("breathGoodDesc");
  } else if (aqi <= 100) {
    elements.breathAdvice.textContent = t("breathMod");
    elements.breathDetail.textContent = t("breathModDesc");
  } else {
    elements.breathAdvice.textContent = t("breathPoor");
    elements.breathDetail.textContent = t("breathPoorDesc");
  }
}

function renderAqiBreakdown(air) {
  const cur = air?.current;
  const usAqi = cur?.us_aqi;
  if (!Number.isFinite(usAqi)) {
    elements.aqiScore.textContent = "--";
    elements.aqiCategory.textContent = t("notAvailable");
    elements.aqiMarker.style.left = "0%";
    elements.aqiPm25.textContent = "--";
    elements.aqiPm10.textContent = "--";
    elements.aqiO3.textContent = "--";
    elements.aqiNo2.textContent = "--";
    elements.aqiEu.textContent = "--";
    return;
  }

  const level = usAqi <= 50 ? "good"
    : usAqi <= 100 ? "moderate"
      : usAqi <= 150 ? "sensitiveUnhealthy"
        : usAqi <= 200 ? "unhealthy"
          : usAqi <= 300 ? "veryUnhealthy" : "hazardous";
  elements.aqiScore.textContent = Math.round(usAqi);
  elements.aqiCategory.textContent = t(level);
  const clampedPct = Math.min(100, Math.max(2, (usAqi / 300) * 100));
  elements.aqiMarker.style.left = `${clampedPct}%`;

  const fmtUg = (v) => (Number.isFinite(v) ? `${v.toFixed(1)} µg/m³` : "--");
  elements.aqiPm25.textContent = fmtUg(cur.pm2_5);
  elements.aqiPm10.textContent = fmtUg(cur.pm10);
  elements.aqiO3.textContent = fmtUg(cur.ozone);
  elements.aqiNo2.textContent = fmtUg(cur.nitrogen_dioxide);
  elements.aqiEu.textContent = Number.isFinite(cur.european_aqi) ? Math.round(cur.european_aqi) : "--";
}

function latLonToWorldPixel(lat, lon, zoom) {
  const scale = 256 * (2 ** zoom);
  const x = ((lon + 180) / 360) * scale;
  const latRad = (lat * Math.PI) / 180;
  const y = (1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * scale;
  return { x, y };
}

function worldPixelToLatLon(px, py, zoom) {
  const scale = 256 * (2 ** zoom);
  const lon = (px / scale) * 360 - 180;
  const n = Math.PI - (2 * Math.PI * py) / scale;
  const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return { lat: Math.max(-85, Math.min(85, lat)), lon };
}

function updateInspectCardDisplay() {
  if (!inspectSpot) {
    elements.radarInspectCard.hidden = true;
    elements.radarInspectPin.hidden = true;
    return;
  }
  elements.radarInspectCard.hidden = false;
  const distNote = formatDistanceFromCurrent(inspectSpot.lat, inspectSpot.lon);
  elements.inspectCoords.textContent = distNote
    ? `${inspectSpot.lat.toFixed(4)}, ${inspectSpot.lon.toFixed(4)} · ${distNote}`
    : `${inspectSpot.lat.toFixed(4)}, ${inspectSpot.lon.toFixed(4)}`;
  elements.inspectName.textContent = inspectSpot.name || t("inspectPinLabel");
  if (inspectSpot.current) {
    const [desc, icon] = getWeather(inspectSpot.current.weather_code);
    const unit = temperatureUnit().replace("°", "");
    elements.inspectIcon.textContent = icon;
    elements.inspectWeather.textContent = `${desc} · ${toTemperature(inspectSpot.current.temperature_2m)}${unit} · ${formatWind(inspectSpot.current.wind_speed_10m)}`;
  } else {
    elements.inspectIcon.textContent = "📍";
    elements.inspectWeather.textContent = t("inspectLoading");
  }
}

async function inspectMapPoint(lat, lon) {
  const seq = ++inspectRequestSeq;
  inspectSpot = { lat, lon, name: null, current: null };
  updateInspectCardDisplay();
  renderRadarTiles();

  const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
  weatherUrl.search = new URLSearchParams({
    latitude: lat.toFixed(5),
    longitude: lon.toFixed(5),
    current: "temperature_2m,weather_code,wind_speed_10m",
    timezone: "auto",
  });

  try {
    const [weatherResult, geoName] = await Promise.all([
      fetchJson(weatherUrl).catch(() => null),
      reverseGeocode(lat, lon).catch(() => null),
    ]);
    if (seq !== inspectRequestSeq || !inspectSpot) return;
    inspectSpot.name = geoName || t("myLocation", { latitude: lat.toFixed(4), longitude: lon.toFixed(4) });
    inspectSpot.current = weatherResult?.current || null;
    updateInspectCardDisplay();
  } catch (error) {
    console.warn("Could not inspect map point.", error);
  }
}

function updateMapHud() {
  if (!currentSnapshot) return;
  const { current } = currentSnapshot.weather;
  const unit = temperatureUnit();
  const windDeg = Number.isFinite(current.wind_direction_10m) ? current.wind_direction_10m : 0;
  elements.hudWindArrow.style.transform = `rotate(${Math.round(windDeg)}deg)`;
  elements.hudInfo.textContent = `${toTemperature(current.temperature_2m)}${unit.replace("°", "")} · ${formatWind(current.wind_speed_10m)} · ${radarState.zoom}×`;
}

function makeMapTileImg(src, left, top, size = 256, fadeIn = true) {
  const img = document.createElement("img");
  img.alt = "";
  img.loading = "eager";
  img.style.left = `${left}px`;
  img.style.top = `${top}px`;
  if (size !== 256) {
    img.style.width = `${size}px`;
    img.style.height = `${size}px`;
  }
  if (fadeIn) {
    img.addEventListener("load", () => img.classList.add("is-loaded"), { once: true });
    img.addEventListener("error", () => img.classList.add("is-loaded"), { once: true });
  }
  img.src = src;
  if (fadeIn && img.complete) img.classList.add("is-loaded");
  return img;
}

function renderTileLayerGrid(originX, originY, width, height, zoom, maxNativeZoom, buildUrl, fadeIn) {
  const frag = document.createDocumentFragment();
  const tileZoom = Math.min(maxNativeZoom, zoom);
  const scaleFactor = 2 ** (zoom - tileZoom);
  const tilePx = 256 * scaleFactor;
  const maxTile = 2 ** tileZoom;
  const minTx = Math.floor(originX / tilePx);
  const maxTx = Math.floor((originX + width) / tilePx);
  const minTy = Math.max(0, Math.floor(originY / tilePx));
  const maxTy = Math.min(maxTile - 1, Math.floor((originY + height) / tilePx));

  for (let ty = minTy; ty <= maxTy; ty += 1) {
    for (let tx = minTx; tx <= maxTx; tx += 1) {
      const wrappedTx = ((tx % maxTile) + maxTile) % maxTile;
      const src = buildUrl(tileZoom, wrappedTx, ty);
      if (src) {
        frag.append(makeMapTileImg(src, tx * tilePx - originX, ty * tilePx - originY, tilePx, fadeIn));
      }
    }
  }
  return frag;
}

function renderRadarTiles() {
  const viewport = elements.radarViewport;
  viewport.dataset.mapStyle = mapStyle;
  elements.radarStage.style.transformOrigin = "0 0";
  elements.radarStage.style.transform = "translate3d(0px, 0px, 0)";
  elements.radarPin.style.transform = "";
  elements.radarAccuracyRing.style.transform = "";
  elements.radarInspectPin.style.transform = "";

  const width = viewport.clientWidth || 640;
  const height = viewport.clientHeight || 430;
  const { centerLat, centerLon, lat, lon, zoom } = radarState;
  const centerPx = latLonToWorldPixel(centerLat, centerLon, zoom);
  const originX = centerPx.x - width / 2;
  const originY = centerPx.y - height / 2;

  const isDarkTheme = currentTheme === "dark";
  const cartoBaseStyle = isDarkTheme ? "dark_nolabels" : "rastertiles/voyager_nolabels";
  const cartoLabelStyle = mapStyle === "satellite" || isDarkTheme ? "dark_only_labels" : "rastertiles/voyager_only_labels";

  const baseMaxZoom = mapStyle === "satellite" ? 18 : 20;
  elements.radarTilesBase.replaceChildren(
    renderTileLayerGrid(originX, originY, width, height, zoom, baseMaxZoom, (tz, tx, ty) => {
      if (mapStyle === "satellite") {
        return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${tz}/${ty}/${tx}`;
      }
      const sub = ["a", "b", "c", "d"][(tx + ty) & 3];
      return `https://${sub}.basemaps.cartocdn.com/${cartoBaseStyle}/${tz}/${tx}/${ty}@2x.png`;
    }, true),
  );

  elements.radarTilesLabels.replaceChildren(
    renderTileLayerGrid(originX, originY, width, height, zoom, 20, (tz, tx, ty) => {
      const sub = ["a", "b", "c", "d"][(tx + ty) & 3];
      return `https://${sub}.basemaps.cartocdn.com/${cartoLabelStyle}/${tz}/${tx}/${ty}@2x.png`;
    }, true),
  );

  const frames = radarLayerType === "satellite"
    ? (radarData?.satellite?.infrared || [])
    : (radarData?.radar?.past || []);
  const activeFrame = frames[radarFrameIndex];

  if (radarData?.host && activeFrame?.path) {
    const scheme = radarLayerType === "satellite" ? "0/0_0" : "2/1_1";
    elements.radarTilesOverlay.replaceChildren(
      renderTileLayerGrid(originX, originY, width, height, zoom, 10, (tz, tx, ty) => (
        `${radarData.host}${activeFrame.path}/256/${tz}/${tx}/${ty}/${scheme}.png`
      ), false),
    );
  } else {
    elements.radarTilesOverlay.replaceChildren();
  }

  const pinPx = latLonToWorldPixel(lat, lon, zoom);
  const pinLeft = pinPx.x - originX;
  const pinTop = pinPx.y - originY;
  elements.radarPin.style.left = `${pinLeft}px`;
  elements.radarPin.style.top = `${pinTop}px`;
  elements.radarZoomIn.disabled = zoom >= MAX_MAP_ZOOM;
  elements.radarZoomOut.disabled = zoom <= MIN_MAP_ZOOM;
  updateMapHud();

  const accuracy = currentSnapshot?.location?.accuracy;
  if (Number.isFinite(accuracy) && accuracy > 0) {
    const metersPerPx = (156543.03392 * Math.cos((lat * Math.PI) / 180)) / (2 ** zoom);
    const diameterPx = (accuracy * 2) / metersPerPx;
    if (diameterPx >= 18 && diameterPx <= 1400) {
      elements.radarAccuracyRing.hidden = false;
      elements.radarAccuracyRing.style.left = `${pinLeft}px`;
      elements.radarAccuracyRing.style.top = `${pinTop}px`;
      elements.radarAccuracyRing.style.width = `${diameterPx.toFixed(1)}px`;
      elements.radarAccuracyRing.style.height = `${diameterPx.toFixed(1)}px`;
    } else {
      elements.radarAccuracyRing.hidden = true;
    }
  } else {
    elements.radarAccuracyRing.hidden = true;
  }

  if (inspectSpot && !isPickMode) {
    const inspectPx = latLonToWorldPixel(inspectSpot.lat, inspectSpot.lon, zoom);
    elements.radarInspectPin.hidden = false;
    elements.radarInspectPin.style.left = `${inspectPx.x - originX}px`;
    elements.radarInspectPin.style.top = `${inspectPx.y - originY}px`;
  } else {
    elements.radarInspectPin.hidden = true;
  }
}

function updateRadarFrameUi() {
  const frames = radarLayerType === "satellite"
    ? (radarData?.satellite?.infrared || [])
    : (radarData?.radar?.past || []);
  if (!frames.length) {
    elements.radarScrubber.max = "0";
    elements.radarScrubber.value = "0";
    elements.radarTime.textContent = "--:--";
    return;
  }
  radarFrameIndex = Math.max(0, Math.min(radarFrameIndex, frames.length - 1));
  elements.radarScrubber.max = String(frames.length - 1);
  elements.radarScrubber.value = String(radarFrameIndex);
  const frameTime = new Date(frames[radarFrameIndex].time * 1000);
  const locale = currentLanguage === "en" ? "en-US" : "ar";
  elements.radarTime.textContent = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" }).format(frameTime);
  renderRadarTiles();
}

async function ensureRadarData() {
  if (radarData) {
    updateRadarFrameUi();
    return;
  }
  try {
    const res = await fetch("https://api.rainviewer.com/public/weather-maps.json");
    if (!res.ok) throw new Error("Radar metadata failed");
    radarData = await res.json();
    const frames = radarLayerType === "satellite"
      ? (radarData?.satellite?.infrared || [])
      : (radarData?.radar?.past || []);
    radarFrameIndex = Math.max(0, frames.length - 1);
    updateRadarFrameUi();
  } catch (error) {
    console.warn("Could not load RainViewer radar data.", error);
    elements.radarTime.textContent = "--:--";
    renderRadarTiles();
  }
}

function renderDaily(daily) {
  const todayDate = currentSnapshot.weather.current.time.slice(0, 10);
  const startIdx = Math.max(0, daily.time.indexOf(todayDate));
  const upcomingDays = daily.time
    .map((date, rawIndex) => ({ date, rawIndex }))
    .filter(({ rawIndex }) => rawIndex >= startIdx);

  const validMins = upcomingDays.map(({ rawIndex }) => daily.temperature_2m_min[rawIndex]).filter(Number.isFinite);
  const validMaxs = upcomingDays.map(({ rawIndex }) => daily.temperature_2m_max[rawIndex]).filter(Number.isFinite);
  const weekMin = validMins.length ? Math.min(...validMins) : 0;
  const weekMax = validMaxs.length ? Math.max(...validMaxs) : 40;
  const weekSpan = weekMax - weekMin || 1;

  elements.daily.replaceChildren(...upcomingDays.map(({ date, rawIndex }, displayIndex) => {
    const [description, icon] = getWeather(daily.weather_code[rawIndex]);
    const dayMin = daily.temperature_2m_min[rawIndex];
    const dayMax = daily.temperature_2m_max[rawIndex];
    const startPct = Number.isFinite(dayMin) ? Math.max(0, Math.min(100, ((dayMin - weekMin) / weekSpan) * 100)) : 0;
    const endPct = Number.isFinite(dayMax) ? Math.max(startPct + 6, Math.min(100, ((dayMax - weekMin) / weekSpan) * 100)) : 100;

    const row = document.createElement("button");
    row.type = "button";
    row.className = "daily-row";
    row.innerHTML = `
      <span class="daily-day">${formatDay(date, displayIndex)}</span>
      <span class="daily-condition"><span aria-hidden="true">${icon}</span><span>${description}</span></span>
      <span class="daily-range">
        <span class="daily-low">${toTemperature(dayMin)}</span>
        <span class="daily-bar-track" aria-hidden="true"><span class="daily-bar-fill" style="left:${startPct.toFixed(1)}%;width:${(endPct - startPct).toFixed(1)}%"></span></span>
        <strong class="daily-high">${toTemperature(dayMax)}</strong>
      </span>
      <span class="daily-rain">☂ ${daily.precipitation_probability_max[rawIndex] ?? 0}%</span>
    `;
    row.setAttribute("aria-label", t("dailyForecast", { day: formatDay(date, displayIndex) }));
    row.addEventListener("click", () => openForecastDetail("day", rawIndex));
    return row;
  }));
}

function renderWeather(snapshot, offline = false) {
  currentSnapshot = snapshot;
  const { current, hourly } = snapshot.weather;
  const [description, icon] = getWeather(current.weather_code);
  const unit = temperatureUnit();
  const aqi = snapshot.air?.current?.us_aqi;

  elements.weatherCard.dataset.condition = weatherConditionMood(current.weather_code, current.is_day);
  elements.location.textContent = displayLocationName(snapshot.location);
  elements.description.textContent = description;
  elements.symbol.textContent = icon;
  elements.temperature.textContent = toTemperature(current.temperature_2m).replace("°", "");
  elements.temperatureUnit.textContent = unit;
  elements.feelsLike.textContent = `${toTemperature(current.apparent_temperature)}${unit.replace("°", "")}`;

  const accuracy = snapshot.location.accuracy;
  if (Number.isFinite(accuracy) && accuracy > 0) {
    elements.locationAccuracyPill.hidden = false;
    if (accuracy <= 150) {
      elements.locationAccuracyPill.textContent = t("accuracyHigh", { meters: Math.round(accuracy) });
      elements.locationAccuracyPill.dataset.coarse = "false";
    } else if (accuracy <= 1500) {
      elements.locationAccuracyPill.textContent = t("accuracyMedium", { meters: Math.round(accuracy) });
      elements.locationAccuracyPill.dataset.coarse = "false";
    } else {
      elements.locationAccuracyPill.textContent = t("accuracyCoarse", { km: Math.max(1, Math.round(accuracy / 1000)) });
      elements.locationAccuracyPill.dataset.coarse = "true";
    }
  } else {
    elements.locationAccuracyPill.hidden = true;
  }

  const todayStr = current.time.slice(0, 10);
  const yDateObj = new Date(`${todayStr}T12:00:00Z`);
  yDateObj.setUTCDate(yDateObj.getUTCDate() - 1);
  const yesterdayHourKey = `${yDateObj.toISOString().slice(0, 10)}T${current.time.slice(11, 13)}:00`;
  const yIdx = hourly.time.indexOf(yesterdayHourKey);
  if (yIdx >= 0 && Number.isFinite(hourly.temperature_2m[yIdx]) && Number.isFinite(current.temperature_2m)) {
    const diffC = current.temperature_2m - hourly.temperature_2m[yIdx];
    const diffVal = Math.round(useFahrenheit ? (diffC * 9) / 5 : diffC);
    if (diffVal === 0) {
      elements.yesterdayDelta.textContent = t("sameYesterday");
    } else {
      elements.yesterdayDelta.textContent = t(diffVal > 0 ? "warmerYesterday" : "coolerYesterday", { diff: `${Math.abs(diffVal)}°` });
    }
    elements.yesterdayDelta.hidden = false;
  } else {
    elements.yesterdayDelta.hidden = true;
  }

  elements.humidity.textContent = `${Math.round(current.relative_humidity_2m)}%`;
  elements.wind.textContent = formatWind(current.wind_speed_10m);
  const windDir = windDirectionLabel(current.wind_direction_10m);
  const gustPart = Number.isFinite(current.wind_gusts_10m) && current.wind_gusts_10m > current.wind_speed_10m + 4
    ? t("gustsShort", { speed: formatWind(current.wind_gusts_10m) })
    : "";
  elements.windMeta.textContent = [windDir, gustPart].filter(Boolean).join(" · ");
  elements.airQuality.textContent = airQualityLabel(aqi);
  elements.pressure.textContent = formatPressure(current.surface_pressure);

  const curHourIdx = hourly.time.indexOf(`${current.time.slice(0, 13)}:00`);
  if (curHourIdx >= 3 && Array.isArray(hourly.surface_pressure) && Number.isFinite(hourly.surface_pressure[curHourIdx - 3])) {
    const dp = current.surface_pressure - hourly.surface_pressure[curHourIdx - 3];
    elements.pressureTrend.textContent = dp >= 1 ? t("pressureRising") : dp <= -1 ? t("pressureFalling") : t("pressureSteady");
  } else {
    elements.pressureTrend.textContent = "";
  }

  elements.uvIndex.textContent = uvIndexLabel(current.uv_index);
  elements.visibility.textContent = formatVisibility(current.visibility);
  elements.dewPoint.textContent = Number.isFinite(current.dew_point_2m) ? `${toTemperature(current.dew_point_2m)}${unit.replace("°", "")}` : "--";
  elements.cloudCover.textContent = Number.isFinite(current.cloud_cover) ? `${Math.round(current.cloud_cover)}%` : "--";

  const locale = currentLanguage === "en" ? "en-US" : "ar";
  elements.updatedAt.textContent = offline
    ? t("lastUpdated", { time: new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(snapshot.savedAt)) })
    : t("lastUpdated", { time: formatHour(current.time) });
  if (Number.isFinite(snapshot.weather.utc_offset_seconds)) {
    const destTime = new Date(Date.now() + snapshot.weather.utc_offset_seconds * 1000);
    const formattedClock = new Intl.DateTimeFormat(locale, {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    }).format(destTime);
    elements.localTime.textContent = t("localTimeLabel", { time: formattedClock });
    elements.localTime.hidden = false;
  } else {
    elements.localTime.hidden = true;
  }
  if (Number.isFinite(snapshot.location.latitude) && Number.isFinite(snapshot.location.longitude)) {
    elements.locationCoords.hidden = false;
    elements.locationCoords.textContent = t("myLocation", {
      latitude: snapshot.location.latitude.toFixed(5),
      longitude: snapshot.location.longitude.toFixed(5),
    });
  } else {
    elements.locationCoords.hidden = true;
  }
  elements.offlineNote.textContent = offline ? t("offlineSaved") : t("offlineAuto");
  updateFavoriteButton();
  elements.shareWeather.disabled = false;

  renderWeatherAlert(snapshot);
  renderSolarAndMoon(snapshot);
  renderLifestyle(snapshot);
  renderAqiBreakdown(snapshot.air);
  renderHourly(hourly);
  renderDaily(snapshot.weather.daily);
  renderTemperatureChart(hourly);
  renderInsights(snapshot);
  renderRainOutlook(hourly);
  renderOutdoorWindow(hourly);

  const windDeg = Number.isFinite(current.wind_direction_10m) ? current.wind_direction_10m : 0;
  elements.hudWindArrow.style.transform = `rotate(${Math.round(windDeg)}deg)`;
  elements.hudInfo.textContent = `${toTemperature(current.temperature_2m)}${unit.replace("°", "")} · ${formatWind(current.wind_speed_10m)}`;

  const locKey = `${snapshot.location.latitude.toFixed(4)},${snapshot.location.longitude.toFixed(4)}`;
  if (locKey !== lastRadarLocationKey) {
    lastRadarLocationKey = locKey;
    radarState.lat = snapshot.location.latitude;
    radarState.lon = snapshot.location.longitude;
    radarState.centerLat = snapshot.location.latitude;
    radarState.centerLon = snapshot.location.longitude;
    radarState.zoom = Number.isFinite(accuracy) && accuracy <= 250 ? 12 : 8;
    inspectSpot = null;
  }
  updateInspectCardDisplay();
  ensureRadarData();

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

function requestNominatim(url, errorLabel, externalSignal = null) {
  const request = nominatimRequestQueue.then(async () => {
    if (externalSignal?.aborted) {
      throw new DOMException("Aborted", "AbortError");
    }
    const delay = Math.max(950 - (Date.now() - lastNominatimRequestAt), 0);
    if (delay) {
      await new Promise((resolve, reject) => {
        const timer = setTimeout(resolve, delay);
        if (externalSignal) {
          externalSignal.addEventListener("abort", () => {
            clearTimeout(timer);
            reject(new DOMException("Aborted", "AbortError"));
          }, { once: true });
        }
      });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const onAbort = () => controller.abort();
    if (externalSignal) externalSignal.addEventListener("abort", onAbort, { once: true });
    try {
      lastNominatimRequestAt = Date.now();
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`${errorLabel} (HTTP ${response.status}).`);
      return response.json();
    } finally {
      clearTimeout(timeout);
      if (externalSignal) externalSignal.removeEventListener("abort", onAbort);
    }
  });

  nominatimRequestQueue = request.then(() => undefined, () => undefined);
  return request;
}

async function reverseGeocode(latitude, longitude) {
  const cacheKey = `${currentLanguage}:${latitude.toFixed(5)},${longitude.toFixed(5)}`;
  if (reverseLocationCache.has(cacheKey)) return reverseLocationCache.get(cacheKey);

  const url = new URL("https://nominatim.openstreetmap.org/reverse");
  url.search = new URLSearchParams({
    format: "jsonv2",
    lat: latitude,
    lon: longitude,
    zoom: "18",
    addressdetails: "1",
    "accept-language": currentLanguage,
  });

  const result = await requestNominatim(url, t("reverseLookupError"));
  if (result.error) {
    reverseLocationCache.set(cacheKey, null);
    return null;
  }

  const address = result.address || {};
  const poi = address.amenity
    || address.building
    || address.shop
    || address.tourism
    || address.leisure
    || address.historic
    || address.office
    || (result.name && result.name !== address.road ? result.name : "");
  const street = [address.house_number, address.road || address.pedestrian || address.footway].filter(Boolean).join(" ");
  const district = address.neighbourhood
    || address.quarter
    || address.residential
    || address.suburb
    || address.village
    || address.hamlet
    || address.isolated_dwelling
    || address.allotments
    || address.locality;
  const city = address.town
    || address.city_district
    || address.city
    || address.municipality
    || address.county
    || address.state_district;
  const region = address.state || address.province || address.region;

  const rawParts = [poi, street, district, city, region, address.country].filter(Boolean);
  const uniqueParts = [];
  for (const part of rawParts) {
    const norm = part.trim();
    if (!norm) continue;
    if (!uniqueParts.some((existing) => existing === norm || existing.includes(norm))) {
      uniqueParts.push(norm);
    }
  }

  const resolvedName = uniqueParts.slice(0, 4).join(currentLanguage === "en" ? ", " : "، ") || null;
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
  renderedSearchResults = [];
  activeSearchResultIndex = -1;
  elements.searchInput.removeAttribute("aria-activedescendant");
  elements.favoriteCurrent.disabled = true;

  const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
  forecastUrl.search = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,surface_pressure,uv_index,cloud_cover,visibility,dew_point_2m",
    hourly: "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,uv_index,visibility,cloud_cover,surface_pressure",
    minutely_15: "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,wind_speed_10m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,temperature_2m_mean,precipitation_sum,precipitation_probability_max,uv_index_max,sunrise,sunset,wind_speed_10m_max,wind_gusts_10m_max",
    timezone: "auto",
    forecast_days: "14",
    past_days: "1",
  });

  const airUrl = new URL("https://air-quality-api.open-meteo.com/v1/air-quality");
  airUrl.search = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    current: "us_aqi,european_aqi,pm2_5,pm10,nitrogen_dioxide,ozone",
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

    try {
      localStorage.setItem(LAST_LOCATION_KEY, JSON.stringify(location));
    } catch {
      // Ignore storage error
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
      elements.refreshWeather.classList.remove("is-refreshing");
      elements.refreshWeather.disabled = false;
    }
  }
}

function normalizeSearchText(text) {
  return String(text || "")
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[،,]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildArabicVariant(query) {
  if (!/[\u0600-\u06FF]/.test(query)) return null;
  const variant = query
    .trim()
    .split(/\s+/)
    .map((word) => {
      if (word.length > 2 && word.endsWith("ه") && !word.endsWith("الله")) {
        return `${word.slice(0, -1)}ة`;
      }
      return word;
    })
    .join(" ");
  return variant !== query.trim() ? variant : null;
}

function parseCoordinateQuery(query) {
  const match = query.trim().match(/^([-+]?\d+(?:\.\d+)?)\s*[,،\s]\s*([-+]?\d+(?:\.\d+)?)$/);
  if (!match) return null;
  const latitude = Number(match[1]);
  const longitude = Number(match[2]);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;
  return { latitude, longitude };
}

function classifyPlaceKind(category, type) {
  const cat = String(category || "").toLowerCase();
  const val = String(type || "").toLowerCase();
  if (cat === "coords") {
    return { icon: "🎯", kindKey: "placeKindCoords", boost: 80 };
  }
  if (
    val === "country" || val === "state" || val === "province" || val === "region"
    || val === "pcli" || val === "adm1" || val === "adm2"
  ) {
    return { icon: "🌍", kindKey: "placeKindRegion", boost: 28 };
  }
  if (
    val === "city" || val === "municipality" || val === "pplc" || val === "ppla"
    || val === "ppla2" || val === "ppl"
    || (cat === "boundary" && val === "administrative")
  ) {
    return { icon: "🏙️", kindKey: "placeKindCity", boost: 48 };
  }
  if (val === "town" || val === "village" || val === "hamlet" || val === "ppla3" || val === "ppla4") {
    return { icon: "🏘️", kindKey: "placeKindVillage", boost: 34 };
  }
  if (
    val === "suburb" || val === "quarter" || val === "neighbourhood"
    || val === "city_district" || val === "district" || val === "locality" || val === "residential"
  ) {
    return { icon: "🏘️", kindKey: "placeKindDistrict", boost: 30 };
  }
  return { icon: "📍", kindKey: "placeKindLandmark", boost: 16 };
}

function formatSubtitleParts(parts, excludeName = "") {
  const seen = new Set();
  const normExclude = normalizeSearchText(excludeName);
  const out = [];
  for (const part of parts) {
    const clean = String(part || "").trim();
    if (!clean) continue;
    const norm = normalizeSearchText(clean);
    if (!norm || norm === normExclude || seen.has(norm)) continue;
    seen.add(norm);
    out.push(clean);
  }
  return out.slice(0, 3).join(currentLanguage === "en" ? ", " : "، ");
}

async function fetchOpenMeteoPlaces(query, signal) {
  const fetchList = async (nameQuery) => {
    const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
    url.search = new URLSearchParams({
      name: nameQuery,
      count: "8",
      language: currentLanguage,
      format: "json",
    });
    const data = await fetchJson(url, signal);
    return Array.isArray(data?.results) ? data.results : [];
  };

  let results = await fetchList(query);
  if (results.length === 0) {
    const variant = buildArabicVariant(query);
    if (variant) results = await fetchList(variant);
  }

  return results
    .filter((item) => item?.name && Number.isFinite(Number(item.latitude)) && Number.isFinite(Number(item.longitude)))
    .map((item) => {
      const kind = classifyPlaceKind("place", item.feature_code);
      const subtitle = formatSubtitleParts([item.admin2, item.admin1, item.country], item.name);
      const fullLabel = subtitle ? `${item.name}${currentLanguage === "en" ? ", " : "، "}${subtitle}` : item.name;
      return {
        name: item.name,
        subtitle,
        fullLabel,
        latitude: Number(item.latitude),
        longitude: Number(item.longitude),
        icon: kind.icon,
        kindKey: kind.kindKey,
        boost: kind.boost,
        population: Number(item.population) || 0,
        importance: 0,
        sourceWeight: 4,
      };
    });
}

async function fetchPhotonPlaces(query, signal) {
  const url = new URL("https://photon.komoot.io/api/");
  const params = new URLSearchParams({
    q: query,
    limit: "8",
  });
  if (currentLanguage === "en") params.set("lang", "en");
  url.search = params;

  const data = await fetchJson(url, signal);
  const features = Array.isArray(data?.features) ? data.features : [];
  return features
    .filter((feature) => {
      const coords = feature?.geometry?.coordinates;
      return Array.isArray(coords)
        && Number.isFinite(Number(coords[0]))
        && Number.isFinite(Number(coords[1]))
        && (feature.properties?.name || feature.properties?.city || feature.properties?.street);
    })
    .map((feature) => {
      const props = feature.properties;
      const [lon, lat] = feature.geometry.coordinates;
      const primary = props.name
        || [props.housenumber, props.street].filter(Boolean).join(" ")
        || props.city
        || props.state
        || props.country;
      const kind = classifyPlaceKind(props.osm_key, props.osm_value || props.type);
      const subtitle = formatSubtitleParts([props.district, props.city, props.state, props.country], primary);
      const fullLabel = subtitle ? `${primary}${currentLanguage === "en" ? ", " : "، "}${subtitle}` : primary;
      return {
        name: primary,
        subtitle,
        fullLabel,
        latitude: Number(lat),
        longitude: Number(lon),
        icon: kind.icon,
        kindKey: kind.kindKey,
        boost: kind.boost,
        population: 0,
        importance: 0,
        sourceWeight: 1,
      };
    });
}

async function fetchNominatimPlaces(query, signal) {
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.search = new URLSearchParams({
    q: query,
    format: "jsonv2",
    addressdetails: "1",
    limit: "8",
    "accept-language": currentLanguage,
  });
  const places = await requestNominatim(url, t("placeSearchError"), signal);
  if (!Array.isArray(places)) return [];
  return places
    .filter((place) => place?.display_name && Number.isFinite(Number(place.lat)) && Number.isFinite(Number(place.lon)))
    .map((place) => {
      const addr = place.address || {};
      const parts = place.display_name.split(/[,،]/).map((s) => s.trim()).filter(Boolean);
      const primary = place.name || parts[0] || place.display_name;
      const subtitle = formatSubtitleParts([
        addr.city_district || addr.suburb || addr.neighbourhood,
        addr.city || addr.town || addr.village || addr.county,
        addr.state || addr.region,
        addr.country,
        ...parts.slice(1, 3),
      ], primary);
      const fullLabel = subtitle ? `${primary}${currentLanguage === "en" ? ", " : "، "}${subtitle}` : primary;
      const kind = classifyPlaceKind(place.category, place.type);
      return {
        name: primary,
        subtitle,
        fullLabel,
        latitude: Number(place.lat),
        longitude: Number(place.lon),
        icon: kind.icon,
        kindKey: kind.kindKey,
        boost: kind.boost,
        population: 0,
        importance: Number(place.importance) || 0,
        sourceWeight: 3,
      };
    });
}

function scoreSearchCandidate(item, queryNorm, queryTokens) {
  const nameNorm = normalizeSearchText(item.name);
  const fullNorm = normalizeSearchText(item.fullLabel);
  let score = item.boost + item.sourceWeight;

  if (nameNorm === queryNorm) {
    score += 120;
  } else if (nameNorm.startsWith(queryNorm)) {
    score += 68;
  } else if (nameNorm.includes(queryNorm)) {
    score += 36;
  } else if (fullNorm.includes(queryNorm)) {
    score += 20;
  }

  for (const token of queryTokens) {
    if (token.length >= 2 && fullNorm.includes(token)) score += 14;
  }

  if (item.population > 0) {
    score += Math.min(38, Math.log10(Math.max(10, item.population)) * 5.2);
  }
  if (item.importance > 0) {
    score += item.importance * 38;
  }

  return score;
}

function mergeAndRankPlaces(candidates, query) {
  const queryNorm = normalizeSearchText(query);
  const queryTokens = queryNorm.split(" ").filter(Boolean);
  const scored = candidates
    .map((item) => ({ ...item, score: scoreSearchCandidate(item, queryNorm, queryTokens) }))
    .sort((a, b) => b.score - a.score);

  const unique = [];
  for (const item of scored) {
    const itemNorm = normalizeSearchText(item.name);
    const duplicate = unique.find((existing) => {
      const sameSpot = Math.abs(existing.latitude - item.latitude) < 0.045
        && Math.abs(existing.longitude - item.longitude) < 0.045;
      if (!sameSpot) return false;
      const existingNorm = normalizeSearchText(existing.name);
      return existingNorm === itemNorm
        || existingNorm.includes(itemNorm)
        || itemNorm.includes(existingNorm);
    });
    if (!duplicate) {
      unique.push(item);
    }
    if (unique.length >= 8) break;
  }
  return unique;
}

function syncActiveSearchHighlight() {
  const optionButtons = [...elements.searchResults.querySelectorAll(".search-result")];
  optionButtons.forEach((btn, idx) => {
    const active = idx === activeSearchResultIndex;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
    if (active) {
      btn.scrollIntoView({ block: "nearest" });
      elements.searchInput.setAttribute("aria-activedescendant", btn.id);
    }
  });
  if (activeSearchResultIndex < 0 || !optionButtons[activeSearchResultIndex]) {
    elements.searchInput.removeAttribute("aria-activedescendant");
  }
}

function readRecentSearches() {
  try {
    const parsed = JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && item.name && Number.isFinite(item.latitude) && Number.isFinite(item.longitude));
  } catch {
    return [];
  }
}

function saveRecentSearch(place) {
  const entry = {
    name: place.name || place.fullLabel,
    subtitle: place.subtitle || "",
    fullLabel: place.fullLabel || place.name,
    latitude: place.latitude,
    longitude: place.longitude,
  };
  const next = [
    entry,
    ...readRecentSearches().filter((item) => !isSameLocation(item, entry)),
  ].slice(0, MAX_RECENT_SEARCHES);
  try {
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage error
  }
}

function clearRecentSearches() {
  try {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  } catch {
    // Ignore storage error
  }
  elements.searchResults.replaceChildren();
  renderedSearchResults = [];
  activeSearchResultIndex = -1;
}

function renderRecentSearchesDropdown() {
  const recent = readRecentSearches();
  if (recent.length === 0) return;

  renderedSearchResults = recent.map((item) => ({
    ...item,
    icon: "🕒",
    kindKey: "placeKindLandmark",
  }));
  activeSearchResultIndex = -1;

  const header = document.createElement("div");
  header.className = "search-history-header";
  const label = document.createElement("span");
  label.textContent = t("recentSearchesTitle");
  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "search-history-clear";
  clearBtn.textContent = t("clearHistory");
  clearBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    clearRecentSearches();
  });
  header.append(label, clearBtn);

  const buttons = renderedSearchResults.map((place, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.id = `search-result-${index}`;
    button.className = "search-result";
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", "false");
    button.setAttribute("aria-label", t("weatherFor", { name: place.fullLabel }));

    const icon = document.createElement("span");
    icon.className = "search-result-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "🕒";

    const text = document.createElement("span");
    text.className = "search-result-text";
    const title = document.createElement("span");
    title.className = "search-result-title";
    title.textContent = place.name;
    text.append(title);
    if (place.subtitle) {
      const meta = document.createElement("span");
      meta.className = "search-result-meta";
      meta.textContent = place.subtitle;
      text.append(meta);
    }

    button.append(icon, text);
    button.addEventListener("click", () => selectSearchPlace(place));
    return button;
  });

  elements.searchResults.replaceChildren(header, ...buttons);
  syncActiveSearchHighlight();
}

function selectSearchPlace(place) {
  saveRecentSearch(place);
  elements.searchInput.value = place.fullLabel;
  elements.searchClear.hidden = !place.fullLabel;
  elements.searchResults.replaceChildren();
  renderedSearchResults = [];
  activeSearchResultIndex = -1;
  elements.searchInput.removeAttribute("aria-activedescendant");
  loadWeather({
    name: place.fullLabel,
    latitude: place.latitude,
    longitude: place.longitude,
  });
}

function renderSearchResultsList(results, query, autoHighlightFirst = false) {
  renderedSearchResults = results;
  activeSearchResultIndex = autoHighlightFirst && results.length > 0 ? 0 : -1;

  elements.searchResults.replaceChildren(...results.map((place, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.id = `search-result-${index}`;
    button.className = "search-result";
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", "false");
    button.setAttribute("aria-label", t("weatherFor", { name: place.fullLabel }));
    button.title = place.fullLabel;

    const icon = document.createElement("span");
    icon.className = "search-result-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = place.icon;

    const text = document.createElement("span");
    text.className = "search-result-text";
    const title = document.createElement("span");
    title.className = "search-result-title";
    title.textContent = place.name;
    text.append(title);

    if (place.subtitle) {
      const meta = document.createElement("span");
      meta.className = "search-result-meta";
      meta.textContent = place.subtitle;
      text.append(meta);
    }

    const kind = document.createElement("span");
    kind.className = "search-result-kind";
    kind.textContent = t(place.kindKey);

    button.append(icon, text, kind);
    button.addEventListener("click", () => selectSearchPlace(place));
    return button;
  }));

  syncActiveSearchHighlight();
  setStatus(
    results.length > 1 ? t("searchResultsCount", { count: results.length }) : t("choosePlace"),
    "success",
  );
}

async function searchCities(rawQuery, { fromSubmit = false } = {}) {
  const query = rawQuery.trim();
  if (!query) return;

  if (activeSearchAbortController) {
    activeSearchAbortController.abort();
  }
  const controller = new AbortController();
  activeSearchAbortController = controller;
  const searchSeq = ++activeSearchSeq;

  const coordTarget = parseCoordinateQuery(query);
  if (coordTarget) {
    const coordLabel = t("myLocation", {
      latitude: coordTarget.latitude.toFixed(5),
      longitude: coordTarget.longitude.toFixed(5),
    });
    const kind = classifyPlaceKind("coords", "coords");
    const item = {
      name: coordLabel,
      subtitle: "",
      fullLabel: coordLabel,
      latitude: coordTarget.latitude,
      longitude: coordTarget.longitude,
      icon: kind.icon,
      kindKey: kind.kindKey,
      boost: kind.boost,
      population: 0,
      importance: 1,
      sourceWeight: 5,
    };
    if (fromSubmit) {
      let resolved = null;
      try {
        resolved = await reverseGeocode(coordTarget.latitude, coordTarget.longitude);
      } catch {
        // Fallback to coordinate label
      }
      if (searchSeq !== activeSearchSeq) return;
      selectSearchPlace({ ...item, fullLabel: resolved || coordLabel, name: resolved || coordLabel });
      return;
    }
    renderSearchResultsList([item], query, false);
    return;
  }

  const cacheKey = `${currentLanguage}:${normalizeSearchText(query)}`;
  const cached = placeSearchCache.get(cacheKey);
  if (cached && cached.length > 0) {
    if (fromSubmit && cached.length === 1) {
      selectSearchPlace(cached[0]);
      return;
    }
    renderSearchResultsList(cached, query, fromSubmit);
    return;
  }

  setStatus(t("searchingPlaces"));
  if (fromSubmit) {
    elements.searchResults.replaceChildren();
    renderedSearchResults = [];
  }

  const fastSettled = await Promise.allSettled([
    fetchOpenMeteoPlaces(query, controller.signal),
    fetchPhotonPlaces(query, controller.signal),
  ]);
  if (searchSeq !== activeSearchSeq || controller.signal.aborted) return;

  let combined = [];
  let hadFastError = null;
  for (const outcome of fastSettled) {
    if (outcome.status === "fulfilled") {
      combined.push(...outcome.value);
    } else if (outcome.reason?.name !== "AbortError") {
      hadFastError = outcome.reason;
    }
  }

  let ranked = mergeAndRankPlaces(combined, query);
  if (ranked.length > 0) {
    renderSearchResultsList(ranked, query, fromSubmit);
  }

  const topScore = ranked[0]?.score || 0;
  const needsNominatim = fromSubmit || ranked.length < 3 || topScore < 130;
  if (needsNominatim) {
    try {
      const nominatimResults = await fetchNominatimPlaces(query, controller.signal);
      if (searchSeq !== activeSearchSeq || controller.signal.aborted) return;
      if (nominatimResults.length > 0) {
        combined.push(...nominatimResults);
        ranked = mergeAndRankPlaces(combined, query);
      }
    } catch (error) {
      if (error?.name === "AbortError" || searchSeq !== activeSearchSeq) return;
      if (ranked.length === 0) hadFastError = error;
    }
  }

  if (searchSeq !== activeSearchSeq || controller.signal.aborted) return;

  if (ranked.length === 0) {
    elements.searchResults.replaceChildren();
    renderedSearchResults = [];
    activeSearchResultIndex = -1;
    if (hadFastError) {
      const message = hadFastError instanceof DOMException && hadFastError.name === "AbortError"
        ? t("searchTimeout")
        : hadFastError instanceof TypeError
          ? t("searchConnectionFailed")
          : hadFastError instanceof Error ? hadFastError.message : t("searchFailed");
      setStatus(message, "error");
    } else {
      setStatus(t("noPlacesFound"), "error");
    }
    return;
  }

  placeSearchCache.set(cacheKey, ranked);
  if (fromSubmit && ranked.length === 1) {
    selectSearchPlace(ranked[0]);
    return;
  }
  renderSearchResultsList(ranked, query, fromSubmit);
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
      latitude: coords.latitude.toFixed(5),
      longitude: coords.longitude.toFixed(5),
    }),
    latitude: coords.latitude,
    longitude: coords.longitude,
    accuracy: Number.isFinite(coords.accuracy) ? Math.round(coords.accuracy) : null,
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

  const DESIRED_ACCURACY_METERS = 50;
  const REFINEMENT_WINDOW_MS = 8500;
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
        if (accuracy > DESIRED_ACCURACY_METERS && Number.isFinite(accuracy)) {
          setStatus(t("locatingAccuracy", { meters: Math.round(accuracy) }));
        }
      }

      if (accuracy <= DESIRED_ACCURACY_METERS) {
        settle(bestCoords);
        return;
      }

      if (activeLocationTimerId === null) {
        if (!Number.isFinite(accuracy)) setStatus(t("refiningLocation"));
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
    { enableHighAccuracy: true, timeout: 25000, maximumAge: 0 },
  );
}

elements.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (searchDebounceTimer) {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = null;
  }
  if (activeSearchResultIndex >= 0 && renderedSearchResults[activeSearchResultIndex]) {
    selectSearchPlace(renderedSearchResults[activeSearchResultIndex]);
    return;
  }
  const query = elements.searchInput.value.trim();
  if (query) searchCities(query, { fromSubmit: true });
});

elements.searchInput.addEventListener("input", () => {
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
  const rawValue = elements.searchInput.value;
  elements.searchClear.hidden = !rawValue;
  const query = rawValue.trim();
  if (!query) {
    if (activeSearchAbortController) activeSearchAbortController.abort();
    activeSearchSeq += 1;
    renderRecentSearchesDropdown();
    return;
  }
  if (query.length < 2) return;
  searchDebounceTimer = setTimeout(() => {
    searchDebounceTimer = null;
    searchCities(query, { fromSubmit: false });
  }, 240);
});

elements.searchInput.addEventListener("focus", () => {
  const query = elements.searchInput.value.trim();
  if (!query) {
    renderRecentSearchesDropdown();
    return;
  }
  if (query.length >= 2 && elements.searchResults.children.length === 0) {
    const cacheKey = `${currentLanguage}:${normalizeSearchText(query)}`;
    const cached = placeSearchCache.get(cacheKey);
    if (cached && cached.length > 0) {
      renderSearchResultsList(cached, query, false);
    }
  }
});

elements.searchInput.addEventListener("keydown", (event) => {
  if (renderedSearchResults.length === 0) return;
  if (event.key === "ArrowDown") {
    event.preventDefault();
    activeSearchResultIndex = (activeSearchResultIndex + 1) % renderedSearchResults.length;
    syncActiveSearchHighlight();
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    activeSearchResultIndex = activeSearchResultIndex <= 0
      ? renderedSearchResults.length - 1
      : activeSearchResultIndex - 1;
    syncActiveSearchHighlight();
  } else if (event.key === "Escape") {
    elements.searchResults.replaceChildren();
    activeSearchResultIndex = -1;
    elements.searchInput.removeAttribute("aria-activedescendant");
  }
});

elements.searchClear.addEventListener("click", () => {
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
  if (activeSearchAbortController) activeSearchAbortController.abort();
  activeSearchSeq += 1;
  elements.searchInput.value = "";
  elements.searchClear.hidden = true;
  elements.searchResults.replaceChildren();
  renderedSearchResults = [];
  activeSearchResultIndex = -1;
  elements.searchInput.removeAttribute("aria-activedescendant");
  elements.searchInput.focus();
  renderRecentSearchesDropdown();
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".search-control")) {
    elements.searchResults.replaceChildren();
    activeSearchResultIndex = -1;
    elements.searchInput.removeAttribute("aria-activedescendant");
  }
  if (!event.target.closest(".unit-control")) {
    elements.unitPanel.hidden = true;
    elements.unitButton.setAttribute("aria-expanded", "false");
  }
});

function refreshPickBarTarget(immediateResolve = false) {
  if (!isPickMode) return;
  const lat = radarState.centerLat;
  const lon = ((((radarState.centerLon + 180) % 360) + 360) % 360) - 180;
  const coordStr = t("myLocation", {
    latitude: lat.toFixed(5),
    longitude: lon.toFixed(5),
  });
  const distNote = formatDistanceFromCurrent(lat, lon);
  elements.pickSpotCoords.textContent = distNote ? `${coordStr} · ${distNote}` : coordStr;
  pickedLocationName = null;
  elements.pickSpotName.textContent = t("pickResolving");

  if (pickLookupTimer) {
    clearTimeout(pickLookupTimer);
    pickLookupTimer = null;
  }
  const runResolve = async () => {
    const seq = ++pickLookupSeq;
    try {
      const name = await reverseGeocode(lat, lon);
      if (!isPickMode || seq !== pickLookupSeq) return;
      pickedLocationName = name;
      elements.pickSpotName.textContent = name || t("myLocation", {
        latitude: lat.toFixed(5),
        longitude: lon.toFixed(5),
      });
    } catch {
      if (!isPickMode || seq !== pickLookupSeq) return;
      pickedLocationName = null;
      elements.pickSpotName.textContent = t("myLocation", {
        latitude: lat.toFixed(5),
        longitude: lon.toFixed(5),
      });
    }
  };
  if (immediateResolve) {
    runResolve();
  } else {
    pickLookupTimer = setTimeout(runResolve, 380);
  }
}

function setPickMode(enabled) {
  isPickMode = enabled;
  elements.radarPickBtn.setAttribute("aria-pressed", String(enabled));
  elements.radarCrosshair.hidden = !enabled;
  elements.radarPickBar.hidden = !enabled;
  elements.radarLegend.hidden = enabled;
  if (enabled) {
    inspectSpot = null;
    updateInspectCardDisplay();
    refreshPickBarTarget(true);
  } else {
    if (pickLookupTimer) {
      clearTimeout(pickLookupTimer);
      pickLookupTimer = null;
    }
    pickLookupSeq += 1;
  }
  renderRadarTiles();
}

function setRadarExpanded(expanded) {
  elements.radarShell.classList.toggle("is-expanded", expanded);
  elements.radarExpand.textContent = expanded ? "✕" : "⛶";
  elements.radarExpand.setAttribute("aria-label", t(expanded ? "collapseMap" : "expandMap"));
  elements.radarExpand.title = t(expanded ? "collapseMap" : "expandMap");
  if (currentSnapshot) renderRadarTiles();
}

document.addEventListener("keydown", (event) => {
  const tag = event.target?.tagName;
  if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
    event.preventDefault();
    elements.searchInput.focus();
    elements.searchInput.select();
  } else if (event.key === "Escape") {
    if (isPickMode) {
      setPickMode(false);
    } else if (elements.radarShell.classList.contains("is-expanded")) {
      setRadarExpanded(false);
    } else if (inspectSpot) {
      inspectSpot = null;
      updateInspectCardDisplay();
    }
    elements.searchResults.replaceChildren();
  }
});

elements.locationButton.addEventListener("click", useCurrentLocation);
elements.compareFavorites.addEventListener("click", compareFavoriteCities);
elements.favoriteCurrent.addEventListener("click", toggleCurrentFavorite);
elements.shareWeather.addEventListener("click", shareWeather);
elements.refreshWeather.addEventListener("click", () => {
  if (!currentSnapshot?.location) return;
  elements.refreshWeather.classList.add("is-refreshing");
  elements.refreshWeather.disabled = true;
  radarData = null;
  loadWeather(currentSnapshot.location);
});
elements.detailClose.addEventListener("click", () => elements.forecastDialog.close());
elements.dialogViewHours.addEventListener("click", () => {
  const offset = elements.dialogViewHours.dataset.dayOffset;
  if (offset == null || !currentSnapshot) return;
  elements.forecastDialog.close();
  activeHourlyDayScope = offset;
  renderHourly(currentSnapshot.weather.hourly);
  renderTemperatureChart(currentSnapshot.weather.hourly);
  document.querySelector("#hourly-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
});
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

elements.hourlyDayButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeHourlyDayScope = button.dataset.hourlyDay;
    if (currentSnapshot) {
      renderHourly(currentSnapshot.weather.hourly);
      renderTemperatureChart(currentSnapshot.weather.hourly);
    } else {
      syncHourlyScopeUi();
    }
  });
});
elements.hourlyPrevBtn.addEventListener("click", () => {
  const dir = currentLanguage === "en" ? -1 : 1;
  elements.hourly.scrollBy({ left: dir * 280, behavior: "smooth" });
});
elements.hourlyNextBtn.addEventListener("click", () => {
  const dir = currentLanguage === "en" ? 1 : -1;
  elements.hourly.scrollBy({ left: dir * 280, behavior: "smooth" });
});

elements.chartMetricButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeChartMetric = button.dataset.chartMetric;
    elements.chartMetricButtons.forEach((b) => b.classList.toggle("is-active", b === button));
    if (currentSnapshot) renderTemperatureChart(currentSnapshot.weather.hourly);
  });
});

elements.mapStyleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    mapStyle = button.dataset.mapStyle;
    elements.mapStyleButtons.forEach((b) => b.classList.toggle("is-active", b === button));
    renderRadarTiles();
  });
});

elements.radarLayerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    radarLayerType = button.dataset.radarLayer;
    elements.radarLayerButtons.forEach((b) => b.classList.toggle("is-active", b === button));
    const frames = radarLayerType === "satellite"
      ? (radarData?.satellite?.infrared || [])
      : (radarData?.radar?.past || []);
    radarFrameIndex = Math.max(0, frames.length - 1);
    updateRadarFrameUi();
  });
});

elements.radarPickBtn.addEventListener("click", () => {
  setPickMode(!isPickMode);
});
elements.pickCancelBtn.addEventListener("click", () => {
  setPickMode(false);
});
elements.pickConfirmBtn.addEventListener("click", () => {
  const lat = radarState.centerLat;
  const lon = ((((radarState.centerLon + 180) % 360) + 360) % 360) - 180;
  const target = {
    name: pickedLocationName || t("myLocation", {
      latitude: lat.toFixed(5),
      longitude: lon.toFixed(5),
    }),
    latitude: lat,
    longitude: lon,
    accuracy: null,
  };
  saveRecentSearch({ ...target, fullLabel: target.name });
  setPickMode(false);
  loadWeather(target);
});

elements.radarZoomIn.addEventListener("click", () => {
  radarState.zoom = Math.min(MAX_MAP_ZOOM, radarState.zoom + 1);
  renderRadarTiles();
});
elements.radarZoomOut.addEventListener("click", () => {
  radarState.zoom = Math.max(MIN_MAP_ZOOM, radarState.zoom - 1);
  renderRadarTiles();
});
elements.radarRecenter.addEventListener("click", () => {
  radarState.centerLat = radarState.lat;
  radarState.centerLon = radarState.lon;
  renderRadarTiles();
  if (isPickMode) refreshPickBarTarget();
});
elements.radarExpand.addEventListener("click", () => {
  setRadarExpanded(!elements.radarShell.classList.contains("is-expanded"));
});
elements.inspectClose.addEventListener("click", () => {
  inspectSpot = null;
  updateInspectCardDisplay();
});
elements.inspectLoadBtn.addEventListener("click", () => {
  if (!inspectSpot) return;
  const target = {
    name: inspectSpot.name || t("myLocation", {
      latitude: inspectSpot.lat.toFixed(5),
      longitude: inspectSpot.lon.toFixed(5),
    }),
    latitude: inspectSpot.lat,
    longitude: inspectSpot.lon,
    accuracy: null,
  };
  saveRecentSearch({ ...target, fullLabel: target.name });
  inspectSpot = null;
  updateInspectCardDisplay();
  loadWeather(target);
});
elements.radarScrubber.addEventListener("input", () => {
  radarFrameIndex = Number(elements.radarScrubber.value) || 0;
  updateRadarFrameUi();
});
elements.radarPlay.addEventListener("click", () => {
  if (radarPlayTimer) {
    clearInterval(radarPlayTimer);
    radarPlayTimer = null;
    elements.radarPlay.textContent = "▶";
    elements.radarPlay.setAttribute("aria-label", t("radarPlay"));
    return;
  }
  const frames = radarLayerType === "satellite"
    ? (radarData?.satellite?.infrared || [])
    : (radarData?.radar?.past || []);
  if (!frames.length) return;
  elements.radarPlay.textContent = "❚❚";
  elements.radarPlay.setAttribute("aria-label", t("radarPause"));
  radarPlayTimer = setInterval(() => {
    radarFrameIndex = (radarFrameIndex + 1) % frames.length;
    updateRadarFrameUi();
  }, 650);
});

const activePointers = new Map();
let radarDragStart = null;
let radarPinchStart = null;
let lastMapTap = null;
let pendingTapTimer = null;

function zoomAtClientPoint(clientX, clientY, delta) {
  const nextZoom = Math.max(MIN_MAP_ZOOM, Math.min(MAX_MAP_ZOOM, radarState.zoom + delta));
  if (nextZoom === radarState.zoom) return;
  const rect = elements.radarViewport.getBoundingClientRect();
  const offsetX = clientX - rect.left - rect.width / 2;
  const offsetY = clientY - rect.top - rect.height / 2;
  const centerPx = latLonToWorldPixel(radarState.centerLat, radarState.centerLon, radarState.zoom);
  const factor = 2 ** (nextZoom - radarState.zoom);
  const nextCenter = worldPixelToLatLon(
    (centerPx.x + offsetX) * factor - offsetX,
    (centerPx.y + offsetY) * factor - offsetY,
    nextZoom,
  );
  radarState.zoom = nextZoom;
  radarState.centerLat = nextCenter.lat;
  radarState.centerLon = nextCenter.lon;
  renderRadarTiles();
  if (isPickMode) refreshPickBarTarget();
}

function beginPinchGesture() {
  const pts = [...activePointers.values()];
  if (pts.length < 2) return;
  const rect = elements.radarViewport.getBoundingClientRect();
  const [p1, p2] = pts;
  const startDist = Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y));
  const startMidX = (p1.x + p2.x) / 2 - rect.left;
  const startMidY = (p1.y + p2.y) / 2 - rect.top;
  radarPinchStart = {
    startDist,
    startMidX,
    startMidY,
    startZoom: radarState.zoom,
    startPx: latLonToWorldPixel(radarState.centerLat, radarState.centerLon, radarState.zoom),
    curScale: 1,
    curDx: 0,
    curDy: 0,
  };
  elements.radarStage.style.transformOrigin = `${startMidX}px ${startMidY}px`;
}

function positionPinDuringPinch(pinEl, dx, dy, originX, originY, scale, isRing = false) {
  if (pinEl.hidden) return;
  const baseLeft = parseFloat(pinEl.style.left);
  const baseTop = parseFloat(pinEl.style.top);
  if (!Number.isFinite(baseLeft) || !Number.isFinite(baseTop)) return;
  const shiftX = originX + dx + (baseLeft - originX) * scale - baseLeft;
  const shiftY = originY + dy + (baseTop - originY) * scale - baseTop;
  pinEl.style.transform = isRing
    ? `translate(calc(-50% + ${shiftX}px), calc(-50% + ${shiftY}px)) scale(${scale})`
    : `translate(calc(-50% + ${shiftX}px), calc(-50% + ${shiftY}px))`;
}

elements.radarViewport.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button, .radar-inspect-card, .radar-pick-bar")) return;
  try { elements.radarViewport.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (pendingTapTimer) {
    clearTimeout(pendingTapTimer);
    pendingTapTimer = null;
  }

  if (activePointers.size === 1) {
    radarPinchStart = null;
    radarDragStart = {
      pointerId: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      curX: e.clientX,
      curY: e.clientY,
      moved: false,
      px: latLonToWorldPixel(radarState.centerLat, radarState.centerLon, radarState.zoom),
    };
  } else if (activePointers.size === 2) {
    if (radarDragStart?.moved) {
      const dx = radarDragStart.curX - radarDragStart.x;
      const dy = radarDragStart.curY - radarDragStart.y;
      const midCenter = worldPixelToLatLon(radarDragStart.px.x - dx, radarDragStart.px.y - dy, radarState.zoom);
      radarState.centerLat = midCenter.lat;
      radarState.centerLon = midCenter.lon;
      renderRadarTiles();
    }
    radarDragStart = null;
    beginPinchGesture();
  }
});

elements.radarViewport.addEventListener("pointermove", (e) => {
  if (!activePointers.has(e.pointerId)) return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (radarPinchStart && activePointers.size >= 2) {
    const [p1, p2] = [...activePointers.values()];
    const rect = elements.radarViewport.getBoundingClientRect();
    const curDist = Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y));
    const curMidX = (p1.x + p2.x) / 2 - rect.left;
    const curMidY = (p1.y + p2.y) / 2 - rect.top;
    const minScale = 2 ** (MIN_MAP_ZOOM - radarPinchStart.startZoom);
    const maxScale = 2 ** (MAX_MAP_ZOOM - radarPinchStart.startZoom);
    const scale = Math.max(minScale * 0.78, Math.min(maxScale * 1.25, curDist / radarPinchStart.startDist));
    const dx = curMidX - radarPinchStart.startMidX;
    const dy = curMidY - radarPinchStart.startMidY;

    radarPinchStart.curScale = scale;
    radarPinchStart.curDx = dx;
    radarPinchStart.curDy = dy;

    elements.radarStage.style.transformOrigin = `${radarPinchStart.startMidX}px ${radarPinchStart.startMidY}px`;
    elements.radarStage.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
    positionPinDuringPinch(elements.radarPin, dx, dy, radarPinchStart.startMidX, radarPinchStart.startMidY, scale);
    positionPinDuringPinch(elements.radarAccuracyRing, dx, dy, radarPinchStart.startMidX, radarPinchStart.startMidY, scale, true);
    positionPinDuringPinch(elements.radarInspectPin, dx, dy, radarPinchStart.startMidX, radarPinchStart.startMidY, scale);
    return;
  }

  if (radarDragStart && e.pointerId === radarDragStart.pointerId) {
    const dx = e.clientX - radarDragStart.x;
    const dy = e.clientY - radarDragStart.y;
    radarDragStart.curX = e.clientX;
    radarDragStart.curY = e.clientY;
    if (Math.hypot(dx, dy) >= 6) radarDragStart.moved = true;
    elements.radarStage.style.transformOrigin = "0 0";
    elements.radarStage.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    const pinTransform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    elements.radarPin.style.transform = pinTransform;
    if (!elements.radarAccuracyRing.hidden) elements.radarAccuracyRing.style.transform = pinTransform;
    if (!elements.radarInspectPin.hidden) elements.radarInspectPin.style.transform = pinTransform;
  }
});

function handleRadarPointerEnd(e) {
  if (!activePointers.has(e.pointerId)) return;
  activePointers.delete(e.pointerId);

  if (radarPinchStart) {
    const { startMidX, startMidY, startZoom, startPx, curScale, curDx, curDy } = radarPinchStart;
    radarPinchStart = null;
    const rect = elements.radarViewport.getBoundingClientRect();
    const offsetX = startMidX - rect.width / 2;
    const offsetY = startMidY - rect.height / 2;
    const nextZoom = Math.max(MIN_MAP_ZOOM, Math.min(MAX_MAP_ZOOM, Math.round(startZoom + Math.log2(curScale))));
    const factor = 2 ** (nextZoom - startZoom);
    const nextCenter = worldPixelToLatLon(
      (startPx.x + offsetX) * factor - (offsetX + curDx),
      (startPx.y + offsetY) * factor - (offsetY + curDy),
      nextZoom,
    );
    radarState.zoom = nextZoom;
    radarState.centerLat = nextCenter.lat;
    radarState.centerLon = nextCenter.lon;

    if (activePointers.size === 1) {
      const [remId, remPt] = activePointers.entries().next().value;
      radarDragStart = {
        pointerId: remId,
        x: remPt.x,
        y: remPt.y,
        curX: remPt.x,
        curY: remPt.y,
        moved: true,
        px: latLonToWorldPixel(radarState.centerLat, radarState.centerLon, radarState.zoom),
      };
    } else {
      radarDragStart = null;
    }
    renderRadarTiles();
    if (isPickMode) refreshPickBarTarget();
    return;
  }

  if (radarDragStart && e.pointerId === radarDragStart.pointerId) {
    const dx = e.clientX - radarDragStart.x;
    const dy = e.clientY - radarDragStart.y;
    const wasDrag = radarDragStart.moved;
    const startPx = radarDragStart.px;
    radarDragStart = null;

    if (wasDrag) {
      const nextCenter = worldPixelToLatLon(startPx.x - dx, startPx.y - dy, radarState.zoom);
      radarState.centerLat = nextCenter.lat;
      radarState.centerLon = nextCenter.lon;
      renderRadarTiles();
      if (isPickMode) refreshPickBarTarget();
    } else if (e.type === "pointerup") {
      const nowMs = Date.now();
      const tapX = e.clientX;
      const tapY = e.clientY;
      if (lastMapTap && nowMs - lastMapTap.time < 300 && Math.hypot(tapX - lastMapTap.x, tapY - lastMapTap.y) < 32) {
        lastMapTap = null;
        zoomAtClientPoint(tapX, tapY, 1);
      } else {
        lastMapTap = { time: nowMs, x: tapX, y: tapY };
        const rect = elements.radarViewport.getBoundingClientRect();
        pendingTapTimer = setTimeout(() => {
          pendingTapTimer = null;
          lastMapTap = null;
          const relX = tapX - rect.left;
          const relY = tapY - rect.top;
          const tapped = worldPixelToLatLon(startPx.x - rect.width / 2 + relX, startPx.y - rect.height / 2 + relY, radarState.zoom);
          const wrappedLon = ((((tapped.lon + 180) % 360) + 360) % 360) - 180;
          if (isPickMode) {
            radarState.centerLat = tapped.lat;
            radarState.centerLon = wrappedLon;
            renderRadarTiles();
            refreshPickBarTarget(true);
          } else {
            inspectMapPoint(tapped.lat, wrappedLon);
          }
        }, 230);
      }
    }
  }
}

elements.radarViewport.addEventListener("pointerup", handleRadarPointerEnd);
elements.radarViewport.addEventListener("pointercancel", handleRadarPointerEnd);
elements.radarViewport.addEventListener("gesturestart", (e) => e.preventDefault());
elements.radarViewport.addEventListener("gesturechange", (e) => e.preventDefault());

let lastWheelZoomAt = 0;
elements.radarViewport.addEventListener("wheel", (e) => {
  e.preventDefault();
  const nowMs = Date.now();
  if (nowMs - lastWheelZoomAt < 160) return;
  lastWheelZoomAt = nowMs;
  zoomAtClientPoint(e.clientX, e.clientY, e.deltaY < 0 ? 1 : -1);
}, { passive: false });
window.addEventListener("resize", () => {
  if (currentSnapshot) renderRadarTiles();
});

elements.unitButton.addEventListener("click", () => {
  const nextOpen = elements.unitPanel.hidden;
  elements.unitPanel.hidden = !nextOpen;
  elements.unitButton.setAttribute("aria-expanded", String(nextOpen));
});

elements.unitTempButtons.forEach((button) => {
  button.addEventListener("click", () => {
    useFahrenheit = button.dataset.unitTemp === "f";
    persistAndApplyUnits();
  });
});

elements.unitWindButtons.forEach((button) => {
  button.addEventListener("click", () => {
    windUnit = button.dataset.unitWind;
    persistAndApplyUnits();
  });
});

elements.unitPressureButtons.forEach((button) => {
  button.addEventListener("click", () => {
    pressureUnit = button.dataset.unitPressure;
    persistAndApplyUnits();
  });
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
