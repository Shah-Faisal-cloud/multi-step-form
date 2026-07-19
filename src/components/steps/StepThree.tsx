import type React from "react"
import { addOnsData } from "../../constants/constants"
import type { FormValues } from "../../types/types"
import CheckboxCard from "../ui/CheckboxCard"
import StepHeader from "../ui/StepHeader"

interface StepThreeProps {
  formData: FormValues,
  handleCheckbox: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const StepThree = ({ formData, handleCheckbox }: StepThreeProps) => {
  const period = formData.billingPeriod
  return (
    <>
      <StepHeader title="Pick add-ons" description="Add-ons help enhance your gaming experience." />
      <div className="flex flex-col gap-y-4">
        {addOnsData.map((item) => {
          return (
            <CheckboxCard key={item.id} id={item.id} label={item.title} description={item.description} price={item.price[period]} billingPeriod={period} formData={formData} handleToggle={handleCheckbox}/>
          )
        })}
      </div>
    </>
  )
}

export default StepThree