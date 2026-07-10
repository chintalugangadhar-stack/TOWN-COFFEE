import { motion } from "framer-motion";

import interior1 from "./assets/interior1.jpg";
import interior2 from "./assets/interior2.jpg";

import dish1 from "./assets/dish1.jpg";
import dish2 from "./assets/dish2.jpg";
import dish3 from "./assets/dish3.jpg";
import dish4 from "./assets/dish4.jpg";
import dish5 from "./assets/dish5.jpg";
import dish6 from "./assets/dish6.jpg";


function App() {


const dishes = [
{
name:"Royal Special",
img:dish1
},
{
name:"Chef Special",
img:dish2
},
{
name:"Signature Taste",
img:dish3
},
{
name:"Royal Platter",
img:dish4
},
{
name:"Premium Dish",
img:dish5
},
{
name:"Special Dessert",
img:dish6
}
];


return (

<div
style={{
background:"#050505",
color:"white",
fontFamily:"Georgia,serif"
}}
>


{/* NAVBAR */}

<nav
style={{
position:"fixed",
top:0,
width:"100%",
zIndex:20,
padding:"20px 50px",
display:"flex",
justifyContent:"space-between",
alignItems:"center",
background:"rgba(0,0,0,.55)",
backdropFilter:"blur(15px)"
}}
>


<h2
style={{
color:"#d4af37",
letterSpacing:"5px"
}}
>
TOWN COFFEE

<br/>

<span
style={{
fontSize:"12px",
color:"white",
letterSpacing:"8px"
}}
>
RAJASTHAN
</span>

</h2>


<div>

<span style={{margin:"15px"}}>
HOME
</span>

<span style={{margin:"15px"}}>
MENU
</span>

<span style={{margin:"15px"}}>
GALLERY
</span>

<span style={{margin:"15px"}}>
CONTACT
</span>

</div>


<button
style={{
background:"#d4af37",
border:"none",
padding:"14px 35px",
borderRadius:"40px",
fontWeight:"bold"
}}
>
BOOK TABLE
</button>


</nav>





{/* HERO */}

<section
style={{
height:"100vh",

background:
`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.85)),url(${interior1})`,

backgroundSize:"cover",

backgroundPosition:"center",

display:"flex",

alignItems:"center",

justifyContent:"center",

textAlign:"center"

}}
>


<motion.div

initial={{opacity:0,y:50}}

animate={{opacity:1,y:0}}

transition={{duration:1}}

>


<p
style={{
letterSpacing:"10px",
color:"#d4af37"
}}
>
WELCOME TO
</p>


<h1
style={{
fontSize:"75px",
lineHeight:"1.1"
}}
>
THE ROYAL
<br/>
TOWN COFFEE
</h1>


<p
style={{
fontSize:"22px",
color:"#ddd"
}}
>
Premium Coffee Experience Of Rajasthan
</p>


<button

style={{

marginTop:"35px",

padding:"18px 50px",

background:"#d4af37",

border:"none",

borderRadius:"40px"

}}

>
EXPLORE MENU
</button>


</motion.div>


</section>






{/* ABOUT */}

<section

style={{

padding:"100px 50px",

background:"#111",

display:"flex",

gap:"50px",

alignItems:"center",

flexWrap:"wrap"

}}

>


<img

src={interior2}

style={{

width:"500px",

borderRadius:"30px"

}}

/>


<div>

<h1>
Our Story
</h1>


<p
style={{
fontSize:"20px",
color:"#aaa",
maxWidth:"500px"
}}
>
Town Coffee brings royal ambience,
premium flavours and unforgettable
coffee moments together.
</p>


</div>


</section>







{/* MENU */}

<section

style={{

padding:"100px 40px",

textAlign:"center"

}}

>


<h1

style={{

fontSize:"55px",

color:"#d4af37"

}}

>
Signature Collection
</h1>



<div

style={{

display:"flex",

justifyContent:"center",

gap:"30px",

flexWrap:"wrap",

marginTop:"50px"

}}

>


{
dishes.map((item,index)=>(

<motion.div

key={index}

whileHover={{scale:1.05}}

style={{

width:"300px",

background:"#111",

borderRadius:"25px",

overflow:"hidden",

boxShadow:"0 20px 50px #000"

}}

>


<img

src={item.img}

style={{

width:"100%",

height:"220px",

objectFit:"cover"

}}

/>


<h2>
{item.name}
</h2>


<p style={{color:"#aaa"}}>
Premium Selection
</p>


</motion.div>

))

}



</div>


</section>







{/* GALLERY */}

<section

style={{

padding:"100px 50px",

background:"#111",

textAlign:"center"

}}

>


<h1>
Inside Town Coffee
</h1>


<div>


<img

src={interior1}

style={{

width:"45%",

margin:"20px",

borderRadius:"25px"

}}

/>


<img

src={interior2}

style={{

width:"45%",

margin:"20px",

borderRadius:"25px"

}}

/>


</div>


</section>






{/* FOOTER */}

<footer

style={{

background:"#000",

padding:"40px",

textAlign:"center",

color:"#aaa"

}}

>

☕ TOWN COFFEE RAJASTHAN

<br/>

DEVLOPED BY NEXORITH IT SOLUTIONS

</footer>



</div>

)

}


export default App;