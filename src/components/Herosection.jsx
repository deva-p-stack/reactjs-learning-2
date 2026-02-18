import profile from "../assets/devaprabhu.jpg";
import logo  from"../assets/logo-1.png";

function HeroSection(){

return(

<>

<section className="flex flex-col max-w-8xl p-5   w-full min-h-[79vh] md:flex-row justify-center items-center bg-gray-100 ">

{/* container */}
<div className=" max-w-2xl w-full gap-8 rounded-2xl bg-black/10 h-auto p-5">




<div className="flex justify-between px-5 items-center flex-wrap">


{/* header name */}
<div className=" flex flex-col pb-2 ">
<h3 className="text-xl font-medium text-gray-800/90">Loyola College</h3>
<h4 className="text-sm text-gray-800/90">College of Excellence</h4>
<h5 className="text-sm text-gray-800/90">Chennai - 600 034</h5>
</div>


{/*  */}
<div className="w-[10%] rounded-2xl flex ">
    <img src={logo} alt="college_logo_images" />
</div>

</div>




<div className=" flex flex-col md:flex-row  gap-5 items-center justify-center py-3">
{/* left */}
<div className="w-[50%] md:w-[25%]">
        <img className="rounded-2xl" src={profile} alt="profile_image" />
    </div>

{/* right */}

<div className=" max-w-sm bg-slate-500/20 w-full h-[33vh] rounded-2xl  p-5  ">

{/* college profiles */}


{/* profile details */}
<div className="flex flex-col space-y-4 ">
<h3 className="font-medium text-gray-700 ">DEVAPRABHU P</h3>
<h3 className="font-medium text-gray-700">M.Sc. Computer Science</h3>
<h3 className="font-medium text-gray-700">24-PCS-016</h3>
<h4  className="text-gray-700 text-md">Valid upto:  <span className="font-semibold text-gray-900">31-05-2026</span></h4>
</div>



</div>



</div>

<div className="py-3 text-center text-2xl bg-slate-500/20  rounded-lg">
    <h3 className="text-gray-700">LET YOUR LIGHT SHINE </h3>
</div>





{/* end container div  */}
</div>





    
</section>


</>



);

}
export default HeroSection;

