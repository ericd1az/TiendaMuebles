interface CheckoutInputProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

const inputClass =
  "mt-2 w-full rounded-xl border border-gray-light bg-white px-4 py-3 text-sm text-lumina-text outline-none transition-colors focus:border-wood";

export default function CheckoutInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
}: CheckoutInputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-lumina-text">
        {label}
        {required && <span className="text-wood-dark"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={inputClass}
      />
    </div>
  );
}
