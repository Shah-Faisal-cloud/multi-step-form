import type React from "react";
import Button from "../components/ui/Button";

interface ThanksProps {
  setIsSubmitted:  React.Dispatch<React.SetStateAction<boolean>>
}

const Thanks = ({ setIsSubmitted } : ThanksProps ) => {
  return (
    <div className="flex justify-center items-center w-screen h-screen">
      <div className="bg-white p-6 max-md:mx-6 max-w-150 sm:p-16 flex flex-col gap-y-6 sm:gap-y-10 sm:items-center rounded-md">
        <svg className="size-16 sm:size-20" xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><g fill="none"><circle cx="40" cy="40" r="40" fill="#F9818E"/><path fill="#E96170" d="M48.464 79.167c.768-.15 1.53-.321 2.288-.515a40.04 40.04 0 0 0 3.794-1.266 40.043 40.043 0 0 0 3.657-1.63 40.046 40.046 0 0 0 12.463-9.898A40.063 40.063 0 0 0 78.3 51.89c.338-1.117.627-2.249.867-3.391L55.374 24.698a21.6 21.6 0 0 0-15.332-6.365 21.629 21.629 0 0 0-15.344 6.365c-8.486 8.489-8.486 22.205 0 30.694l23.766 23.775Z"/><path fill="#FFF" d="M40.003 18.333a21.58 21.58 0 0 1 15.31 6.351c8.471 8.471 8.471 22.158 0 30.63-8.47 8.47-22.156 8.47-30.627 0-8.47-8.472-8.47-22.159 0-30.63a21.594 21.594 0 0 1 15.317-6.35Zm9.865 15c-.316.028-.622.15-.872.344l-12.168 9.13-5.641-5.642c-1.224-1.275-3.63 1.132-2.356 2.356l6.663 6.663c.56.56 1.539.63 2.173.156l13.326-9.995c1.122-.816.43-2.993-.956-3.013a1.666 1.666 0 0 0-.17 0Z"/></g></svg>
        
        <div className="flex flex-col gap-y-4 sm:gap-y-6 sm:items-center">
          <h1 className="text-2xl md:text-3xl text-blue-950 font-bold">Thank You</h1>
          <p className="text-grey text-base font-medium sm:text-center">Thanks for confirming your subscription! We hope you have fun using our platform. If you ever need support, please feel free to email us at support@loremgaming.com.</p>
          <Button type="button" text="Back to Form" isColoredVariant={ true } onClick={() => setIsSubmitted(false)} className="ml-0!"/>
        </div>
      </div>
    </div>
  );
};

export default Thanks;
