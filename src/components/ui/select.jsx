// export function Select({ children, onValueChange, defaultValue }) {
//   return (
//     <select defaultValue={defaultValue} onChange={(e) => onValueChange(e.target.value)}>
//       {children}
//     </select>
//   );
// }

// export function SelectContent({ children }) {
//   return children;
// }

// export function SelectItem({ children, value }) {
//   return <option value={value}>{children}</option>;
// }

// export function SelectTrigger({ children }) {
//   return children;
// }

// export function SelectValue() {
//   return null;
// }


export function Select({ children, onValueChange, defaultValue }) {
  return (
    <select
      defaultValue={defaultValue}
      onChange={(e) => onValueChange(e.target.value)}
      className="border border-black dark:border-white 
                 bg-white dark:bg-slate-700 
                 text-black dark:text-white 
                 px-2 py-2 rounded"
    >
      {children}
    </select>
  );
}

export function SelectContent({ children }) {
  return children;
}

export function SelectItem({ children, value }) {
  return (
    <option value={value} className="bg-white text-black dark:bg-slate-700 dark:text-white">
      {children}
    </option>
  );
}

export function SelectTrigger({ children }) {
  return children;
}

export function SelectValue() {
  return null;
}
