export function Container({ children }) {
  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 md:px-8">
      {children}
    </div>
  );
}