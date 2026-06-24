interface Props {
  onLogout: () => void;
}

const AdminHeader = ({ onLogout }: Props) => {
  return (
    <div className="mb-8 flex items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-light text-stone-900">
          Story Editor ❤️
        </h1>

        <p className="mt-2 text-stone-500">
          Create something beautiful for Sai.
        </p>
      </div>

      <button
        onClick={onLogout}
        className="
          rounded-2xl
          border
          border-stone-200
          bg-white
          px-4
          py-2
          text-sm
          text-stone-600
        "
      >
        Logout
      </button>
    </div>
  );
};

export default AdminHeader;