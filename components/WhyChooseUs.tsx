"use client";

import { motion } from "framer-motion";
import {
  Drone,
  Camera,
  Building2,
  Zap
} from "lucide-react";


const reasons = [

{
icon: Drone,

title:"Advanced Drone Technology",

description:
"Powered by modern drone systems to capture accurate aerial data, detailed visuals, and professional results."
},


{
icon: Camera,

title:"High Quality Imaging",

description:
"Professional aerial photography and cinematic video production designed to showcase every project."
},


{
icon: Building2,

title:"Commercial Solutions",

description:
"Reliable drone services for real estate, construction, inspections, mapping, and business needs."
},


{
icon: Zap,

title:"Fast Reliable Results",

description:
"Efficient workflows that deliver high-quality results while meeting project timelines."
}

];




export default function WhyChooseUs(){


return (

<section

id="why-us"

className="
py-24
bg-[#07101D]
"

>


<div

className="
max-w-7xl
mx-auto
px-6
"

>



{/* HEADER */}


<motion.div


initial={{
opacity:0,
y:30
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
duration:0.7
}}


viewport={{
once:true
}}


className="
text-center
mb-16
"

>


<p

className="
text-blue-400
tracking-[0.4em]
uppercase
text-sm
"

>

Why Choose Us

</p>



<h2

className="
text-white
text-4xl
md:text-5xl
font-bold
mt-4
"

>

Elevating Projects

<span className="text-blue-400">

{" "}With Drone Technology

</span>

</h2>



<p

className="
text-gray-400
max-w-2xl
mx-auto
mt-5
"

>

Combining advanced technology,
creative vision, and reliable service
to deliver exceptional aerial solutions.

</p>


</motion.div>







{/* CARDS */}


<div

className="
grid
md:grid-cols-4
gap-6
"

>


{reasons.map((item,index)=>{


const Icon=item.icon;


return (


<motion.div


key={item.title}


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
duration:0.6,
delay:index*0.15
}}


viewport={{
once:true
}}



whileHover={{
y:-10
}}



className="

bg-[#050B14]

border

border-white/10

rounded-2xl

p-8

hover:border-blue-400/50

transition

"

>


<div

className="
w-14
h-14
rounded-xl
bg-blue-500/10
flex
items-center
justify-center
mb-6
"

>


<Icon

size={30}

className="
text-blue-400
"

/>


</div>




<h3

className="
text-white
text-xl
font-semibold
mb-3
"

>

{item.title}

</h3>



<p

className="
text-gray-400
text-sm
leading-relaxed
"

>

{item.description}

</p>



</motion.div>


)


})}



</div>



</div>


</section>


)


}