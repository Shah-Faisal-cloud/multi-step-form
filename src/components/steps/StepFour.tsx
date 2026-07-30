import { addOnsData, planOptions } from "../../constants/constants"
import type { FormValues } from "../../types/types"
import StepHeader from "../ui/StepHeader"

interface StepFourProps {
  formData: FormValues,
  handleNavigation: (clickedStep: number) => void
}

const StepFour = ({ formData, handleNavigation }: StepFourProps) => {
  const { billingPeriod, plan, addOns } = formData

  const selectedPlan = planOptions.find((planOption => planOption.id === plan))!
  const selectedAddOns = addOnsData.filter(addOn => addOns.includes(addOn.id))

  const planPrice = selectedPlan.pricing[billingPeriod].price;
  const totalAddOnsPrice = selectedAddOns.reduce((accumulator, currentItem) => accumulator + currentItem.price[billingPeriod], 0);
  const grandTotal = planPrice + totalAddOnsPrice;
  
  return (
    <>
      <StepHeader title="Finishing Up" description="Double-check everything looks OK before confirming." />
      <div>
        <div className="bg-blue-100 p-6 rounded-md">
          <div>
            <div className="flex justify-between items-center pb-6 mb-2 border-b border-purple-light">
              <div className="flex flex-col items-start ">
                <strong className="text-blue-950 font-medium">{selectedPlan.title} ({ billingPeriod === 'yearly' ? 'Yearly' : 'Monthly' })</strong>
                <button className="text-grey text-sm underline cursor-pointer hover:text-purple-dark transition-colors duration-150 ease-in" onClick={() => handleNavigation(2)}>Change</button>
              </div>
              <strong className="text-blue-950 font-bold">${selectedPlan.pricing[billingPeriod].price}/{billingPeriod === 'yearly' ? 'yr' : 'mo'}</strong>
            </div>
            {selectedAddOns.length === 0 ? (
            <p className="max-w-44 mx-auto py-6">No add ons are selected</p>
            ) : (
                selectedAddOns.map((addOn) => {
                  return (
                    <AddOn key={addOn.id} title={addOn.title} price={addOn.price[billingPeriod]} period={billingPeriod} />
                  )
              })
            )}
          </div>
        </div>
        <div className="p-6 flex justify-between items-center">
          <span className="text-grey text-sm">Total (Per Year)</span>
          <strong className="text-lg lg:text-xl font-bold text-purple-dark">${grandTotal}/{ billingPeriod === 'yearly' ? 'yr' : 'mo' }</strong>
        </div>
      </div>
    </>
  )
}

export default StepFour

interface AddOnProps {
  title: string,
  price: number,
  period: 'monthly' | 'yearly'
}

const AddOn = ({ title, price, period }: AddOnProps) => {
  return (
    <div className="flex justify-between pt-4">
      <span className="text-grey text-sm">{ title }</span>
      <span className="text-blue-950 font-medium text-sm">{`+$${price}/${period === 'yearly' ? 'yr' : 'mo'}`}</span>
    </div>
  )
}
