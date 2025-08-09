import Image from "next/image";
import image1 from './images/Button (7).png'
import image2 from './images/Press.svg'
import image3 from './images/Group 50.png'
import image4 from './images/Desktop.png'
import image5 from './images/Blob Group.png'
import image6 from './images/Blob Group (1).png'
import image7 from './images/Lines.png'
import image8 from './images/Frame 2300.png'
import image9 from './images/Group 51.svg'
import image10 from './images/Blob.png'
import image11 from './images/Col.png'
import image12 from './images/Content Box (6).png'
import image13 from './images/Content Box (7).png'
import image14 from './images/Content Box (8).png'
import image15 from './images/Right.png'
import image16 from './images/Cards Round.png'
import image17 from './images/Cards Round (1).png'
import Todolist from "./components/todolist";
import Header from "./components/header";
import Footer from "./components/footer";



export default function Home() {
  return (
    <div>

      <Header/>

      <div className="hidden sm:block">
      <div className=" w-[94%] m-auto mt-[85px] p-[15px] flex items-center justify-between mb-[150px]">
      <div className="w-[600px] flex flex-col items-start gap-[25px]">
        <h1 className="text-[#0F172A] text-[60px] font-[700]">Teach students worldwide</h1>
        <p className="text-[#0F172A] font-[500] text-[18px] w-[500px]">Amet nunc diam orci duis ut sit diam arcu, nec. Eleifend proin massa tincidunt viverra lectus pulvinar. Nunc ipsum est pellentesque turpis ultricies.</p>
        <div className="flex items-center gap-[30px]">
          <button className="bg-[#EA580C] text-white font-[500] px-[25px] py-[7px] rounded-md">Sign Up Now</button>
          <Image alt='image1' src={image1} />
        </div>
        <Image alt='image1' src={image2} />
      </div>
      <Image alt='image1' src={image3} />
      </div>


      <div className="bg-[#F1F5F9] p-[50px] mb-[150px]">
      <div className="w-[90%] m-auto text-center flex flex-col items-center gap-[15px]">
      <h2 className="text-[#0F172A] font-[700] text-[50px]">All the tools that you need</h2>
      <p className="text-[#0F172A] font-[500] w-[800px] ">Sit elit feugiat turpis sed integer integer accumsan turpis. Sed suspendisse nec lorem mauris.
      Pharetra, eu imperdiet ipsum ultrices amet, dui sit suspendisse.</p>
      </div>
      <div className="flex mt-[100px]">
      <Image className="m-auto z-10" alt='image1' src={image4} />
      <Image className="m-auto absolute left-[75%] top-[124%]" alt='image1' src={image5} />
      <Image className="m-auto absolute" alt='image1' src={image6} />
      </div>
      <div className="flex flex-col items-center mb-[80px]">
      <Image className="m-auto absolute top-[250%]" alt='image1' src={image7} />
      <Image className="m-auto absolute" alt='image1' src={image8} />
      </div>
      </div>

      <div className="w-[93%] m-auto flex items-center mb-[150px]">
      <div className="w-[580px] flex flex-col items-start gap-[25px]">
        <h2 className="text-[#0F172A] text-[50px] font-[700]">An all-in-one app that makes it easier</h2>
        <p className="text-[#0F172A] font-[500]">✅ Est et in pharetra magna adipiscing ornare aliquam.</p>
        <p className="text-[#0F172A] font-[500]">✅ Tellus arcu sed consequat ac velit ut eu blandit.</p>
        <p className="text-[#0F172A] font-[500]">✅ Ullamcorper ornare in et egestas dolor orci.</p>
        <button className="text-[#2563EB] font-[500] text-[18px]">Find more about the app ➡️</button>
      </div>
      <div className="flex">
      <Image className="m-auto z-10" alt='image1' src={image9} />
      <Image className="m-auto absolute" alt='image1' src={image10} />
      </div>
      </div>


      <div className="w-[93%] m-auto flex items-center justify-between mb-[150px]">
      <Image className="m-auto " alt='image1' src={image11} />
      <div className="w-[600px] flex flex-col items-start gap-[30px]">
      <h2 className="text-[#0F172A] text-[50px] font-[700]">Meet international students & teachers</h2>
      <p className="text-[#0F172A] font-[500]">Morbi sit egestas dignissim pharetra, sed amet. Tempus justo senectus risus ac vel, velit, nunc. Eget commodo eget in aliquam facilisi facilisi nec magna hendrerit. Placerat ipsum sit tellus urna, faucibus aenean lorem faucibus integer.</p>
      <button className="text-[#2563EB] font-[500] text-[18px]">Find more about the app ➡️</button>
      </div>
      </div>


      <div className="bg-[#0F172A] p-[25px] mb-[150px]">
      <div className="w-[90%] m-auto flex items-center justify-between my-[60px]">
      <Image className="m-auto " alt='image1' src={image12} />
      <Image className="m-auto " alt='image1' src={image13} />
      <Image className="m-auto " alt='image1' src={image14} />
      </div>
      </div>


      <Todolist/>



      <div className="w-[94%] mb-[150px] m-auto flex items-center justify-between">
      <div className="w-[600px] flex flex-col items-start gap-[30px]">
      <h2 className="text-[#0F172A] text-[50px] font-[700]">All the cool features</h2>
      <p className="text-[#0F172A] font-[500]">Mauris consequat, cursus pharetra et, habitasse rhoncus quis odio ac. In et dolor eu donec maecenas nulla. Cum sed orci, sit pellentesque quisque feugiat cras ullamcorper. Ultrices in amet, ullamcorper non viverra a, neque orci.</p>
      <button className="text-[#2563EB] font-[500] text-[18px]">View all the features ➡️</button>
      </div>
      <Image alt="img" src={image15}/>
      </div>



      <div className="bg-[#FACC15] p-[30px]">
      <div className="w-[94%] m-auto flex items-center justify-between">
      <Image alt="img" src={image16}/>
      <div className="w-[600px] flex flex-col items-center text-center gap-[25px]">
        <h2 className="text-[#0F172A] text-[40px] font-[700]">Join a world of learning</h2>
        <p className="text-[#0F172A] font-[500]">Malesuada ut aliquam at ac est nisi, interdum etiam dignissim.
        Risus elit et fringilla habitant ut facilisi.</p>
        <button className="bg-[#EA580C] text-white rounded-md font-[500] px-[25px] py-[7px] cursor-pointer">Sign Up Now</button>
      </div>
      <Image alt="img" src={image17}/>
      </div>
      </div>
      

      <Footer/>

      </div>









      <div className="sm:hidden">
      <div className=" w-[98%] m-auto mt-[25px] p-[15px] flex flex-col gap-[50px] items-center justify-between mb-[150px] ">
      <div className="w-[100%] flex flex-col items-start gap-[25px]">
        <h1 className="text-[#0F172A] text-[40px] font-[700]">Teach students worldwide</h1>
        <p className="text-[#0F172A] font-[500] text-[18px] ">Amet nunc diam orci duis ut sit diam arcu, nec. Eleifend proin massa tincidunt viverra lectus pulvinar. Nunc ipsum est pellentesque turpis ultricies.</p>
        <div className="flex items-center justify-around w-[100%]">
          <button className="bg-[#EA580C] text-white font-[500] px-[25px] py-[7px] rounded-md">Sign Up Now</button>
          <Image alt='image1' src={image1} />
        </div>
        <Image alt='image1' src={image2} />
      </div>
      <Image alt='image1' src={image3} />
      </div>

      <div className="bg-[#F1F5F9] p-[50px] mb-[150px]">
      <div className="w-[98%] m-auto text-center flex flex-col items-center gap-[15px]">
      <h2 className="text-[#0F172A] font-[700] text-[40px]">All the tools that you need</h2>
      <p className="text-[#0F172A] font-[500]  ">Sit elit feugiat turpis sed integer integer accumsan turpis. Sed suspendisse nec lorem mauris.
      Pharetra, eu imperdiet ipsum ultrices amet, dui sit suspendisse.</p>
      </div>
      <div className="flex mt-[100px]">
      <Image className="m-auto z-10" alt='image1' src={image4} />
      {/* <Image className="m-auto absolute left-[75%] top-[124%]" alt='image1' src={image5} /> */}
      {/* <Image className="m-auto absolute" alt='image1' src={image6} /> */}
      </div>
      <div className="flex flex-col items-center mb-[80px]">
      {/* <Image className="m-auto absolute top-[250%]" alt='image1' src={image7} /> */}
      {/* <Image className="m-auto absolute" alt='image1' src={image8} /> */}
      </div>
      </div>


      <div className="w-[98%] m-auto flex flex-col gap-[45px] items-center mb-[150px]">
      <div className="w-[100%] flex flex-col items-start p-[10px] gap-[25px]">
        <h2 className="text-[#0F172A] text-[25px] font-[700]">An all-in-one app that makes it easier</h2>
        <p className="text-[#0F172A] font-[500]">✅ Est et in pharetra magna adipiscing ornare aliquam.</p>
        <p className="text-[#0F172A] font-[500]">✅ Tellus arcu sed consequat ac velit ut eu blandit.</p>
        <p className="text-[#0F172A] font-[500]">✅ Ullamcorper ornare in et egestas dolor orci.</p>
        <button className="text-[#2563EB] font-[500] text-[18px]">Find more about the app ➡️</button>
      </div>
      <div className="flex">
      <Image className="m-auto z-10" alt='image1' src={image9} />
      </div>
      </div>



      <div className="w-[98%] m-auto flex flex-col-reverse items-center justify-between mb-[150px]">
      <Image className="m-auto " alt='image1' src={image11} />
      <div className="w-[98%] flex flex-col items-start gap-[30px]">
      <h2 className="text-[#0F172A] text-[25px] font-[700]">Meet international students & teachers</h2>
      <p className="text-[#0F172A] font-[500]">Morbi sit egestas dignissim pharetra, sed amet. Tempus justo senectus risus ac vel, velit, nunc. Eget commodo eget in aliquam facilisi facilisi nec magna hendrerit. Placerat ipsum sit tellus urna, faucibus aenean lorem faucibus integer.</p>
      <button className="text-[#2563EB] font-[500] text-[18px]">Find more about the app ➡️</button>
      </div>
      </div>


      <div className="bg-[#0F172A] p-[25px] mb-[150px]">
      <div className="w-[95%] m-auto flex flex-col gap-[45px] items-center justify-between my-[60px]">
      <Image className="m-auto " alt='image1' src={image12} />
      <Image className="m-auto " alt='image1' src={image13} />
      <Image className="m-auto " alt='image1' src={image14} />
      </div>
      </div>


    <Todolist/>


    <div className="w-[96%] mb-[150px] m-auto flex flex-col items-center justify-between">
      <div className="w-[98%] flex flex-col items-start gap-[30px]">
      <h2 className="text-[#0F172A] text-[25px] font-[700]">All the cool features</h2>
      <p className="text-[#0F172A] font-[500]">Mauris consequat, cursus pharetra et, habitasse rhoncus quis odio ac. In et dolor eu donec maecenas nulla. Cum sed orci, sit pellentesque quisque feugiat cras ullamcorper. Ultrices in amet, ullamcorper non viverra a, neque orci.</p>
      <button className="text-[#2563EB] font-[500] text-[18px]">View all the features ➡️</button>
      </div>
      <Image alt="img" src={image15}/>
      </div>



      <div className="bg-[#FACC15] p-[30px]">
      <div className="w-[98%] m-auto flex flex-col gap-[35px] items-center justify-between">
      <Image alt="img" src={image16}/>
      <div className="w-[98%] flex flex-col items-center text-center gap-[25px]">
        <h2 className="text-[#0F172A] text-[40px] font-[700]">Join a world of learning</h2>
        <p className="text-[#0F172A] font-[500]">Malesuada ut aliquam at ac est nisi, interdum etiam dignissim.
        Risus elit et fringilla habitant ut facilisi.</p>
        <button className="bg-[#EA580C] text-white rounded-md font-[500] px-[25px] py-[7px] cursor-pointer">Sign Up Now</button>
      </div>
      <Image alt="img" src={image17}/>
      </div>
      </div>
      
      <Footer/>


      </div>


      






    </div>
  );
}
