import StepHeader from "../ui/StepHeader";
import Input from "../ui/Input";
import { InputMask } from "@react-input/mask";
import type React from "react";
import type { ErrorValues, FormValues } from "../../types/types";

interface StepOneProps {
  formData: FormValues;
  errors: ErrorValues;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const StepOne = ({ formData, errors, handleChange }: StepOneProps) => {
  return (
    <>
      <StepHeader
        title="Personal Info"
        description="Please provide your name, email address, and phone number."
      />
      <div className="flex flex-col gap-y-4 lg:gap-y-6">
        <Input
          label="Name"
          type="text"
          name="name"
          placeholder="Shah Faisal"
          value={formData.name}
          error={errors.name}
          onChange={handleChange}
        />
        <Input
          label="Email Address"
          type="email"
          name="email"
          placeholder="johndoe@gmail.com"
          value={formData.email}
          error={errors.email}
          onChange={handleChange}
        />
        <div className="flex flex-col gap-y-1.5">
          <div className="flex justify-between items-center">
            <label htmlFor="phone">Phone Number</label>
            {errors.phone && (
              <p className="text-sm text-red font-bold max-md:hidden">
                {errors.phone}
              </p>
            )}
          </div>
          <InputMask
            id="phone"
            type="tel"
            name="phone"
            placeholder="+1 234 567 890"
            mask="+1 ___ ___ ___"
            replacement={{ _: /\d/ }}
            className={`border py-2 px-4 rounded-sm font-medium text-blue-950 focus:border-purple-dark focus:outline-none placeholder:text-grey ${errors.phone !== "" ? "border-red" : "border-purple-light"}`}
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
      </div>
    </>
  );
};

export default StepOne;
