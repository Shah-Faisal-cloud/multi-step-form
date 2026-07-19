import type React from "react";
import type { JSX } from "react/jsx-runtime";


interface RadioCardProps {
  id: string,
  title: string,
  icon: JSX.Element,
  period: 'monthly' | 'yearly'
  price: number,
  perks: string
  selectedPlan: string
  setSelectedPlan: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const RadioCard = ({ id, title, icon, period, price, perks, selectedPlan, setSelectedPlan }: RadioCardProps) => {
  return (
    <label className="border border-purple-light p-4 w-full lg:min-w-25 rounded-md relative has-checked:bg-blue-50 has-checked:border-purple-dark" key={id} id={id}>
      <input type="radio" name="plan" value={id} checked={selectedPlan === id} onChange={setSelectedPlan}/>
      <div className="flex md:flex-col gap-x-4 md:gap-y-8">
        <div className="max-md:translate-y-1">
          {icon}
        </div>
        <div className="flex flex-col">
          <strong className="text-blue-950 font-bold">{ title }</strong>
          <span className="text-grey text-sm font-medium">{ `$${price}${period === "yearly" ? '/yr' : '/mo'}` }</span>
          {perks && <span className="text-blue-950 text-sm">2 months free</span>}
        </div>
      </div>
    </label>
  )
}

export default RadioCard
