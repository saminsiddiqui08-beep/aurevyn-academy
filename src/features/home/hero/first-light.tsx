import { Monogram } from "@/components/brand/logo";
import { FirstLightControl } from "./first-light-control";
import { t } from "@/i18n/en";

export function FirstLight() {
  return (
    <>
      <div aria-hidden className="first-light-veil" data-first-light>
        <div className="fl-center">
          <Monogram size={88} variant="color" />
          <p className="fl-coords eyebrow">{t.brand.coordinates}</p>
        </div>
        <svg className="fl-edge" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0 0 H1440 V40 C 1200 120 980 10 720 70 S 240 120 0 46 Z" fill="#F7F4EE" />
          <path
            d="M0 46 C 240 120 460 30 720 70 S 1200 120 1440 40"
            fill="none"
            stroke="#0F7F78"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
        </svg>
      </div>
      <FirstLightControl />
    </>
  );
}
