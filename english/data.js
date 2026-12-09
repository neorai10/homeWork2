/* Grammar content.
   Question types:
     c  = choose: q has one ___ ; o[0] is the correct option (options are shuffled in the game). "—" = no word.
     f  = find the mistake: bad = the wrong word in q (must appear once), fix = the right word ("" = delete it).
     tf = is it correct?: ok = true/false, fix = the corrected sentence when ok is false.
     o  = order the words: a = the answer, alt = other accepted orders.
   he = Hebrew translation (optional), x = Hebrew explanation.
   In Hebrew text *...* marks English words. In lesson examples [...] marks the highlighted part. */
window.GQ_DATA = {
chapters: [
  { name: `יסודות`, levels: [`be`, `ps`, `pp`, `art`], boss: `מבחן: יסודות` },
  { name: `זמנים`, levels: [`past`, `did`, `fut`, `pf`], boss: `מבחן: זמנים` },
  { name: `בניית משפט`, levels: [`wo`, `prep`, `pron`, `qty`], boss: `מבחן: בניית משפט` },
  { name: `מתקדמים`, levels: [`comp`, `mod`, `cond`, `pas`, `ger`, `rel`], boss: `המבחן הגדול` }
],
levels: {

be: {
  name: `am / is / are`, en: `The verb "to be"`,
  desc: `בעברית אומרים "אני שמח". באנגלית חייבים פועל: I am happy.`,
  lesson: {
    title: `am / is / are: "להיות" בהווה`,
    intro: `בעברית אין צורך בפועל "להיות" בהווה ("הוא מורה"). באנגלית אי אפשר בלעדיו: לכל משפט צריך פועל, ולכן מוסיפים *am / is / are*.`,
    rules: [
      `עם *I* תמיד *am*.`,
      `עם *he / she / it*, ועם כל דבר אחד (*Dan, the dog*), באה הצורה *is*.`,
      `עם *you / we / they*, ועם רבים (*my friends*), באה הצורה *are*.`,
      `שלילה: מוסיפים *not* אחרי הפועל: *I am not*, *she isn't*, *they aren't*.`,
      `שאלה: מקדימים את הפועל לפני הנושא: *Is she ready?* *Are you OK?*`
    ],
    ex: [
      [`She [is] a nurse.`, `היא אחות.`],
      [`We [are] at home.`, `אנחנו בבית.`],
      [`[Are] you tired?`, `אתה עייף?`],
      [`It [isn't] cold today.`, `לא קר היום.`]
    ],
    tip: `הטעות הכי נפוצה של דוברי עברית: *She happy*. תמיד לבדוק: יש פועל במשפט? אם אין, כנראה חסר *am / is / are*.`
  },
  qs: [
    { t: `c`, q: `My sister ___ a doctor.`, o: [`is`, `are`, `am`], he: `אחותי רופאה.`, x: `*My sister* היא אחת (= *she*), ולכן *is*.` },
    { t: `c`, q: `I ___ very hungry now.`, o: [`am`, `is`, `are`], he: `אני מאוד רעב עכשיו.`, x: `עם *I* תמיד *am*.` },
    { t: `c`, q: `The children ___ in the garden.`, o: [`are`, `is`, `am`], he: `הילדים בגינה.`, x: `*children* זה רבים (= *they*), ולכן *are*.` },
    { t: `tf`, q: `She happy today.`, ok: false, fix: `She is happy today.`, x: `חסר פועל! בעברית "היא שמחה", אבל באנגלית חייבים *is*: *She is happy*.` },
    { t: `c`, q: `___ you ready for the test?`, o: [`Are`, `Is`, `Am`], he: `אתם מוכנים למבחן?`, x: `שאלה עם *you* נפתחת ב-*Are*.` },
    { t: `f`, q: `My parents is at work.`, bad: `is`, fix: `are`, he: `ההורים שלי בעבודה.`, x: `*My parents* = הם (*they*), ולכן *are*.` },
    { t: `c`, q: `It ___ not my phone.`, o: [`is`, `are`, `am`], he: `זה לא הטלפון שלי.`, x: `*It* הולך עם *is*. בשלילה: *is not* (או *isn't*).` },
    { t: `tf`, q: `We are good friends.`, ok: true, he: `אנחנו חברים טובים.`, x: `*We* הולך עם *are*. המשפט תקין.` },
    { t: `o`, a: `Is your brother at home?`, he: `אחיך בבית?`, x: `בשאלה *is* עובר לתחילת המשפט: *Is* + נושא + המשך.` },
    { t: `c`, q: `Tom and I ___ in the same class.`, o: [`are`, `am`, `is`], he: `תום ואני באותה כיתה.`, x: `*Tom and I* = אנחנו (*we*), ולכן *are*. לא *am*, כי *I* הוא רק חלק מהנושא.` },
    { t: `f`, q: `I is a student.`, bad: `is`, fix: `am`, he: `אני סטודנט.`, x: `עם *I* רק *am*: *I am a student*.` },
    { t: `o`, a: `They are not at school today.`, he: `הם לא בבית הספר היום.`, x: `בשלילה *not* בא מיד אחרי *are*.` }
  ]
},

ps: {
  name: `הווה פשוט`, en: `Present Simple`,
  desc: `הרגלים ועובדות. ה-s של he/she/it, ו-do/does בשאלה ובשלילה.`,
  lesson: {
    title: `Present Simple: הווה פשוט`,
    intro: `משתמשים בו לדברים שקורים באופן קבוע, להרגלים ולעובדות: *I work every day*, *Water boils at 100 degrees*.`,
    rules: [
      `עם *he / she / it* מוסיפים *s* לפועל: *she works*, *he plays*, *it rains*.`,
      `פועל שנגמר ב-*s, sh, ch, x, o* מקבל *es*: *watches, goes, does*. עיצור ואחריו *y* הופך ל-*ies*: *study* ← *studies*.`,
      `שלילה: *don't* או *doesn't*, ואחריו פועל בסיסי: *She doesn't like tea* (לא *doesn't likes*).`,
      `שאלה: *Do* או *Does*, נושא, ופועל בסיסי: *Does he play?* *Do you know?*`,
      `ה-*s* "עוברת" ל-*does*, ולכן הפועל שאחריו חוזר לצורת הבסיס.`
    ],
    ex: [
      [`He [works] in a bank.`, `הוא עובד בבנק.`],
      [`They [don't eat] meat.`, `הם לא אוכלים בשר.`],
      [`[Does] she [speak] English?`, `היא מדברת אנגלית?`],
      [`My dad [watches] the news every night.`, `אבא שלי צופה בחדשות כל ערב.`]
    ],
    tip: `בעברית הפועל משתנה לפי מין ומספר ("עובד, עובדת, עובדים"). באנגלית השינוי היחיד בהווה פשוט הוא ה-*s* של *he / she / it*, ודווקא אותה הכי קל לשכוח.`
  },
  qs: [
    { t: `c`, q: `She ___ to work by bus.`, o: [`goes`, `go`, `going`], he: `היא נוסעת לעבודה באוטובוס.`, x: `*She* היא גוף שלישי יחיד, ו-*go* מקבל *es*: *goes*.` },
    { t: `c`, q: `My friends ___ football every Friday.`, o: [`play`, `plays`, `playing`], he: `החברים שלי משחקים כדורגל כל יום שישי.`, x: `*My friends* זה רבים (*they*), ולכן בלי *s*: *play*.` },
    { t: `f`, q: `He don't like coffee.`, bad: `don't`, fix: `doesn't`, he: `הוא לא אוהב קפה.`, x: `עם *he* השלילה היא *doesn't*, לא *don't*.` },
    { t: `c`, q: `___ your brother live in Haifa?`, o: [`Does`, `Do`, `Is`], he: `אחיך גר בחיפה?`, x: `*your brother* = *he*, ולכן שאלה עם *Does*. (*Is* בא רק עם תואר או עם *ing*.)` },
    { t: `f`, q: `Does she likes pizza?`, bad: `likes`, fix: `like`, he: `היא אוהבת פיצה?`, x: `אחרי *does* הפועל חוזר לבסיס: *Does she like*. ה-*s* כבר נמצאת ב-*does*.` },
    { t: `c`, q: `The baby ___ a lot at night.`, o: [`cries`, `crys`, `cry`], he: `התינוק בוכה הרבה בלילה.`, x: `עיצור ואחריו *y* הופך ל-*ies*: *cry* ← *cries*.` },
    { t: `tf`, q: `My mother teaches English.`, ok: true, he: `אמא שלי מלמדת אנגלית.`, x: `*teach* נגמר ב-*ch*, ולכן *teaches*. תקין!` },
    { t: `c`, q: `I ___ understand this word.`, o: [`don't`, `doesn't`, `not`], he: `אני לא מבין את המילה הזאת.`, x: `עם *I* השלילה היא *don't*. אי אפשר לומר רק *I not understand*.` },
    { t: `o`, a: `Where does your father work?`, he: `איפה אבא שלך עובד?`, x: `מבנה השאלה: מילת שאלה, *does*, נושא, ופועל בסיסי.` },
    { t: `tf`, q: `He not eat meat.`, ok: false, fix: `He doesn't eat meat.`, x: `בהווה פשוט צריך פועל עזר לשלילה: *doesn't* ואחריו פועל בסיסי.` },
    { t: `c`, q: `Water ___ at 100 degrees.`, o: [`boils`, `boil`, `is boil`], he: `מים רותחים ב-100 מעלות.`, x: `עובדה מדעית, ולכן הווה פשוט. *Water* = *it*, ולכן *boils*.` },
    { t: `f`, q: `Dan watch TV every evening.`, bad: `watch`, fix: `watches`, he: `דן צופה בטלוויזיה כל ערב.`, x: `*Dan* = *he*, ו-*watch* נגמר ב-*ch*, ולכן *watches*.` }
  ]
},

pp: {
  name: `הווה מתמשך`, en: `Present Progressive`,
  desc: `מה קורה עכשיו: am/is/are + ing. ומתי לא משתמשים בו.`,
  lesson: {
    title: `Present Progressive: מה קורה עכשיו`,
    intro: `לפעולה שקורית ממש עכשיו, או בתקופה הזאת: *I am reading*, *She is working from home this week*.`,
    rules: [
      `המבנה: *am / is / are* ואחריו פועל עם *ing*.`,
      `מילים שמרמזות עליו: *now, right now, at the moment, Look!, Listen!*`,
      `כתיב: *make* ← *making* (ה-*e* נופלת), *swim* ← *swimming* (העיצור מוכפל), *lie* ← *lying*.`,
      `פעלי מצב לא באים עם *ing*: *know, like, love, want, need, understand, believe*. אומרים *I know*, לא *I am knowing*.`,
      `הווה פשוט = הרגל (*every day*). הווה מתמשך = עכשיו (*now*).`
    ],
    ex: [
      [`Shh! The baby [is sleeping].`, `שקט! התינוק ישן.`],
      [`They [are playing] outside now.`, `הם משחקים בחוץ עכשיו.`],
      [`I [am not watching] TV.`, `אני לא צופה בטלוויזיה (עכשיו).`],
      [`I [want] a coffee.`, `אני רוצה קפה. (לא: I am wanting)`]
    ],
    tip: `בעברית יש רק הווה אחד ("אני קורא"). באנגלית צריך להחליט: זה הרגל (*I read*) או משהו שקורה עכשיו (*I am reading*)?`
  },
  qs: [
    { t: `c`, q: `Look! It ___.`, o: [`is raining`, `rains`, `raining`], he: `תראה! יורד גשם.`, x: `*Look!* = עכשיו, ולכן הווה מתמשך: *is raining*. אי אפשר בלי *is*.` },
    { t: `c`, q: `I ___ dinner right now. Can I call you back?`, o: [`am cooking`, `cook`, `cooking`], he: `אני מבשל ארוחת ערב עכשיו. אפשר לחזור אליך?`, x: `*right now*, ולכן *am cooking*.` },
    { t: `c`, q: `She usually ___ to work, but today she is driving.`, o: [`walks`, `is walking`, `walk`], he: `בדרך כלל היא הולכת לעבודה ברגל, אבל היום היא נוהגת.`, x: `*usually* = הרגל, ולכן הווה פשוט: *walks*. החלק של *today* כבר במתמשך.` },
    { t: `tf`, q: `I am knowing the answer.`, ok: false, fix: `I know the answer.`, x: `*know* הוא פועל מצב, ולא בא עם *ing*. אומרים *I know*.` },
    { t: `f`, q: `They is playing in the park.`, bad: `is`, fix: `are`, he: `הם משחקים בפארק.`, x: `*They* הולך עם *are*: *They are playing*.` },
    { t: `c`, q: `What ___ you doing?`, o: [`are`, `do`, `is`], he: `מה אתה עושה (עכשיו)?`, x: `שאלה בהווה מתמשך: *are*, נושא, ופועל עם *ing*.` },
    { t: `c`, q: `Tom is ___ in the sea.`, o: [`swimming`, `swiming`, `swim`], he: `תום שוחה בים.`, x: `*swim* נגמר בעיצור-תנועה-עיצור, ולכן מכפילים: *swimming*.` },
    { t: `tf`, q: `Listen! Someone is knocking on the door.`, ok: true, he: `תקשיב! מישהו דופק בדלת.`, x: `*Listen!* = קורה עכשיו, ולכן *is knocking*. תקין.` },
    { t: `o`, a: `Why are you laughing?`, he: `למה אתה צוחק?`, x: `מילת שאלה, *are*, נושא, ופועל עם *ing*.` },
    { t: `c`, q: `I ___ what you mean.`, o: [`understand`, `am understanding`, `understanding`], he: `אני מבין למה אתה מתכוון.`, x: `*understand* הוא פועל מצב, ולכן הווה פשוט: *I understand*.` },
    { t: `f`, q: `She is write an email now.`, bad: `write`, fix: `writing`, he: `היא כותבת מייל עכשיו.`, x: `אחרי *is* צריך פועל עם *ing*: *is writing* (ה-*e* נופלת).` },
    { t: `c`, q: `We ___ for the bus at the moment.`, o: [`are waiting`, `wait`, `waits`], he: `אנחנו מחכים לאוטובוס כרגע.`, x: `*at the moment*, ולכן הווה מתמשך: *are waiting*.` }
  ]
},

art: {
  name: `a / an / the`, en: `Articles`,
  desc: `מתי a, מתי an, מתי the, ומתי בלי כלום.`,
  lesson: {
    title: `a / an / the: יידוע וסתמי`,
    intro: `בעברית יש רק ה' הידיעה. באנגלית יש גם מילה למשהו לא מיודע: *a / an* (בערך "אחד, כלשהו").`,
    rules: [
      `*a / an*: לדבר אחד, לא מסוים, שמוזכר בפעם הראשונה: *I saw a dog*.`,
      `*an* בא לפני צליל של תנועה: *an apple, an hour* (ה-*h* לא נשמעת). *a* בא לפני צליל של עיצור: *a car, a university* (נשמע "יוּ").`,
      `*the*: לדבר מסוים שכבר ידוע: *The dog was big*. וגם לדברים שיש רק אחד מהם: *the sun, the moon*.`,
      `בלי מילית: ברבים או בדברים שלא סופרים, כשמדברים באופן כללי: *Dogs are friendly*, *I like music*.`,
      `מקצוע תמיד עם *a / an*: *She is a doctor* (בעברית פשוט "היא רופאה").`
    ],
    ex: [
      [`I have [a] brother and [a] sister.`, `יש לי אח ואחות.`],
      [`She is [an] engineer.`, `היא מהנדסת.`],
      [`Close [the] door, please.`, `סגור את הדלת, בבקשה.`],
      [`I love chocolate.`, `אני אוהב שוקולד (באופן כללי, בלי the).`]
    ],
    tip: `דוברי עברית נוטים לשכוח את *a*: *He is teacher*. לפני שם עצם ביחיד, שאפשר לספור, חייבת לבוא מילית (או מילה כמו *my, his*).`
  },
  qs: [
    { t: `c`, q: `My uncle is ___ pilot.`, o: [`a`, `an`, `the`], he: `הדוד שלי טייס.`, x: `מקצוע, ולכן *a*. *pilot* מתחיל בצליל עיצור.` },
    { t: `c`, q: `I ate ___ orange for breakfast.`, o: [`an`, `a`, `—`], he: `אכלתי תפוז לארוחת בוקר.`, x: `*orange* מתחיל בצליל תנועה, ולכן *an*.` },
    { t: `c`, q: `We waited for ___ hour.`, o: [`an`, `a`, `—`], he: `חיכינו שעה.`, x: `ב-*hour* ה-*h* לא נשמעת, והצליל הראשון הוא תנועה, ולכן *an hour*.` },
    { t: `c`, q: `It is ___ useful book.`, o: [`a`, `an`, `—`], he: `זה ספר שימושי.`, x: `*useful* מתחיל בצליל "יוּ" (עיצור), ולכן *a useful*, למרות שהאות הראשונה היא *u*.` },
    { t: `f`, q: `Look at a moon! It's so bright.`, bad: `a`, fix: `the`, he: `תראה את הירח! הוא כל כך בהיר.`, x: `יש רק ירח אחד, ולכן *the moon*.` },
    { t: `tf`, q: `She is engineer.`, ok: false, fix: `She is an engineer.`, x: `מקצוע ביחיד צריך מילית: *an engineer* (*an*, כי *engineer* מתחיל בתנועה).` },
    { t: `c`, q: `I have a dog and a cat. ___ dog is black.`, o: [`The`, `A`, `An`], he: `יש לי כלב וחתול. הכלב שחור.`, x: `בפעם השנייה הכלב כבר ידוע, ולכן *The dog*.` },
    { t: `c`, q: `I don't like ___ coffee.`, o: [`—`, `a`, `an`], he: `אני לא אוהב קפה.`, x: `מדברים על קפה באופן כללי (דבר שלא סופרים), ולכן בלי מילית.` },
    { t: `tf`, q: `An umbrella is useful when it rains.`, ok: true, he: `מטרייה שימושית כשיורד גשם.`, x: `*umbrella* מתחיל בצליל תנועה, ולכן *an*. תקין.` },
    { t: `f`, q: `He bought an new car.`, bad: `an`, fix: `a`, he: `הוא קנה מכונית חדשה.`, x: `מסתכלים על המילה שבאה מיד אחרי: *new* מתחיל בעיצור, ולכן *a new car*.` },
    { t: `c`, q: `___ sun is very hot today.`, o: [`The`, `A`, `—`], he: `השמש חמה מאוד היום.`, x: `יש רק שמש אחת, ולכן *The sun*.` },
    { t: `o`, a: `She is an honest person.`, he: `היא אדם ישר.`, x: `ב-*honest* ה-*h* שקטה, ולכן *an honest*.` }
  ]
},

past: {
  name: `עבר פשוט`, en: `Past Simple`,
  desc: `ed לפעלים רגילים, צורות מיוחדות לחריגים, ו-was/were.`,
  lesson: {
    title: `Past Simple: עבר פשוט`,
    intro: `לפעולה שהתחילה והסתיימה בעבר. מילים שמרמזות עליו: *yesterday, last week, in 2010, ago*.`,
    rules: [
      `פועל רגיל: מוסיפים *ed*: *work* ← *worked*, *live* ← *lived*, *stop* ← *stopped*, *study* ← *studied*.`,
      `פעלים חריגים צריך לזכור: *go* ← *went*, *see* ← *saw*, *buy* ← *bought*, *eat* ← *ate*, *have* ← *had*, *take* ← *took*, *come* ← *came*.`,
      `בעבר אין *s* של גוף שלישי: *She went*, *He worked*. אותה צורה לכולם.`,
      `"להיות" בעבר: *I / he / she / it* הולכים עם *was*. *you / we / they* הולכים עם *were*.`
    ],
    ex: [
      [`We [visited] my grandma yesterday.`, `ביקרנו את סבתא שלי אתמול.`],
      [`She [bought] a new phone last week.`, `היא קנתה טלפון חדש בשבוע שעבר.`],
      [`I [was] tired, but they [were] full of energy.`, `אני הייתי עייף, אבל הם היו מלאי אנרגיה.`],
      [`He [stopped] the car.`, `הוא עצר את המכונית.`]
    ],
    tip: `שימו לב ל-*ago*: באנגלית הוא בא אחרי משך הזמן: *two days ago* ("לפני יומיים"), ולא *ago two days*.`
  },
  qs: [
    { t: `c`, q: `Yesterday I ___ to the beach.`, o: [`went`, `go`, `goed`], he: `אתמול הלכתי לים.`, x: `*go* הוא פועל חריג: בעבר *went*.` },
    { t: `c`, q: `She ___ in London for five years. Now she lives in Israel.`, o: [`lived`, `lives`, `live`], he: `היא גרה בלונדון חמש שנים. עכשיו היא גרה בישראל.`, x: `זה נגמר (עכשיו היא בישראל), ולכן עבר: *lived*.` },
    { t: `c`, q: `We ___ at the party last night.`, o: [`were`, `was`, `are`], he: `היינו במסיבה אתמול בלילה.`, x: `*We* בעבר הולך עם *were*.` },
    { t: `f`, q: `I buyed a new bike.`, bad: `buyed`, fix: `bought`, he: `קניתי אופניים חדשים.`, x: `*buy* הוא פועל חריג: בעבר *bought*.` },
    { t: `c`, q: `He ___ the bus because he was late.`, o: [`missed`, `miss`, `misses`], he: `הוא פספס את האוטובוס כי הוא איחר.`, x: `*was late* מראה שזה קרה בעבר, ולכן *missed*.` },
    { t: `tf`, q: `They was very happy.`, ok: false, fix: `They were very happy.`, x: `*They* הולך עם *were*. *was* בא רק עם *I / he / she / it*.` },
    { t: `c`, q: `I ___ him two days ago.`, o: [`saw`, `see`, `seen`], he: `ראיתי אותו לפני יומיים.`, x: `*ago* מסמן עבר פשוט. *see* חריג, ולכן *saw*. (*seen* היא הצורה השלישית, וצריך *have* לפניה.)` },
    { t: `f`, q: `The train stoped at the station.`, bad: `stoped`, fix: `stopped`, he: `הרכבת עצרה בתחנה.`, x: `*stop* נגמר בעיצור-תנועה-עיצור, ולכן מכפילים את ה-*p*: *stopped*.` },
    { t: `c`, q: `My grandfather ___ in 2015.`, o: [`died`, `dead`, `dies`], he: `סבא שלי נפטר ב-2015.`, x: `*died* הוא פועל ("מת"). *dead* הוא תואר ("מת", במצב). כאן צריך פועל בעבר.` },
    { t: `o`, a: `I had a strange dream last night.`, alt: [`Last night I had a strange dream.`], he: `היה לי חלום מוזר אתמול בלילה.`, x: `*have* ← *had*. ביטוי הזמן (*last night*) בא בדרך כלל בסוף, או בהתחלה.` },
    { t: `c`, q: `She ___ English at university.`, o: [`studied`, `studyed`, `studys`], he: `היא למדה אנגלית באוניברסיטה.`, x: `עיצור ואחריו *y* הופך ל-*ied*: *study* ← *studied*.` },
    { t: `tf`, q: `It was cold, so we stayed at home.`, ok: true, he: `היה קר, אז נשארנו בבית.`, x: `*It* הולך עם *was*. *stay* ← *stayed* (תנועה ואחריה *y*: מוסיפים רק *ed*). תקין.` }
  ]
},

did: {
  name: `did / didn't`, en: `Past: questions & negatives`,
  desc: `Did you go? I didn't go. אחרי did הפועל חוזר לבסיס.`,
  lesson: {
    title: `did / didn't: שאלות ושלילה בעבר`,
    intro: `בעבר פשוט, שאלה ושלילה נבנות עם פועל העזר *did*, לכל הגופים.`,
    rules: [
      `שלילה: *didn't* ואחריו פועל בסיסי: *I didn't go*, *She didn't call*.`,
      `שאלה: *Did*, נושא, ופועל בסיסי: *Did you see it?*`,
      `הכלל החשוב: הזמן "עובר" ל-*did*, ולכן הפועל הראשי חוזר לבסיס: *Did she go?* ולא *Did she went?*`,
      `עם *was / were* לא משתמשים ב-*did*: *Were you there?*, *It wasn't easy*.`,
      `תשובות קצרות: *Yes, I did.* / *No, she didn't.*`
    ],
    ex: [
      [`[Did] you [finish] your homework?`, `סיימת את שיעורי הבית?`],
      [`He [didn't come] to class.`, `הוא לא הגיע לשיעור.`],
      [`Where [did] they [go] on holiday?`, `לאן הם נסעו בחופשה?`],
      [`[Was] the movie good?`, `הסרט היה טוב?`]
    ],
    tip: `בדיוק כמו *does* בהווה: ברגע שיש *did* במשפט, הפועל שאחריו בצורת בסיס.`
  },
  qs: [
    { t: `c`, q: `___ you sleep well last night?`, o: [`Did`, `Do`, `Were`], he: `ישנת טוב אתמול בלילה?`, x: `*last night* = עבר. שאלה עם פועל רגיל (*sleep*) נפתחת ב-*Did*.` },
    { t: `c`, q: `She didn't ___ the answer.`, o: [`know`, `knew`, `knows`], he: `היא לא ידעה את התשובה.`, x: `אחרי *didn't* בא פועל בסיסי: *know*.` },
    { t: `f`, q: `Did you went to the party?`, bad: `went`, fix: `go`, he: `הלכת למסיבה?`, x: `*Did* כבר מסמן עבר, ולכן *Did you go?*` },
    { t: `c`, q: `What time ___ you get home last night?`, o: [`did`, `were`, `do`], he: `באיזו שעה הגעת הביתה אתמול בלילה?`, x: `מילת שאלה, *did*, נושא, ופועל בסיסי (*get*).` },
    { t: `tf`, q: `I didn't saw the film.`, ok: false, fix: `I didn't see the film.`, x: `אחרי *didn't* בא פועל בסיסי: *see*.` },
    { t: `c`, q: `___ you at home yesterday?`, o: [`Were`, `Did`, `Was`], he: `היית בבית אתמול?`, x: `אין פועל אחר במשפט, רק "להיות", ולכן *Were you*. עם *you* תמיד *were*.` },
    { t: `c`, q: `He ___ call me back.`, o: [`didn't`, `wasn't`, `don't`], he: `הוא לא חזר אליי (בטלפון).`, x: `פועל רגיל (*call*) בשלילה בעבר: *didn't call*. *wasn't* בא עם תואר או עם *ing*.` },
    { t: `o`, a: `Did your sister pass the exam?`, he: `אחותך עברה את המבחן?`, x: `*Did*, נושא (*your sister*), ופועל בסיסי (*pass*).` },
    { t: `f`, q: `We didn't went to school on Monday.`, bad: `went`, fix: `go`, he: `לא הלכנו לבית הספר ביום שני.`, x: `אחרי *didn't* בא פועל בסיסי: *didn't go*.` },
    { t: `c`, q: `The test ___ easy.`, o: [`wasn't`, `didn't`, `weren't`], he: `המבחן לא היה קל.`, x: `"לא היה" ואחריו תואר (*easy*), ולכן *wasn't*. *test* ביחיד, ולכן לא *weren't*.` },
    { t: `tf`, q: `Did she call you yesterday?`, ok: true, he: `היא התקשרה אליך אתמול?`, x: `*Did*, *she*, ו-*call* בצורת בסיס. תקין!` },
    { t: `c`, q: `A: Did you like the movie? B: Yes, I ___.`, o: [`did`, `liked`, `was`], he: `אהבת את הסרט? כן.`, x: `תשובה קצרה חוזרת על פועל העזר: *Yes, I did*.` }
  ]
},

fut: {
  name: `עתיד`, en: `will / going to`,
  desc: `החלטה ברגע או תוכנית מראש? will מול going to.`,
  lesson: {
    title: `Future: will או going to?`,
    intro: `לשתי הצורות יש משמעות של עתיד, אבל יש ביניהן הבדל.`,
    rules: [
      `*will* ואחריו פועל בסיסי: החלטה ברגע הדיבור, הבטחה, הצעה או ניחוש: *I'll help you!*, *I think it will rain*.`,
      `*am / is / are going to* ואחריו פועל בסיסי: תוכנית שכבר הוחלטה, או משהו שרואים שעומד לקרות: *I'm going to visit Paris in May*.`,
      `אחרי *will* אין *to* ואין *s*: *She will come* (לא *will comes*, לא *will to come*).`,
      `שלילה: *won't* (= *will not*), *I'm not going to*.`,
      `אחרי *when* ו-*if* מדברים על העתיד בהווה: *When I get home, I'll call you* (לא *when I will get*).`
    ],
    ex: [
      [`The phone is ringing. [I'll get] it!`, `הטלפון מצלצל. אני אענה!`],
      [`We [are going to buy] a new car next month.`, `אנחנו הולכים לקנות מכונית חדשה בחודש הבא.`],
      [`Don't worry, I [won't tell] anyone.`, `אל תדאג, לא אספר לאף אחד.`],
      [`When she [arrives], we [will start].`, `כשהיא תגיע, נתחיל.`]
    ],
    tip: `"כשאגיע" בעברית זה עתיד, אבל באנגלית אחרי *when* באה צורת הווה: *when I arrive*.`
  },
  qs: [
    { t: `c`, q: `I'm tired. I think I ___ go to bed early.`, o: [`will`, `am going`, `going to`], he: `אני עייף. אני חושב שאלך לישון מוקדם.`, x: `*I think* והחלטה ברגע הדיבור, ולכן *will*. (*am going* בלי *to* לא תקין.)` },
    { t: `c`, q: `We ___ visit my aunt next Saturday. We planned it last week.`, o: [`are going to`, `will to`, `going`], he: `אנחנו הולכים לבקר את הדודה שלי בשבת הבאה. תכננו את זה בשבוע שעבר.`, x: `תוכנית מראש, ולכן *are going to*.` },
    { t: `f`, q: `She will comes tomorrow.`, bad: `comes`, fix: `come`, he: `היא תבוא מחר.`, x: `אחרי *will* בא פועל בסיסי, בלי *s*: *will come*.` },
    { t: `c`, q: `Look at that man! He ___ fall!`, o: [`is going to`, `will to`, `going to`], he: `תראה את האיש הזה! הוא עומד ליפול!`, x: `רואים עכשיו סימן שזה עומד לקרות, ולכן *is going to*.` },
    { t: `tf`, q: `I will to call you later.`, ok: false, fix: `I will call you later.`, x: `אחרי *will* אין *to*.` },
    { t: `c`, q: `It's hot in here. OK, I ___ open the window.`, o: [`will`, `going to`, `am`], he: `חם פה. בסדר, אני אפתח את החלון.`, x: `החלטה ספונטנית ברגע הדיבור, ולכן *will*.` },
    { t: `c`, q: `When I ___ home, I will call you.`, o: [`get`, `will get`, `got`], he: `כשאגיע הביתה, אתקשר אליך.`, x: `אחרי *when* (על העתיד) בא הווה פשוט: *When I get*.` },
    { t: `tf`, q: `If it will rain, we will stay at home.`, ok: false, fix: `If it rains, we will stay at home.`, x: `אחרי *if* לא שמים *will*: *If it rains*.` },
    { t: `c`, q: `Don't worry. I ___ forget.`, o: [`won't`, `don't will`, `not will`], he: `אל תדאג. לא אשכח.`, x: `השלילה של *will* היא *won't* (= *will not*).` },
    { t: `o`, a: `Are you going to watch the game tonight?`, he: `אתה הולך לצפות במשחק הערב?`, x: `שאלה: *Are*, נושא, *going to*, ופועל.` },
    { t: `tf`, q: `She is going to start a new job in May.`, ok: true, he: `היא הולכת להתחיל עבודה חדשה במאי.`, x: `תוכנית שכבר נקבעה: *is going to start*. תקין.` },
    { t: `c`, q: `Maybe people ___ live on Mars one day.`, o: [`will`, `are going`, `will to`], he: `אולי אנשים יגורו על מאדים יום אחד.`, x: `ניחוש על העתיד הרחוק, ולכן *will*.` }
  ]
},

pf: {
  name: `הווה מושלם`, en: `Present Perfect`,
  desc: `have/has + V3: ניסיון, עד עכשיו, for/since, ולמה לא עם yesterday.`,
  lesson: {
    title: `Present Perfect: have / has + V3`,
    intro: `זמן שאין לו מקבילה בעברית. הוא מחבר בין העבר להווה: משהו שקרה בעבר וחשוב עכשיו, או משהו שנמשך עד עכשיו.`,
    rules: [
      `המבנה: *have / has* ואחריו הצורה השלישית (*V3*): *I have seen*, *She has finished*. *has* רק עם *he / she / it*.`,
      `ניסיון בחיים, בלי זמן מדויק: *Have you ever been to Eilat?* *I have never eaten sushi.*`,
      `משהו שנמשך עד עכשיו: *for* ואחריו משך זמן (*for two years*), *since* ואחריו נקודת התחלה (*since 2020*, *since Monday*).`,
      `*already / yet / just*: *I have already eaten*, *Has he called yet?*, *She has just left*.`,
      `עם זמן מוגדר בעבר (*yesterday, last year, ago*) רק עבר פשוט: *I saw him yesterday* (לא *I have seen him yesterday*).`
    ],
    ex: [
      [`I [have lived] here [for] ten years.`, `אני גר כאן עשר שנים (ועדיין).`],
      [`She [has worked] here [since] 2019.`, `היא עובדת כאן מאז 2019.`],
      [`[Have] you ever [been] to London?`, `היית פעם בלונדון?`],
      [`We [haven't finished] yet.`, `עוד לא סיימנו.`]
    ],
    tip: `"אני גר פה 10 שנים" בעברית זה הווה. באנגלית: *I have lived here for 10 years*. אם משהו התחיל בעבר ונמשך עד עכשיו, זה *Present Perfect*.`
  },
  qs: [
    { t: `c`, q: `I ___ three cups of coffee so far today.`, o: [`have had`, `had`, `have has`], he: `שתיתי כבר שלוש כוסות קפה היום.`, x: `*so far today* = עד עכשיו, ולכן *have had*.` },
    { t: `c`, q: `She has lived in Haifa ___ 2018.`, o: [`since`, `for`, `from`], he: `היא גרה בחיפה מאז 2018.`, x: `*2018* היא נקודת התחלה, ולכן *since*.` },
    { t: `c`, q: `We have known each other ___ ten years.`, o: [`for`, `since`, `from`], he: `אנחנו מכירים כבר עשר שנים.`, x: `*ten years* זה משך זמן, ולכן *for*.` },
    { t: `f`, q: `I have saw that film.`, bad: `saw`, fix: `seen`, he: `ראיתי את הסרט הזה.`, x: `אחרי *have* באה הצורה השלישית: *seen* (*see, saw, seen*).` },
    { t: `tf`, q: `I have visited my grandma yesterday.`, ok: false, fix: `I visited my grandma yesterday.`, x: `עם *yesterday* (זמן מוגדר בעבר) רק עבר פשוט.` },
    { t: `c`, q: `___ you ever eaten sushi?`, o: [`Have`, `Did`, `Has`], he: `אכלת פעם סושי?`, x: `*ever* ו-*eaten* (צורה שלישית), ולכן *Have you ever...?*` },
    { t: `c`, q: `He ___ finished his homework yet.`, o: [`hasn't`, `haven't`, `didn't`], he: `הוא עוד לא סיים את שיעורי הבית.`, x: `*He* הולך עם *has*, ו-*yet* בשלילה: *hasn't finished*.` },
    { t: `o`, a: `I have never been to Paris.`, he: `אף פעם לא הייתי בפריז.`, x: `*never* בא בין *have* לבין הצורה השלישית.` },
    { t: `c`, q: `They ___ to Eilat last summer.`, o: [`went`, `have gone`, `have been`], he: `הם נסעו לאילת בקיץ שעבר.`, x: `*last summer* הוא זמן מוגדר בעבר, ולכן עבר פשוט: *went*.` },
    { t: `f`, q: `She have just left.`, bad: `have`, fix: `has`, he: `היא בדיוק יצאה.`, x: `*She* הולך עם *has*: *She has just left*.` },
    { t: `tf`, q: `I have worked here since three years.`, ok: false, fix: `I have worked here for three years.`, x: `*three years* זה משך זמן, ולכן *for*. *since* בא עם נקודת התחלה.` },
    { t: `c`, q: `Oh no! I ___ my keys. I can't find them anywhere.`, o: [`have lost`, `lose`, `have lose`], he: `אוי לא! איבדתי את המפתחות. אני לא מוצא אותם בשום מקום.`, x: `קרה בעבר, והתוצאה חשובה עכשיו (אין מפתחות), ולכן *have lost*.` }
  ]
},

wo: {
  name: `סדר מילים`, en: `Word Order`,
  desc: `התואר לפני השם, always לפני הפועל, ומקום לפני זמן.`,
  lesson: {
    title: `Word Order: סדר המילים במשפט`,
    intro: `באנגלית סדר המילים קבוע יותר מאשר בעברית, ובחלק מהמקרים הוא הפוך.`,
    rules: [
      `שם תואר בא לפני שם העצם, הפוך מעברית: *a red car* ("מכונית אדומה"), *a big house*.`,
      `הסדר הבסיסי: נושא, פועל, מושא: *I love pizza*. לא מפרידים בין הפועל למושא: *I like music very much* (לא *I like very much music*).`,
      `מילות תדירות (*always, usually, often, never*) באות לפני הפועל הראשי: *I always drink tea*. אבל אחרי *be*: *She is always late*.`,
      `מקום לפני זמן: *I went to the park yesterday*.`,
      `בשאלה: מילת שאלה, פועל עזר, נושא, פועל: *Where do you live?*`
    ],
    ex: [
      [`She has [a beautiful voice].`, `יש לה קול יפה.`],
      [`He [never eats] breakfast.`, `הוא אף פעם לא אוכל ארוחת בוקר.`],
      [`They [are usually] happy.`, `הם בדרך כלל שמחים.`],
      [`We met [at the cafe] [on Sunday].`, `נפגשנו בבית הקפה ביום ראשון.`]
    ],
    tip: `"דירה גדולה" באנגלית: *a big apartment*. תמיד קודם התיאור, ורק אחריו הדבר עצמו.`
  },
  qs: [
    { t: `o`, a: `She bought a new red dress.`, he: `היא קנתה שמלה אדומה חדשה.`, x: `שמות התואר באים לפני שם העצם. וגם ביניהם יש סדר: "חדש" לפני הצבע: *new red dress*.` },
    { t: `c`, q: `I ___ coffee in the morning.`, o: [`always drink`, `drink always`, `always am drink`], he: `אני תמיד שותה קפה בבוקר.`, x: `*always* בא לפני הפועל הראשי: *always drink*.` },
    { t: `c`, q: `He ___ late for work.`, o: [`is never`, `never is`, `never`], he: `הוא אף פעם לא מאחר לעבודה.`, x: `עם *be* מילת התדירות באה אחריו: *is never late*.` },
    { t: `tf`, q: `I like very much chocolate.`, ok: false, fix: `I like chocolate very much.`, x: `לא מפרידים בין הפועל למושא שלו. *very much* בא בסוף.` },
    { t: `o`, a: `Do you live in a big house?`, he: `אתה גר בבית גדול?`, x: `שאלה: *Do*, נושא, פועל. והתואר *big* לפני *house*.` },
    { t: `c`, q: `We have ___.`, o: [`a small garden`, `a garden small`, `garden a small`], he: `יש לנו גינה קטנה.`, x: `מילית, תואר ואז שם העצם: *a small garden*.` },
    { t: `o`, a: `They usually play tennis on Sundays.`, alt: [`On Sundays they usually play tennis.`, `Usually they play tennis on Sundays.`], he: `הם בדרך כלל משחקים טניס בימי ראשון.`, x: `*usually* לפני הפועל *play*. ביטוי הזמן בסוף (או בהתחלה).` },
    { t: `tf`, q: `I went to the cinema yesterday.`, ok: true, he: `הלכתי לקולנוע אתמול.`, x: `קודם המקום (*to the cinema*) ואחריו הזמן (*yesterday*). תקין!` },
    { t: `c`, q: `Where ___?`, o: [`do you work`, `you work`, `you do work`], he: `איפה אתה עובד?`, x: `מילת שאלה, *do*, נושא, ואז הפועל.` },
    { t: `tf`, q: `She speaks very well English.`, ok: false, fix: `She speaks English very well.`, x: `*English* (המושא) צמוד לפועל. *very well* בא בסוף.` },
    { t: `o`, a: `My sister is often tired after work.`, he: `אחותי עייפה לעתים קרובות אחרי העבודה.`, x: `*often* בא אחרי *is* (הפועל *be*).` },
    { t: `c`, q: `I met ___ today.`, o: [`an interesting man`, `a man interesting`, `man an interesting`], he: `פגשתי היום איש מעניין.`, x: `מילית, תואר ושם עצם. ושימו לב: *an*, בגלל *interesting*.` }
  ]
},

prep: {
  name: `in / on / at`, en: `Prepositions`,
  desc: `מתי in, מתי on ומתי at, בזמן ובמקום.`,
  lesson: {
    title: `in / on / at: מילות יחס של זמן ומקום`,
    intro: `בעברית אומרים "ב" כמעט על הכל ("ביום ראשון", "בשמונה", "ביולי"). באנגלית יש שלוש אפשרויות, לפי כמה "גדול" הזמן או המקום.`,
    rules: [
      `*at* בא עם שעה ונקודת זמן: *at 8:00*, *at noon*, *at night*.`,
      `*on* בא עם יום ותאריך: *on Monday*, *on May 5th*, *on my birthday*.`,
      `*in* בא עם תקופה ארוכה: חודש, שנה, עונה, חלק מהיום: *in July*, *in 2025*, *in the summer*, *in the morning*.`,
      `מקום: *in* = בתוך (*in the box*, *in Tel Aviv*). *on* = על משטח (*on the table*, *on the wall*). *at* = בנקודה (*at the door*, *at the bus stop*, *at school*, *at home*).`,
      `שימו לב: *in the morning*, אבל *at night*.`
    ],
    ex: [
      [`The meeting is [at] 10 o'clock [on] Sunday.`, `הפגישה בעשר ביום ראשון.`],
      [`I was born [in] 1998.`, `נולדתי ב-1998.`],
      [`The keys are [on] the table.`, `המפתחות על השולחן.`],
      [`She is [at] work.`, `היא בעבודה.`]
    ],
    tip: `טריק לזכירה, משולש הפוך: *in* למעלה (הכי רחב: שנים, חודשים), *on* באמצע (ימים), *at* בחוד (הכי מדויק: שעות).`
  },
  qs: [
    { t: `c`, q: `The movie starts ___ 9 o'clock.`, o: [`at`, `on`, `in`], he: `הסרט מתחיל בתשע.`, x: `שעה מדויקת, ולכן *at*.` },
    { t: `c`, q: `My birthday is ___ March.`, o: [`in`, `on`, `at`], he: `יום ההולדת שלי במרץ.`, x: `חודש, ולכן *in*.` },
    { t: `c`, q: `See you ___ Monday!`, o: [`on`, `in`, `at`], he: `נתראה ביום שני!`, x: `יום בשבוע, ולכן *on*.` },
    { t: `f`, q: `I usually read in night.`, bad: `in`, fix: `at`, he: `אני בדרך כלל קורא בלילה.`, x: `יוצא דופן שכדאי לזכור: *in the morning*, אבל *at night*.` },
    { t: `c`, q: `There is a picture ___ the wall.`, o: [`on`, `in`, `at`], he: `יש תמונה על הקיר.`, x: `על משטח (הקיר), ולכן *on*.` },
    { t: `c`, q: `She lives ___ Jerusalem.`, o: [`in`, `on`, `at`], he: `היא גרה בירושלים.`, x: `עיר, ולכן *in*.` },
    { t: `tf`, q: `We go skiing on the winter.`, ok: false, fix: `We go skiing in the winter.`, x: `עונה, ולכן *in*: *in the winter*.` },
    { t: `c`, q: `I'll wait for you ___ the bus stop.`, o: [`at`, `in`, `on`], he: `אחכה לך בתחנת האוטובוס.`, x: `נקודה מסוימת, ולכן *at the bus stop*.` },
    { t: `f`, q: `The cat is sleeping at the box.`, bad: `at`, fix: `in`, he: `החתול ישן בקופסה.`, x: `בתוך משהו, ולכן *in the box*.` },
    { t: `c`, q: `He was born ___ 12 April 1990.`, o: [`on`, `in`, `at`], he: `הוא נולד ב-12 באפריל 1990.`, x: `תאריך מלא (יום מסוים), ולכן *on*, גם כשיש בו שנה.` },
    { t: `tf`, q: `My mother is at home now.`, ok: true, he: `אמא שלי בבית עכשיו.`, x: `*at home* הוא ביטוי קבוע. תקין!` },
    { t: `c`, q: `I always drink coffee ___ the morning.`, o: [`in`, `on`, `at`], he: `אני תמיד שותה קפה בבוקר.`, x: `חלק מהיום, ולכן *in the morning*.` }
  ]
},

pron: {
  name: `כינויים ושייכות`, en: `Pronouns & Possessives`,
  desc: `me/my/mine, his/her, its/it's, their/there/they're.`,
  lesson: {
    title: `Pronouns: כינויי גוף ושייכות`,
    intro: `בעברית "שלו" ו"שלה" תלויים בבעלים, וגם באנגלית: *his* = של זכר, *her* = של נקבה, לא משנה מה החפץ.`,
    rules: [
      `נושא (מי שעושה): *I, you, he, she, it, we, they*.`,
      `מושא (אחרי פועל או מילת יחס): *me, you, him, her, it, us, them*: *Call me*, *with them*.`,
      `שייכות לפני שם עצם: *my, your, his, her, its, our, their*: *my car*. לבד, בלי שם עצם: *mine, yours, his, hers, ours, theirs*: *It's mine*.`,
      `מילים שנשמעות דומה: *its* = שלו (של חפץ או חיה), *it's* = *it is*. *their* = שלהם, *there* = שם, *they're* = *they are*. *your* = שלך, *you're* = *you are*.`
    ],
    ex: [
      [`Dana called [her] brother.`, `דנה התקשרה לאח שלה.`],
      [`Can you help [me]?`, `אתה יכול לעזור לי?`],
      [`This bag is [hers], not [mine].`, `התיק הזה שלה, לא שלי.`],
      [`The dog wagged [its] tail.`, `הכלב כשכש בזנב.`]
    ],
    tip: `"אני ודני" כנושא: *Danny and I*. "לדני ולי": *to Danny and me*. בדיקה פשוטה: מורידים את דני ובודקים אם נשמע נכון: *I went*, *to me*.`
  },
  qs: [
    { t: `c`, q: `This is Tom and ___ sister, Maya.`, o: [`his`, `her`, `he`], he: `זה תום ואחותו, מאיה.`, x: `השייכות היא של תום (זכר), ולכן *his*, גם אם האחות נקבה.` },
    { t: `c`, q: `I saw Sarah and talked to ___.`, o: [`her`, `she`, `hers`], he: `ראיתי את שרה ודיברתי איתה.`, x: `אחרי מילת יחס (*to*) באה צורת מושא: *her*.` },
    { t: `f`, q: `Their going to the beach tomorrow.`, bad: `Their`, fix: `They're`, he: `הם הולכים לים מחר.`, x: `*They're* = *They are*. *Their* פירושו "שלהם".` },
    { t: `c`, q: `The company changed ___ logo.`, o: [`its`, `it's`, `his`], he: `החברה שינתה את הלוגו שלה.`, x: `של חפץ או ארגון: *its* (בלי גרש). *it's* = *it is*.` },
    { t: `c`, q: `Is this pen ___?`, o: [`yours`, `your`, `you're`], he: `העט הזה שלך?`, x: `בסוף המשפט, בלי שם עצם אחריו: *yours*.` },
    { t: `tf`, q: `Me and my friend went to the mall.`, ok: false, fix: `My friend and I went to the mall.`, x: `בנושא משתמשים ב-*I*, לא ב-*me*. ובנימוס שמים את עצמך אחרון: *My friend and I*.` },
    { t: `c`, q: `___ late! Hurry up!`, o: [`You're`, `Your`, `You`], he: `אתה מאחר! תזדרז!`, x: `*You're* = *You are*: *You are late*.` },
    { t: `f`, q: `Please give the book to Dan and I.`, bad: `I`, fix: `me`, he: `בבקשה תן את הספר לדן ולי.`, x: `אחרי מילת יחס (*to*) באה צורת מושא: *me*. בדיקה: *give it to me*.` },
    { t: `c`, q: `My parents sold ___ old car.`, o: [`their`, `there`, `they're`], he: `ההורים שלי מכרו את המכונית הישנה שלהם.`, x: `שייכות ("שלהם"), ולכן *their*.` },
    { t: `tf`, q: `The dog is hungry. Give it its food.`, ok: true, he: `הכלב רעב. תן לו את האוכל שלו.`, x: `*it* הוא מושא, ו-*its* = שלו (של הכלב). תקין!` },
    { t: `c`, q: `We invited them, but they didn't invite ___.`, o: [`us`, `we`, `our`], he: `הזמנו אותם, אבל הם לא הזמינו אותנו.`, x: `מושא (אחרי הפועל), ולכן *us*.` },
    { t: `o`, a: `Is that car yours or theirs?`, he: `המכונית ההיא שלך או שלהם?`, x: `*yours* ו-*theirs* עומדים לבד, בלי שם עצם אחריהם.` }
  ]
},

qty: {
  name: `כמויות`, en: `much / many / some / any`,
  desc: `דברים שסופרים ושלא סופרים, much/many, a few/a little, some/any.`,
  lesson: {
    title: `Countable & Uncountable: כמויות`,
    intro: `באנגלית חשוב לדעת אם אפשר לספור משהו (*apple*, *apples*) או לא (*water, money, information*).`,
    rules: [
      `*many* ו-*a few* באים עם דברים שסופרים (ברבים): *many friends*, *a few books*.`,
      `*much* ו-*a little* באים עם דברים שלא סופרים: *much time*, *a little sugar*. (*much* בעיקר בשאלה ובשלילה. במשפט חיובי אומרים *a lot of*.)`,
      `*a lot of* מתאים לשניהם: *a lot of people*, *a lot of water*.`,
      `*some* במשפט חיובי, *any* בשלילה ובשאלה: *I have some money*, *I don't have any money*, *Do you have any questions?* בהצעה ובבקשה דווקא *some*: *Would you like some tea?*`,
      `מילים שלא סופרים באנגלית (למרות שבעברית כן): *information, advice, news, furniture, homework*. אין *an advice* ואין *informations*.`,
      `רבים חריגים: *child* ← *children*, *person* ← *people*, *man* ← *men*, *woman* ← *women*, *foot* ← *feet*, *tooth* ← *teeth*.`
    ],
    ex: [
      [`How [many] brothers do you have?`, `כמה אחים יש לך?`],
      [`How [much] money do you need?`, `כמה כסף אתה צריך?`],
      [`There are [a few] eggs in the fridge.`, `יש כמה ביצים במקרר.`],
      [`Can I give you [some advice]?`, `אפשר לתת לך עצה?`]
    ],
    tip: `"עצה אחת" באנגלית: *a piece of advice*. "ידיעה אחת": *a piece of news*. כי את *advice* ואת *news* לא סופרים.`
  },
  qs: [
    { t: `c`, q: `How ___ people came to the party?`, o: [`many`, `much`, `a little`], he: `כמה אנשים הגיעו למסיבה?`, x: `את *people* סופרים, ולכן *How many*.` },
    { t: `c`, q: `I don't have ___ time today.`, o: [`much`, `many`, `a few`], he: `אין לי הרבה זמן היום.`, x: `את *time* לא סופרים, ובשלילה: *much*.` },
    { t: `f`, q: `She gave me a good advice.`, bad: `a`, fix: `some`, he: `היא נתנה לי עצה טובה.`, x: `את *advice* לא סופרים, ואין *an advice*. אומרים *some advice* או *a piece of advice*.` },
    { t: `c`, q: `Is there ___ milk in the fridge?`, o: [`any`, `many`, `a few`], he: `יש חלב במקרר?`, x: `שאלה, ודבר שלא סופרים, ולכן *any*.` },
    { t: `tf`, q: `I need some informations.`, ok: false, fix: `I need some information.`, x: `את *information* לא סופרים, ולכן אין לה רבים ואין *s*.` },
    { t: `c`, q: `My sister has two ___.`, o: [`children`, `childs`, `child`], he: `לאחותי יש שני ילדים.`, x: `רבים חריג: *child* ← *children*.` },
    { t: `c`, q: `Add ___ salt to the soup.`, o: [`a little`, `a few`, `many`], he: `תוסיף קצת מלח למרק.`, x: `את *salt* לא סופרים, ולכן *a little*.` },
    { t: `c`, q: `I have ___ good friends at work.`, o: [`a few`, `a little`, `much`], he: `יש לי כמה חברים טובים בעבודה.`, x: `את *friends* סופרים (רבים), ולכן *a few*.` },
    { t: `f`, q: `The news are very bad today.`, bad: `are`, fix: `is`, he: `החדשות רעות מאוד היום.`, x: `*news* נחשב יחיד (לא סופרים), למרות ה-*s* בסוף, ולכן *The news is*.` },
    { t: `tf`, q: `There are a lot of people here.`, ok: true, he: `יש פה הרבה אנשים.`, x: `*a lot of* מתאים גם לדברים שסופרים, ו-*people* ברבים, ולכן *are*. תקין!` },
    { t: `c`, q: `Would you like ___ cake?`, o: [`some`, `any`, `many`], he: `תרצה קצת עוגה?`, x: `בהצעה (*Would you like...?*) משתמשים ב-*some*, למרות שזו שאלה.` },
    { t: `o`, a: `We don't have any homework today.`, he: `אין לנו שיעורי בית היום.`, x: `בשלילה: *any*. ואת *homework* לא סופרים.` }
  ]
},

comp: {
  name: `השוואה`, en: `Comparatives & Superlatives`,
  desc: `bigger than, more interesting, the best.`,
  lesson: {
    title: `השוואה: "יותר" ו"הכי"`,
    intro: `כשמשווים בין שני דברים משתמשים ב-*comparative* ("יותר"). כשדבר אחד בולט מכל השאר משתמשים ב-*superlative* ("הכי").`,
    rules: [
      `מילה קצרה (הברה אחת): מוסיפים *er* או *est*: *tall*, *taller*, *the tallest*. *big*, *bigger*, *the biggest* (העיצור מוכפל).`,
      `מילה שנגמרת ב-*y*: *happy*, *happier*, *the happiest*. *easy*, *easier*.`,
      `מילה ארוכה (שתי הברות ומעלה): *more* ו-*the most*: *more expensive*, *the most beautiful*.`,
      `חריגים: *good*, *better*, *the best*. *bad*, *worse*, *the worst*.`,
      `אחרי "יותר" בא *than*: *She is taller than me*. ולא משלבים את שתי הדרכים: לא *more bigger*.`,
      `שוויון: *as ... as*: *He is as tall as his father*.`
    ],
    ex: [
      [`My car is [faster than] yours.`, `המכונית שלי מהירה יותר משלך.`],
      [`This is [the most interesting] book I have read.`, `זה הספר הכי מעניין שקראתי.`],
      [`Today is [better than] yesterday.`, `היום טוב יותר מאתמול.`],
      [`She is [the youngest] in the family.`, `היא הצעירה במשפחה.`]
    ],
    tip: `"יותר מ..." באנגלית זה *than*, לא *from*: *older than me* (לא *older from me*).`
  },
  qs: [
    { t: `c`, q: `An elephant is ___ than a horse.`, o: [`bigger`, `more big`, `biger`], he: `פיל גדול יותר מסוס.`, x: `*big* מילה קצרה, ולכן *er*, עם הכפלת ה-*g*: *bigger*.` },
    { t: `c`, q: `This phone is ___ than that one.`, o: [`more expensive`, `expensiver`, `most expensive`], he: `הטלפון הזה יקר יותר מההוא.`, x: `*expensive* מילה ארוכה, ולכן *more expensive*.` },
    { t: `f`, q: `My brother is older from me.`, bad: `from`, fix: `than`, he: `אחי מבוגר ממני.`, x: `בהשוואה אומרים *than*: *older than me*.` },
    { t: `c`, q: `It was the ___ day of my life!`, o: [`best`, `better`, `goodest`], he: `זה היה היום הכי טוב בחיים שלי!`, x: `*good*, *better*, *the best*. "הכי" = *the best*.` },
    { t: `tf`, q: `This test is more easier than the last one.`, ok: false, fix: `This test is easier than the last one.`, x: `לא משלבים *more* עם *er*. *easy* ← *easier*.` },
    { t: `c`, q: `Mount Everest is the ___ mountain in the world.`, o: [`highest`, `higher`, `most high`], he: `האוורסט הוא ההר הגבוה ביותר בעולם.`, x: `"הכי", מתוך כל ההרים, ולכן *the highest*.` },
    { t: `c`, q: `My cold is ___ today than yesterday.`, o: [`worse`, `badder`, `worst`], he: `ההצטננות שלי גרועה יותר היום מאתמול.`, x: `*bad*, *worse*, *the worst*. השוואה בין שניים: *worse*.` },
    { t: `c`, q: `She is ___ her sister.`, o: [`as tall as`, `as tall than`, `so tall than`], he: `היא גבוהה כמו אחותה.`, x: `שוויון: *as ... as*.` },
    { t: `tf`, q: `This is the most cheap hotel in town.`, ok: false, fix: `This is the cheapest hotel in town.`, x: `*cheap* מילה קצרה, ולכן *the cheapest*.` },
    { t: `c`, q: `Today is ___ than yesterday.`, o: [`hotter`, `hoter`, `more hot`], he: `היום חם יותר מאתמול.`, x: `*hot* נגמר בעיצור-תנועה-עיצור, ולכן מכפילים: *hotter*.` },
    { t: `o`, a: `Who is the funniest person in your family?`, he: `מי האדם הכי מצחיק במשפחה שלך?`, x: `*funny* ← *the funniest* (ה-*y* הופכת ל-*i*).` },
    { t: `tf`, q: `Your English is better than mine.`, ok: true, he: `האנגלית שלך טובה יותר משלי.`, x: `*good* ← *better*, ואחריו *than*. תקין!` }
  ]
},

mod: {
  name: `פעלים מודליים`, en: `can / must / should / have to`,
  desc: `יכולת, חובה ועצה. ובלי to ובלי s אחריהם.`,
  lesson: {
    title: `Modals: can, could, must, should, have to`,
    intro: `פעלים מיוחדים שמוסיפים לפועל משמעות של יכולת, חובה, אפשרות או עצה.`,
    rules: [
      `*can* = יכול (יכולת או רשות). בעבר: *could*: *I can swim*, *When I was young, I could run fast*.`,
      `*must* = חייב (חובה חזקה, בדרך כלל מהדובר). *have to* = צריך (חובה מבחוץ: חוק, עבודה). *mustn't* = אסור! אבל *don't have to* = לא חייבים (אבל מותר).`,
      `*should* = כדאי, צריך (עצה): *You should see a doctor*.`,
      `אחרי מודאל בא פועל בסיסי, בלי *to*: *can swim* (לא *can to swim*). ובלי *s*: *She can* (לא *She cans*).`,
      `שאלה ושלילה בלי *do*: *Can you help me?*, *You shouldn't worry*. חוץ מ-*have to*: *Do you have to go?*`
    ],
    ex: [
      [`She [can speak] three languages.`, `היא יודעת לדבר שלוש שפות.`],
      [`You [should drink] more water.`, `כדאי לך לשתות יותר מים.`],
      [`You [mustn't smoke] here.`, `אסור לעשן כאן.`],
      [`It's Saturday. I [don't have to] work.`, `היום שבת. אני לא חייב לעבוד.`]
    ],
    tip: `זהירות: *mustn't* = אסור, אבל *don't have to* = אין צורך. ההבדל גדול!`
  },
  qs: [
    { t: `c`, q: `I ___ swim very well.`, o: [`can`, `can to`, `cans`], he: `אני יודע לשחות טוב מאוד.`, x: `אחרי *can* בא פועל בסיסי, בלי *to*.` },
    { t: `f`, q: `She cans play the guitar.`, bad: `cans`, fix: `can`, he: `היא יודעת לנגן בגיטרה.`, x: `מודאל לא מקבל *s*, גם עם *she*: *She can*.` },
    { t: `c`, q: `You look sick. You ___ see a doctor.`, o: [`should`, `should to`, `shoulds`], he: `אתה נראה חולה. כדאי לך ללכת לרופא.`, x: `עצה: *should* ואחריו פועל בסיסי.` },
    { t: `c`, q: `You ___ use your phone during the exam. It's forbidden.`, o: [`mustn't`, `don't have to`, `can`], he: `אסור להשתמש בטלפון במבחן. זה אסור.`, x: `אסור: *mustn't*. (*don't have to* פירושו "לא חייבים".)` },
    { t: `c`, q: `Tomorrow is a holiday, so we ___ wake up early.`, o: [`don't have to`, `mustn't`, `can't to`], he: `מחר חג, אז אנחנו לא חייבים לקום מוקדם.`, x: `אין צורך (אבל מותר): *don't have to*.` },
    { t: `tf`, q: `Can you help me with this box?`, ok: true, he: `אתה יכול לעזור לי עם הקופסה הזאת?`, x: `שאלה עם מודאל: *Can*, נושא, פועל בסיסי. תקין!` },
    { t: `f`, q: `I must to finish this report today.`, bad: `to`, fix: ``, he: `אני חייב לסיים את הדוח הזה היום.`, x: `אחרי *must* בא פועל בסיסי בלי *to*: *I must finish*.` },
    { t: `c`, q: `When I was five, I ___ read.`, o: [`couldn't`, `can't`, `couldn't to`], he: `כשהייתי בן חמש, לא ידעתי לקרוא.`, x: `יכולת בעבר: *could* או *couldn't*.` },
    { t: `c`, q: `___ I open the window?`, o: [`Can`, `Do`, `Am`], he: `אפשר לפתוח את החלון?`, x: `בקשת רשות: *Can I...?* (בלי *do*).` },
    { t: `tf`, q: `He have to work on Fridays.`, ok: false, fix: `He has to work on Fridays.`, x: `*have to* מתנהג כמו פועל רגיל, ולכן עם *he*: *has to*.` },
    { t: `o`, a: `You should not eat so much sugar.`, he: `לא כדאי לך לאכול כל כך הרבה סוכר.`, x: `בשלילה *not* בא מיד אחרי המודאל: *should not* (*shouldn't*).` },
    { t: `c`, q: `Do you ___ wear a uniform at school?`, o: [`have to`, `must`, `should to`], he: `אתם חייבים ללבוש תלבושת אחידה בבית הספר?`, x: `אחרי *Do you* צריך פועל, ולכן *have to*. (*must* לא בא אחרי *do*.)` }
  ]
},

cond: {
  name: `משפטי תנאי`, en: `If: Conditionals`,
  desc: `If it rains... / If I were rich... בלי will בחלק של if.`,
  lesson: {
    title: `Conditionals: משפטי "אם"`,
    intro: `יש כמה סוגים של משפטי תנאי, לפי כמה סביר שהדבר יקרה.`,
    rules: [
      `תנאי אפס, עובדה כללית: *If* והווה, ואחר כך הווה: *If you heat ice, it melts*.`,
      `תנאי ראשון, אפשרי ומציאותי: *If* והווה, ואחר כך *will* ופועל: *If it rains, I will stay home*.`,
      `תנאי שני, דמיוני או לא סביר: *If* ועבר, ואחר כך *would* ופועל: *If I had a million dollars, I would buy a boat*.`,
      `בתנאי השני אומרים *If I were*, גם עם *I / he / she*: *If I were you, I would...*`,
      `הכלל הכי חשוב: בחלק של *if* לא שמים *will* ולא *would*!`,
      `אפשר להפוך את הסדר: *I will stay home if it rains* (ואז בלי פסיק).`
    ],
    ex: [
      [`If you [study], you [will pass].`, `אם תלמד, תעבור.`],
      [`If I [were] you, I [would call] her.`, `אם הייתי במקומך, הייתי מתקשר אליה.`],
      [`If water [reaches] 100 degrees, it [boils].`, `כשמים מגיעים ל-100 מעלות, הם רותחים.`],
      [`What [would] you [do] if you [won] the lottery?`, `מה היית עושה אם היית זוכה בלוטו?`]
    ],
    tip: `"אם תבוא, נלך": בעברית עתיד בשני החלקים. באנגלית: *If you come, we will go*. החלק של *if* בהווה.`
  },
  qs: [
    { t: `c`, q: `If it ___ tomorrow, we will cancel the trip.`, o: [`rains`, `will rain`, `rained`], he: `אם ירד גשם מחר, נבטל את הטיול.`, x: `תנאי ראשון: בחלק של *if* בא הווה: *rains*.` },
    { t: `c`, q: `If I ___ rich, I would travel the world.`, o: [`were`, `am`, `will be`], he: `אם הייתי עשיר, הייתי מטייל בעולם.`, x: `מצב דמיוני (תנאי שני): *If I were*.` },
    { t: `tf`, q: `If you will study, you will pass the test.`, ok: false, fix: `If you study, you will pass the test.`, x: `בחלק של *if* אין *will*.` },
    { t: `c`, q: `If you heat ice, it ___.`, o: [`melts`, `would melt`, `melted`], he: `אם מחממים קרח, הוא נמס.`, x: `עובדה כללית (תנאי אפס): הווה בשני החלקים.` },
    { t: `c`, q: `If I had more time, I ___ learn to play the piano.`, o: [`would`, `will`, `am`], he: `אם היה לי יותר זמן, הייתי לומד לנגן בפסנתר.`, x: `*If* ועבר (*had*), ולכן בחלק השני *would*.` },
    { t: `tf`, q: `If I were you, I would take the job.`, ok: true, he: `אם הייתי במקומך, הייתי לוקח את העבודה.`, x: `עצה בתנאי שני: *If I were you, I would...* תקין!` },
    { t: `c`, q: `She will be angry if you ___ late again.`, o: [`are`, `will be`, `were`], he: `היא תכעס אם תאחר שוב.`, x: `תנאי ראשון בסדר הפוך: החלק של *if* בהווה: *are*.` },
    { t: `f`, q: `If he had a car, he will drive to work.`, bad: `will`, fix: `would`, he: `אם הייתה לו מכונית, הוא היה נוסע לעבודה.`, x: `*If* ועבר (*had*), ולכן בחלק השני *would*.` },
    { t: `c`, q: `What would you do if you ___ a lion?`, o: [`saw`, `see`, `will see`], he: `מה היית עושה אם היית רואה אריה?`, x: `יש *would* בחלק אחד, ולכן עבר בחלק של *if*: *saw*.` },
    { t: `o`, a: `If you are hungry, I will make you a sandwich.`, alt: [`I will make you a sandwich if you are hungry.`], he: `אם אתה רעב, אכין לך כריך.`, x: `תנאי ראשון: *If* והווה, ואחר כך *will* ופועל.` },
    { t: `tf`, q: `If I would know the answer, I would tell you.`, ok: false, fix: `If I knew the answer, I would tell you.`, x: `בחלק של *if* לא שמים *would*: *If I knew*.` },
    { t: `c`, q: `If we leave now, we ___ the train.`, o: [`will catch`, `would caught`, `caught`], he: `אם נצא עכשיו, נתפוס את הרכבת.`, x: `*If* והווה (*leave*), ולכן *will* ופועל.` }
  ]
},

pas: {
  name: `סביל`, en: `Passive Voice`,
  desc: `is made / was built, כשהפעולה חשובה יותר ממי שעשה אותה.`,
  lesson: {
    title: `Passive Voice: סביל`,
    intro: `משתמשים בסביל כשמה שקרה חשוב יותר ממי שעשה את זה, או כשלא יודעים מי עשה: "הבית נבנה ב-1990".`,
    rules: [
      `המבנה: *be* (בזמן המתאים) ואחריו צורה שלישית (*V3*).`,
      `הווה: *is / are* ו-*V3*: *English is spoken here*.`,
      `עבר: *was / were* ו-*V3*: *The house was built in 1990*.`,
      `עם מודאל: *can / must* ו-*be* ו-*V3*: *It can be done*.`,
      `מי עשה? מוסיפים *by*: *The book was written by J.K. Rowling*.`
    ],
    ex: [
      [`Cheese [is made] from milk.`, `גבינה עשויה מחלב.`],
      [`My car [was stolen] last night.`, `המכונית שלי נגנבה אתמול בלילה.`],
      [`The windows [are cleaned] every week.`, `החלונות מנוקים כל שבוע.`],
      [`The song [was written by] my uncle.`, `השיר נכתב על ידי הדוד שלי.`]
    ],
    tip: `"על ידי" באנגלית זה *by*, לא *from*: *painted by Picasso*.`
  },
  qs: [
    { t: `c`, q: `This bridge ___ in 1920.`, o: [`was built`, `built`, `is build`], he: `הגשר הזה נבנה ב-1920.`, x: `סביל בעבר: *was* ו-*V3*: *was built*.` },
    { t: `c`, q: `English ___ in many countries.`, o: [`is spoken`, `speaks`, `is speak`], he: `מדברים אנגלית בהרבה מדינות.`, x: `האנגלית לא "מדברת", מדברים אותה, ולכן סביל: *is spoken*.` },
    { t: `f`, q: `The Mona Lisa was painted from Leonardo da Vinci.`, bad: `from`, fix: `by`, he: `המונה ליזה צוירה על ידי לאונרדו דה וינצ'י.`, x: `מי שביצע את הפעולה בסביל: *by*.` },
    { t: `c`, q: `The letters ___ yesterday.`, o: [`were sent`, `was sent`, `sent`], he: `המכתבים נשלחו אתמול.`, x: `*letters* ברבים, ולכן *were sent*.` },
    { t: `tf`, q: `My phone was stole.`, ok: false, fix: `My phone was stolen.`, x: `בסביל צריך צורה שלישית: *steal, stole, stolen*. ולכן *was stolen*.` },
    { t: `c`, q: `Bread ___ every morning in this bakery.`, o: [`is baked`, `bakes`, `is bake`], he: `במאפייה הזאת אופים לחם כל בוקר.`, x: `הלחם לא אופה, אופים אותו: *is baked*.` },
    { t: `c`, q: `The homework must ___ by Sunday.`, o: [`be done`, `done`, `be do`], he: `את שיעורי הבית חייבים לסיים עד יום ראשון.`, x: `מודאל וסביל: *must be* ו-*V3*: *be done*.` },
    { t: `tf`, q: `These cars are made in Japan.`, ok: true, he: `המכוניות האלה מיוצרות ביפן.`, x: `*are* ו-*made* (*V3*): סביל בהווה. תקין!` },
    { t: `o`, a: `The thief was caught by the police.`, he: `הגנב נתפס על ידי המשטרה.`, x: `*was*, *caught* (הצורה השלישית של *catch*), ו-*by*.` },
    { t: `f`, q: `The windows was broken by the storm.`, bad: `was`, fix: `were`, he: `החלונות נשברו בגלל הסערה.`, x: `*windows* ברבים, ולכן *were broken*.` },
    { t: `c`, q: `The thief ___ to prison for two years.`, o: [`was sent`, `sent`, `was send`], he: `הגנב נשלח לכלא לשנתיים.`, x: `הגנב לא שלח, שלחו אותו: *was sent*.` },
    { t: `c`, q: `Hebrew ___ from right to left.`, o: [`is written`, `writes`, `is write`], he: `עברית נכתבת מימין לשמאל.`, x: `כותבים אותה, ולכן סביל: *is written* (*write, wrote, written*).` }
  ]
},

ger: {
  name: `ing מול to`, en: `Gerund & Infinitive`,
  desc: `enjoy doing, want to do. איזה פועל בא אחרי איזה.`,
  lesson: {
    title: `Gerund או Infinitive: ing או to?`,
    intro: `כשפועל בא אחרי פועל אחר, צריך לדעת באיזו צורה: *to do* או *doing*. זה תלוי בפועל הראשון.`,
    rules: [
      `אחרי הפעלים האלה בא *to* ופועל: *want, need, decide, hope, plan, promise, would like, learn*: *I want to go*.`,
      `אחרי הפעלים האלה בא *ing*: *enjoy, finish, mind, avoid, practice, suggest, keep*: *I enjoy reading*.`,
      `אחרי מילת יחס תמיד *ing*: *interested in learning*, *good at dancing*, *before leaving*, *look forward to seeing* (כאן *to* היא מילת יחס!).`,
      `פועל בתור נושא המשפט: *ing*: *Swimming is good for you*.`,
      `אחרי *like, love, hate, start* שתי הצורות בסדר: *I like swimming* או *I like to swim*.`
    ],
    ex: [
      [`I [enjoy cooking].`, `אני נהנה לבשל.`],
      [`She [decided to study] medicine.`, `היא החליטה ללמוד רפואה.`],
      [`I'm [interested in learning] Spanish.`, `אני מעוניין ללמוד ספרדית.`],
      [`I [look forward to meeting] you.`, `אני מצפה לפגוש אותך.`]
    ],
    tip: `בעברית תמיד "ל..." ("נהנה לקרוא", "מצפה לפגוש"). באנגלית חלק מהפעלים דורשים *ing*, וכדאי לזכור את הרשימה.`
  },
  qs: [
    { t: `c`, q: `I enjoy ___ to music.`, o: [`listening`, `to listen`, `listen`], he: `אני נהנה להאזין למוזיקה.`, x: `אחרי *enjoy* בא *ing*.` },
    { t: `c`, q: `We decided ___ a new car.`, o: [`to buy`, `buying`, `buy`], he: `החלטנו לקנות מכונית חדשה.`, x: `אחרי *decide* בא *to* ופועל.` },
    { t: `f`, q: `She is good at draw.`, bad: `draw`, fix: `drawing`, he: `היא טובה בציור.`, x: `אחרי מילת יחס (*at*) בא *ing*.` },
    { t: `c`, q: `Have you finished ___ the report?`, o: [`writing`, `to write`, `write`], he: `סיימת לכתוב את הדוח?`, x: `אחרי *finish* בא *ing*.` },
    { t: `tf`, q: `I want going home.`, ok: false, fix: `I want to go home.`, x: `אחרי *want* בא *to* ופועל.` },
    { t: `c`, q: `___ is good for your health.`, o: [`Walking`, `Walk`, `To walking`], he: `הליכה טובה לבריאות.`, x: `פועל בתור נושא המשפט: *ing*: *Walking*.` },
    { t: `c`, q: `I look forward to ___ you.`, o: [`seeing`, `see`, `saw`], he: `אני מצפה לראות אותך.`, x: `ב-*look forward to* ה-*to* היא מילת יחס, ולכן *ing*: *seeing*.` },
    { t: `c`, q: `Would you mind ___ the door?`, o: [`closing`, `to close`, `close`], he: `אכפת לך לסגור את הדלת?`, x: `אחרי *mind* בא *ing*.` },
    { t: `f`, q: `He promised calling me.`, bad: `calling`, fix: `to call`, he: `הוא הבטיח להתקשר אליי.`, x: `אחרי *promise* בא *to* ופועל: *promised to call*.` },
    { t: `tf`, q: `I like swimming in the sea.`, ok: true, he: `אני אוהב לשחות בים.`, x: `אחרי *like* אפשר גם *ing* וגם *to*. תקין!` },
    { t: `c`, q: `She is interested in ___ French.`, o: [`learning`, `to learn`, `learn`], he: `היא מתעניינת בלימוד צרפתית.`, x: `אחרי מילת יחס (*in*) בא *ing*.` },
    { t: `o`, a: `They need to leave before midnight.`, he: `הם צריכים לצאת לפני חצות.`, x: `*need* ואחריו *to* ופועל.` }
  ]
},

rel: {
  name: `who / which / where`, en: `Relative Clauses`,
  desc: `"ש..." באנגלית: who לאנשים, which לדברים, where למקומות.`,
  lesson: {
    title: `Relative Clauses: who, which, that, where, whose`,
    intro: `בעברית יש מילה אחת: "ש..." ("האיש שגר..."). באנגלית בוחרים לפי מה שמתארים.`,
    rules: [
      `*who* לאנשים: *the man who lives next door*.`,
      `*which* לחפצים ולבעלי חיים: *the book which I bought*.`,
      `*that* מתאים גם לאנשים וגם לחפצים (נפוץ מאוד בדיבור).`,
      `*where* למקומות: *the city where I was born*.`,
      `*whose* = "שלו, שלה": *the girl whose father is a pilot*.`,
      `לא חוזרים על הכינוי: *the book which I read* (לא *the book which I read it*). בעברית אומרים "שקראתי אותו", באנגלית לא!`
    ],
    ex: [
      [`The woman [who] called you is my aunt.`, `האישה שהתקשרה אליך היא הדודה שלי.`],
      [`I lost the keys [which] you gave me.`, `איבדתי את המפתחות שנתת לי.`],
      [`This is the cafe [where] we met.`, `זה בית הקפה שבו נפגשנו.`],
      [`I have a friend [whose] sister is famous.`, `יש לי חבר שאחותו מפורסמת.`]
    ],
    tip: `"הסרט שראיתי אותו": בעברית מותר, באנגלית אסור. נכון: *the movie that I saw*. לא נכון: *the movie that I saw it*.`
  },
  qs: [
    { t: `c`, q: `The man ___ fixed my car is very nice.`, o: [`who`, `which`, `where`], he: `האיש שתיקן את המכונית שלי נחמד מאוד.`, x: `אדם, ולכן *who*.` },
    { t: `c`, q: `This is the phone ___ I bought yesterday.`, o: [`which`, `who`, `where`], he: `זה הטלפון שקניתי אתמול.`, x: `חפץ, ולכן *which* (או *that*).` },
    { t: `c`, q: `That's the restaurant ___ we had dinner.`, o: [`where`, `which`, `who`], he: `זו המסעדה שבה אכלנו ארוחת ערב.`, x: `מקום שבו קרה משהו, ולכן *where*.` },
    { t: `tf`, q: `The book that I read it was boring.`, ok: false, fix: `The book that I read was boring.`, x: `לא חוזרים על הכינוי (*it*). ה-*that* כבר מחליף אותו.` },
    { t: `c`, q: `I know a girl ___ brother plays for Maccabi.`, o: [`whose`, `who`, `who's`], he: `אני מכיר בחורה שאחיה משחק במכבי.`, x: `"שאחיה" = שייכות, ולכן *whose*.` },
    { t: `f`, q: `The teacher which helped me was great.`, bad: `which`, fix: `who`, he: `המורה שעזר לי היה מעולה.`, x: `מורה הוא אדם, ולכן *who* (או *that*).` },
    { t: `tf`, q: `The dog that lives next door barks all night.`, ok: true, he: `הכלב שגר בבית ליד נובח כל הלילה.`, x: `*that* מתאים גם לבעלי חיים. תקין!` },
    { t: `c`, q: `Is this the bus ___ goes to the airport?`, o: [`that`, `who`, `where`], he: `זה האוטובוס שנוסע לשדה התעופה?`, x: `האוטובוס הוא חפץ, ולכן *that* (או *which*).` },
    { t: `o`, a: `She is the woman who won the prize.`, he: `היא האישה שזכתה בפרס.`, x: `*who* מתאר אדם (*the woman*).` },
    { t: `c`, q: `Haifa is the city ___ I grew up.`, o: [`where`, `which`, `who`], he: `חיפה היא העיר שבה גדלתי.`, x: `"שבה" (מקום), ולכן *where*.` },
    { t: `f`, q: `Here is the photo who I took in Eilat.`, bad: `who`, fix: `which`, he: `הנה התמונה שצילמתי באילת.`, x: `תמונה היא חפץ, ולכן *which* (או *that*).` },
    { t: `tf`, q: `The people who live here are very friendly.`, ok: true, he: `האנשים שגרים כאן חברותיים מאוד.`, x: `*people* הם אנשים, ולכן *who*. תקין!` }
  ]
}

}
};
