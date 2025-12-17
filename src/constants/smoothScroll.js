// smoothScroll.js
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import LocomotiveScroll from "locomotive-scroll";

export const useSmoothScroll = () => {
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
      el: document.querySelector(".main"), // wrapper
      smooth: true,
    });

    // --- Proxy ScrollTrigger with locomotive ---
    ScrollTrigger.scrollerProxy(".main", {
      scrollTop(value) {
        if (arguments.length) {
          locoScroll.scrollTo(value, { duration: 0, disableLerp: true });
        }
        return locoScroll.scroll?.y || 0; // v5 stores position here
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: document.querySelector(".main").style.transform
        ? "transform"
        : "fixed",
    });

    // --- Sync on update ---
    locoScroll.on("scroll", ScrollTrigger.update);

    // --- Refresh ScrollTrigger after layout changes ---
    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();
  });
};
