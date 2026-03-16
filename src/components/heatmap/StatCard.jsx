export default function StatCard({title,value}){

return(

<div
style={{
background:"#FFFFFF",
padding:"20px",
borderRadius:"12px",
width:"150px",
textAlign:"center",
boxShadow:"0 2px 15px rgba(0,0,0,0.05)"
}}
>

<h2 style={{
color:"#414BEA",
fontSize:"26px",
margin:"0"
}}>
{value}
</h2>

<p style={{
fontSize:"13px",
color:"#3D3B40",
marginTop:"6px"
}}>
{title}
</p>

</div>

)

}