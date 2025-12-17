import React, { useRef, useEffect, Children, useState } from "react";
import './navMarquee.css';
import NavMarquee from './components/NavMarquee';
import gsap from "gsap";
import { ScrollTrigger, TextPlugin } from "gsap/all";
import LocomotiveScroll from "locomotive-scroll";

const App = () => {
  const [circleHover, setCircleHover] = useState(false);
  const [email, setEmail] = useState('');
  gsap.registerPlugin(TextPlugin)
  const [navMarquee, setNavMarquee] = useState({ show: false, text: '' });
  const headingh1ref = useRef(null);
  const heading2ref = useRef(null)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const scrollEl = document.querySelector(".main");
    if (!scrollEl) return;

    const locoScroll = new LocomotiveScroll({
      el: scrollEl,
      smooth: true,
    });

    ScrollTrigger.scrollerProxy(scrollEl, {
      scrollTop(value) {
        return arguments.length
          ? locoScroll.scrollTo(value, 0, 0)
          : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: scrollEl.style.transform ? "transform" : "fixed",
    });

    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();

    // Animate h1 on scroll
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: headingh1ref.current,
        scroller: "body",
        // markers: true,
        start: "top 27%",
        end: "top 0",
        scrub: 3,
      },
    })
    tl.to(headingh1ref.current, {
      x: -100,
    },"anim");
    tl.to(heading2ref.current,{
      x:100,
    },"anim")
    tl.to(".page1 video",
      {
        width:"90%"
      },"anim"
    )
     var tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: headingh1ref.current,
        scroller: ".main",
        // markers: true,
        start: "top -37%",
        end: "top -47%",
        scrub: 2,
      },
    })
    tl2.to(".main",{
      backgroundColor:"#fff"
    })

    var tl3 = gsap.timeline({
      scrollTrigger: {
        trigger: headingh1ref.current,
        scroller: ".main",
        // markers: true,
        start: "top -110%",
        end: "top -100%",
        scrub: 2,
      },
    })
    const selectedtext = document.querySelector(".selected")
    tl3.to(".main",{
      backgroundColor: "#0F0D0D",
      color: "#fff",
    },"second")
    tl3.to(selectedtext,{
      color:"#fff"
    },"second")


    return () => {
      locoScroll.destroy();
      ScrollTrigger.removeEventListener("refresh", () => locoScroll.update());
    };
  }, []);
  const handleMove = (dets)=>{
    const crsr = document.querySelector(".cursor")
    gsap.to(crsr,{
      x : dets.clientX + 10 + "px",
      y : dets.clientY + 10 + "px",
      duration:1.1,
      ease:"back.out"
    })
  }
  const addTextInCursor = (text)=>{
    const crsr = document.querySelector(".cursor")
    gsap.to(crsr,{
      text:`${text}`,
      width: text==="Sound On" ? "8%" : "4%"
    })
  }
  const removeTextInCursor = ()=>{
    const crsr = document.querySelector(".cursor")
    gsap.to(crsr,{
      text:"",
      width:"22px"
    })
  }

  useEffect(() => {
    const boxes = document.querySelectorAll(".box")
    const crsr = document.querySelector(".cursor")
    
    boxes.forEach((elem)=>{
      elem.addEventListener("mouseenter",()=>{
        var att = elem.getAttribute("data-image")
        crsr.style.width = "400px"
        crsr.style.height = "350px"
        crsr.style.borderRadius = "0",
        crsr.style.backgroundSize = "cover",
        crsr.style.backgroundImage = `url(${att})`
        crsr.style.zIndex = "300"
  
      })
      elem.addEventListener("mouseleave",()=>{
        crsr.style.width = "22px"
        crsr.style.height = "22px"
        crsr.style.borderRadius= "100%"
        crsr.style.backgroundImage="none"
        crsr.style.zIndex = "8"
      })
    })  
   
  }, [])
  
  

  return (
    <div onMouseMove={handleMove}>
    <div className="cursor   w-[22px] h-[22px] mix-blend-difference ppmori text-center flex items-center justify-center rounded-full bg-[#edbfff] fixed z-[55] ">
    </div>
    <div className="nav ppmori fixed z-50 text-white backdrop-blur-xs mix-blend-difference  w-full flex items-center justify-between px-7.5 py-4.5">
      <img
        className="lg:w-[2.5vw] w-[5vw]"
        src="https://duo-studio-webclone.netlify.app/Resources/Images/logo.svg"
        alt=""
      />
      <div className="nav-prt2 lg:text-[1vw] text-[3vw] ppmori uppercase flex items-center gap-8">
        {['Home', 'Work', 'Studio', 'Contact'].map((item, idx) => (
          <h4
            key={item}
            className={`overflow-hidden px-2 cursor-pointer ${idx === 0 ? 'border-b-[2px] border-solid border-white' : ''}`}
            onMouseEnter={() => setNavMarquee({ show: true, text: item })}
            onMouseLeave={() => setNavMarquee({ show: false, text: '' })}
          >
            <span>{item}</span>
          </h4>
        ))}
      </div>
      <div className="circ w-5 h-5 rounded-full bg-white"></div>
    </div>
    {/*  Marquee Overlay */}
    {navMarquee.show && <NavMarquee text={navMarquee.text} />}
    <div className="purple z-40 w-full h-screen transition-all ease-out duration-500 fixed top-0 opacity-0 bg-[#EDBFFF] translate-x-full pointer-events-none"></div>
    <div  className="main overflow-hidden bg-[#0F0D0D] text-white">
      <div className="page1 pt-[14vw] w-full min-h-screen relative z-10">
        
        <h1
          ref={headingh1ref}
          className="text-[7.5vw] leading-none ppmori  ml-[8vw]"
        >
          Digitally crafted
        </h1>
        <h2
        ref={heading2ref}
         className="text-[7.5vw] leading-none ppmori ml-[26vw]">
          brand experiences
        </h2>
        <video onClick={()=>{
          const video = document.querySelector('.video1')
          video.muted = !video.muted
          if (!video.muted) {
            video.volume = 1
          }
          setVideoSound(!video.muted)
        }}
          onMouseOver={()=>addTextInCursor("Sound On")}
          onMouseLeave={removeTextInCursor}
          autoPlay
          muted
          loop
          width="60%"
          className="relative video1 left-1/2 -translate-x-1/2 mt-[10vw] z-5 "
          src="/section1-video.mp4"
        ></video>
      </div>
      <div className="page2 relative z-10 min-h-[100vh] w-full py-[15vh] border-b-[2px] border-black/50">
        <h2 className="ppmori text-[6.5vw] text-black tracking-wide pb-[6vw] px-[5vw] font-[200] ">We are Duo Studio,</h2>
        <div className="page2container text-black h-[60vh] w-full flex justify-between items-center ppmori px-[5vw]  ">
            <div className="page2left  w-[35%] text-[4vw] leading-none">
            <h2 className=" w-full ">A CREATIVE COLLECTION MADE TO UNLOCK YOUR BRAND'S POTENTIAL</h2>
          </div>
          <div className="page2right w-[24%] ">
            <p className="w-full text-[30.5px] leading-none">We weave together bold strategy and creative execution to produce thought-provoking digital experiences. We take a highly personalized approach to delivering branding, web design, and content marketing solutions. Born in the DC area - now serving clients worldwide.</p>
            <button className="w-full rounded-[50px] cursor-pointer bg-[#edbfff] text-black mt-[20px] border-none px-[4x] ">About Us</button>
        </div>
        </div>
      </div>
      <div className="page3 text-black z-10 border border-b-[2px] py-4 border-black/60 w-full min-h-screen relative pt-[80px]">
        <h1 className="text-[6.8vw] px-20 selected  ppmori ">Selected Works</h1>
        <div className="part1 flex items-start justify-between px-6 ">
          <span className="w-full ">
          <img onMouseOver={()=>addTextInCursor("View")} onMouseOut={removeTextInCursor} className=" h-[450px] mt-[160px]" src="https://duo-studio-webclone.netlify.app/Resources/Images/page3-image2.webp" alt="img" />
          <h4 className="text-end text-white w-[88.5%] ppmori " ><span className="font-bold" >MGNY </span> &nbsp; Strategy, Website, Illustration</h4>
          </span>

          <span className="w-full">
          <video onMouseOver={()=>addTextInCursor("Sound On")} onMouseOut={removeTextInCursor} autoPlay muted loop className="w-[70%] ml-40 " src="https://d33wubrfki0l68.cloudfront.net/a13ea7c2ca2f38134748966280e54af4340ce821/f976d/assets/home/projects_madegood-reduced.mp4"></video>
          <h4 className="ppmori text-white  text-center mr-[25%] mt-3 "><span className="font-bold">MadeGood </span> &nbsp; Strategy, Website</h4>
          </span>
        </div>
        <div className="part2 flex mt-24 items-end justify-between gap-34 px-6 ">
          <span className="w-full ">
          <img onMouseOver={()=>addTextInCursor("View")} onMouseOut={removeTextInCursor} className=" h-[350px] mt-[160px] ml-[40px]" src="https://duo-studio-webclone.netlify.app/Resources/Images/page4-img2.webp" alt="img" />
          <h4 className="text-center ml-37 mt-1 text-white w-[88.5%] ppmori " ><span className="font-bold" >Crufilms </span> &nbsp; Website</h4>
          </span>

          <span className="w-full">
          <img onMouseOver={()=>addTextInCursor("View")} onMouseOut={removeTextInCursor} className=" h-[650px] mt-[160px]" src="https://duo-studio-webclone.netlify.app/Resources/Images/page3-image1.webp" alt="img" />
          <h4 className="ppmori text-white mb-18  text-start mr-3 mt-1"><span className="font-bold">Finturity </span> &nbsp; Identity, Strategy, Website, Marketing</h4>
          </span>
        </div>
      </div>
      <div className="page4 py-[12vw]  px-[100px] w-full min-h-[100vh]  relative z-10 ">
        <div className="w-full h-full flex items-center justify-center">
          <h3 className="uppercase text-xs ppmori text-center tracking-tight leading-none" >DESIGNED TO BRING OUT <br /> THE TRUTH OF YOUR BRAND</h3>
        </div>
        <div className="elem z-40 hover:bg-black group flex items-center justify-center relative ">
          <img className="absolute  transition-all ease-out -z-[1] duration-600  group-hover:opacity-100 group-hover:rotate-0 group-hover:translate-y-0 translate-y-[10%] rotate-5 opacity-0 -top-20 left-[6%] w-[22%] " src="https://duo-studio-webclone.netlify.app/Resources/Images/page4-img1.webp" alt="img1" />
          <div className="textdiv  ppmori h-[136px] overflow-hidden  ">
            <h1 className="text-[7vw] cursor-pointer group-hover:-translate-y-42 transition-all group-hover:text-[#EDBFFF] ease-out duration-500 tracking-tight mix-blend-difference " >Strategy</h1>
            <h1 className="text-[7vw] cursor-pointer group-hover:-translate-y-42 transition-all group-hover:text-[#EDBFFF] ease-out duration-500 tracking-tight mix-blend-difference " >Strategy</h1>
          </div>
          <img className="absolute transition-all ease-out -z-[1] duration-600  group-hover:opacity-100 group-hover:rotate-0 group-hover:translate-y-0 translate-y-[10%] rotate-5 opacity-0 right-[4%] top-50 w-[30%]" src="https://duo-studio-webclone.netlify.app/Resources/Images/page4-img2.webp" alt="img2" />
        </div>
        <div className="elem z-40 hover:bg-black group flex items-center justify-center relative ">
          <img className="absolute pointer-events-none  transition-all ease-out -z-[1] duration-600  group-hover:opacity-100 group-hover:rotate-0 group-hover:translate-y-0 translate-y-[10%] rotate-5 opacity-0 top-20 left-[8%] w-[22%] " src="https://duo-studio-webclone.netlify.app/Resources/Images/page4-img3.webp" alt="img1" />
          <div className="textdiv  ppmori h-[136px] overflow-hidden  ">
            <h1 className="text-[7vw] cursor-pointer group-hover:-translate-y-42 transition-all group-hover:text-[#EDBFFF] ease-out duration-500 tracking-tight mix-blend-difference " >Identity</h1>
            <h1 className="text-[7vw] cursor-pointer group-hover:-translate-y-42 transition-all group-hover:text-[#EDBFFF] ease-out duration-500 tracking-tight mix-blend-difference " >Identity</h1>
          </div>
          <img className="absolute transition-all ease-out -z-[1] duration-600  group-hover:opacity-100 group-hover:rotate-0 group-hover:translate-y-0 translate-y-[10%] rotate-5 opacity-0 right-[4%] w-[30%]" src="https://duo-studio-webclone.netlify.app/Resources/Images/page4-img4.webp" alt="img2" />
        </div>
        <div className="elem z-40 hover:bg-black group flex items-center justify-center relative ">
          <img className="absolute pointer-events-none  transition-all ease-out -z-[1] duration-600  group-hover:opacity-100 group-hover:rotate-0 group-hover:translate-y-0 translate-y-[10%] rotate-5 opacity-0 -top-64 left-[2%] w-[28%] " src="https://duo-studio-webclone.netlify.app/Resources/Images/page4-img5.webp" alt="img1" />
          <div className="textdiv  ppmori h-[136px] overflow-hidden  ">
            <h1 className="text-[7vw] cursor-pointer group-hover:-translate-y-42 transition-all group-hover:text-[#EDBFFF] ease-out duration-500 tracking-tight mix-blend-difference " >Experience</h1>
            <h1 className="text-[7vw] cursor-pointer group-hover:-translate-y-42 transition-all group-hover:text-[#EDBFFF] ease-out duration-500 tracking-tight mix-blend-difference " >Experience</h1>
          </div>
          <img className="absolute transition-all ease-out -z-[1] duration-600  group-hover:opacity-100 group-hover:rotate-0 group-hover:translate-y-[3%] translate-y-[10%] rotate-5 opacity-0 t right-[4%] w-[25%]" src="https://duo-studio-webclone.netlify.app/Resources/Images/page4-img6.webp" alt="img2" />
        </div>
      </div>
      <div className="page5 py-[15vh] px-[6vw] w-full h-[100vh]  relative z-20 ppmori ">
        <div className="flex items-center justify-between pb-10 mb-10">
        <h2 className="uppercase ppmori  text-6xl"> <span className="text-[#EDBFFF]">Mentions</span> Clients</h2>
        <h6 className="text-md uppercase">View Clients</h6>
        </div>
        <div className="box -z-[1] bg-cover bg-center ppmori border-t-[1px] border-[#dadada] h-[60px] px-[20px]  text-[#6c6868]  flex items-center justify-between" data-image="https://duo-studio-webclone.netlify.app/Resources/Images/home-mentions-verizon.webp">
          <h2 className="w-3/4 text-2xl ">Verizon</h2>
          <div className="flex w-1/4 items-center justify-between">
            <h4>Small features</h4>
            <h4>2021</h4>
          </div>
        </div>
        <div className="box -z-[1] bg-cover bg-center ppmori border-t-[1px] border-[#dadada] h-[60px] px-[20px]  text-[#6c6868]  flex items-center justify-between" data-image="https://duo-studio-webclone.netlify.app/Resources/Images/home-mentions-awwwards-honorablemention.webp">
          <h2 className="w-3/4 text-2xl ">Awwards</h2>
          <div className="flex w-1/4 items-center justify-between">
            <h4>Honorable Mention</h4>
            <h4>2023</h4>
          </div>
        </div>
        <div className="box -z-[1] bg-cover bg-center ppmori border-t-[1px] border-[#dadada] h-[60px] px-[20px]  text-[#6c6868]  flex items-center justify-between" data-image="https://duo-studio-webclone.netlify.app/Resources/Images/home-mentions-awwwards-mobile.webp">
          <h2 className="w-3/4 text-2xl ">Awwards</h2>
          <div className="flex w-1/4 items-center justify-between">
            <h4>Mobile Excellence</h4>
            <h4>2020</h4>
          </div>
        </div>
        <div className="box -z-[1] bg-cover bg-center ppmori border-t-[1px] border-[#dadada] h-[60px] px-[20px]  text-[#6c6868]  flex items-center justify-between" data-image="https://duo-studio-webclone.netlify.app/Resources/Images/home-mentions-mindsparkle.webp">
          <h2 className="w-3/4 text-2xl ">Mindparkle Mag</h2>
          <div className="flex w-1/4 items-center justify-between">
            <h4>Site of the Day</h4>
            <h4>2020</h4>
          </div>
        </div>
        <div className="box -z-[1] bg-cover bg-center ppmori border-y-[1px] border-[#dadada] h-[60px] px-[20px]  text-[#6c6868]  flex items-center justify-between" data-image="https://duo-studio-webclone.netlify.app/Resources/Images/home-mentions-orpetron.webp">
          <h2 className="w-3/4 text-2xl ">Orpetron</h2>
          <div className="flex w-1/4 items-center justify-between">
            <h4>Site of the Day</h4>
            <h4>2020</h4>
          </div>
        </div>
      </div>
      <div className="footer w-full min-h-[80vh] text-black bg-[#e9badc] py-[7vw] px-[6vw]">
        <div className="top w-[96%] flex justify-between items-center border-b-2 border-black pb-[5vw]">
          <div className="footer_description ppmori text-black font-bold text-5xl">
            <h1>LET'S CREATE AN EXPERIENCE AS</h1>
            <h1>REMARKABLE AS YOUR BUSINESS</h1>
          </div>
          <div 
            className={`circle ppmori w-[150px] h-[150px] rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${circleHover ? 'bg-black text-white' : 'bg-white text-black'}`}
            onMouseEnter={() => setCircleHover(true)}
            onMouseLeave={() => setCircleHover(false)}
          >
            <p>Get in Touch</p>
          </div>
        </div>
        <div className="bottom w-[96%] h-[60%] flex items-center justify-between pt-[7vw]">
          <div className="bottom_description ppmori w-[35vw]">
            <h4 className="text-[1.7vw] font-normal">Don't miss out. Stay in the loop.</h4>
            <input 
              type="email" 
              name="email" 
              placeholder="default@gmail.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-none bg-transparent border-b-2 relative  border-black w-[250px] text-[1.2vw] mt-[2.5vw] outline-none"
            />
            <div className="w-[25vw] absolute bg-black h-[2px] rounded-2xl"></div>
            <button 
              className="w-[8vw] h-[2vw] rounded-[20px] bg-transparent text-[1vw] relative left-[27vw] border border-black cursor-pointer"
            >
              Subscribe
            </button>
            <p className="mt-[1vw]">@2025 Kshitiz Jain | Privacy Policy</p>
          </div>
          <h1 className="ppmori text-[1.7vw] font-normal">kshitizjain2020@gmail.com</h1>
        </div>
      </div>
    </div>
    </div>
  );
};

export default App;
