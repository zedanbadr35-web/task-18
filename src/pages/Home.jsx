
import Form from "../Components/Form"
import Step from "../Components/Step"

export default function Home() {
  return (
   <div className="flex justify-center items-center p-48 " >
     <div className="bg-white flex flex-row-reverse gap-40 items-center p-3 shadow-[0_14px_28px_rgba(0,0,0,0.25),0_10px_10px_rgba(0,0,0,0.22)] border rounded-2xl border-none " >
     <Form/>
     <Step/>
    </div>
   </div>
  )
}
