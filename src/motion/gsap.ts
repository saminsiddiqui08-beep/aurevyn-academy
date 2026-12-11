import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Flip } from "gsap/Flip";
import { CustomEase } from "gsap/CustomEase";

let registered = false;

if (!registered && typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin, Flip, CustomEase);
  CustomEase.create("draw", "0.65,0,0.35,1");
  CustomEase.create("reveal", "0.16,1,0.3,1");
  CustomEase.create("calm", "0.45,0,0.2,1");
  gsap.defaults({ ease: "reveal", duration: 0.7 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  (window as unknown as { __motionDebug?: object }).__motionDebug = {
    triggers: () => ScrollTrigger.getAll().length,
  };
  registered = true;
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin, Flip };
