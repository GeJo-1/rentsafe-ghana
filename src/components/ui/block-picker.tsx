// A row of raised blocks, matching the rent cover bars. Used instead of a dropdown for short choices.
type Props<T> = { label: string; value: T; options: T[]; onChange: (value: T) => void; filled?: boolean };

export function BlockPicker<T extends string | number>({ label, value, options, onChange, filled }: Props<T>) {
  const chosen = options.indexOf(value);
  return (
    <fieldset className="text-sm">
      <legend className="font-semibold">{label}</legend>
      <div className="mt-1 flex gap-1.5">
        {options.map((option, index) => (
          <label key={option} className={`flex-1 cursor-pointer rounded-lg py-2.5 text-center font-bold transition has-focus-visible:outline-2 has-focus-visible:outline-primary ${(filled ? index <= chosen : index === chosen) ? "btn-3d" : "well text-muted hover:text-ink"}`}>
            <input type="radio" name={label} checked={option === value} onChange={() => onChange(option)} className="sr-only" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
