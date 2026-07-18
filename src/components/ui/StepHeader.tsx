interface StepHeaderProps {
  title: string,
  description: string
}


const StepHeader = ({ title, description }: StepHeaderProps) => {
  return (
    <div className="flex flex-col gap-y-2">
      <h1 className="text-2xl md:text-3xl text-blue-950 font-bold">{title}</h1>
      <p className="text-grey text-base">{ description }</p>
    </div>
  )
}

export default StepHeader