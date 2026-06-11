type DayScoreProps = {
  score?: number;
  onChange: (score?: number) => void;
  disabled?: boolean;
};

export default function DayScore({ score, onChange, disabled = false }: DayScoreProps) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-black text-text">Dagscore</h3>
        <span className="text-sm text-text/70">
          {score ? `${score}/10` : "Geen score"}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-10">
        {Array.from({ length: 10 }, (_, index) => {
          const value = index + 1;
          const selected = score === value;

          return (
            <button
              key={value}
              type="button"
              onClick={() => onChange(value)}
              disabled={disabled}
              className={`aspect-square rounded-md text-sm font-black transition ${
                selected
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white/10 text-text/75 hover:bg-white/20"
              } disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:bg-white/10`}
              aria-pressed={selected}
            >
              {value}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onChange(undefined)}
        disabled={disabled}
        className="mt-3 text-sm font-bold text-text/60 underline-offset-4 hover:text-text hover:underline disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:text-text/60 disabled:hover:no-underline"
      >
        Score wissen
      </button>
    </section>
  );
}
