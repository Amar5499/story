interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const TextInput = ({
  label,
  value,
  onChange,
}: Props) => {
  return (
    <div>
      <label className="text-sm text-stone-500">
        {label}
      </label>

      <input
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
          transition-all
          focus:border-emerald-500
          focus:bg-white
        "
      />
    </div>
  );
};

export default TextInput;