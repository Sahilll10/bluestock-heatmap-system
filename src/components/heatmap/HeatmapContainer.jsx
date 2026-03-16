import HeatmapGrid from "./HeatmapGrid"
import StatCard from "./StatCard"

export default function HeatmapContainer(){

return(

<div style={{
display:"flex",
flexDirection:"column",
alignItems:"center",
padding:"40px",
fontFamily:"Poppins"
}}>

<img
src="/src/assets/bluestock-logo.png"
alt="Bluestock"
style={{width:"180px",marginBottom:"20px"}}
/>

<h1 style={{
color:"#190482",
fontSize:"32px",
marginBottom:"10px"
}}>
Puzzle Solver Streak
</h1>

<p style={{
color:"#3D3B40",
marginBottom:"30px"
}}>
Track your daily puzzle performance
</p>

<div style={{
display:"flex",
gap:"30px",
marginBottom:"35px"
}}>

<StatCard title="Current Streak" value="5 🔥"/>
<StatCard title="Solved Days" value="120"/>
<StatCard title="Perfect Scores" value="32"/>

</div>

<div style={{
background:"#FFFFFF",
padding:"25px",
borderRadius:"12px",
boxShadow:"0 4px 20px rgba(0,0,0,0.08)"
}}>

<HeatmapGrid/>

<div style={{
display:"flex",
alignItems:"center",
gap:"8px",
marginTop:"20px",
justifyContent:"center"
}}>

<span style={{fontSize:"12px"}}>Less</span>

<div style={{width:12,height:12,background:"#E8EAF6",borderRadius:3}}/>
<div style={{width:12,height:12,background:"#A5B4FC",borderRadius:3}}/>
<div style={{width:12,height:12,background:"#6366F1",borderRadius:3}}/>
<div style={{width:12,height:12,background:"#414BEA",borderRadius:3}}/>
<div style={{width:12,height:12,background:"#190482",borderRadius:3}}/>

<span style={{fontSize:"12px"}}>More</span>

</div>

</div>

</div>

)

}