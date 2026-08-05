import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
export const useSearch = () => {
  const [searchKey, setSearchKey] = useState("");
  const debouncedSearch = useDebounce(searchKey);

  const handleSearch = (value: string) => {
    setSearchKey(value);
  };

  return { searchKey, setSearchKey, debouncedSearch, handleSearch };
};
