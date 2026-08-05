type Props = {
  label: string;
  value: string | number;
};

export function Field({ label, value }: Props) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="font-bold text-gray-900 whitespace-nowrap">
        {label}:
      </span>
      <span className="text-gray-700">{value}</span>
    </div>
  );
}
