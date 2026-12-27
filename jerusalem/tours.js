// רשימת החומרים בפורטל ירושלים. להוספה: להוסיף שורה. kind: audio / intro / summary / guide
const TOURS = [
  {
    "folder": "intro",
    "group": "expo",
    "kind": "intro",
    "title": "ירושלים: מבט על (סיור חשיפה)",
    "place": "ירושלים",
    "summary": "סיור חשיפה קצר ומרוכז ממשכנות שאננים אל לב העיר העתיקה: 7 תחנות עם מפה, מצפן, סיפורים מתועדים ותמונות.",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Montefiore_Windmall_(2688960862).jpg?width=400"
  },
  {
    "folder": "tour-oldcity",
    "group": "region",
    "kind": "intro",
    "title": "העיר העתיקה: לקרוא את האבן",
    "place": "ירושלים",
    "summary": "סיור אזורי לא שגרתי בעיר העתיקה (רדיוס כ־0.39 ק״מ): שלטי הקרמיקה, פסי המתכת בשוק, הכותל הקטן, שער האשפות ושער ציון.",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Old_City_Market_-_David_Street_-_Jerusalem_Israel_(1291465693).jpg?width=400"
  },
  {
    "folder": "tour-nahlaot",
    "group": "region",
    "kind": "intro",
    "title": "נחלאות ושוק מחנה יהודה: מה שמסתתר מאחורי הבסטות",
    "place": "ירושלים",
    "summary": "סיור אזורי בנחלאות ובשוק מחנה יהודה (רדיוס כ־0.27 ק״מ): בית הכנסת בית זבול, אבן ישראל, סמטאות הנחלאות ורחוב אגריפס.",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Jerusalem_Machne_Yehuda_Market_(8118461527).jpg?width=400"
  },
  {
    "folder": "tour-neviim",
    "group": "region",
    "kind": "intro",
    "title": "רחוב הנביאים, מוסררה ונחלת שבעה: אומץ, גבול ומרד",
    "place": "ירושלים",
    "summary": "סיור אזורי בציר הנביאים–מוסררה–נחלת שבעה (רדיוס כ־0.35 ק״מ): כינויי הרחוב, הפנתרים השחורים, בית טיכו ונחלת שבעה.",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Ha-Nevi%27im_Street,_Jerusalem,_Israel_16.jpg?width=400"
  },
  {
    "folder": "tour-arnona",
    "group": "region",
    "kind": "intro",
    "title": "ארנונה ורמת רחל: מבצר בקצה העיר וזיתים",
    "place": "ירושלים",
    "summary": "סיור אזורי בדרום ירושלים (רדיוס כ־0.87 ק״מ): בית עגנון, ארנונה, תצפית מזרחה ורמת רחל.",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Agnon_House_IMG_7070.JPG?width=400"
  },
  {
    "folder": "tour-meash",
    "group": "region",
    "kind": "intro",
    "title": "מאה שערים ואגפיה: חצרות, הקדשות ומעברים",
    "place": "ירושלים",
    "summary": "סיור אזורי במאה שערים ואגפיה (רדיוס כ־0.29 ק״מ): מאה שערים, בתי אונגרין, בתי נייטין ובתי ורשה.",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Mea_Shearim-Batei_Warsaw.jpg?width=400"
  },
  {
    "folder": "sketch",
    "group": "more",
    "kind": "guide",
    "title": "ירושלים: סיור רישום אורבני",
    "place": "ירושלים",
    "summary": "מסלול רישום בעט דיו עמיד במים וצבעי מים שקופים (רדיוס כ־0.92 ק״מ): טחנת הרוח, מגרש הרוסים, בית טיכו ונחלת שבעה.",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Montefiore_Windmall_(2688960862).jpg?width=400"
  },
  {
    "folder": "tour-arch-1",
    "group": "arch",
    "kind": "intro",
    "title": "אדריכלות חדישה, קיימות וחיבוריות",
    "place": "ירושלים",
    "summary": "סיור אדריכלי בין ון ליר, בית המשפט העליון, הספרייה הלאומית וקריית המוזיאונים (רדיוס כ־1.09 ק״מ).",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Polonsky_Academy_for_Advanced_Studies_building,_Jerusalem.JPG?width=400"
  },
  {
    "folder": "tour-arch-2",
    "group": "arch",
    "kind": "intro",
    "title": "חדש וישן מתמזגים זה בזה",
    "place": "ירושלים",
    "summary": "סיור אדריכלי בממילא, במצודת מגדל דוד ובשער החדש (רדיוס כ־0.2 ק״מ).",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Jerusalem_Mamilla_Mall_P1050629.JPG?width=400"
  },
  {
    "folder": "tour-arch-3",
    "group": "arch",
    "kind": "intro",
    "title": "אדריכלות עתיקה, אימפריאלית ועכשווית",
    "place": "ירושלים",
    "summary": "סיור אדריכלי במגדל דוד, במגרש הרוסים ובקמפוס בצלאל (רדיוס כ־0.52 ק״מ).",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Russian_Compound,_Jerusalem,_Israel_24.jpg?width=400"
  },
  {
    "folder": "museums",
    "url": "museums.html",
    "group": "museums",
    "kind": "guide",
    "title": "מוזיאונים פעילים בירושלים",
    "place": "ירושלים",
    "summary": "13 מוזיאונים מרכזיים עם מפה, כתובות, שעות ומחירים, תערוכות קבע וסינון לפי אזור ותחום.",
    "cover": "https://commons.wikimedia.org/wiki/Special:FilePath/Mus%C3%A9e%20de%20J%C3%A9rusalem%20-%20Isra%C3%ABl%20(7556059626).jpg?width=400"
  }
];
