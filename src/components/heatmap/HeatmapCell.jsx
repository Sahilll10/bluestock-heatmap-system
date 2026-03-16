const intensityMap={
0:"#E8EAF6",
1:"#A5B4FC",
2:"#6366F1",
3:"#414BEA",
4:"#190482"
}

export default function HeatmapCell({level}){

return(

<div
title="Solved Puzzle"
style={{
width:14,
height:14,
borderRadius:4,
backgroundColor:intensityMap[level],
transition:"all .2s",
cursor:"pointer"
}}
/>

)

}