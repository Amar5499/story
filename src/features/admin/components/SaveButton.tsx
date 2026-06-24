interface Props {
  saving: boolean;
  onClick: () => void;
}

const SaveButton = ({
  saving,
  onClick,
}: Props) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-stone-200 bg-white/95 p-4 backdrop-blur-xl">
      <button
        onClick={onClick}
        disabled={saving}
        className="
          w-full
          rounded-2xl
          bg-emerald-600
          py-4
          font-medium
          text-white
          shadow-lg
          transition-all
          active:scale-[0.98]
          disabled:opacity-50
        "
      >
        {saving ? "Saving..." : "❤️ Save Story"}
      </button>
    </div>
  );
};

export default SaveButton;