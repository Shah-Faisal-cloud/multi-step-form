 interface InputProps {
  type: string;
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  error: string
}

const Input = ({
  type,
  label,
  name,
  placeholder,
  value,
  onChange,
  error
}: InputProps) => {
  return (
    <div className="flex flex-col gap-y-1.5">
      <div className="flex justify-between items-center">
        <label htmlFor={name} className="text-blue-950">
          {label}
        </label>
        {error && <p className="text-sm text-red font-bold max-md:hidden">{ error }</p>}
      </div>
      <input
        type={type}
        id={name}
        name={name}
        placeholder={`e.g. ${placeholder}`}
        className={`border py-2 px-4 rounded-sm font-medium text-blue-950 focus:outline-none placeholder:text-grey ${error !== '' ? 'border-red' : 'border-purple-light focus:border-purple-dark'}`}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Input;
