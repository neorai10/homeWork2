/* Grammar content.
   Question types:
     c  = choose: q has one ___ ; o[0] is the correct option (options are shuffled in the game). "—" = no word.
     f  = find the mistake: bad = the wrong word in q (must appear once), fix = the right word ("" = delete it).
     tf = is it correct?: ok = true/false, fix = the corrected sentence when ok is false.
     o  = order the words: a = the answer, alt = other accepted orders.
   he = Hebrew translation (optional), x = Hebrew explanation.
   Questions are only ever added at the end of a list: a question's id is its position, and saved progress uses it.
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
  desc: `בעברית אומרים "אני שמח". באנגלית חייבים פועל: *I am happy*.`,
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
    { t: `o`, a: `They are not at school today.`, he: `הם לא בבית הספר היום.`, x: `בשלילה *not* בא מיד אחרי *are*.` },
    { t: `c`, q: `The weather ___ really nice today.`, o: [`is`, `are`, `am`], he: `מזג האוויר ממש נעים היום.`, x: `*The weather* זה דבר אחד (= *it*), ולכן *is*.` },
    { t: `c`, q: `My cousins ___ from Eilat.`, o: [`are`, `is`, `am`], he: `בני הדודים שלי מאילת.`, x: `*My cousins* זה רבים (= *they*), ולכן *are*.` },
    { t: `c`, q: `___ your teacher from England?`, o: [`Is`, `Are`, `Am`], he: `המורה שלך מאנגליה?`, x: `שאלה על אדם אחד (*your teacher* = *he / she*) נפתחת ב-*Is*.` },
    { t: `c`, q: `I ___ not a morning person.`, o: [`am`, `is`, `are`], he: `אני לא טיפוס של בוקר.`, x: `עם *I* תמיד *am*, גם בשלילה: *I am not* (או *I'm not*).` },
    { t: `c`, q: `These shoes ___ too small for me.`, o: [`are`, `is`, `am`], he: `הנעליים האלה קטנות לי מדי.`, x: `*These shoes* זה רבים, ולכן *are*.` },
    { t: `c`, q: `Where ___ my keys?`, o: [`are`, `is`, `am`], he: `איפה המפתחות שלי?`, x: `*my keys* זה רבים, ולכן *are*. בשאלה הפועל בא לפני הנושא: *Where are my keys?*` },
    { t: `c`, q: `My dog ___ very friendly.`, o: [`is`, `are`, `am`], he: `הכלב שלי מאוד ידידותי.`, x: `*My dog* = *it*, ולכן *is*.` },
    { t: `c`, q: `You ___ right, and I am wrong.`, o: [`are`, `is`, `am`], he: `אתה צודק ואני טועה.`, x: `*You* תמיד הולך עם *are*, גם כשמדברים אל אדם אחד.` },
    { t: `c`, q: `Mr. Cohen ___ our new neighbor.`, o: [`is`, `are`, `am`], he: `מר כהן הוא השכן החדש שלנו.`, x: `*Mr. Cohen* = *he*, ולכן *is*. את המילה "הוא" שבעברית מחליף באנגלית *is*.` },
    { t: `c`, q: `Maya and Noa ___ sisters.`, o: [`are`, `is`, `am`], he: `מאיה ונועה אחיות.`, x: `שתי בנות = *they*, ולכן *are*.` },
    { t: `tf`, q: `The movie is very long.`, ok: true, he: `הסרט מאוד ארוך.`, x: `*The movie* = *it*, ולכן *is*. המשפט תקין.` },
    { t: `tf`, q: `My friends very funny.`, ok: false, fix: `My friends are very funny.`, x: `חסר פועל! בעברית "החברים שלי מצחיקים", אבל באנגלית חייבים *are*.` },
    { t: `tf`, q: `Am I late?`, ok: true, he: `אני מאחר?`, x: `שאלה עם *I*: מקדימים את *am*: *Am I late?* המשפט תקין.` },
    { t: `tf`, q: `He are my best friend.`, ok: false, fix: `He is my best friend.`, x: `*He* הולך עם *is*, לא עם *are*.` },
    { t: `f`, q: `The pizza are delicious.`, bad: `are`, fix: `is`, he: `הפיצה טעימה.`, x: `*The pizza* זה דבר אחד (= *it*), ולכן *is*.` },
    { t: `f`, q: `We is ready to go.`, bad: `is`, fix: `are`, he: `אנחנו מוכנים לצאת.`, x: `*We* הולך עם *are*.` },
    { t: `o`, a: `Are your parents at home?`, he: `ההורים שלך בבית?`, x: `בשאלה *are* עובר לתחילת המשפט: *Are* + *your parents* + המשך.` },
    { t: `o`, a: `The museum is not open on Sundays.`, he: `המוזיאון לא פתוח בימי ראשון.`, x: `בשלילה *not* בא מיד אחרי *is*.` }
  ]
},

ps: {
  name: `הווה פשוט`, en: `Present Simple`,
  desc: `הרגלים ועובדות. ה-*s* של *he/she/it*, ו-*do/does* בשאלה ובשלילה.`,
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
    { t: `f`, q: `Dan watch TV every evening.`, bad: `watch`, fix: `watches`, he: `דן צופה בטלוויזיה כל ערב.`, x: `*Dan* = *he*, ו-*watch* נגמר ב-*ch*, ולכן *watches*.` },
    { t: `c`, q: `My father ___ the newspaper every morning.`, o: [`reads`, `read`, `reading`], he: `אבא שלי קורא עיתון כל בוקר.`, x: `*My father* = *he*, ולכן מוסיפים *s*: *reads*.` },
    { t: `c`, q: `They ___ in a small village.`, o: [`live`, `lives`, `living`], he: `הם גרים בכפר קטן.`, x: `עם *they* הפועל נשאר בסיסי, בלי *s*.` },
    { t: `c`, q: `She ___ her homework after dinner.`, o: [`does`, `do`, `dos`], he: `היא מכינה שיעורי בית אחרי ארוחת הערב.`, x: `*do* נגמר ב-*o*, ולכן עם *she* הוא מקבל *es*: *does*.` },
    { t: `c`, q: `___ you speak Russian?`, o: [`Do`, `Does`, `Are`], he: `אתה מדבר רוסית?`, x: `שאלה בהווה פשוט עם *you*: *Do* + נושא + פועל בסיסי.` },
    { t: `c`, q: `My cat ___ like fish.`, o: [`doesn't`, `don't`, `isn't`], he: `החתול שלי לא אוהב דגים.`, x: `*My cat* = *it*, ולכן *doesn't*, ואחריו *like* בצורת בסיס.` },
    { t: `c`, q: `He ___ hard for every test.`, o: [`studies`, `studys`, `study`], he: `הוא לומד קשה לכל מבחן.`, x: `*study* נגמר בעיצור ואחריו *y*, ולכן ה-*y* הופך ל-*ies*: *studies*.` },
    { t: `c`, q: `The shop ___ at 9 o'clock.`, o: [`opens`, `open`, `opening`], he: `החנות נפתחת בשעה 9.`, x: `*The shop* = *it*, ולכן *opens*.` },
    { t: `c`, q: `How often ___ she go to the gym?`, o: [`does`, `do`, `is`], he: `כמה פעמים היא הולכת לחדר כושר?`, x: `שאלה עם *she*: *does*, ואחריו *go* בצורת בסיס.` },
    { t: `c`, q: `We ___ eat meat on weekdays.`, o: [`don't`, `doesn't`, `not`], he: `אנחנו לא אוכלים בשר באמצע השבוע.`, x: `עם *we* השלילה היא *don't*. אי אפשר רק *not* בלי פועל עזר.` },
    { t: `c`, q: `My brother ___ his car every Friday.`, o: [`washes`, `washs`, `wash`], he: `אחי שוטף את המכונית שלו כל יום שישי.`, x: `*wash* נגמר ב-*sh*, ולכן מקבל *es*: *washes*.` },
    { t: `tf`, q: `My grandmother bakes a cake every Friday.`, ok: true, he: `סבתא שלי אופה עוגה כל יום שישי.`, x: `*My grandmother* = *she*, ולכן *bakes*. המשפט תקין.` },
    { t: `tf`, q: `Does he works in a bank?`, ok: false, fix: `Does he work in a bank?`, x: `אחרי *Does* הפועל חוזר לבסיס: *work*, לא *works*.` },
    { t: `tf`, q: `I doesn't know her name.`, ok: false, fix: `I don't know her name.`, x: `עם *I* אומרים *don't*. את *doesn't* שומרים ל-*he / she / it*.` },
    { t: `tf`, q: `The children go to bed at eight.`, ok: true, he: `הילדים הולכים לישון בשמונה.`, x: `*The children* זה רבים, ולכן *go* בלי *s*. המשפט תקין.` },
    { t: `f`, q: `My sister speak three languages.`, bad: `speak`, fix: `speaks`, he: `אחותי מדברת שלוש שפות.`, x: `*My sister* = *she*, ולכן *speaks*.` },
    { t: `f`, q: `She doesn't plays the piano.`, bad: `plays`, fix: `play`, he: `היא לא מנגנת בפסנתר.`, x: `אחרי *doesn't* בא פועל בסיסי: *play*.` },
    { t: `o`, a: `What time does the film start?`, he: `באיזו שעה הסרט מתחיל?`, x: `מילת שאלה, ואז *does*, נושא ופועל בסיסי: *start*.` },
    { t: `o`, a: `My parents do not drink coffee.`, he: `ההורים שלי לא שותים קפה.`, x: `בשלילה: *do not* ואחריו פועל בסיסי.` }
  ]
},

pp: {
  name: `הווה מתמשך`, en: `Present Progressive`,
  desc: `מה קורה עכשיו: *am/is/are + ing*. ומתי לא משתמשים בו.`,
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
    { t: `c`, q: `We ___ for the bus at the moment.`, o: [`are waiting`, `wait`, `waits`], he: `אנחנו מחכים לאוטובוס כרגע.`, x: `*at the moment*, ולכן הווה מתמשך: *are waiting*.` },
    { t: `c`, q: `Be quiet! The baby ___.`, o: [`is sleeping`, `sleeps`, `sleeping`], he: `שקט! התינוק ישן.`, x: `*Be quiet!* מראה שזה קורה עכשיו: *is* + *sleeping*.` },
    { t: `c`, q: `Listen! The birds ___.`, o: [`are singing`, `sing`, `singing`], he: `תקשיב! הציפורים שרות.`, x: `*Listen!* = עכשיו. *The birds* זה רבים, ולכן *are singing*.` },
    { t: `c`, q: `My mom ___ on the phone at the moment.`, o: [`is talking`, `talks`, `talking`], he: `אמא שלי מדברת בטלפון כרגע.`, x: `*at the moment* = עכשיו, ולכן הווה מתמשך: *is talking*.` },
    { t: `c`, q: `I'm ___ a cake for Dad's birthday.`, o: [`making`, `makeing`, `make`], he: `אני מכין עוגה ליום ההולדת של אבא.`, x: `ב-*make* ה-*e* נופלת לפני *ing*: *making*.` },
    { t: `c`, q: `Why ___ she crying?`, o: [`is`, `does`, `are`], he: `למה היא בוכה?`, x: `הווה מתמשך בשאלה: *is* + *she* + *crying*. לא *does*.` },
    { t: `c`, q: `We ___ TV right now.`, o: [`aren't watching`, `don't watching`, `not watching`], he: `אנחנו לא צופים בטלוויזיה עכשיו.`, x: `שלילה בהווה מתמשך: *aren't* + פועל עם *ing*.` },
    { t: `c`, q: `He ___ the bus to work every day.`, o: [`takes`, `is taking`, `taking`], he: `הוא נוסע באוטובוס לעבודה כל יום.`, x: `*every day* = הרגל, ולכן הווה פשוט: *takes*.` },
    { t: `c`, q: `The dog is ___ in the sun.`, o: [`lying`, `lieing`, `lie`], he: `הכלב שוכב בשמש.`, x: `*lie* הופך ל-*lying*: לפני *ing* ה-*ie* מתחלף ב-*y*.` },
    { t: `c`, q: `I ___ a new phone. Mine is broken.`, o: [`need`, `am needing`, `needing`], he: `אני צריך טלפון חדש. שלי שבור.`, x: `*need* הוא פועל מצב, ולכן לא בא עם *ing*: *I need*.` },
    { t: `c`, q: `Look! The children ___ in the rain.`, o: [`are dancing`, `dance`, `is dancing`], he: `תראה! הילדים רוקדים בגשם.`, x: `*The children* זה רבים, ולכן *are dancing*.` },
    { t: `tf`, q: `She is running in the park now.`, ok: true, he: `היא רצה בפארק עכשיו.`, x: `*run* מכפיל את ה-*n*: *running*. המשפט תקין.` },
    { t: `tf`, q: `I am wanting a glass of water.`, ok: false, fix: `I want a glass of water.`, x: `*want* הוא פועל מצב, ולכן אין *ing*: *I want*.` },
    { t: `tf`, q: `They are studying for the exam at the moment.`, ok: true, he: `הם לומדים למבחן כרגע.`, x: `*at the moment* + *are studying*. המשפט תקין.` },
    { t: `tf`, q: `He playing computer games now.`, ok: false, fix: `He is playing computer games now.`, x: `חסר *is*! בהווה מתמשך צריך *am / is / are* לפני הפועל עם *ing*.` },
    { t: `f`, q: `Where are you go now?`, bad: `go`, fix: `going`, he: `לאן אתה הולך עכשיו?`, x: `אחרי *are* בהווה מתמשך בא פועל עם *ing*: *going*.` },
    { t: `f`, q: `I am siting next to the window.`, bad: `siting`, fix: `sitting`, he: `אני יושב ליד החלון.`, x: `*sit* מכפיל את ה-*t*: *sitting*.` },
    { t: `o`, a: `Is it raining outside?`, he: `יורד גשם בחוץ?`, x: `בשאלה *is* עובר להתחלה: *Is* + *it* + *raining*.` },
    { t: `o`, a: `My brother is not working today.`, he: `אחי לא עובד היום.`, x: `בשלילה *not* בא אחרי *is*, ואחריו פועל עם *ing*.` }
  ]
},

art: {
  name: `a / an / the`, en: `Articles`,
  desc: `מתי *a*, מתי *an*, מתי *the*, ומתי בלי כלום.`,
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
    { t: `o`, a: `She is an honest person.`, he: `היא אדם ישר.`, x: `ב-*honest* ה-*h* שקטה, ולכן *an honest*.` },
    { t: `c`, q: `She wants to be ___ actress.`, o: [`an`, `a`, `the`], he: `היא רוצה להיות שחקנית.`, x: `*actress* מתחילה בצליל של תנועה, ולכן *an*. מקצוע תמיד בא עם *a / an*.` },
    { t: `c`, q: `I need ___ new pair of shoes.`, o: [`a`, `an`, `the`], he: `אני צריך זוג נעליים חדש.`, x: `*new* מתחיל בעיצור, ולכן *a*. מה שקובע זו המילה שמיד אחרי המילית.` },
    { t: `c`, q: `My brother is studying at ___ university in Haifa.`, o: [`a`, `an`, `—`], he: `אחי לומד באוניברסיטה בחיפה.`, x: `*university* נשמעת "יוּ", צליל של עיצור, ולכן *a* (לא *an*).` },
    { t: `c`, q: `Can you close ___ door, please?`, o: [`the`, `a`, `an`], he: `אתה יכול לסגור את הדלת, בבקשה?`, x: `מדובר בדלת מסוימת שכולם יודעים איזו, ולכן *the*.` },
    { t: `c`, q: `She drinks ___ milk every day.`, o: [`—`, `a`, `an`], he: `היא שותה חלב כל יום.`, x: `*milk* זה דבר שלא סופרים, ומדברים עליו באופן כללי, ולכן בלי מילית.` },
    { t: `c`, q: `There is ___ egg in the fridge.`, o: [`an`, `a`, `—`], he: `יש ביצה במקרר.`, x: `*egg* מתחילה בתנועה, ולכן *an*.` },
    { t: `c`, q: `We stayed at a hotel. ___ hotel was very clean.`, o: [`The`, `A`, `An`], he: `נשארנו במלון. המלון היה מאוד נקי.`, x: `בפעם הראשונה *a hotel*. בפעם השנייה כבר יודעים איזה מלון, ולכן *The*.` },
    { t: `c`, q: `I'll be back in ___ minute.`, o: [`a`, `an`, `the`], he: `אחזור בעוד דקה.`, x: `*minute* מתחיל בעיצור, ולכן *a*.` },
    { t: `c`, q: `What ___ beautiful day!`, o: [`a`, `an`, `the`], he: `איזה יום יפה!`, x: `בקריאה *What a* + שם עצם ביחיד: *What a beautiful day!* *beautiful* מתחיל בעיצור, ולכן *a*.` },
    { t: `c`, q: `Paris is ___ capital of France.`, o: [`the`, `a`, `an`], he: `פריז היא בירת צרפת.`, x: `לצרפת יש רק בירה אחת, ולכן *the*.` },
    { t: `tf`, q: `He is a teacher at my school.`, ok: true, he: `הוא מורה בבית הספר שלי.`, x: `מקצוע בא עם *a*: *a teacher*. המשפט תקין.` },
    { t: `tf`, q: `I saw a elephant at the zoo.`, ok: false, fix: `I saw an elephant at the zoo.`, x: `*elephant* מתחיל בתנועה, ולכן *an elephant*.` },
    { t: `tf`, q: `The moon goes around the earth.`, ok: true, he: `הירח מסתובב סביב כדור הארץ.`, x: `יש רק ירח אחד ורק כדור ארץ אחד, ולכן *the*. המשפט תקין.` },
    { t: `tf`, q: `She gave me an useful tip.`, ok: false, fix: `She gave me a useful tip.`, x: `*useful* נשמע "יוּ", צליל של עיצור, ולכן *a useful tip*.` },
    { t: `f`, q: `My mother is a architect.`, bad: `a`, fix: `an`, he: `אמא שלי אדריכלית.`, x: `*architect* מתחיל בתנועה, ולכן *an*.` },
    { t: `f`, q: `I bought a bread at the bakery.`, bad: `a`, fix: ``, he: `קניתי לחם במאפייה.`, x: `*bread* זה דבר שלא סופרים, ולכן אין *a bread*. אומרים *bread* או *some bread*.` },
    { t: `o`, a: `Is there a bank near here?`, he: `יש בנק קרוב לכאן?`, x: `בנק כלשהו, לא מסוים, ולכן *a bank*. בשאלה *is* בא לפני *there*.` },
    { t: `o`, a: `I have an idea for a new game.`, he: `יש לי רעיון למשחק חדש.`, x: `*an idea* (מתחיל בתנועה), *a new game* (מתחיל בעיצור).` }
  ]
},

past: {
  name: `עבר פשוט`, en: `Past Simple`,
  desc: `*ed* לפעלים רגילים, צורות מיוחדות לחריגים, ו-*was/were*.`,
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
    { t: `tf`, q: `It was cold, so we stayed at home.`, ok: true, he: `היה קר, אז נשארנו בבית.`, x: `*It* הולך עם *was*. *stay* ← *stayed* (תנועה ואחריה *y*: מוסיפים רק *ed*). תקין.` },
    { t: `c`, q: `Last summer we ___ to Greece.`, o: [`flew`, `flied`, `fly`], he: `בקיץ שעבר טסנו ליוון.`, x: `*fly* הוא פועל חריג: בעבר *flew*.` },
    { t: `c`, q: `Yesterday she ___ a letter to her grandmother.`, o: [`wrote`, `writed`, `write`], he: `אתמול היא כתבה מכתב לסבתא שלה.`, x: `*write* הוא פועל חריג: בעבר *wrote*.` },
    { t: `c`, q: `I ___ my homework an hour ago.`, o: [`finished`, `finish`, `finishs`], he: `סיימתי את שיעורי הבית לפני שעה.`, x: `*ago* = עבר. פועל רגיל מקבל *ed*: *finished*.` },
    { t: `c`, q: `The weather ___ terrible last weekend.`, o: [`was`, `were`, `is`], he: `מזג האוויר היה נוראי בסוף השבוע שעבר.`, x: `*The weather* = *it*, ובעבר *was*.` },
    { t: `c`, q: `My friends ___ very tired after the trip.`, o: [`were`, `was`, `are`], he: `החברים שלי היו מאוד עייפים אחרי הטיול.`, x: `*My friends* זה רבים, ובעבר *were*.` },
    { t: `c`, q: `He ___ his phone on the bus yesterday.`, o: [`left`, `leaved`, `leaves`], he: `הוא שכח את הטלפון שלו באוטובוס אתמול.`, x: `*leave* הוא פועל חריג: בעבר *left*.` },
    { t: `c`, q: `We ___ a great time at the party last night.`, o: [`had`, `haved`, `have`], he: `היה לנו כיף גדול במסיבה אתמול בלילה.`, x: `*have* הוא פועל חריג: בעבר *had*.` },
    { t: `c`, q: `In 2010, my family ___ to Haifa.`, o: [`moved`, `moves`, `moveed`], he: `ב-2010 המשפחה שלי עברה לחיפה.`, x: `*move* כבר נגמר ב-*e*, אז מוסיפים רק *d*: *moved*.` },
    { t: `c`, q: `Last year she ___ me a nice gift for my birthday.`, o: [`gave`, `gived`, `give`], he: `בשנה שעברה היא נתנה לי מתנה יפה ליום ההולדת.`, x: `*give* הוא פועל חריג: בעבר *gave*.` },
    { t: `c`, q: `The baby ___ all night, so we didn't sleep.`, o: [`cried`, `cryed`, `cries`], he: `התינוק בכה כל הלילה, אז לא ישנו.`, x: `עיצור ואחריו *y*: ה-*y* הופך ל-*ied*: *cried*.` },
    { t: `tf`, q: `We swimmed in the lake.`, ok: false, fix: `We swam in the lake.`, x: `*swim* הוא פועל חריג: בעבר *swam*, לא *swimmed*.` },
    { t: `tf`, q: `I met my best friend in first grade.`, ok: true, he: `הכרתי את החבר הכי טוב שלי בכיתה א׳.`, x: `*meet* הוא פועל חריג: בעבר *met*. המשפט תקין.` },
    { t: `tf`, q: `They plaied football after school.`, ok: false, fix: `They played football after school.`, x: `כש-*y* באה אחרי תנועה (*a*), פשוט מוסיפים *ed*: *played*.` },
    { t: `tf`, q: `You was right about the weather.`, ok: false, fix: `You were right about the weather.`, x: `*you* הולך עם *were*, גם כשמדברים אל אדם אחד.` },
    { t: `f`, q: `He catched the ball with one hand.`, bad: `catched`, fix: `caught`, he: `הוא תפס את הכדור ביד אחת.`, x: `*catch* הוא פועל חריג: בעבר *caught*.` },
    { t: `f`, q: `Last night I watch a great movie.`, bad: `watch`, fix: `watched`, he: `אתמול בלילה ראיתי סרט מעולה.`, x: `*Last night* = עבר, ולכן *watched*.` },
    { t: `o`, a: `We visited my uncle last weekend.`, alt: [`Last weekend we visited my uncle.`], he: `ביקרנו את הדוד שלי בסוף השבוע שעבר.`, x: `פועל רגיל בעבר: *visited*. הזמן בא בסוף המשפט (או בהתחלה).` },
    { t: `o`, a: `It was a very hot day.`, he: `זה היה יום חם מאוד.`, x: `*It* בעבר: *was*. ו-*very hot* בא לפני שם העצם *day*.` }
  ]
},

did: {
  name: `did / didn't`, en: `Past: questions & negatives`,
  desc: `*Did you go? I didn't go.* אחרי *did* הפועל חוזר לבסיס.`,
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
    { t: `c`, q: `A: Did you like the movie? B: Yes, I ___.`, o: [`did`, `liked`, `was`], he: `אהבת את הסרט? כן.`, x: `תשובה קצרה חוזרת על פועל העזר: *Yes, I did*.` },
    { t: `c`, q: `___ she call you back yesterday?`, o: [`Did`, `Was`, `Does`], he: `היא חזרה אליך אתמול?`, x: `*yesterday* = עבר. שאלה בעבר: *Did* + נושא + פועל בסיסי.` },
    { t: `c`, q: `I didn't ___ my keys this morning.`, o: [`find`, `found`, `finding`], he: `לא מצאתי את המפתחות שלי הבוקר.`, x: `אחרי *didn't* בא פועל בסיסי: *find*.` },
    { t: `c`, q: `Where ___ you go on vacation last year?`, o: [`did`, `were`, `do`], he: `לאן נסעת לחופשה בשנה שעברה?`, x: `מילת שאלה + *did* + נושא + פועל בסיסי (*go*).` },
    { t: `c`, q: `___ the movie good?`, o: [`Was`, `Did`, `Were`], he: `הסרט היה טוב?`, x: `אין כאן פועל אחר, רק "היה" ותיאור (*good*), ולכן *Was*. *The movie* = *it*.` },
    { t: `c`, q: `They ___ come to the meeting.`, o: [`didn't`, `weren't`, `wasn't`], he: `הם לא באו לפגישה.`, x: `שלילה בעבר עם פועל (*come*): *didn't* + פועל בסיסי. *weren't* בא רק עם תיאור או עם *ing*.` },
    { t: `c`, q: `Did you ___ the news?`, o: [`hear`, `heard`, `hears`], he: `שמעת את החדשות?`, x: `אחרי *Did* הפועל חוזר לבסיס: *hear*.` },
    { t: `c`, q: `I ___ hungry, so I didn't eat.`, o: [`wasn't`, `didn't`, `weren't`], he: `לא הייתי רעב, אז לא אכלתי.`, x: `"לא הייתי" ותיאור (*hungry*) = *wasn't*. עם *I* בעבר: *was*.` },
    { t: `c`, q: `What ___ he say to you yesterday?`, o: [`did`, `was`, `does`], he: `מה הוא אמר לך אתמול?`, x: `שאלה בעבר: *did* + *he* + *say* (בסיס).` },
    { t: `c`, q: `A: Did they win the game? B: No, they ___.`, o: [`didn't`, `don't`, `weren't`], he: `א: הם ניצחו במשחק? ב: לא.`, x: `תשובה קצרה לשאלה עם *Did*: *No, they didn't.*` },
    { t: `c`, q: `___ your parents at the wedding?`, o: [`Were`, `Did`, `Was`], he: `ההורים שלך היו בחתונה?`, x: `"היו" ומקום, בלי פועל אחר: *were*. *your parents* זה רבים.` },
    { t: `tf`, q: `Did you enjoyed the concert?`, ok: false, fix: `Did you enjoy the concert?`, x: `אחרי *Did* בא פועל בסיסי: *enjoy*, לא *enjoyed*.` },
    { t: `tf`, q: `She didn't understand the question.`, ok: true, he: `היא לא הבינה את השאלה.`, x: `*didn't* + *understand* בצורת בסיס. המשפט תקין.` },
    { t: `tf`, q: `Did he was at school yesterday?`, ok: false, fix: `Was he at school yesterday?`, x: `עם *was / were* לא משתמשים ב-*did*: *Was he at school?*` },
    { t: `tf`, q: `We weren't at home last night.`, ok: true, he: `לא היינו בבית אתמול בלילה.`, x: `*We* + *weren't* + מקום. בלי *did*, כי אין פועל אחר. המשפט תקין.` },
    { t: `f`, q: `He didn't ate breakfast today.`, bad: `ate`, fix: `eat`, he: `הוא לא אכל ארוחת בוקר היום.`, x: `אחרי *didn't* בא פועל בסיסי: *eat*.` },
    { t: `f`, q: `Did she bought a new dress?`, bad: `bought`, fix: `buy`, he: `היא קנתה שמלה חדשה?`, x: `הזמן עבר ל-*Did*, ולכן *buy* חוזר לבסיס.` },
    { t: `o`, a: `Why did you leave so early?`, he: `למה הלכת כל כך מוקדם?`, x: `מילת שאלה + *did* + נושא + פועל בסיסי.` },
    { t: `o`, a: `I didn't have time to call you.`, he: `לא היה לי זמן להתקשר אליך.`, x: `*didn't* + *have* בצורת בסיס (לא *had*).` }
  ]
},

fut: {
  name: `עתיד`, en: `will / going to`,
  desc: `החלטה ברגע או תוכנית מראש? *will* מול *going to*.`,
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
    { t: `c`, q: `Maybe people ___ live on Mars one day.`, o: [`will`, `are going`, `will to`], he: `אולי אנשים יגורו על מאדים יום אחד.`, x: `ניחוש על העתיד הרחוק, ולכן *will*.` },
    { t: `c`, q: `The phone is ringing. I ___ answer it.`, o: [`will`, `will to`, `am`], he: `הטלפון מצלצל. אני אענה.`, x: `החלטה ברגע הדיבור: *will*. אחרי *will* אין *to*.` },
    { t: `c`, q: `She ___ study medicine next year. She has already applied.`, o: [`is going to`, `will to`, `going to`], he: `היא הולכת ללמוד רפואה בשנה הבאה. היא כבר נרשמה.`, x: `תוכנית שכבר הוחלטה: *is going to* + פועל.` },
    { t: `c`, q: `I think Maccabi ___ win the game.`, o: [`will`, `wills`, `will to`], he: `אני חושב שמכבי תנצח במשחק.`, x: `ניחוש עם *I think*: *will* + פועל בסיסי. ל-*will* אין *s* ואין *to*.` },
    { t: `c`, q: `Look at those dark clouds! It ___ rain.`, o: [`is going to`, `will to`, `going`], he: `תראה את העננים השחורים! עומד לרדת גשם.`, x: `רואים סימן שמשהו עומד לקרות: *is going to*.` },
    { t: `c`, q: `I ___ tell anyone your secret. I promise.`, o: [`won't`, `don't will`, `willn't`], he: `אני לא אספר לאף אחד את הסוד שלך. אני מבטיח.`, x: `הבטחה בשלילה: *won't* (= *will not*).` },
    { t: `c`, q: `If you ___ me, I will help you.`, o: [`call`, `will call`, `called`], he: `אם תתקשר אליי, אעזור לך.`, x: `אחרי *if* מדברים על העתיד בהווה: *If you call*.` },
    { t: `c`, q: `___ you come to my party on Friday?`, o: [`Will`, `Do will`, `Are`], he: `תבוא למסיבה שלי ביום שישי?`, x: `שאלה עם *will*: *Will* + נושא + פועל בסיסי.` },
    { t: `c`, q: `We are ___ buy a new car next month.`, o: [`going to`, `go to`, `will`], he: `אנחנו הולכים לקנות מכונית חדשה בחודש הבא.`, x: `*are going to* + פועל בסיסי.` },
    { t: `c`, q: `When she ___ 18, she will learn to drive.`, o: [`is`, `will be`, `was`], he: `כשהיא תהיה בת 18, היא תלמד לנהוג.`, x: `אחרי *when* מדברים על העתיד בהווה: *When she is 18*.` },
    { t: `c`, q: `Don't touch that! You ___ burn yourself.`, o: [`will`, `are`, `won't to`], he: `אל תיגע בזה! אתה תיכווה.`, x: `אזהרה או ניחוש: *will* + פועל בסיסי.` },
    { t: `tf`, q: `I'm going to study law at university.`, ok: true, he: `אני הולך ללמוד משפטים באוניברסיטה.`, x: `תוכנית: *am going to* + פועל בסיסי. המשפט תקין.` },
    { t: `tf`, q: `When I will finish work, I will call you.`, ok: false, fix: `When I finish work, I will call you.`, x: `אחרי *when* לא שמים *will*: *When I finish*.` },
    { t: `tf`, q: `They won't be home tonight.`, ok: true, he: `הם לא יהיו בבית הערב.`, x: `*won't* + *be* בצורת בסיס. המשפט תקין.` },
    { t: `tf`, q: `We going to travel to Japan.`, ok: false, fix: `We are going to travel to Japan.`, x: `חסר *are*! המבנה: *am / is / are* + *going to* + פועל.` },
    { t: `f`, q: `I will helping you with the dishes.`, bad: `helping`, fix: `help`, he: `אני אעזור לך עם הכלים.`, x: `אחרי *will* בא פועל בסיסי: *help*.` },
    { t: `f`, q: `He is going to buys a new phone.`, bad: `buys`, fix: `buy`, he: `הוא הולך לקנות טלפון חדש.`, x: `אחרי *going to* בא פועל בסיסי, בלי *s*: *buy*.` },
    { t: `o`, a: `I will see you tomorrow.`, alt: [`Tomorrow I will see you.`], he: `אראה אותך מחר.`, x: `*will* + פועל בסיסי (*see*).` },
    { t: `o`, a: `What are you going to do this weekend?`, he: `מה אתה הולך לעשות בסוף השבוע?`, x: `מילת שאלה + *are* + נושא + *going to* + פועל.` }
  ]
},

pf: {
  name: `הווה מושלם`, en: `Present Perfect`,
  desc: `*have/has + V3*: ניסיון, עד עכשיו, *for/since*, ולמה לא עם *yesterday*.`,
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
    { t: `c`, q: `Oh no! I ___ my keys. I can't find them anywhere.`, o: [`have lost`, `lose`, `have lose`], he: `אוי לא! איבדתי את המפתחות. אני לא מוצא אותם בשום מקום.`, x: `קרה בעבר, והתוצאה חשובה עכשיו (אין מפתחות), ולכן *have lost*.` },
    { t: `c`, q: `I ___ never seen snow.`, o: [`have`, `has`, `am`], he: `אף פעם לא ראיתי שלג.`, x: `עם *I*: *have* + צורה שלישית (*seen*).` },
    { t: `c`, q: `She ___ already eaten lunch.`, o: [`has`, `have`, `is`], he: `היא כבר אכלה ארוחת צהריים.`, x: `עם *she*: *has* + צורה שלישית (*eaten*).` },
    { t: `c`, q: `Have you ever ___ to London?`, o: [`been`, `was`, `be`], he: `היית פעם בלונדון?`, x: `*Have you ever been* = היית פעם. *been* היא הצורה השלישית של *be*.` },
    { t: `c`, q: `We have lived here ___ we were children.`, o: [`since`, `for`, `from`], he: `אנחנו גרים כאן מאז שהיינו ילדים.`, x: `*since* + נקודת התחלה ("מאז ש...").` },
    { t: `c`, q: `He has worked at the bank ___ six months.`, o: [`for`, `since`, `ago`], he: `הוא עובד בבנק כבר שישה חודשים.`, x: `*for* + משך זמן (*six months*).` },
    { t: `c`, q: `I ___ my homework yet.`, o: [`haven't finished`, `haven't finish`, `hasn't finished`], he: `עוד לא סיימתי את שיעורי הבית.`, x: `עם *I*: *haven't* + צורה שלישית (*finished*). *yet* בא בסוף.` },
    { t: `c`, q: `She has just ___ the house.`, o: [`left`, `leave`, `leaved`], he: `היא בדיוק יצאה מהבית.`, x: `*has just* + צורה שלישית. *leave* חריג: *left*.` },
    { t: `c`, q: `I ___ him yesterday at the mall.`, o: [`saw`, `have seen`, `have saw`], he: `ראיתי אותו אתמול בקניון.`, x: `עם זמן מוגדר בעבר (*yesterday*) רק עבר פשוט: *saw*.` },
    { t: `c`, q: `How long ___ you known Dana?`, o: [`have`, `did`, `are`], he: `כמה זמן אתה מכיר את דנה?`, x: `משהו שנמשך עד עכשיו: *How long have you known...?*` },
    { t: `c`, q: `They ___ written three books together.`, o: [`have`, `has`, `are`], he: `הם כתבו שלושה ספרים ביחד.`, x: `*They* + *have* + צורה שלישית (*written*).` },
    { t: `tf`, q: `I have never ridden a horse.`, ok: true, he: `אף פעם לא רכבתי על סוס.`, x: `ניסיון בחיים: *have never* + צורה שלישית (*ridden*). המשפט תקין.` },
    { t: `tf`, q: `She has went to the store.`, ok: false, fix: `She has gone to the store.`, x: `אחרי *has* באה צורה שלישית: *gone*, לא *went*.` },
    { t: `tf`, q: `We have been friends since 2015.`, ok: true, he: `אנחנו חברים מאז 2015.`, x: `*since* + נקודת התחלה (שנה). המשפט תקין.` },
    { t: `tf`, q: `He has finished the project last week.`, ok: false, fix: `He finished the project last week.`, x: `עם *last week* (זמן מוגדר בעבר) רק עבר פשוט: *finished*.` },
    { t: `f`, q: `I has been to Rome twice.`, bad: `has`, fix: `have`, he: `הייתי ברומא פעמיים.`, x: `עם *I*: *have*, לא *has*.` },
    { t: `f`, q: `They have knew each other for years.`, bad: `knew`, fix: `known`, he: `הם מכירים זה את זה כבר שנים.`, x: `אחרי *have* באה צורה שלישית: *known*.` },
    { t: `o`, a: `Have you finished your homework yet?`, he: `כבר סיימת את שיעורי הבית?`, x: `שאלה: *Have* + נושא + צורה שלישית, ו-*yet* בסוף.` },
    { t: `o`, a: `My parents have just bought a new car.`, he: `ההורים שלי בדיוק קנו מכונית חדשה.`, x: `*have just* + צורה שלישית: *just* בא בין *have* לפועל.` }
  ]
},

wo: {
  name: `סדר מילים`, en: `Word Order`,
  desc: `התואר לפני השם, *always* לפני הפועל, ומקום לפני זמן.`,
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
    { t: `c`, q: `I met ___ today.`, o: [`an interesting man`, `a man interesting`, `man an interesting`], he: `פגשתי היום איש מעניין.`, x: `מילית, תואר ושם עצם. ושימו לב: *an*, בגלל *interesting*.` },
    { t: `o`, a: `I always brush my teeth before bed.`, alt: [`Before bed I always brush my teeth.`], he: `אני תמיד מצחצח שיניים לפני השינה.`, x: `מילת תדירות (*always*) באה לפני הפועל הראשי (*brush*).` },
    { t: `o`, a: `We stayed in a cheap hotel.`, he: `נשארנו במלון זול.`, x: `שם התואר (*cheap*) בא לפני שם העצם (*hotel*), הפוך מעברית.` },
    { t: `o`, a: `What do you usually eat for breakfast?`, he: `מה אתה בדרך כלל אוכל לארוחת בוקר?`, x: `מילת שאלה + *do* + נושא + *usually* + פועל. *usually* בא לפני הפועל הראשי.` },
    { t: `o`, a: `He is never on time.`, he: `הוא אף פעם לא מגיע בזמן.`, x: `עם *be* מילת התדירות באה אחריו: *is never*.` },
    { t: `o`, a: `I played football in the park yesterday.`, alt: [`Yesterday I played football in the park.`], he: `שיחקתי כדורגל בפארק אתמול.`, x: `מקום (*in the park*) לפני זמן (*yesterday*).` },
    { t: `o`, a: `My little brother loves chocolate cake.`, he: `אחי הקטן אוהב עוגת שוקולד.`, x: `שם התואר לפני שם העצם: *my little brother*. ואחר כך נושא, פועל, מושא.` },
    { t: `c`, q: `She ___.`, o: [`plays the piano very well`, `plays very well the piano`, `very well plays the piano`], he: `היא מנגנת בפסנתר טוב מאוד.`, x: `לא מפרידים בין הפועל למושא: *plays the piano*, ורק אחר כך *very well*.` },
    { t: `c`, q: `We ___ to the beach on Saturdays.`, o: [`often go`, `go often`, `often goes`], he: `אנחנו הולכים לים לעתים קרובות בשבתות.`, x: `*often* בא לפני הפועל הראשי: *often go*. ועם *we* הפועל בלי *s*.` },
    { t: `c`, q: `It's ___.`, o: [`a very expensive car`, `a car very expensive`, `very a expensive car`], he: `זאת מכונית מאוד יקרה.`, x: `שם התואר, וה-*very* שלפניו, באים לפני שם העצם: *a very expensive car*.` },
    { t: `c`, q: `___ live?`, o: [`Where does she`, `Where she`, `Where she does`], he: `איפה היא גרה?`, x: `בשאלה: מילת שאלה, פועל עזר (*does*), נושא, פועל.` },
    { t: `c`, q: `My father ___ tired after work.`, o: [`is usually`, `usually is`, `usually`], he: `אבא שלי בדרך כלל עייף אחרי העבודה.`, x: `עם *be* מילת התדירות באה אחריו: *is usually*.` },
    { t: `c`, q: `I ___ in the morning.`, o: [`never drink coffee`, `drink never coffee`, `never coffee drink`], he: `אני אף פעם לא שותה קפה בבוקר.`, x: `*never* לפני הפועל, והמושא (*coffee*) מיד אחרי הפועל.` },
    { t: `c`, q: `They live in ___.`, o: [`a quiet street`, `a street quiet`, `quiet a street`], he: `הם גרים ברחוב שקט.`, x: `שם התואר לפני שם העצם: *a quiet street*.` },
    { t: `c`, q: `___ to the cinema last night?`, o: [`Did you go`, `You did go`, `Went you`], he: `הלכת לקולנוע אתמול בלילה?`, x: `שאלה בעבר: *Did* + נושא + פועל בסיסי.` },
    { t: `tf`, q: `He drinks always milk before bed.`, ok: false, fix: `He always drinks milk before bed.`, x: `*always* בא לפני הפועל הראשי: *always drinks*.` },
    { t: `tf`, q: `I read the newspaper every morning.`, ok: true, he: `אני קורא את העיתון כל בוקר.`, x: `נושא, פועל, מושא, ובסוף הזמן. המשפט תקין.` },
    { t: `tf`, q: `She has a car red.`, ok: false, fix: `She has a red car.`, x: `שם התואר לפני שם העצם: *a red car*.` },
    { t: `tf`, q: `They are often late for class.`, ok: true, he: `הם מאחרים לשיעור לעתים קרובות.`, x: `עם *be* מילת התדירות באה אחריו: *are often*. המשפט תקין.` }
  ]
},

prep: {
  name: `in / on / at`, en: `Prepositions`,
  desc: `מתי *in*, מתי *on* ומתי *at*, בזמן ובמקום.`,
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
    { t: `c`, q: `I always drink coffee ___ the morning.`, o: [`in`, `on`, `at`], he: `אני תמיד שותה קפה בבוקר.`, x: `חלק מהיום, ולכן *in the morning*.` },
    { t: `c`, q: `The meeting is ___ Tuesday.`, o: [`on`, `in`, `at`], he: `הפגישה ביום שלישי.`, x: `עם ימים: *on*.` },
    { t: `c`, q: `We moved here ___ 2019.`, o: [`in`, `on`, `at`], he: `עברנו לכאן ב-2019.`, x: `עם שנה: *in*.` },
    { t: `c`, q: `I'll call you ___ noon.`, o: [`at`, `in`, `on`], he: `אתקשר אליך בצהריים.`, x: `*at noon*: נקודת זמן.` },
    { t: `c`, q: `The keys are ___ the table.`, o: [`on`, `in`, `at`], he: `המפתחות על השולחן.`, x: `על משטח: *on*.` },
    { t: `c`, q: `There's some milk ___ the fridge.`, o: [`in`, `on`, `at`], he: `יש קצת חלב במקרר.`, x: `בתוך: *in*.` },
    { t: `c`, q: `My dad is still ___ work.`, o: [`at`, `in`, `on`], he: `אבא שלי עדיין בעבודה.`, x: `*at work*: ביטוי קבוע, כמו *at home* ו-*at school*.` },
    { t: `c`, q: `We usually go on vacation ___ the summer.`, o: [`in`, `on`, `at`], he: `אנחנו בדרך כלל יוצאים לחופשה בקיץ.`, x: `עונה: *in*.` },
    { t: `c`, q: `Her party is ___ Friday night.`, o: [`on`, `in`, `at`], he: `המסיבה שלה ביום שישי בערב.`, x: `יום מסוים, גם עם חלק מהיום: *on Friday night*.` },
    { t: `c`, q: `The shop closes ___ 10 p.m.`, o: [`at`, `on`, `in`], he: `החנות נסגרת ב-10 בלילה.`, x: `שעה: *at*.` },
    { t: `c`, q: `Someone is ___ the door.`, o: [`at`, `on`, `in`], he: `מישהו בדלת.`, x: `בנקודה: *at the door*.` },
    { t: `tf`, q: `I'll see you in Sunday.`, ok: false, fix: `I'll see you on Sunday.`, x: `עם ימים: *on*.` },
    { t: `tf`, q: `There is a fly on the ceiling.`, ok: true, he: `יש זבוב על התקרה.`, x: `על משטח (גם תקרה): *on*. המשפט תקין.` },
    { t: `tf`, q: `We arrived at 6:30.`, ok: true, he: `הגענו ב-6:30.`, x: `שעה: *at*. המשפט תקין.` },
    { t: `tf`, q: `My grandparents live at Tiberias.`, ok: false, fix: `My grandparents live in Tiberias.`, x: `עיר: *in*.` },
    { t: `f`, q: `The book is in the shelf.`, bad: `in`, fix: `on`, he: `הספר על המדף.`, x: `על משטח: *on the shelf*.` },
    { t: `f`, q: `I love walking on the beach at the evening.`, bad: `at`, fix: `in`, he: `אני אוהב ללכת על החוף בערב.`, x: `חלקי היום: *in the evening* (אבל *at night*).` },
    { t: `o`, a: `The children are playing in the garden.`, he: `הילדים משחקים בגינה.`, x: `בתוך שטח: *in the garden*.` },
    { t: `o`, a: `We have a test on Thursday morning.`, alt: [`On Thursday morning we have a test.`], he: `יש לנו מבחן ביום חמישי בבוקר.`, x: `יום מסוים, גם עם חלק מהיום: *on Thursday morning*.` }
  ]
},

pron: {
  name: `כינויים ושייכות`, en: `Pronouns & Possessives`,
  desc: `*me/my/mine*, *his/her*, *its/it's*, *their/there/they're*.`,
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
    { t: `o`, a: `Is that car yours or theirs?`, he: `המכונית ההיא שלך או שלהם?`, x: `*yours* ו-*theirs* עומדים לבד, בלי שם עצם אחריהם.` },
    { t: `c`, q: `Maya lost ___ phone.`, o: [`her`, `his`, `she`], he: `מאיה איבדה את הטלפון שלה.`, x: `*Maya* היא בת, ולכן *her phone*.` },
    { t: `c`, q: `Can you help ___? I can't open this.`, o: [`me`, `I`, `my`], he: `אתה יכול לעזור לי? אני לא מצליח לפתוח את זה.`, x: `אחרי פועל (*help*) בא כינוי מושא: *me*.` },
    { t: `c`, q: `This isn't my bag. ___ is blue.`, o: [`Mine`, `My`, `Me`], he: `זה לא התיק שלי. שלי כחול.`, x: `לבד, בלי שם עצם: *Mine*.` },
    { t: `c`, q: `The kids are hungry. Let's give ___ some food.`, o: [`them`, `they`, `their`], he: `הילדים רעבים. בוא ניתן להם אוכל.`, x: `אחרי פועל בא כינוי מושא: *them*.` },
    { t: `c`, q: `___ going to be a great day!`, o: [`It's`, `Its`, `It`], he: `זה הולך להיות יום מעולה!`, x: `*It's* = *It is*. *Its* = שלו (שייכות).` },
    { t: `c`, q: `Dan and ___ are going to the movies.`, o: [`I`, `me`, `my`], he: `דן ואני הולכים לסרט.`, x: `בתפקיד הנושא (מי שעושה): *I*. בדיקה: מורידים את *Dan and* ונשאר *I am going*, לא *me am going*.` },
    { t: `c`, q: `Is this ___ coat or mine?`, o: [`your`, `yours`, `you're`], he: `זה המעיל שלך או שלי?`, x: `לפני שם עצם (*coat*): *your*.` },
    { t: `c`, q: `The bird hurt ___ wing.`, o: [`its`, `it's`, `his`], he: `הציפור פצעה את הכנף שלה.`, x: `שייכות של חיה: *its*. *it's* = *it is*.` },
    { t: `c`, q: `I think ___ right. Let's do it your way.`, o: [`you're`, `your`, `yours`], he: `אני חושב שאתה צודק. בוא נעשה את זה בדרך שלך.`, x: `*you're* = *you are*. כאן צריך "אתה" ופועל: *you're right*.` },
    { t: `c`, q: `Those books aren't ours. They're ___.`, o: [`theirs`, `their`, `there`], he: `הספרים האלה לא שלנו. הם שלהם.`, x: `לבד, בלי שם עצם: *theirs*.` },
    { t: `tf`, q: `Him and his wife live in Haifa.`, ok: false, fix: `He and his wife live in Haifa.`, x: `בתפקיד הנושא: *He*. *Him* הוא מושא (בא אחרי פועל).` },
    { t: `tf`, q: `Is that bike yours?`, ok: true, he: `האופניים האלה שלך?`, x: `לבד, בלי שם עצם: *yours*. המשפט תקין.` },
    { t: `tf`, q: `The teacher gave us a lot of homework.`, ok: true, he: `המורה נתן לנו הרבה שיעורי בית.`, x: `אחרי פועל בא כינוי מושא: *us*. המשפט תקין.` },
    { t: `tf`, q: `Your welcome!`, ok: false, fix: `You're welcome!`, x: `*You're* = *You are*. *Your* = שלך.` },
    { t: `f`, q: `She called my and asked for help.`, bad: `my`, fix: `me`, he: `היא התקשרה אליי וביקשה עזרה.`, x: `אחרי פועל (*called*) בא כינוי מושא: *me*.` },
    { t: `f`, q: `There car is parked outside.`, bad: `There`, fix: `Their`, he: `המכונית שלהם חונה בחוץ.`, x: `שייכות: *Their*. *There* = שם.` },
    { t: `o`, a: `Please tell her the truth.`, he: `בבקשה תגיד לה את האמת.`, x: `אחרי פועל (*tell*) בא כינוי מושא: *her*.` },
    { t: `o`, a: `This is my sister and her husband.`, he: `זאת אחותי ובעלה.`, x: `"אחותי" = *my sister*. "בעלה" (הבעל שלה) = *her husband*.` }
  ]
},

qty: {
  name: `כמויות`, en: `much / many / some / any`,
  desc: `דברים שסופרים ושלא סופרים, *much/many*, *a few/a little*, *some/any*.`,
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
    { t: `o`, a: `We don't have any homework today.`, he: `אין לנו שיעורי בית היום.`, x: `בשלילה: *any*. ואת *homework* לא סופרים.` },
    { t: `c`, q: `How ___ money do you need?`, o: [`much`, `many`, `a few`], he: `כמה כסף אתה צריך?`, x: `*money* לא סופרים, ולכן *How much*.` },
    { t: `c`, q: `There aren't ___ students in the class today.`, o: [`many`, `much`, `a little`], he: `אין הרבה תלמידים בכיתה היום.`, x: `*students* סופרים (רבים), ולכן *many*.` },
    { t: `c`, q: `I have ___ questions for you.`, o: [`some`, `any`, `much`], he: `יש לי כמה שאלות בשבילך.`, x: `במשפט חיובי: *some*.` },
    { t: `c`, q: `We don't have ___ bread left.`, o: [`any`, `some`, `many`], he: `לא נשאר לנו לחם.`, x: `בשלילה: *any*. *bread* לא סופרים, ולכן לא *many*.` },
    { t: `c`, q: `There are three ___ in my family.`, o: [`women`, `womans`, `woman`], he: `יש שלוש נשים במשפחה שלי.`, x: `רבים חריג: *woman* ← *women*.` },
    { t: `c`, q: `She drinks ___ water every day.`, o: [`a lot of`, `many`, `a few`], he: `היא שותה הרבה מים כל יום.`, x: `*water* לא סופרים. במשפט חיובי אומרים *a lot of*.` },
    { t: `c`, q: `Can I have ___ juice, please?`, o: [`some`, `any`, `many`], he: `אפשר לקבל קצת מיץ, בבקשה?`, x: `בבקשה, גם כשהיא שאלה, אומרים *some*.` },
    { t: `c`, q: `I only have ___ minutes. Let's be quick.`, o: [`a few`, `a little`, `much`], he: `יש לי רק כמה דקות. בוא נזדרז.`, x: `*minutes* סופרים, ולכן *a few*.` },
    { t: `c`, q: `Both of my ___ hurt after the long walk.`, o: [`feet`, `foots`, `foot`], he: `שתי כפות הרגליים שלי כואבות אחרי ההליכה הארוכה.`, x: `רבים חריג: *foot* ← *feet*.` },
    { t: `c`, q: `We bought new ___ for the living room.`, o: [`furniture`, `furnitures`, `a furniture`], he: `קנינו רהיטים חדשים לסלון.`, x: `*furniture* באנגלית לא סופרים: אין *furnitures* ואין *a furniture*.` },
    { t: `tf`, q: `How many homework do we have?`, ok: false, fix: `How much homework do we have?`, x: `*homework* לא סופרים, ולכן *How much*.` },
    { t: `tf`, q: `There are a few apples on the table.`, ok: true, he: `יש כמה תפוחים על השולחן.`, x: `*apples* סופרים: *a few*. המשפט תקין.` },
    { t: `tf`, q: `I don't have some money.`, ok: false, fix: `I don't have any money.`, x: `בשלילה: *any*.` },
    { t: `tf`, q: `Many people were at the concert.`, ok: true, he: `הרבה אנשים היו בהופעה.`, x: `*people* זה רבים (של *person*), ולכן *many*. המשפט תקין.` },
    { t: `f`, q: `Can you give me some advices?`, bad: `advices`, fix: `advice`, he: `אתה יכול לתת לי כמה עצות?`, x: `*advice* לא סופרים: אין *advices*. אומרים *some advice*.` },
    { t: `f`, q: `There is many cars on the road.`, bad: `is`, fix: `are`, he: `יש הרבה מכוניות על הכביש.`, x: `*many cars* זה רבים, ולכן *There are*.` },
    { t: `o`, a: `How many brothers do you have?`, he: `כמה אחים יש לך?`, x: `*brothers* סופרים: *How many*.` },
    { t: `o`, a: `There is a little sugar in my tea.`, he: `יש קצת סוכר בתה שלי.`, x: `*sugar* לא סופרים: *a little*.` }
  ]
},

comp: {
  name: `השוואה`, en: `Comparatives & Superlatives`,
  desc: `*bigger than*, *more interesting*, *the best*.`,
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
    { t: `tf`, q: `Your English is better than mine.`, ok: true, he: `האנגלית שלך טובה יותר משלי.`, x: `*good* ← *better*, ואחריו *than*. תקין!` },
    { t: `c`, q: `My bag is ___ than yours.`, o: [`heavier`, `heavyer`, `more heavy`], he: `התיק שלי כבד יותר משלך.`, x: `*heavy* נגמר ב-*y*: *heavier*.` },
    { t: `c`, q: `This is the ___ movie I have ever seen.`, o: [`worst`, `baddest`, `worse`], he: `זה הסרט הכי גרוע שראיתי אי פעם.`, x: `חריג: *bad*, *worse*, *the worst*.` },
    { t: `c`, q: `A train is ___ than a bus.`, o: [`faster`, `more fast`, `fastest`], he: `רכבת מהירה יותר מאוטובוס.`, x: `מילה קצרה: *fast* ← *faster*. אחרי השוואה בא *than*.` },
    { t: `c`, q: `She is the ___ student in the class.`, o: [`most intelligent`, `intelligentest`, `more intelligent`], he: `היא התלמידה הכי חכמה בכיתה.`, x: `מילה ארוכה: *the most intelligent*.` },
    { t: `c`, q: `Your idea is ___ than mine.`, o: [`better`, `gooder`, `more good`], he: `הרעיון שלך טוב יותר משלי.`, x: `חריג: *good* ← *better*.` },
    { t: `c`, q: `It was ___ day of the year.`, o: [`the hottest`, `the hotter`, `hottest`], he: `זה היה היום הכי חם בשנה.`, x: `"הכי" = *the* + *est*. ב-*hot* ה-*t* מוכפלת: *the hottest*.` },
    { t: `c`, q: `My new phone is ___ my old one.`, o: [`as fast as`, `as fast than`, `fast as`], he: `הטלפון החדש שלי מהיר כמו הישן.`, x: `שוויון: *as* + תואר + *as*.` },
    { t: `c`, q: `This chair is ___ than that one.`, o: [`more comfortable`, `comfortabler`, `most comfortable`], he: `הכיסא הזה נוח יותר מההוא.`, x: `מילה ארוכה: *more comfortable*.` },
    { t: `c`, q: `Math is ___ than history for me.`, o: [`easier`, `more easy`, `easyer`], he: `מתמטיקה קלה לי יותר מהיסטוריה.`, x: `*easy* ← *easier* (ה-*y* הופך ל-*i*).` },
    { t: `c`, q: `He is ___ person I know.`, o: [`the kindest`, `the kinder`, `kindest`], he: `הוא האדם הכי נחמד שאני מכיר.`, x: `"הכי" = *the* + *est*: *the kindest*.` },
    { t: `tf`, q: `My house is more big than yours.`, ok: false, fix: `My house is bigger than yours.`, x: `מילה קצרה: *bigger*, לא *more big*.` },
    { t: `tf`, q: `This is the most beautiful beach in Israel.`, ok: true, he: `זה החוף הכי יפה בישראל.`, x: `מילה ארוכה: *the most beautiful*. המשפט תקין.` },
    { t: `tf`, q: `He runs faster then me.`, ok: false, fix: `He runs faster than me.`, x: `בהשוואה אומרים *than* (עם *a*). *then* = אז.` },
    { t: `tf`, q: `My sister is younger than me.`, ok: true, he: `אחותי צעירה ממני.`, x: `*young* ← *younger*, ואחריו *than*. המשפט תקין.` },
    { t: `f`, q: `This is the more interesting book I've read.`, bad: `more`, fix: `most`, he: `זה הספר הכי מעניין שקראתי.`, x: `"הכי" = *the most*, לא *the more*.` },
    { t: `f`, q: `She is more taller than her brother.`, bad: `more`, fix: ``, he: `היא גבוהה יותר מאחיה.`, x: `לא משלבים את שתי הדרכים: *taller* לבד, בלי *more*.` },
    { t: `o`, a: `Who is the tallest player on the team?`, he: `מי השחקן הכי גבוה בקבוצה?`, x: `"הכי" = *the tallest*.` },
    { t: `o`, a: `My English is not as good as yours.`, he: `האנגלית שלי לא טובה כמו שלך.`, x: `שוויון בשלילה: *not as* + תואר + *as*.` }
  ]
},

mod: {
  name: `פעלים מודליים`, en: `can / must / should / have to`,
  desc: `יכולת, חובה ועצה. ובלי *to* ובלי *s* אחריהם.`,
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
    { t: `c`, q: `Do you ___ wear a uniform at school?`, o: [`have to`, `must`, `should to`], he: `אתם חייבים ללבוש תלבושת אחידה בבית הספר?`, x: `אחרי *Do you* צריך פועל, ולכן *have to*. (*must* לא בא אחרי *do*.)` },
    { t: `c`, q: `You ___ wear a seatbelt in the car. It's the law.`, o: [`have to`, `don't have to`, `can't`], he: `חייבים לחגור חגורת בטיחות ברכב. זה החוק.`, x: `חובה מבחוץ (חוק): *have to*.` },
    { t: `c`, q: `___ you speak French?`, o: [`Can`, `Do can`, `Are`], he: `אתה יודע לדבר צרפתית?`, x: `שאלה עם *can*: *Can* + נושא + פועל, בלי *do*.` },
    { t: `c`, q: `You ___ eat that. It's poisonous!`, o: [`mustn't`, `don't have to`, `should`], he: `אסור לך לאכול את זה. זה רעיל!`, x: `אסור: *mustn't*.` },
    { t: `c`, q: `It's cold outside. You ___ take a jacket.`, o: [`should`, `shouldn't`, `mustn't`], he: `קר בחוץ. כדאי שתיקח מעיל.`, x: `עצה: *should*.` },
    { t: `c`, q: `He ___ come to the party. He's sick.`, o: [`can't`, `can to`, `cans`], he: `הוא לא יכול לבוא למסיבה. הוא חולה.`, x: `*can't* + פועל בסיסי.` },
    { t: `c`, q: `She ___ work on Saturdays. It's her day off.`, o: [`doesn't have to`, `mustn't`, `has not to`], he: `היא לא צריכה לעבוד בשבת. זה היום החופשי שלה.`, x: `לא חייבת: *doesn't have to*. (*mustn't* = אסור.)` },
    { t: `c`, q: `When I was a child, I ___ climb trees very fast.`, o: [`could`, `can`, `could to`], he: `כשהייתי ילד, יכולתי לטפס על עצים מהר מאוד.`, x: `יכולת בעבר: *could*.` },
    { t: `c`, q: `You ___ be so rude. It's not nice.`, o: [`shouldn't`, `should`, `don't should`], he: `לא כדאי שתהיה כל כך גס. זה לא יפה.`, x: `עצה בשלילה: *shouldn't*.` },
    { t: `c`, q: `Do we ___ bring our own food?`, o: [`have to`, `must`, `can to`], he: `אנחנו צריכים להביא אוכל משלנו?`, x: `בשאלה עם *have to* צריך *do*: *Do we have to...?*` },
    { t: `c`, q: `I'm sorry, I ___ help you right now. I'm busy.`, o: [`can't`, `mustn't`, `don't can`], he: `מצטער, אני לא יכול לעזור לך עכשיו. אני עסוק.`, x: `אי אפשר (חוסר יכולת): *can't*.` },
    { t: `tf`, q: `You should to drink more water.`, ok: false, fix: `You should drink more water.`, x: `אחרי *should* אין *to*.` },
    { t: `tf`, q: `She can't drive yet. She's only 15.`, ok: true, he: `היא עוד לא יכולה לנהוג. היא רק בת 15.`, x: `*can't* + פועל בסיסי. המשפט תקין.` },
    { t: `tf`, q: `Does she can swim?`, ok: false, fix: `Can she swim?`, x: `עם *can* לא משתמשים ב-*does*: *Can she swim?*` },
    { t: `tf`, q: `We must be quiet in the library.`, ok: true, he: `אנחנו חייבים לשמור על שקט בספרייה.`, x: `חובה: *must* + פועל בסיסי (*be*). המשפט תקין.` },
    { t: `f`, q: `He musts finish the work today.`, bad: `musts`, fix: `must`, he: `הוא חייב לסיים את העבודה היום.`, x: `למודאל אין *s*: *He must*.` },
    { t: `f`, q: `They have to leaving at six.`, bad: `leaving`, fix: `leave`, he: `הם צריכים לצאת בשש.`, x: `אחרי *have to* בא פועל בסיסי: *leave*.` },
    { t: `o`, a: `Can I borrow your pen?`, he: `אפשר לשאול את העט שלך?`, x: `בקשת רשות: *Can I* + פועל בסיסי.` },
    { t: `o`, a: `You don't have to come with us.`, he: `אתה לא חייב לבוא איתנו.`, x: `*don't have to* = לא חייבים (אבל מותר).` }
  ]
},

cond: {
  name: `משפטי תנאי`, en: `If: Conditionals`,
  desc: `*If it rains...* / *If I were rich...* בלי *will* בחלק של *if*.`,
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
    { t: `c`, q: `If we leave now, we ___ the train.`, o: [`will catch`, `would caught`, `caught`], he: `אם נצא עכשיו, נתפוס את הרכבת.`, x: `*If* והווה (*leave*), ולכן *will* ופועל.` },
    { t: `c`, q: `If you ___ water to 100 degrees, it boils.`, o: [`heat`, `will heat`, `heated`], he: `אם מחממים מים ל-100 מעלות, הם רותחים.`, x: `תנאי אפס (עובדה): *If* + הווה, ואחר כך הווה.` },
    { t: `c`, q: `If I see Dan, I ___ him.`, o: [`will tell`, `would told`, `tell will`], he: `אם אראה את דן, אגיד לו.`, x: `תנאי ראשון: *If* + הווה, ואחר כך *will* + פועל.` },
    { t: `c`, q: `If I ___ you, I would study harder.`, o: [`were`, `be`, `would be`], he: `אם הייתי במקומך, הייתי לומד יותר.`, x: `*If I were you* = אם הייתי במקומך. בתנאי השני אומרים *were*, גם עם *I*.` },
    { t: `c`, q: `If she ___ harder, she would pass the test.`, o: [`studied`, `studies`, `will study`], he: `אם היא הייתה לומדת יותר, היא הייתה עוברת את המבחן.`, x: `תנאי שני: *If* + עבר (*studied*), ואחר כך *would*.` },
    { t: `c`, q: `We ___ go to the beach if it's sunny tomorrow.`, o: [`will`, `would`, `are`], he: `נלך לים אם יהיה שמשי מחר.`, x: `תנאי ראשון: *will* + פועל, והחלק של *if* בהווה.` },
    { t: `c`, q: `If I won the lottery, I ___ buy a big house.`, o: [`would`, `will`, `am`], he: `אם הייתי זוכה בלוטו, הייתי קונה בית גדול.`, x: `תנאי שני: *If* + עבר (*won*), ואחר כך *would*.` },
    { t: `c`, q: `If you don't hurry, you ___ miss the bus.`, o: [`will`, `would`, `are`], he: `אם לא תמהר, תפספס את האוטובוס.`, x: `תנאי ראשון: *If* + הווה (*don't hurry*), ואחר כך *will*.` },
    { t: `c`, q: `If plants don't get water, they ___.`, o: [`die`, `would die`, `died`], he: `אם צמחים לא מקבלים מים, הם מתים.`, x: `עובדה כללית (תנאי אפס): הווה בשני החלקים.` },
    { t: `c`, q: `If I ___ his number, I would call him.`, o: [`knew`, `know`, `will know`], he: `אם הייתי יודע את המספר שלו, הייתי מתקשר אליו.`, x: `תנאי שני: *If* + עבר (*knew*), ואחר כך *would*.` },
    { t: `c`, q: `What will you do if you ___ the job?`, o: [`don't get`, `won't get`, `wouldn't get`], he: `מה תעשה אם לא תקבל את העבודה?`, x: `בחלק של *if* לא שמים *will*: *if you don't get*.` },
    { t: `tf`, q: `If I had wings, I would fly.`, ok: true, he: `אם היו לי כנפיים, הייתי עף.`, x: `תנאי שני (דמיוני): *If* + עבר, ואחר כך *would* + פועל. המשפט תקין.` },
    { t: `tf`, q: `If she will call, tell her I'm busy.`, ok: false, fix: `If she calls, tell her I'm busy.`, x: `בחלק של *if* לא שמים *will*: *If she calls*.` },
    { t: `tf`, q: `I would buy that car if I had the money.`, ok: true, he: `הייתי קונה את המכונית הזאת אם היה לי כסף.`, x: `תנאי שני בסדר הפוך: *would* + פועל, ואחר כך *if* + עבר. המשפט תקין.` },
    { t: `tf`, q: `If I were rich, I will travel a lot.`, ok: false, fix: `If I were rich, I would travel a lot.`, x: `תנאי שני (דמיוני): אחרי *If I were* בא *would*, לא *will*.` },
    { t: `f`, q: `If you will need help, call me.`, bad: `will`, fix: ``, he: `אם תצטרך עזרה, תתקשר אליי.`, x: `בחלק של *if* לא שמים *will*: *If you need help*.` },
    { t: `f`, q: `If I had time, I will help you.`, bad: `will`, fix: `would`, he: `אם היה לי זמן, הייתי עוזר לך.`, x: `תנאי שני: *If* + עבר (*had*), ואחר כך *would*.` },
    { t: `o`, a: `If you mix blue and yellow, you get green.`, alt: [`You get green if you mix blue and yellow.`], he: `אם מערבבים כחול וצהוב, מקבלים ירוק.`, x: `תנאי אפס (עובדה): הווה בשני החלקים.` },
    { t: `o`, a: `What would you do if you were me?`, he: `מה היית עושה אם היית במקומי?`, x: `תנאי שני: *would* + פועל, ו-*if* + *were*.` }
  ]
},

pas: {
  name: `סביל`, en: `Passive Voice`,
  desc: `*is made / was built*, כשהפעולה חשובה יותר ממי שעשה אותה.`,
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
    { t: `c`, q: `Hebrew ___ from right to left.`, o: [`is written`, `writes`, `is write`], he: `עברית נכתבת מימין לשמאל.`, x: `כותבים אותה, ולכן סביל: *is written* (*write, wrote, written*).` },
    { t: `c`, q: `This song ___ by a famous singer in 1985.`, o: [`was written`, `wrote`, `is written`], he: `השיר הזה נכתב על ידי זמר מפורסם ב-1985.`, x: `סביל בעבר: *was* + צורה שלישית (*written*).` },
    { t: `c`, q: `Cars ___ in this factory.`, o: [`are made`, `make`, `are make`], he: `מכוניות מיוצרות במפעל הזה.`, x: `סביל בהווה: *are* + צורה שלישית (*made*).` },
    { t: `c`, q: `The window ___ by the kids yesterday.`, o: [`was broken`, `broke`, `is broken`], he: `החלון נשבר על ידי הילדים אתמול.`, x: `סביל בעבר: *was* + צורה שלישית (*broken*).` },
    { t: `c`, q: `The room ___ every day.`, o: [`is cleaned`, `cleans`, `is cleaning`], he: `החדר מנוקה כל יום.`, x: `החדר לא מנקה, מנקים אותו: סביל בהווה: *is* + צורה שלישית (*cleaned*).` },
    { t: `c`, q: `The tickets can ___ online.`, o: [`be bought`, `bought`, `be buy`], he: `אפשר לקנות את הכרטיסים באינטרנט.`, x: `סביל עם מודאל: *can* + *be* + צורה שלישית (*bought*).` },
    { t: `c`, q: `The pyramids ___ thousands of years ago.`, o: [`were built`, `built`, `was built`], he: `הפירמידות נבנו לפני אלפי שנים.`, x: `*The pyramids* זה רבים, ובעבר: *were built*.` },
    { t: `c`, q: `This cake ___ by my grandmother.`, o: [`was made`, `made`, `was make`], he: `העוגה הזאת הוכנה על ידי סבתא שלי.`, x: `סביל בעבר: *was* + צורה שלישית (*made*).` },
    { t: `c`, q: `Many languages ___ in India.`, o: [`are spoken`, `speak`, `are speak`], he: `מדברים הרבה שפות בהודו.`, x: `סביל בהווה ברבים: *are* + צורה שלישית (*spoken*).` },
    { t: `c`, q: `The criminal ___ last night.`, o: [`was arrested`, `arrested`, `is arrest`], he: `הפושע נעצר אתמול בלילה.`, x: `סביל בעבר: *was* + צורה שלישית (*arrested*).` },
    { t: `c`, q: `Phones must ___ off during the show.`, o: [`be turned`, `turned`, `be turn`], he: `חובה לכבות טלפונים במהלך ההופעה.`, x: `מודאל + *be* + צורה שלישית: *must be turned off*.` },
    { t: `tf`, q: `The car was washed by my brother.`, ok: true, he: `המכונית נשטפה על ידי אחי.`, x: `*was* + צורה שלישית, ו-*by* למי שעשה. המשפט תקין.` },
    { t: `tf`, q: `The letter was write by hand.`, ok: false, fix: `The letter was written by hand.`, x: `אחרי *was* צריך צורה שלישית: *written*.` },
    { t: `tf`, q: `These houses was built last year.`, ok: false, fix: `These houses were built last year.`, x: `*These houses* זה רבים: *were built*.` },
    { t: `tf`, q: `Rice is eaten all over the world.`, ok: true, he: `אוכלים אורז בכל העולם.`, x: `סביל בהווה: *is* + צורה שלישית (*eaten*). המשפט תקין.` },
    { t: `f`, q: `The emails are send every morning.`, bad: `send`, fix: `sent`, he: `המיילים נשלחים כל בוקר.`, x: `אחרי *are* בסביל צריך צורה שלישית: *sent*.` },
    { t: `f`, q: `The doors is locked at night.`, bad: `is`, fix: `are`, he: `הדלתות ננעלות בלילה.`, x: `*The doors* זה רבים: *are locked*.` },
    { t: `o`, a: `The money was found under the bed.`, he: `הכסף נמצא מתחת למיטה.`, x: `סביל בעבר: *was* + צורה שלישית (*found*).` },
    { t: `o`, a: `This room is used for meetings.`, he: `החדר הזה משמש לפגישות.`, x: `סביל בהווה: *is* + צורה שלישית (*used*).` }
  ]
},

ger: {
  name: `ing מול to`, en: `Gerund & Infinitive`,
  desc: `*enjoy doing*, *want to do*. איזה פועל בא אחרי איזה.`,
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
    { t: `o`, a: `They need to leave before midnight.`, he: `הם צריכים לצאת לפני חצות.`, x: `*need* ואחריו *to* ופועל.` },
    { t: `c`, q: `I hope ___ you soon.`, o: [`to see`, `seeing`, `see`], he: `אני מקווה לראות אותך בקרוב.`, x: `אחרי *hope* בא *to* + פועל.` },
    { t: `c`, q: `She keeps ___ the same question.`, o: [`asking`, `to ask`, `ask`], he: `היא ממשיכה לשאול את אותה שאלה.`, x: `אחרי *keep* בא *ing*.` },
    { t: `c`, q: `We plan ___ to Italy next summer.`, o: [`to travel`, `travelling`, `travel`], he: `אנחנו מתכננים לנסוע לאיטליה בקיץ הבא.`, x: `אחרי *plan* בא *to* + פועל.` },
    { t: `c`, q: `He avoided ___ my question.`, o: [`answering`, `to answer`, `answer`], he: `הוא נמנע מלענות על השאלה שלי.`, x: `אחרי *avoid* בא *ing*.` },
    { t: `c`, q: `I'm tired of ___ for the bus.`, o: [`waiting`, `to wait`, `wait`], he: `נמאס לי לחכות לאוטובוס.`, x: `אחרי מילת יחס (*of*) תמיד *ing*.` },
    { t: `c`, q: `Would you like ___ something?`, o: [`to drink`, `drinking`, `drink`], he: `אתה רוצה לשתות משהו?`, x: `אחרי *would like* בא *to* + פועל.` },
    { t: `c`, q: `___ English is fun.`, o: [`Learning`, `Learn`, `To learning`], he: `ללמוד אנגלית זה כיף.`, x: `פועל בתפקיד הנושא מקבל *ing*: *Learning English*.` },
    { t: `c`, q: `My son is learning ___ a bike.`, o: [`to ride`, `riding`, `ride`], he: `הבן שלי לומד לרכוב על אופניים.`, x: `אחרי *learn* בא *to* + פועל.` },
    { t: `c`, q: `She suggested ___ a movie.`, o: [`watching`, `to watch`, `watch`], he: `היא הציעה לראות סרט.`, x: `אחרי *suggest* בא *ing*.` },
    { t: `c`, q: `Thank you for ___ me.`, o: [`helping`, `to help`, `help`], he: `תודה שעזרת לי.`, x: `אחרי מילת יחס (*for*) תמיד *ing*.` },
    { t: `tf`, q: `I need to buy some milk.`, ok: true, he: `אני צריך לקנות חלב.`, x: `אחרי *need* בא *to* + פועל. המשפט תקין.` },
    { t: `tf`, q: `He enjoys to cook for his family.`, ok: false, fix: `He enjoys cooking for his family.`, x: `אחרי *enjoy* בא *ing*: *enjoys cooking*.` },
    { t: `tf`, q: `She started to cry.`, ok: true, he: `היא התחילה לבכות.`, x: `אחרי *start* מתאימים גם *to* וגם *ing*. המשפט תקין.` },
    { t: `tf`, q: `Do you mind to wait a minute?`, ok: false, fix: `Do you mind waiting a minute?`, x: `אחרי *mind* בא *ing*: *mind waiting*.` },
    { t: `f`, q: `I decided learning Spanish.`, bad: `learning`, fix: `to learn`, he: `החלטתי ללמוד ספרדית.`, x: `אחרי *decide* בא *to* + פועל: *decided to learn*.` },
    { t: `f`, q: `She is afraid of fly.`, bad: `fly`, fix: `flying`, he: `היא מפחדת לטוס.`, x: `אחרי מילת יחס (*of*) תמיד *ing*: *afraid of flying*.` },
    { t: `o`, a: `I practice playing the guitar every day.`, alt: [`Every day I practice playing the guitar.`], he: `אני מתאמן בנגינה בגיטרה כל יום.`, x: `אחרי *practice* בא *ing*: *practice playing*.` },
    { t: `o`, a: `We want to go to the beach.`, he: `אנחנו רוצים ללכת לים.`, x: `אחרי *want* בא *to* + פועל.` }
  ]
},

rel: {
  name: `who / which / where`, en: `Relative Clauses`,
  desc: `"ש..." באנגלית: *who* לאנשים, *which* לדברים, *where* למקומות.`,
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
    { t: `tf`, q: `The people who live here are very friendly.`, ok: true, he: `האנשים שגרים כאן חברותיים מאוד.`, x: `*people* הם אנשים, ולכן *who*. תקין!` },
    { t: `c`, q: `The woman ___ lives upstairs is a doctor.`, o: [`who`, `which`, `where`], he: `האישה שגרה למעלה היא רופאה.`, x: `לאנשים: *who*.` },
    { t: `c`, q: `I lost the ring ___ my mother gave me.`, o: [`which`, `who`, `where`], he: `איבדתי את הטבעת שאמא שלי נתנה לי.`, x: `לחפצים: *which*.` },
    { t: `c`, q: `This is the school ___ I studied.`, o: [`where`, `which`, `who`], he: `זה בית הספר שבו למדתי.`, x: `למקומות: *where*.` },
    { t: `c`, q: `He's the boy ___ dog bit me.`, o: [`whose`, `who`, `who's`], he: `זה הילד שהכלב שלו נשך אותי.`, x: `"שהכלב שלו" = *whose dog*.` },
    { t: `c`, q: `Do you know anyone ___ speaks Chinese?`, o: [`who`, `which`, `where`], he: `אתה מכיר מישהו שמדבר סינית?`, x: `לאנשים: *who*.` },
    { t: `c`, q: `The cake ___ you made was delicious.`, o: [`that`, `who`, `where`], he: `העוגה שהכנת הייתה טעימה.`, x: `*that* מתאים לחפצים (כמו *which*).` },
    { t: `c`, q: `That's the hotel ___ we stayed last summer.`, o: [`where`, `which`, `who`], he: `זה המלון שבו נשארנו בקיץ שעבר.`, x: `מקום ("שבו"): *where*.` },
    { t: `c`, q: `The students ___ passed the test got a prize.`, o: [`who`, `which`, `whose`], he: `התלמידים שעברו את המבחן קיבלו פרס.`, x: `לאנשים: *who*.` },
    { t: `c`, q: `I have a friend ___ mother is a famous singer.`, o: [`whose`, `who`, `which`], he: `יש לי חבר שאמא שלו זמרת מפורסמת.`, x: `"שאמא שלו" = *whose mother*.` },
    { t: `c`, q: `Where is the box ___ was on the table?`, o: [`that`, `who`, `where`], he: `איפה הקופסה שהייתה על השולחן?`, x: `לחפצים: *that* (או *which*).` },
    { t: `tf`, q: `The man who called you is my uncle.`, ok: true, he: `האיש שהתקשר אליך הוא הדוד שלי.`, x: `לאנשים: *who*. המשפט תקין.` },
    { t: `tf`, q: `The movie which we saw it was amazing.`, ok: false, fix: `The movie which we saw was amazing.`, x: `לא חוזרים על הכינוי: בלי *it*.` },
    { t: `tf`, q: `This is the park where we met.`, ok: true, he: `זה הפארק שבו נפגשנו.`, x: `מקום: *where*. המשפט תקין.` },
    { t: `tf`, q: `The girl which sits next to me is very smart.`, ok: false, fix: `The girl who sits next to me is very smart.`, x: `לאנשים: *who*, לא *which*.` },
    { t: `f`, q: `I like the shirt who you bought me.`, bad: `who`, fix: `which`, he: `אני אוהב את החולצה שקנית לי.`, x: `לחפצים: *which* (או *that*).` },
    { t: `f`, q: `The city which I was born is very small.`, bad: `which`, fix: `where`, he: `העיר שבה נולדתי מאוד קטנה.`, x: `למקום ("שבה"): *where*.` },
    { t: `o`, a: `I have a cousin who lives in Canada.`, he: `יש לי בן דוד שגר בקנדה.`, x: `לאנשים: *who*.` },
    { t: `o`, a: `This is the cat that sleeps on my bed.`, he: `זה החתול שישן על המיטה שלי.`, x: `לבעלי חיים: *that* (או *which*).` }
  ]
}

},

/* Chapter tests: their own questions, not taken from the levels. l = the topic (a level id). */
exams: {

boss1: [
  { t: `c`, l: `be`, q: `Your keys ___ on the table.`, o: [`are`, `is`, `am`], he: `המפתחות שלך על השולחן.`, x: `*Your keys* זה רבים, ולכן *are*.` },
  { t: `tf`, l: `be`, q: `My grandparents is very old.`, ok: false, fix: `My grandparents are very old.`, x: `*My grandparents* = הם (*they*), ולכן *are*.` },
  { t: `c`, l: `be`, q: `___ it far from here?`, o: [`Is`, `Are`, `Does`], he: `זה רחוק מכאן?`, x: `שאלה עם *it* ותיאור (*far*) נפתחת ב-*Is*. אין כאן פועל אחר, ולכן לא *Does*.` },
  { t: `f`, l: `be`, q: `This coffee are cold.`, bad: `are`, fix: `is`, he: `הקפה הזה קר.`, x: `*This coffee* = *it*, ולכן *is*.` },
  { t: `o`, l: `be`, a: `I am not afraid of the dark.`, he: `אני לא מפחד מהחושך.`, x: `עם *I* בא *am*, ובשלילה *not* מיד אחריו.` },
  { t: `tf`, l: `be`, q: `Dana and her brother are twins.`, ok: true, he: `דנה ואחיה תאומים.`, x: `שני אנשים = *they*, ולכן *are*. המשפט תקין.` },
  { t: `c`, l: `be`, q: `The shops ___ closed on Saturday.`, o: [`are`, `is`, `be`], he: `החנויות סגורות בשבת.`, x: `*The shops* זה רבים, ולכן *are*.` },
  { t: `c`, l: `ps`, q: `Noa ___ to music every day.`, o: [`listens`, `listen`, `listening`], he: `נועה מקשיבה למוזיקה כל יום.`, x: `*Noa* = *she*, ולכן *listens*.` },
  { t: `c`, l: `ps`, q: `___ your parents work on Fridays?`, o: [`Do`, `Does`, `Are`], he: `ההורים שלך עובדים בימי שישי?`, x: `*your parents* זה רבים, ולכן *Do*.` },
  { t: `f`, l: `ps`, q: `He go to school by bike.`, bad: `go`, fix: `goes`, he: `הוא נוסע לבית הספר באופניים.`, x: `*He* + *goes*: *go* נגמר ב-*o*, ולכן מקבל *es*.` },
  { t: `tf`, l: `ps`, q: `The sun rises in the east.`, ok: true, he: `השמש זורחת במזרח.`, x: `עובדה קבועה = הווה פשוט. *The sun* = *it*, ולכן *rises*. המשפט תקין.` },
  { t: `c`, l: `ps`, q: `My dad ___ how to cook.`, o: [`doesn't know`, `don't know`, `doesn't knows`], he: `אבא שלי לא יודע לבשל.`, x: `*My dad* = *he*, ולכן *doesn't*, ואחריו *know* בלי *s*.` },
  { t: `o`, l: `ps`, a: `Does your sister like chocolate?`, he: `אחותך אוהבת שוקולד?`, x: `*Does* + נושא + פועל בסיסי (*like*, בלי *s*).` },
  { t: `tf`, l: `ps`, q: `She fixs computers.`, ok: false, fix: `She fixes computers.`, x: `*fix* נגמר ב-*x*, ולכן מקבל *es*: *fixes*.` },
  { t: `c`, l: `ps`, q: `Birds ___ south in winter.`, o: [`fly`, `flies`, `flys`], he: `ציפורים עפות דרומה בחורף.`, x: `*Birds* זה רבים, ולכן *fly*, בלי *s*.` },
  { t: `c`, l: `pp`, q: `Shh! I ___ to the radio.`, o: [`am listening`, `listen`, `listening`], he: `שש! אני מקשיב לרדיו.`, x: `*Shh!* מראה שזה קורה עכשיו: *am listening*.` },
  { t: `c`, l: `pp`, q: `What ___ you cooking? It smells great!`, o: [`are`, `do`, `is`], he: `מה אתה מבשל? זה מריח מעולה!`, x: `הווה מתמשך: *are* + *you* + *cooking*.` },
  { t: `tf`, l: `pp`, q: `I am liking this song.`, ok: false, fix: `I like this song.`, x: `*like* הוא פועל מצב, ולכן אין *ing*: *I like*.` },
  { t: `f`, l: `pp`, q: `The kids is playing outside.`, bad: `is`, fix: `are`, he: `הילדים משחקים בחוץ.`, x: `*The kids* זה רבים, ולכן *are playing*.` },
  { t: `c`, l: `pp`, q: `She ___ a red dress today.`, o: [`is wearing`, `wears`, `wearing`], he: `היא לובשת שמלה אדומה היום.`, x: `מדובר במה שהיא לובשת היום, ולכן *is wearing*. (*wears* = בדרך כלל.)` },
  { t: `o`, l: `pp`, a: `Are you waiting for someone?`, he: `אתה מחכה למישהו?`, x: `בשאלה *are* בא לפני הנושא: *Are you waiting*.` },
  { t: `tf`, l: `pp`, q: `He is driving to Tel Aviv right now.`, ok: true, he: `הוא נוסע עכשיו לתל אביב.`, x: `*right now* + *is driving*. ב-*drive* ה-*e* נופלת. המשפט תקין.` },
  { t: `c`, l: `pp`, q: `I usually ___ tea, but today I'm drinking coffee.`, o: [`drink`, `am drinking`, `drinking`], he: `בדרך כלל אני שותה תה, אבל היום אני שותה קפה.`, x: `*usually* = הרגל, ולכן הווה פשוט: *drink*.` },
  { t: `c`, l: `art`, q: `I'd like ___ apple, please.`, o: [`an`, `a`, `the`], he: `אני רוצה תפוח, בבקשה.`, x: `*apple* מתחיל בתנועה, ולכן *an*.` },
  { t: `c`, l: `art`, q: `My aunt is ___ dentist.`, o: [`a`, `an`, `—`], he: `הדודה שלי רופאת שיניים.`, x: `מקצוע תמיד בא עם *a / an*. *dentist* מתחיל בעיצור, ולכן *a*.` },
  { t: `f`, l: `art`, q: `We live in an small apartment.`, bad: `an`, fix: `a`, he: `אנחנו גרים בדירה קטנה.`, x: `*small* מתחיל בעיצור, ולכן *a small apartment*.` },
  { t: `tf`, l: `art`, q: `Look at the stars in the sky!`, ok: true, he: `תסתכל על הכוכבים בשמיים!`, x: `*the sky*: יש רק שמיים אחד. המשפט תקין.` },
  { t: `c`, l: `art`, q: `I read ___ interesting article yesterday.`, o: [`an`, `a`, `—`], he: `קראתי מאמר מעניין אתמול.`, x: `*interesting* מתחיל בתנועה, ולכן *an*. מה שקובע זו המילה שמיד אחרי המילית.` },
  { t: `o`, l: `art`, a: `There is a bird on the roof.`, he: `יש ציפור על הגג.`, x: `ציפור כלשהי, שמוזכרת בפעם הראשונה: *a bird*. הגג המסוים של הבית: *the roof*.` },
  { t: `c`, l: `art`, q: `___ Dead Sea is very salty.`, o: [`The`, `A`, `—`], he: `ים המלח מלוח מאוד.`, x: `יש רק ים מלח אחד, ולכן *The Dead Sea*. שמות של ימים ונהרות באים עם *the*.` }
],

boss2: [
  { t: `c`, l: `past`, q: `We ___ a lot of photos on our trip last year.`, o: [`took`, `taked`, `take`], he: `צילמנו הרבה תמונות בטיול שלנו בשנה שעברה.`, x: `*take* הוא פועל חריג: בעבר *took*.` },
  { t: `f`, l: `past`, q: `She sended me a message last night.`, bad: `sended`, fix: `sent`, he: `היא שלחה לי הודעה אתמול בלילה.`, x: `*send* הוא פועל חריג: בעבר *sent*.` },
  { t: `tf`, l: `past`, q: `I was very nervous before the exam.`, ok: true, he: `הייתי מאוד לחוץ לפני המבחן.`, x: `*I* + *was*. המשפט תקין.` },
  { t: `c`, l: `past`, q: `They ___ in Tel Aviv when they were young.`, o: [`lived`, `live`, `lives`], he: `הם גרו בתל אביב כשהיו צעירים.`, x: `*when they were young* = עבר, ולכן *lived*.` },
  { t: `c`, l: `past`, q: `The kids ___ very excited yesterday.`, o: [`were`, `was`, `did`], he: `הילדים היו מאוד נרגשים אתמול.`, x: `*The kids* זה רבים, ובעבר *were*.` },
  { t: `o`, l: `past`, a: `I lost my wallet on the train.`, he: `איבדתי את הארנק שלי ברכבת.`, x: `*lose* הוא פועל חריג: בעבר *lost*.` },
  { t: `tf`, l: `past`, q: `He drived to work yesterday.`, ok: false, fix: `He drove to work yesterday.`, x: `*drive* הוא פועל חריג: בעבר *drove*.` },
  { t: `c`, l: `past`, q: `We ___ dinner at nine last night.`, o: [`ate`, `eated`, `eat`], he: `אכלנו ארוחת ערב בתשע אתמול בערב.`, x: `*eat* הוא פועל חריג: בעבר *ate*.` },
  { t: `c`, l: `did`, q: `___ you remember to lock the door?`, o: [`Did`, `Were`, `Was`], he: `זכרת לנעול את הדלת?`, x: `שאלה בעבר עם פועל (*remember*): *Did* + נושא + פועל בסיסי.` },
  { t: `c`, l: `did`, q: `She ___ like the food at the restaurant.`, o: [`didn't`, `wasn't`, `weren't`], he: `היא לא אהבה את האוכל במסעדה.`, x: `שלילה בעבר עם פועל: *didn't* + *like*.` },
  { t: `f`, l: `did`, q: `Did they arrived on time?`, bad: `arrived`, fix: `arrive`, he: `הם הגיעו בזמן?`, x: `אחרי *Did* בא פועל בסיסי: *arrive*.` },
  { t: `tf`, l: `did`, q: `The party wasn't fun.`, ok: true, he: `המסיבה לא הייתה כיפית.`, x: `"לא הייתה" ותיאור: *wasn't*, בלי *did*. המשפט תקין.` },
  { t: `c`, l: `did`, q: `When ___ you start working here?`, o: [`did`, `were`, `are`], he: `מתי התחלת לעבוד כאן?`, x: `שאלה בעבר: *did* + נושא + פועל בסיסי (*start*).` },
  { t: `o`, l: `did`, a: `Did you see the game last night?`, he: `ראית את המשחק אתמול בלילה?`, x: `*Did* + נושא + פועל בסיסי (*see*).` },
  { t: `tf`, l: `did`, q: `Were you tired after the trip?`, ok: true, he: `היית עייף אחרי הטיול?`, x: `"היית" ותיאור: *Were you...?* בלי *did*. המשפט תקין.` },
  { t: `c`, l: `did`, q: `A: Was it expensive? B: No, it ___.`, o: [`wasn't`, `didn't`, `isn't`], he: `א: זה היה יקר? ב: לא.`, x: `על שאלה עם *Was* עונים עם *was*: *No, it wasn't.*` },
  { t: `c`, l: `fut`, q: `I'm hungry. I think I ___ make a sandwich.`, o: [`will`, `am`, `going`], he: `אני רעב. אני חושב שאכין כריך.`, x: `החלטה ברגע הדיבור: *will* + פועל בסיסי.` },
  { t: `c`, l: `fut`, q: `My brother ___ get married in June. The date is set.`, o: [`is going to`, `will to`, `going to`], he: `אחי מתחתן ביוני. התאריך כבר נקבע.`, x: `תוכנית שכבר נקבעה: *is going to*.` },
  { t: `tf`, l: `fut`, q: `If it is sunny tomorrow, we will go to the beach.`, ok: true, he: `אם יהיה שמשי מחר, נלך לים.`, x: `אחרי *if* בא הווה (*is*), ובחלק השני *will*. המשפט תקין.` },
  { t: `f`, l: `fut`, q: `She won't to come with us.`, bad: `to`, fix: ``, he: `היא לא תבוא איתנו.`, x: `אחרי *won't* בא פועל בסיסי בלי *to*: *She won't come*.` },
  { t: `o`, l: `fut`, a: `It is going to snow tonight.`, alt: [`Tonight it is going to snow.`], he: `עומד לרדת שלג הלילה.`, x: `*is going to* + פועל בסיסי (*snow*).` },
  { t: `c`, l: `fut`, q: `Call me when you ___ at the airport.`, o: [`arrive`, `will arrive`, `arrived`], he: `תתקשר אליי כשתגיע לשדה התעופה.`, x: `אחרי *when* מדברים על העתיד בהווה: *when you arrive*.` },
  { t: `tf`, l: `fut`, q: `I'll tell her when I will see her.`, ok: false, fix: `I'll tell her when I see her.`, x: `אחרי *when* לא שמים *will*: *when I see her*.` },
  { t: `c`, l: `pf`, q: `I have ___ this book three times.`, o: [`read`, `readed`, `reading`], he: `קראתי את הספר הזה שלוש פעמים.`, x: `*read* היא גם הצורה השלישית: נכתבת אותו דבר, אבל נהגית "רֶד".` },
  { t: `c`, l: `pf`, q: `She has been sick ___ Sunday.`, o: [`since`, `for`, `ago`], he: `היא חולה מאז יום ראשון.`, x: `*since* + נקודת התחלה (*Sunday*).` },
  { t: `tf`, l: `pf`, q: `I have lost my phone last night.`, ok: false, fix: `I lost my phone last night.`, x: `עם *last night* (זמן מוגדר בעבר) רק עבר פשוט: *I lost*.` },
  { t: `f`, l: `pf`, q: `We have went to that restaurant many times.`, bad: `went`, fix: `been`, he: `היינו במסעדה הזאת הרבה פעמים.`, x: `אחרי *have* באה צורה שלישית. ל"היינו שם" אומרים *have been*.` },
  { t: `c`, l: `pf`, q: `___ she called you yet?`, o: [`Has`, `Have`, `Did`], he: `היא כבר התקשרה אליך?`, x: `*yet* בשאלה בא עם הווה מושלם. עם *she*: *Has*.` },
  { t: `o`, l: `pf`, a: `I have known him for ten years.`, he: `אני מכיר אותו כבר עשר שנים.`, x: `משהו שנמשך עד עכשיו: *have known* + *for* + משך זמן.` },
  { t: `c`, l: `pf`, q: `My parents ___ been married for 30 years.`, o: [`have`, `has`, `are`], he: `ההורים שלי נשואים כבר 30 שנה.`, x: `*My parents* זה רבים, ולכן *have* + *been*.` }
],

boss3: [
  { t: `o`, l: `wo`, a: `She usually takes the bus to work.`, he: `היא בדרך כלל נוסעת לעבודה באוטובוס.`, x: `*usually* בא לפני הפועל הראשי (*takes*).` },
  { t: `c`, l: `wo`, q: `I ___.`, o: [`love Italian food very much`, `love very much Italian food`, `very much love food Italian`], he: `אני מאוד אוהב אוכל איטלקי.`, x: `המושא מיד אחרי הפועל (*love Italian food*), ושם התואר לפני שם העצם. *very much* בסוף.` },
  { t: `tf`, l: `wo`, q: `We visited a museum interesting.`, ok: false, fix: `We visited an interesting museum.`, x: `שם התואר לפני שם העצם. ושימו לב: *interesting* מתחיל בתנועה, ולכן *an*.` },
  { t: `c`, l: `wo`, q: `___ dinner?`, o: [`What are you cooking for`, `What you are cooking for`, `What cooking you are for`], he: `מה אתה מבשל לארוחת ערב?`, x: `בשאלה: מילת שאלה, פועל עזר (*are*), נושא, פועל.` },
  { t: `o`, l: `wo`, a: `My grandmother is always happy to see us.`, he: `סבתא שלי תמיד שמחה לראות אותנו.`, x: `עם *be* מילת התדירות באה אחריו: *is always*.` },
  { t: `tf`, l: `wo`, q: `I go to the gym on Mondays.`, ok: true, he: `אני הולך לחדר כושר בימי שני.`, x: `נושא, פועל, מקום, ובסוף זמן. המשפט תקין.` },
  { t: `c`, l: `wo`, q: `He ___ his homework on time.`, o: [`never finishes`, `finishes never`, `never finish`], he: `הוא אף פעם לא מסיים את שיעורי הבית בזמן.`, x: `*never* לפני הפועל. ועם *he* הפועל מקבל *es*: *finishes*.` },
  { t: `tf`, l: `wo`, q: `He bought yesterday a new phone.`, ok: false, fix: `He bought a new phone yesterday.`, x: `לא מפרידים בין הפועל (*bought*) למושא (*a new phone*). הזמן בא בסוף.` },
  { t: `c`, l: `prep`, q: `The concert starts ___ 8:30.`, o: [`at`, `on`, `in`], he: `ההופעה מתחילה ב-8:30.`, x: `שעה: *at*.` },
  { t: `c`, l: `prep`, q: `I usually visit my grandmother ___ Saturdays.`, o: [`on`, `in`, `at`], he: `אני בדרך כלל מבקר את סבתא שלי בשבתות.`, x: `ימים: *on*.` },
  { t: `f`, l: `prep`, q: `I'll meet you on the entrance.`, bad: `on`, fix: `at`, he: `אפגוש אותך בכניסה.`, x: `בנקודה: *at the entrance*.` },
  { t: `tf`, l: `prep`, q: `He started his new job in September.`, ok: true, he: `הוא התחיל את העבודה החדשה שלו בספטמבר.`, x: `חודש: *in*. המשפט תקין.` },
  { t: `c`, l: `prep`, q: `The plane lands ___ midnight.`, o: [`at`, `in`, `on`], he: `המטוס נוחת בחצות.`, x: `נקודת זמן: *at midnight* (כמו *at noon*).` },
  { t: `o`, l: `prep`, a: `Please put the milk in the fridge.`, he: `בבקשה שים את החלב במקרר.`, x: `בתוך: *in the fridge*.` },
  { t: `tf`, l: `prep`, q: `My birthday is on June.`, ok: false, fix: `My birthday is in June.`, x: `חודש לבד: *in June*. (*on* רק עם תאריך: *on June 5th*.)` },
  { t: `c`, l: `pron`, q: `Noa is my friend. I see ___ every day.`, o: [`her`, `she`, `hers`], he: `נועה חברה שלי. אני רואה אותה כל יום.`, x: `אחרי פועל בא כינוי מושא: *her*.` },
  { t: `c`, l: `pron`, q: `This pizza is for you and ___.`, o: [`me`, `I`, `my`], he: `הפיצה הזאת בשבילך ובשבילי.`, x: `אחרי מילת יחס (*for*) בא כינוי מושא: *me*.` },
  { t: `f`, l: `pron`, q: `The cat is licking it's paw.`, bad: `it's`, fix: `its`, he: `החתול מלקק את הכפה שלו.`, x: `שייכות: *its*. *it's* = *it is*.` },
  { t: `tf`, l: `pron`, q: `They're coming to dinner tonight.`, ok: true, he: `הם באים לארוחת ערב הערב.`, x: `*They're* = *They are*. המשפט תקין.` },
  { t: `c`, l: `pron`, q: `Whose phone is this? Is it ___?`, o: [`yours`, `your`, `you're`], he: `של מי הטלפון הזה? הוא שלך?`, x: `לבד, בלי שם עצם: *yours*.` },
  { t: `o`, l: `pron`, a: `We told them about our trip.`, he: `סיפרנו להם על הטיול שלנו.`, x: `נושא: *We*. מושא: *them*. שייכות: *our*.` },
  { t: `c`, l: `pron`, q: `My brother and ___ love football.`, o: [`I`, `me`, `mine`], he: `אחי ואני אוהבים כדורגל.`, x: `בתפקיד הנושא: *I*. בדיקה: *I love football*, לא *me love*.` },
  { t: `c`, l: `qty`, q: `How ___ eggs do we need for the cake?`, o: [`many`, `much`, `little`], he: `כמה ביצים אנחנו צריכים לעוגה?`, x: `*eggs* סופרים: *How many*.` },
  { t: `c`, l: `qty`, q: `There isn't ___ coffee left.`, o: [`much`, `many`, `a few`], he: `לא נשאר הרבה קפה.`, x: `*coffee* לא סופרים, ובשלילה: *much*.` },
  { t: `tf`, l: `qty`, q: `I need an information about the trip.`, ok: false, fix: `I need some information about the trip.`, x: `*information* לא סופרים: אין *an information*. אומרים *some information*.` },
  { t: `c`, l: `qty`, q: `Do you have ___ brothers or sisters?`, o: [`any`, `some`, `much`], he: `יש לך אחים או אחיות?`, x: `בשאלה: *any*.` },
  { t: `f`, l: `qty`, q: `I saw three mouses in the kitchen.`, bad: `mouses`, fix: `mice`, he: `ראיתי שלושה עכברים במטבח.`, x: `רבים חריג: *mouse* ← *mice*.` },
  { t: `o`, l: `qty`, a: `We need a few more chairs.`, he: `אנחנו צריכים עוד כמה כיסאות.`, x: `*chairs* סופרים: *a few*.` },
  { t: `tf`, l: `qty`, q: `The news is good today.`, ok: true, he: `החדשות טובות היום.`, x: `*news* לא סופרים, ולכן *is*, למרות ה-*s* בסוף. המשפט תקין.` },
  { t: `c`, l: `qty`, q: `I brush my ___ twice a day.`, o: [`teeth`, `tooths`, `tooth`], he: `אני מצחצח שיניים פעמיים ביום.`, x: `רבים חריג: *tooth* ← *teeth*.` }
],

boss4: [
  { t: `c`, l: `comp`, q: `This box is ___ than that one.`, o: [`lighter`, `more light`, `lightest`], he: `הקופסה הזאת קלה יותר מההיא.`, x: `מילה קצרה: *light* ← *lighter*.` },
  { t: `tf`, l: `comp`, q: `This is the most good pizza in town.`, ok: false, fix: `This is the best pizza in town.`, x: `חריג: *good* ← *the best*.` },
  { t: `c`, l: `comp`, q: `Your bag is ___ mine.`, o: [`as big as`, `as big than`, `bigger as`], he: `התיק שלך גדול כמו שלי.`, x: `שוויון: *as* + תואר + *as*.` },
  { t: `o`, l: `comp`, a: `Russia is the biggest country in the world.`, he: `רוסיה היא המדינה הכי גדולה בעולם.`, x: `"הכי" = *the biggest* (ה-*g* מוכפלת).` },
  { t: `f`, l: `comp`, q: `Today is more colder than yesterday.`, bad: `more`, fix: ``, he: `היום קר יותר מאתמול.`, x: `לא משלבים את שתי הדרכים: *colder* לבד, בלי *more*.` },
  { t: `c`, l: `mod`, q: `You ___ smoke here. It's a hospital.`, o: [`mustn't`, `don't have to`, `should`], he: `אסור לעשן כאן. זה בית חולים.`, x: `אסור: *mustn't*.` },
  { t: `c`, l: `mod`, q: `___ you help me carry these bags?`, o: [`Could`, `Do`, `Should to`], he: `תוכל לעזור לי לסחוב את התיקים האלה?`, x: `בקשה מנומסת: *Could you...?* (או *Can you...?*).` },
  { t: `tf`, l: `mod`, q: `I don't have to go to school tomorrow. It's a holiday.`, ok: true, he: `אני לא צריך ללכת לבית הספר מחר. זה חג.`, x: `לא חייבים: *don't have to*. המשפט תקין.` },
  { t: `f`, l: `mod`, q: `She can to speak four languages.`, bad: `to`, fix: ``, he: `היא יודעת לדבר ארבע שפות.`, x: `אחרי *can* אין *to*.` },
  { t: `o`, l: `mod`, a: `You should go to bed early tonight.`, he: `כדאי שתלך לישון מוקדם הלילה.`, x: `עצה: *should* + פועל בסיסי.` },
  { t: `c`, l: `cond`, q: `If you ___ the button, the door opens.`, o: [`press`, `will press`, `pressed`], he: `אם לוחצים על הכפתור, הדלת נפתחת.`, x: `תנאי אפס: הווה בשני החלקים.` },
  { t: `c`, l: `cond`, q: `If I had a dog, I ___ walk it every day.`, o: [`would`, `will`, `am`], he: `אם היה לי כלב, הייתי מוציא אותו לטיול כל יום.`, x: `תנאי שני: *If* + עבר, ואחר כך *would*.` },
  { t: `tf`, l: `cond`, q: `If you will come early, we can talk.`, ok: false, fix: `If you come early, we can talk.`, x: `בחלק של *if* לא שמים *will*.` },
  { t: `c`, l: `cond`, q: `She ___ angry if she finds out.`, o: [`will be`, `would be`, `is being`], he: `היא תכעס אם היא תגלה.`, x: `תנאי ראשון: *if* + הווה (*finds*), ובחלק השני *will*.` },
  { t: `o`, l: `cond`, a: `If I were taller, I would play basketball.`, alt: [`I would play basketball if I were taller.`], he: `אם הייתי גבוה יותר, הייתי משחק כדורסל.`, x: `תנאי שני: *If I were*, ואחר כך *would* + פועל.` },
  { t: `c`, l: `pas`, q: `This house ___ by my grandfather.`, o: [`was built`, `built`, `is build`], he: `הבית הזה נבנה על ידי סבא שלי.`, x: `סביל בעבר: *was built*, ו-*by* למי שבנה.` },
  { t: `f`, l: `pas`, q: `English is teach in every school.`, bad: `teach`, fix: `taught`, he: `מלמדים אנגלית בכל בית ספר.`, x: `סביל: *is* + צורה שלישית: *taught*.` },
  { t: `tf`, l: `pas`, q: `The food was cooked by a famous chef.`, ok: true, he: `האוכל בושל על ידי שף מפורסם.`, x: `*was* + צורה שלישית + *by*. המשפט תקין.` },
  { t: `c`, l: `pas`, q: `These photos ___ in Paris.`, o: [`were taken`, `was taken`, `took`], he: `התמונות האלה צולמו בפריז.`, x: `*These photos* זה רבים: *were* + צורה שלישית (*taken*).` },
  { t: `o`, l: `pas`, a: `The game was cancelled because of the rain.`, he: `המשחק בוטל בגלל הגשם.`, x: `סביל בעבר: *was* + צורה שלישית (*cancelled*).` },
  { t: `c`, l: `ger`, q: `I promise ___ late again.`, o: [`not to be`, `not being`, `to not being`], he: `אני מבטיח לא לאחר שוב.`, x: `אחרי *promise* בא *to* + פועל. בשלילה: *not to be*.` },
  { t: `c`, l: `ger`, q: `He is good at ___ jokes.`, o: [`telling`, `to tell`, `tell`], he: `הוא טוב בלספר בדיחות.`, x: `אחרי מילת יחס (*at*) תמיד *ing*.` },
  { t: `tf`, l: `ger`, q: `I'm looking forward to meet you.`, ok: false, fix: `I'm looking forward to meeting you.`, x: `ב-*look forward to* ה-*to* היא מילת יחס, ולכן *meeting*.` },
  { t: `f`, l: `ger`, q: `We enjoyed swim in the lake.`, bad: `swim`, fix: `swimming`, he: `נהנינו לשחות באגם.`, x: `אחרי *enjoy* בא *ing*: *swimming* (ה-*m* מוכפלת).` },
  { t: `o`, l: `ger`, a: `She wants to become a doctor.`, he: `היא רוצה להיות רופאה.`, x: `אחרי *want* בא *to* + פועל.` },
  { t: `c`, l: `rel`, q: `The man ___ car was stolen called the police.`, o: [`whose`, `who`, `which`], he: `האיש שהמכונית שלו נגנבה התקשר למשטרה.`, x: `"שהמכונית שלו" = *whose car*.` },
  { t: `c`, l: `rel`, q: `This is the beach ___ we go every summer.`, o: [`where`, `which`, `who`], he: `זה החוף שאליו אנחנו הולכים כל קיץ.`, x: `מקום: *where*.` },
  { t: `tf`, l: `rel`, q: `The phone that I bought last week is broken.`, ok: true, he: `הטלפון שקניתי בשבוע שעבר מקולקל.`, x: `*that* מתאים לחפצים. המשפט תקין.` },
  { t: `f`, l: `rel`, q: `The pizza that we ordered it was cold.`, bad: `it`, fix: ``, he: `הפיצה שהזמנו הייתה קרה.`, x: `לא חוזרים על הכינוי: בלי *it*.` },
  { t: `o`, l: `rel`, a: `Do you know the girl who is singing?`, he: `אתה מכיר את הבחורה ששרה?`, x: `לאנשים: *who*.` }
]

}
};
