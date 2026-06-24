interface Props {
  label: string;
  value: string;
  rows?: number;
  onChange: (value: string) => void;
}

const TextAreaInput = ({
  label,
  value,
  rows = 8,
  onChange,
}: Props) => {
  return (
    <div>
      <label className="text-sm text-stone-500">
        {label}
      </label>

      <textarea
        rows={rows}
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="
          mt-3
          w-full
          rounded-2xl
          border
          border-stone-200
          bg-stone-50
          p-4
          outline-none
          resize-none
          transition-all
          focus:border-emerald-500
          focus:bg-white
        "
      />
    </div>
  );
};

export default TextAreaInput;