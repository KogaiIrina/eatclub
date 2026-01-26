import { X } from 'lucide-react';

interface Props {
  label: string;
  onRemove: () => void;
}

export default function FilterChip({ label, onRemove }: Props) {
  return (
    <button
      onClick={onRemove}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm hover:bg-gray-50 transition-colors"
    >
      <span>{label}</span>
      <X size={14} className="text-gray-400" />
    </button>
  );
}
