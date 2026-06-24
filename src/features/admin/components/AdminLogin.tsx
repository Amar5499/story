import { useState } from "react";

interface Props {
  onSuccess: () => void;
}

const AdminLogin = ({ onSuccess }: Props) => {
  const [password, setPassword] = useState("");

  const login = () => {
    if (
      password ===
      import.meta.env.VITE_ADMIN_PASSWORD
    ) {
      localStorage.setItem(
        "story_admin_authenticated",
        "true"
      );

      onSuccess();
    } else {
      alert("Wrong password");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f5ee] px-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-center text-3xl font-light">
          Story ❤️
        </h1>

        <p className="mt-3 text-center text-stone-500">
          Enter password
        </p>

        <input
          type="password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="mt-6 w-full rounded-2xl border border-stone-200 p-4 outline-none"
        />

        <button
          onClick={login}
          className="mt-5 w-full rounded-2xl bg-emerald-600 py-4 text-white"
        >
          Continue
        </button>
      </div>
    </main>
  );
};

export default AdminLogin;