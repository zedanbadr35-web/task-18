const data =[
{
    id:1,
    Number:1,
    text:"STEP 1",
    title:"YOUR INFO"
},
{
    id:2,
    Number:2,
    text:"STEP 2",
    title:"SELECT PLAN"
},{
    id:3,
    Number:3,
    text:"STEP 3",
    title:"ADD-ONS"
},{
    id:4,
    Number:4,
    text:"STEP 4",
    title:"SUMMARY"
},
]


export default function Step() {
  return (
   <div className="relative w-full max-w-[320px] h-full">
  <img
    src="/src/assets/Step.png"
    alt="Steps sidebar"
    className="w-full h-full object-cover rounded-xl"
  />

  <div className="absolute top-8 left-6 flex flex-col gap-6 text-white">
    {data.map((p) => (
      <div key={p.Number} className="flex items-center gap-4">
        <span className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-sm font-bold ">
          {p.Number}
        </span>
        <div className="flex flex-col">
          <span className="text-xs uppercase text-blue-200">{p.text}</span>
          <span className="text-sm font-bold uppercase">{p.title}</span>
        </div>
      </div>
    ))}
  </div>
</div>
  )
}
