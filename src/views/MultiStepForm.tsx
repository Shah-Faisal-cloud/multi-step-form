import React, { useState } from "react";
import StepOne from "../components/steps/StepOne";
import Button from "../components/ui/Button";
import type { ErrorValues, FormValues } from "../types/types";
import StepTwo from "../components/steps/StepTwo";
import { EMAIL_REGEX, steps } from "../constants/constants";
import StepThree from "../components/steps/StepThree";
import StepFour from "../components/steps/StepFour";

interface MultiStepFormProps {
  setIsSubmitted:  React.Dispatch<React.SetStateAction<boolean>>
}

const MultiStepForm = ({ setIsSubmitted } : MultiStepFormProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormValues>({
    name: "",
    email: "",
    phone: "",
    billingPeriod: "monthly",
    plan: "arcade",
    addOns: ["online-service", "larger-storage"],
  });

  const [errors, setErrors] = useState<ErrorValues>({
    name: "",
    email: "",
    phone: "",
  });

  function validateInput(name: string, value: string): string {
    if (value.trim() === "") {
      return "This field is required";
    }

    if (name === "email" && !EMAIL_REGEX.test(value)) {
      return "Invalid email address";
    }

    return "";
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>): void {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (name in errors) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  }

  function validateStepOne(): boolean {
    const nameError = validateInput("name", formData.name);
    const emailError = validateInput("email", formData.email);
    const phoneError = validateInput("phone", formData.phone);

    setErrors({
      name: nameError,
      email: emailError,
      phone: phoneError,
    });

    return !nameError && !emailError && !phoneError;
  }

  function handleToggle(e: React.ChangeEvent<HTMLInputElement>): void {
    const newValue = e.target.checked ? "yearly" : "monthly";
    setFormData({
      ...formData,
      billingPeriod: newValue,
    });
  }

  function handleChecbox(e: React.ChangeEvent<HTMLInputElement>): void {
    const { id, checked } = e.target;

    if (checked) {
      setFormData({
        ...formData,
        addOns: [...formData.addOns, id],
      });
    } else {
      setFormData({
        ...formData,
        addOns: formData.addOns.filter((item) => item !== id),
      });
    }
  }

  function goToNextStep() {
    if (currentStep === 1) {
      const isValid = validateStepOne();
      if (!isValid) {
        return;
      }
    }
    setCurrentStep((prev) => prev + 1);
  }

  function handleNavigation(clickedStep: number) {
    if (currentStep === 1 && clickedStep !== 1) {
      const isValid = validateStepOne();
      if (!isValid) {
        return;
      }
    }
    setCurrentStep(clickedStep);
  }

  function renderStep() {
    switch (currentStep) {
      case 1:
        return (
          <StepOne
            formData={formData}
            errors={errors}
            handleChange={handleChange}
          />
        );
      case 2:
        return (
          <StepTwo
            formData={formData}
            handleChange={handleChange}
            handleToggle={handleToggle}
          />
        );
      case 3:
        return <StepThree formData={formData} handleCheckbox={handleChecbox} />;
      case 4:
        return (
          <StepFour formData={formData} handleNavigation={handleNavigation} />
        );
    }
  }

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <main className="w-full flex flex-col gap-y-6 md:flex-row md:gap-x-4 lg:gap-x-8 md:bg-white md:max-w-175 lg:max-w-225 md:p-4 md:rounded-2xl">
      {/* 1. SIDEBAR CONTAINER */}
      <div className="w-full aspect-3/1.5 relative bg-sidebar-mobile bg-no-repeat bg-cover bg-center md:w-[30%] md:aspect-auto md:min-h-125 md:bg-sidebar-desktop md:rounded-xl">
        <ul className="absolute top-1/4 left-1/2 -translate-x-1/2 flex gap-x-4 md:static md:translate-x-0 md:flex-col md:gap-y-6 md:p-8">
          {steps.map((step) => (
            <li key={step.number}>
              <button
                data-value={step.number}
                className="flex items-center gap-x-4 cursor-pointer group text-left"
                onClick={() => handleNavigation(step.number)}
              >
                <span
                  className={`font-bold size-10 border rounded-full flex justify-center items-center shrink-0 ${
                    currentStep === step.number
                      ? "bg-blue-200 text-black border-none"
                      : "text-blue-50 border-blue-50"
                  }`}
                >
                  {step.number}
                </span>

                {/* Desktop-only step details */}
                <div className="hidden md:flex flex-col">
                  <span className="text-xs text-blue-200 uppercase tracking-wider">
                    {step.label}
                  </span>
                  <strong className="text-sm text-white uppercase tracking-wide">
                    {step.title}
                  </strong>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* 3. FORM CONTENT AREA */}
      <div className="flex-1 px-4 md:w-[70%] md:px-0 md:py-4">
        <form
          action="#"
          className="h-full flex flex-col justify-between"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="flex flex-col gap-y-5 md:gap-y-8 bg-white max-md:shadow-lg px-6 py-10 lg:px-16 max-md:rounded-lg max-md:translate-y-[-16%]">
            {renderStep()}
          </div>

          {/* Bottom Action Bar */}
          <div className="fixed bottom-0 left-0 w-full bg-white max-md:p-6 md:px-6 lg:px-16 flex items-center border-t border-gray-100 md:static md:bg-transparent md:border-none md:mt-8">
            {currentStep > 1 && (
              <Button
                type="button"
                text="Go Back"
                isColoredVariant={false}
                onClick={() => setCurrentStep((prev) => prev - 1)}
              />
            )}
            {currentStep < 4 && (
              <Button
                type="button"
                text="Continue"
                isColoredVariant={true}
                onClick={goToNextStep}
              />
            )}
            {currentStep === 4 && (
              <Button
                type="submit"
                text="Confirm"
                isColoredVariant={true}
                className="bg-purple-dark!"
              />
            )}
          </div>
        </form>
      </div>
    </main>
  );
};

export default MultiStepForm;
