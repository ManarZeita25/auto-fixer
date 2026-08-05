import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  title: string;
  searchKey?: string;
  onSearch?: (value: string) => void;
  buttonLabel?: string;
  onButtonClick?: () => void;
  showButton?: boolean;
};

export function PageHeader({
  title,
  searchKey,
  onSearch,
  buttonLabel,
  onButtonClick,
  showButton = true,
}: Props) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h1 className="text-2xl font-bold whitespace-nowrap">{title}</h1>

      {onSearch && (
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search here"
            value={searchKey}
            onChange={(e) => onSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      )}

      {showButton && buttonLabel && onButtonClick && (
        <Button
          className="bg-orange-800 hover:bg-orange-700 text-white whitespace-nowrap"
          onClick={onButtonClick}
        >
          {buttonLabel}
        </Button>
      )}
    </div>
  );
}
