import clsx from "clsx";

export function Button({ className, variant = "primary", ...props }) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-full text-sm font-medium transition",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d08a2a] focus-visible:ring-offset-2",
        variant === "primary" &&
          "bg-[#d08a2a] text-white hover:bg-[#bf7d25] px-5 py-2.5",
        variant === "ghost" &&
          "bg-transparent text-[#1f1f1f] hover:bg-black/5 px-4 py-2",
        className
      )}
      {...props}
    />
  );
}