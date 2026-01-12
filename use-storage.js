import { useEffect, useState } from "react";

// ✍️この関数を書き直してみましょう！
export function useStorage(key, defaultValue) {
  const [value, setValue] = useState(defaultValue);
  const onChange = () => {};
  return [value, onChange];
}
