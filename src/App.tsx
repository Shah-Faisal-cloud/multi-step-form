import { useState } from "react"
import MultiStepForm from "./views/MultiStepForm"
import Thanks from "./views/Thanks"

const App = () => {

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false)
  
  return isSubmitted ? (
    <Thanks setIsSubmitted={setIsSubmitted}/>
  ) : (
    <MultiStepForm setIsSubmitted={setIsSubmitted}/>
  )
  
}

export default App