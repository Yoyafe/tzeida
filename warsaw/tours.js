// רשימת הסיורים בפורטל. להוספת סיור: להוסיף שורה. kind: "audio" (הדרכה קולית), "intro" (חשיפה), "summary" (סיכום נושא), "guide" (מדריך כיס).
const TOURS = [
  { folder: "intro", kind: "intro", title: "ורשה ב־4 שעות: סיור חשיפה", place: "ורשה, פולין", summary: "בריף של חצי יום לעיר: 7 תחנות עם מפה, מצפן, סיפורים ואגדות (מסומנים), תמונות וקישורים אל הסיורים הקוליים.", cover: "https://commons.wikimedia.org/wiki/Special:FilePath/Plac_Zamkowy_-_panoramio_-_Mister_No_%285%29.jpg?width=400" },
  { folder: "warsaw", kind: "audio", title: "שואת יהודי ורשא", place: "ורשה, פולין", summary: "מבוא ו־7 תחנות, מבית הכנסת נוז'יק עד האומשלאגפלאץ.", cover: "warsaw/images/station_4_ghetto_heroes_monument_polin.png" },
  { folder: "route-layers", kind: "audio", title: "הפלימפססט המלא", place: "ורשה, פולין", summary: "מכונת זמן אדריכלית: מהעיר העתיקה, דרך אזור הגטו לשעבר, ועד Varso. מבוא ו־7 תחנות, בקול נשי.", cover: "route-layers/cover.svg" },
  { folder: "route-modern", kind: "audio", title: "מודרניזם ועכשוויות", place: "ורשה, פולין", summary: "מרובע MDM דרך החומה המזרחית ועד קו הרקיע של היום. מבוא ו־7 תחנות, בקול נשי.", cover: "route-modern/cover.svg" },
  { folder: "route-banks", kind: "audio", title: "מוראנוב מול פראגה", place: "ורשה, פולין", summary: "משני עברי הוויסלה: מה שנבנה מן ההריסות מול מה ששרד. מבוא ו־7 תחנות, בקול גברי.", cover: "route-banks/cover.svg" },
  { folder: "warsaw-choose", kind: "intro", title: "שלושה מסלולים, בחירה אחת", place: "ורשה, פולין", summary: "סרטון ותמונות להשוואה בין שלושה מסלולי אדריכלות.", cover: "https://commons.wikimedia.org/wiki/Special:FilePath/Plac_Zamkowy_w_Warszawie_2020d.jpg?width=640" },
  { folder: "polin", kind: "intro", title: "מוזיאון POLIN: בין שבר לתקווה", place: "ורשה, פולין", summary: "סרטון, קומיקס וגלריה על המוזיאון לתולדות יהודי פולין.", cover: "polin/comic/p1.jpg" },
  { folder: "warsaw-sketch", kind: "guide", title: "ורשה לרושמים", place: "ורשה, פולין", summary: "מדריך כיס לאורבן סקטצ׳ינג: סרט, רילס, תחנות ולוח לסוף מרץ.", cover: "warsaw-sketch/cover.svg" },
  { folder: "warsaw-library", url: "warsaw-library/markets.html", kind: "guide", title: "שווקי ורשה בסוף מרץ", place: "ורשה, פולין", summary: "מה פתוח, היכן ומתי: היכלי אוכל, שווקים ופשפשים, עם שני סרטונים.", cover: "warsaw-library/markets/hero.jpg" },
  { folder: "warsaw-library", url: "warsaw-library/food.html", kind: "guide", title: "קולינריה יהודית וכשרה", place: "ורשה, פולין", summary: "אוכל כשר, מסעדות ומתכונים מן המטבח היהודי.", cover: "warsaw-library/food/hero.jpg" },
  { folder: "map", url: "map/", kind: "guide", title: "מפת ורשה", place: "ורשה, פולין", summary: "כל האתרים שבמחקר על מפה אחת: שלושת המסלולים, חנויות ספרים, שווקים, אוכל כשר, תיאטרון ונקודות ציור.", cover: "map/cover.svg" },
  { folder: "warsaw-library", url: "warsaw-library/books.html", kind: "guide", title: "חנויות ספרים באנגלית", place: "ורשה, פולין", summary: "חמש חנויות עם מפה, תמונות והסבר, מ־Empik ועד Thebooks.pl.", cover: "warsaw-library/cover-books.svg" },
  { folder: "warsaw-library", kind: "summary", title: "ספריית ורשה", place: "ורשה, פולין", summary: "סיכומי קריאה: היסטוריה, רישום, סוף מרץ ועוד.", cover: "warsaw-library/cover.svg" }
];
