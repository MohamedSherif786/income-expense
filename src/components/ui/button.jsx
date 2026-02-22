export function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{ padding: "6px 12px", background: "black", color: "white", borderRadius: "6px" }}
    >
      {children}
    </button>
  );
}
