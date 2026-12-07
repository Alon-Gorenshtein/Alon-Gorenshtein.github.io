const readings = [
  {
    question: { en: "Can I trace an answer to evidence?", he: "האם אפשר לאתר את הראיה שמאחורי התשובה?" },
    description: { en: "In our OpenEvidence audit, we checked whether cited papers existed. In LitBench, we removed the paper that supported an answer and asked the same question again. Together these tests show where a reader can check a claim and where the model should leave it unanswered.", he: "בבדיקת OpenEvidence בדקנו אם המאמרים שצוטטו אכן קיימים. ב־LitBench הוצאנו את המאמר שתמך בתשובה ושאלנו שוב את אותה השאלה. כך אפשר לבדוק מתי הקורא יכול לאמת טענה ומתי המערכת צריכה להשאיר שאלה פתוחה." },
    sources: [
      { doi: "10.1038/s44401-026-00142-8", en: "Reference audit", he: "בדיקת ההפניות" },
      { doi: "10.64898/2026.09.17.26363288", en: "LitBench preprint", he: "הפרה־פרינט על LitBench" },
    ],
  },
  {
    question: { en: "Does the answer help anyone make a decision?", he: "האם התשובה עוזרת בקבלת החלטה?" },
    description: { en: "The INSPIRE trial examined the EMG report a physician signed after seeing an AI draft. SHAKED followed clinicians through real emergency shifts. Report quality and continued use tell us things an accuracy score alone cannot capture.", he: "בניסוי INSPIRE בדקנו את דוח ה־EMG שעליו חתם הרופא אחרי שקרא טיוטה של המערכת. במחקר SHAKED עקבנו אחרי השימוש במערכת במהלך משמרות במיון. איכות הדוח והבחירה להמשיך להיעזר במערכת מוסיפות מידע שקשה לקבל מציון דיוק בלבד." },
    sources: [
      { doi: "10.1007/s00415-025-13261-3", en: "INSPIRE randomized trial", he: "הניסוי האקראי ב־INSPIRE" },
      { doi: "10.1038/s41591-026-04601-5", en: "Prospective SHAKED study", he: "מחקר SHAKED במיון" },
    ],
  },
  {
    question: { en: "What can we know about a patient who cannot answer?", he: "מה אפשר לדעת על מטופל שאינו יכול לענות?" },
    description: { en: "At the bedside, a response to a command may appear on one exam and disappear on the next. EEG offers another way to look for command-following. Before interpreting a positive result, we tested how often the analysis found a response in recordings made without study commands.", he: "תגובה לפקודה יכולה להופיע בבדיקה אחת ולהיעלם בבאה. בעזרת EEG אפשר לחפש עדות נוספת לתגובה. כדי לפרש ממצא חיובי בדקנו באיזו תדירות ניתוח הרישום מזהה תגובה גם כשלא ניתנה פקודה במסגרת המחקר." },
    sources: [
      { doi: "10.1007/s12028-026-02624-x", en: "Serial bedside examinations", he: "בדיקות חוזרות ליד מיטת המטופל" },
      { doi: "10.64898/2026.11.03.26367200", en: "EEG negative-control preprint", he: "הפרה־פרינט על בקרות ב־EEG" },
    ],
  },
  {
    question: { en: "Whose choice does the interface carry out?", he: "של מי הבחירה שהממשק מבצע?" },
    description: { en: "A calibration score can help estimate how reliably a person selects letters in one setting. Once a language model can turn a selection into a command, accuracy is only part of the question. We also count how often the system acts and how often it carries out the wrong command.", he: "ציון כיול יכול לסייע בהערכת הדיוק בבחירת אותיות בתנאים מסוימים. כשמודל שפה יכול לתרגם בחירה לפקודה, חשוב למדוד גם באיזו תדירות המערכת פועלת ובכמה מהפעולות היא מבצעת פקודה שגויה." },
    sources: [
      { doi: "10.1088/1741-2552/aeb62c", en: "P300 speller calibration", he: "כיול ממשקי איות מסוג P300" },
      { doi: "10.64898/2026.09.13.26362955", en: "BCI control preprint", he: "הפרה־פרינט על ביצוע פקודות בממשק מוח–מחשב" },
    ],
  },
];

export default function ResearchReadings({ language = "en" }: { language?: "en" | "he" }) {
  return (
    <section className="research-readings" id="reading-guide">
      <h2>{language === "he" ? "צמדי מאמרים לפי שאלת מחקר" : "Paired readings on uncertainty"}</h2>
      <div className="readings-grid">
        {readings.map(({ question, description, sources }) => (
          <article key={question.en}>
            <h3>{question[language]}</h3>
            <p>{description[language]}</p>
            <ul>
              {sources.map(source => (
                <li key={source.doi}><a href={`https://doi.org/${source.doi}`}>{source[language]}</a></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
