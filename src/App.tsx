import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Advanced Plus';
const TEST_UNIT = '1';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. _____ all passengers please remain seated until the train has stopped.'], options: ['Wouldn’t', 'Will', 'Won’t'], correct: 1, explanation: '"Will" is the correct modal verb for making polite requests or formal announcements to a group. "Wouldn\'t" and "Won\'t" do not fit the standard polite announcement format.' },
        { id: 'g2', text: ['2. _____ modern printing methods has led to faster rates of publication.'], options: ['To introduce', 'Introduced', 'The introduction of'], correct: 2, explanation: '"The introduction of" is the correct noun phrase structure to act as the subject of the sentence. "To introduce" and "Introduced" do not grammatically fit as the subject followed by another noun phrase.' },
        { id: 'g3', text: ['3. _____ my friend in Canada is a source of frustration for me.'], options: ['Not being able to contact', 'Unable to contact', 'Not being contacted'], correct: 0, explanation: '"Not being able to contact" uses the negative gerund phrase correctly as the subject of the sentence. "Unable to contact" lacks a gerund or noun form to act as the subject.' },
        { id: 'g4', text: ['4. I’d _____ stay at home than go to an overcrowded beach resort.'], options: ['better', 'prefer', 'sooner'], correct: 2, explanation: '"I\'d sooner" is a fixed phrase meaning "I would rather" or "I would prefer". "Prefer" requires "to", and "better" is used in the phrase "had better".' },
        { id: 'g5', text: ['5. My car _____ start – can you give me a hand, please?'], options: ['wouldn’t', 'doesn’t', 'won’t'], correct: 2, explanation: '"Won\'t" is the correct modal verb to express a machine\'s refusal to function in the present. "Wouldn\'t" refers to the past, and "doesn\'t" lacks the sense of active refusal.' },
        { id: 'g6', text: ['6. A Why did you answer Jeff’s letter?', 'B _____ would have hurt his feelings.'], options: ['To not respond', 'Not to have responded', 'No response'], correct: 1, explanation: '"Not to have responded" correctly uses the perfect infinitive to refer to a hypothetical alternative to an action that happened in the past. "To not respond" refers to the present or future.' },
        { id: 'g7', text: ['7. What _____ your ideal home be like?'], options: ['would', 'will', 'should'], correct: 0, explanation: '"Would" is the correct modal verb for discussing hypothetical or imaginary situations like an "ideal" home. "Will" refers to realistic future situations.' },
        { id: 'g8', text: ['8. Would you mind _____ for a moment?'], options: ['I interrupt', 'I interrupted', 'my interrupting'], correct: 2, explanation: '"Would you mind" is followed by a gerund, and we use a possessive adjective ("my") before the gerund in formal English. "I interrupt" and "I interrupted" are grammatically incorrect here.' },
        { id: 'g9', text: ['9. _____ rather go out or stay in tonight?'], options: ['You would', 'Would you', 'You'], correct: 1, explanation: '"Would you" creates the correct inverted question form for "Would you rather". "You would" is statement order, and "You" lacks the necessary auxiliary verb.' },
        { id: 'g10', text: ['10. _____ in the car production industry has led to job losses.'], options: ['Being automated', 'Automation', 'To have automated'], correct: 1, explanation: '"Automation" is the correct abstract noun form to act as the subject of the sentence. "Being automated" and "To have automated" are awkward and less natural here.' },
        { id: 'g11', text: ['11. I don’t think the education system _____ force five-year-olds to do tests. It isn’t fair!'], options: ['will', 'would', 'should'], correct: 2, explanation: '"Should" is the correct modal verb for expressing an opinion about what is right or appropriate. "Will" and "would" do not convey this sense of obligation or fairness.' },
        { id: 'g12', text: ['12. A _____ come in for a coffee?', 'B I can’t today I’m afraid – I start work in twenty minutes!'], options: ['You will', 'Don’t you', 'Won’t you'], correct: 2, explanation: '"Won\'t you" is a polite, encouraging way to make an invitation or offer. "Don\'t you" and "You will" are not conventionally used for invitations.' },
        { id: 'g13', text: ['13. To do this job you must have excellent _____'], options: ['skills to manage time', 'time management skills', 'skills for time managing'], correct: 1, explanation: '"Time management skills" is the correct, standard compound noun phrase. The other options are awkwardly phrased and not standard English collocations.' },
        { id: 'g14', text: ['14. I must say, I find it strange that Ben _____ have said that.'], options: ['should', 'had', 'will'], correct: 0, explanation: '"Should" is used here in a "that" clause after adjectives like "strange" or "surprising" to express an emotional reaction to a fact. "Had" and "will" do not fit this specific emotional structure.' },
        { id: 'g15', text: ['15. _____ head phones is not permitted during the exam.'], options: ['The wearing of', 'To wear', 'Wearing'], correct: 0, explanation: '"The wearing of" is a formal noun phrase structure frequently used in official rules, notices, and prohibitions. "To wear" and "Wearing" are less appropriate for this highly formal register.' },
        { id: 'g16', text: ['16. Grandad will often _____ asleep in front of the television after dinner.'], options: ['be falling', 'fall', 'falling'], correct: 1, explanation: '"Fall" is the correct bare infinitive after the modal "will" to describe a repeated habit or characteristic behavior. "Be falling" implies a continuous action, which doesn\'t fit the habit.' },
        { id: 'g17', text: ['17. _____ to complete the course will result in disqualification from the competition.'], options: ['To fail', 'Fail', 'Failure'], correct: 2, explanation: '"Failure" is the correct noun form to act as the formal subject of the sentence. "Fail" and "To fail" are verbs and do not fit properly as the subject here.' },
        { id: 'g18', text: ['18. No wonder he slept so long; he _____ absolutely exhausted!'], options: ['had been', 'would have been', 'should be'], correct: 1, explanation: '"Would have been" is used to make a strong deduction or assumption about a past state, similar to "must have been". "Had been" simply states a past fact without the deductive nuance.' },
        { id: 'g19', text: ['19. Blue bins are provided _____'], options: ['for the disposal of used coffee cups', 'for used coffee cup disposal', 'to dispose of coffee cups used'], correct: 0, explanation: '"For the disposal of used coffee cups" is the correct, formal prepositional phrase used in official notices and signage. The other options are less formal or awkwardly structured.' },
        { id: 'g20', text: ['20. A Let’s go for a drink, _____ we?', 'B Yes, I’d love that!'], options: ['will', 'should', 'shall'], correct: 2, explanation: '"Shall" is the standard modal verb used in question tags after "Let\'s" to make a suggestion. "Will" and "should" are incorrect in this specific tag structure.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) A, B, or C to complete the sentences.\nb Tick (✓) the correct particle, A, B, or C to complete the words.',
      questions: [
        { id: 'v1', text: ['1. A How many people were at the party?', 'B Oh, I’d say _____ sixty.'], options: ['most', 'around', 'odd'], correct: 1, explanation: '"Around" is used to indicate an approximate number. "Most" and "odd" do not fit grammatically before a number in this way.' },
        { id: 'v2', text: ['2. I can’t seem to get this right _____ hard I try!'], options: ['whoever', 'whichever', 'however'], correct: 2, explanation: '"However" is the correct adverb meaning "no matter how much" or "to whatever extent". "Whoever" refers to people, and "whichever" refers to things.' },
        { id: 'v3', text: ['3. Hey! That’s my _____! Don’t throw it away!'], options: ['thing', 'bit', 'stuff'], correct: 2, explanation: '"Stuff" is a casual, uncountable noun used to refer to personal belongings or items. "Thing" is countable and would need an "s", and "bit" means a small piece.' },
        { id: 'v4', text: ['4. Well, _____ she says, I’m not apologizing first!'], options: ['whatever', 'however', 'whoever'], correct: 0, explanation: '"Whatever" is the correct pronoun meaning "no matter what". "Whoever" refers to people, and "however" refers to the manner or extent.' },
        { id: 'v5', text: ['5. I’m amazed at how many people are interested in the job – we must’ve had _____ 200 applications!'], options: ['something', 'odd', 'at least'], correct: 2, explanation: '"At least" means not less than, which perfectly fits the context of being amazed by a large number. "Odd" goes after the number, and "something" does not fit.' },
        { id: 'v6', text: ['6. A ... And you don’t clean your room often enough.', 'B Yeah. _____!'], options: ['Whichever', 'Whatever', 'Ish'], correct: 1, explanation: '"Whatever" is used as a standalone dismissive response meaning you don\'t care what the other person is saying. "Whichever" and "Ish" do not work as dismissive responses.' },
        { id: 'v7', text: ['7. Seb says he’ll come and pick you up around 7.30_____'], options: ['so', '-ish', 'at least'], correct: 1, explanation: '"-ish" is a colloquial suffix added to times or adjectives to mean "approximately". "So" and "at least" do not attach to times in this way.' },
        { id: 'v8', text: ['8. I thought I’d be in that queue forever. There must’ve been twenty_ ahead of me!'], options: ['odd', 'most', 'so'], correct: 0, explanation: '"Odd" is used immediately after a multiple of ten (like "twenty-odd") to mean "a few more than". "Most" and "so" do not fit this specific numerical pattern.' },
        { id: 'v9', text: ['9. Luckily no-one was hurt in the crash but my unfortunately my bike’s a total write-_____'], options: ['up', 'down', 'off'], correct: 2, explanation: '"Write-off" is a noun meaning a vehicle is so badly damaged it cannot be repaired. The other particles do not form this noun.' },
        { id: 'v10', text: ['10. How long do you think it’ll be before we’re given the _____-ahead for the project?'], options: ['come', 'go', 'let'], correct: 1, explanation: '"Go-ahead" is a noun phrase meaning permission or a signal to proceed with a project. "Come" and "let" do not form this noun.' },
        { id: 'v11', text: ['11. With such strong competitors, it’s impossible to predict the _____come of the race.'], options: ['out', 'in', 'up'], correct: 0, explanation: '"Outcome" is the noun meaning the final result or consequence of a situation or race. "Income" has a different meaning, and "upcome" is not a word.' },
        { id: 'v12', text: ['12. The experiment suffered a major set_____ when one of the machines stopped working.'], options: ['down', 'by', 'back'], correct: 2, explanation: '"Setback" is a noun meaning a problem or issue that delays progress. "Setdown" and "setby" are not standard nouns in this context.' },
        { id: 'v13', text: ['13. Sorry but I can’t eat here – they’re playing jazz music, and I find it a real turn-_____!'], options: ['off', 'up', 'out'], correct: 0, explanation: '"Turn-off" is a noun describing something that causes you to lose interest or enthusiasm. "Turn-up" and "turn-out" have completely different meanings.' },
        { id: 'v14', text: ['14. There’s been a mix-_____ with the schedules. Ana can’t work next week – she’s on holiday!'], options: ['up', 'over', 'off'], correct: 0, explanation: '"Mix-up" is a noun meaning a mistake caused by confusion or poor organization. "Mix-over" and "mix-off" do not exist.' },
        { id: 'v15', text: ['15. I liked that coffee at first but then I changed my mind – it left a bitter _____taste.'], options: ['under', 'back', 'after'], correct: 2, explanation: '"Aftertaste" is the correct noun for a flavor that remains in your mouth after eating or drinking. "Undertaste" and "backtaste" are not standard English words.' },
        { id: 'v16', text: ['16. How was your meeting? Did you have a good turn_____?'], options: ['out', 'up', 'over'], correct: 0, explanation: '"Turnout" is a noun referring to the number of people who attend an event. "Turn up" is a verb phrase, and "turnover" relates to business revenue.' },
        { id: 'v17', text: ['17. The new government initiative is designed to help people on low _____comes.'], options: ['up', 'out', 'in'], correct: 2, explanation: '"Incomes" refers to the money people earn from working. "Outcomes" means results, and "upcomes" is not a word.' },
        { id: 'v18', text: ['18. That taxi driver wanted to charge us 20 quid to get into town. What a rip-_____!'], options: ['up', 'off', 'over'], correct: 1, explanation: '"Rip-off" is an informal noun for something that is unreasonably expensive or a financial cheat. "Rip-up" and "rip-over" are not standard nouns.' },
        { id: 'v19', text: ['19. The police officer wasn’t sure how many robbers had entered the building so she called for back_____'], options: ['down', 'up', 'out'], correct: 1, explanation: '"Backup" is the correct noun for additional support or help, especially in law enforcement or computing. "Backdown" and "backout" mean to retreat.' },
        { id: 'v20', text: ['20. Jen said she was happy that Ben was marrying Lisa but her face was a real give_____!'], options: ['away', 'off', 'up'], correct: 0, explanation: '"Giveaway" is a noun for something that inadvertently reveals the truth or someone\'s true feelings. "Give off" and "give up" do not form nouns with this meaning.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the correctly stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['satisf<b>a</b>ction', 'b<b>a</b>lanced', 'cl<b>a</b>ssmates'], correct: 2, explanation: '"Classmates" uses a longer vowel sound (typically /ɑː/ or /eɪ/). Both "satisfaction" and "balanced" use the short /æ/ vowel sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['comm<b>u</b>nity', 'unacc<b>o</b>mpanied', '<b>u</b>nable'], correct: 0, explanation: '"Community" starts its stressed syllable with a /juː/ sound. "Unaccompanied" and "unable" both use the short /ʌ/ (uh) sound.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['rip-<b>o</b>ff', 'm<b>o</b>dern', 'freed<b>o</b>m'], correct: 2, explanation: '"Freedom" uses the unstressed schwa /ə/ sound for the letter "o". "Rip-off" and "modern" both share the short /ɒ/ sound.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['pr<b>e</b>dict', 'l<b>e</b>t-down', 'r<b>e</b>commended'], correct: 0, explanation: 'The first "e" in "predict" makes a short /ɪ/ sound. "Let-down" and "recommended" both share the short /e/ vowel sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['resp<b>o</b>nd', 'c<b>oa</b>x', '<b>o</b>wn'], correct: 0, explanation: '"Respond" has the short /ɒ/ (oh) sound in its stressed syllable. "Coax" and "own" both share the /əʊ/ (oh) diphthong.' },
        { id: 'p6', text: ['6. Which is the correctly stressed syllable?'], options: ['<b>DE</b>|ter|mi|na|tion', 'de|ter|<b>MI</b>|na|tion', 'de|ter|mi|<b>NA</b>|tion'], correct: 2, explanation: 'The word "determination" is stressed on the fourth syllable (de-ter-mi-NA-tion). The other options place the stress incorrectly.' },
        { id: 'p7', text: ['7. Which is the correctly stressed syllable?'], options: ['<b>MO</b>|ti|vate', 'mo|<b>TI</b>|vate', 'mo|ti|<b>VATE</b>'], correct: 0, explanation: 'The word "motivate" is stressed on the first syllable (MO-ti-vate). Stressing the middle or end is incorrect.' },
        { id: 'p8', text: ['8. Which is the correctly stressed syllable?'], options: ['<b>CHA</b>|ris|ma', 'cha|<b>RIS</b>|ma', 'cha|ris|<b>MA</b>'], correct: 1, explanation: 'The word "charisma" is stressed on the second syllable (cha-RIS-ma). The other options place the stress on the wrong syllables.' },
        { id: 'p9', text: ['9. Which is the correctly stressed syllable?'], options: ['<b>DE</b>|pend|ent', 'de|<b>PEND</b>|ent', 'de|pend|<b>ENT</b>'], correct: 1, explanation: 'The word "dependent" is stressed on the second syllable (de-PEND-ent). The other options place the stress incorrectly.' },
        { id: 'p10', text: ['10. Which is the correctly stressed syllable?'], options: ['<b>FLAT</b>|ter|ing', 'flat|<b>TER</b>|ing', 'flat|ter|<b>ING</b>'], correct: 0, explanation: 'The word "flattering" is stressed on the first syllable (FLAT-ter-ing). Stressing the middle or last syllable is a common mistake.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}