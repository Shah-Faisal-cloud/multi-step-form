import type { FormValues } from "../../types/types"

interface CheckboxCardProps {
  id: string,
  label: string,
  description: string,
  price: number,
  billingPeriod: 'monthly' | 'yearly',
  formData: FormValues
  handleToggle: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const CheckboxCard = ({ id, label, description, price, billingPeriod, formData, handleToggle }: CheckboxCardProps) => {
  const isChecked: boolean = formData.addOns.includes(id)
  
  return (
    <label htmlFor={id} className={`flex gap-x-3 lg:gap-x-8 items-center border p-3 lg:px-6 lg:py-4 rounded-md cursor-pointer ${isChecked ? 'bg-blue-50 border-purple-dark' : 'bg-transparent border-purple-light'}`} >
      <input type="checkbox" className="sr-only" id={id} checked={isChecked} onChange={handleToggle}/>
      <div className={`size-5 border rounded-sm flex justify-center items-center ${isChecked ? 'bg-purple-dark border-purple-dark': 'bg-transparent border-purple-light'}`}>
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="9" viewBox="0 0 12 9"><path fill="none" stroke="#FFF" strokeWidth="2" d="m1 4 3.433 3.433L10.866 1"/></svg>
      </div>
      <div>
        <strong className="text-blue-950 font-medium">{ label }</strong>
        <p className="text-sm text-grey">{ description }</p>
      </div>
      <span className="ml-auto text-sm text-purple-dark font-medium">{`+$${price}${billingPeriod === 'yearly' ? '/yr': '/mo'}`}</span>
    </label>
  )
}

export default CheckboxCard