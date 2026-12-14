type ReadinessQuestionProps = {
  number: number;
  question: string;
};

const answers = ['Yes', 'Partly', 'No', 'Unsure'];
const inputStyles =
  'w-full rounded-lg border border-slate-400/80 bg-[#101e30] px-3 py-2.5 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300';

export default function ReadinessQuestion({ number, question }: ReadinessQuestionProps) {
  return (
    <fieldset className="min-w-0 rounded-2xl border border-accent/25 bg-accent/5 p-4 sm:p-6">
      <legend className="max-w-full px-1 text-lg font-semibold text-white sm:px-2">
        {number}. {question}
      </legend>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {answers.map((answer) => (
          <label
            key={answer}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-slate-400/80 px-3 py-2 text-sm font-medium text-white has-checked:border-cyan-300 has-checked:bg-accent/15"
          >
            <input
              type="radio"
              name={`readiness-question-${number}`}
              value={answer}
              className="size-4 shrink-0 accent-cyan-300 [color-scheme:dark] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            />
            {answer}
          </label>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        <label className="block space-y-2 text-sm font-medium text-slate-100">
          <span className="block">Who checked it?</span>
          <input type="text" className={`min-h-11 ${inputStyles}`} />
        </label>
        <label className="block space-y-2 text-sm font-medium text-slate-100">
          <span className="block">Evidence or procedure reviewed</span>
          <textarea rows={2} className={`resize-y ${inputStyles}`} />
        </label>
        <label className="block space-y-2 text-sm font-medium text-slate-100">
          <span className="block">Remaining gap or uncertainty</span>
          <textarea rows={2} className={`resize-y ${inputStyles}`} />
        </label>
      </div>
    </fieldset>
  );
}
