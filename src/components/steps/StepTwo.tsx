import type React from "react";
import type { FormValues } from "../../types/types";
import RadioCard from "../ui/RadioCard";
import StepHeader from "../ui/StepHeader";
import BillingToggle from "../ui/BillingToggle";
import { planOptions } from "../../constants/constants";



interface StepTwoProps {
  formData: FormValues;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleToggle: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const StepTwo = ({ formData, handleChange, handleToggle }: StepTwoProps) => {
  const period = formData.billingPeriod;
  return (
    <>
      <StepHeader
        title="Select your plan"
        description="You have the option of monthly or yearly billing."
      />
      <div>
        <div className="flex flex-col md:flex-row gap-y-4 md:gap-x-4">
          {planOptions.map((plan) => {
            return (
              <RadioCard
                key={plan.id}
                id={plan.id}
                title={plan.title}
                icon={plan.icon}
                period={period}
                price={plan.pricing[period].price}
                perks={plan.pricing[period].perks}
                selectedPlan={formData.plan}
                setSelectedPlan={handleChange}
              />
            );
          })}
        </div>
        <div className="bg-blue-100 flex justify-center items-center mt-6 py-3.5">
          <BillingToggle billingPeriod={formData.billingPeriod} handleToggle={handleToggle}/>
        </div>
      </div>
    </>
  );
};

export default StepTwo;
