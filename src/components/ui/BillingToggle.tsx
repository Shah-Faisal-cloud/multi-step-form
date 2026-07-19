interface BillingToggleProps {
  billingPeriod: "monthly" | "yearly";
  handleToggle: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const BillingToggle = ({ billingPeriod, handleToggle }: BillingToggleProps) => {
  const isYearly: boolean = billingPeriod === 'yearly'
  return (
    <div className="flex gap-x-4 ">
      <span className={`font-medium ${isYearly ? 'text-grey' : 'text-blue-950'}`}>Monthly</span>
      <label htmlFor="billingPeriod" className="relative inline-flex items-center cursor-pointer select-none">
        <input type="checkbox" name="billingPeriod" id="billingPeriod" checked={billingPeriod === 'yearly'} className="sr-only peer" onChange={handleToggle}/>
        <div className="w-12 h-6 bg-blue-950 rounded-full relative">
          <span className={`w-4 h-4 bg-white rounded-full absolute top-1 left-1 transition-all duration-100 ease-linear ${isYearly ? 'translate-x-6' : 'translate-x-0'}`}></span>
        </div>
      </label>
      <span className={`font-medium ${isYearly ? 'text-blue-950' : 'text-grey'}`}>Yearly</span>
    </div>
  )
}

export default BillingToggle