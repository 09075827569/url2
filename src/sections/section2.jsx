import Frame from "../component/frame"
function Sectino2(){
return(
    <>
    <div className=" block md:flex justify-center mt-[30px] ">
        <div className=" tex font-bold text-[30px] md:w-[600px]">
One Stop <br />
Four <span className="text-blue-600">Possibilities</span>.
        </div>
        <div className=" block justify-center items-center text-center  md:flex gap-[30px] ">
           <span><span className=" font-bold text-[30px]">3M</span> <br />Active users</span> <br />
           <span><span className="font-bold  text-[30px]">60M</span> <br />links & QR <br /> codes created</span><br />
           <span><span className="font-bold  text-[30px]">1B </span><br />Clicked & Secured <br /> connections</span><br />
           <span><span className="font-bold  text-[30px]">300K</span> <br /> App integration</span><br />
        </div>

        
    </div>
<div className=" flex justify-center mt-[100px]">
<Frame />
</div>
    </>

    
)
}
export default Sectino2