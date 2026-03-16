import {generateDays} from "../../utils/generateDays"
import HeatmapCell from "./HeatmapCell"
import {useMemo} from "react"

export default function HeatmapGrid(){

const days=useMemo(()=>{
return generateDays()
},[])

return(

<div
style={{
display:"grid",
gridTemplateRows:"repeat(7,14px)",
gridAutoFlow:"column",
gap:"6px"
}}
>

{days.map((day,i)=>(
<HeatmapCell
key={i}
level={Math.floor(Math.random()*5)}
/>
))}

</div>

)

}