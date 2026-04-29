export function Container({ children }) {
  return (
    <div className="mx-auto w-full max-w-[1100px] px-5 md:px-8">
      {children}
    </div>
  );
}