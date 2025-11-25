import { twMerge } from "tailwind-merge";

export default function Button({ title, children, ...props }) {
  const cn =
    "bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded";

  return (
    <button {...props} className={twMerge(cn, props.className)}>
      {children}
    </button>
  );
}
