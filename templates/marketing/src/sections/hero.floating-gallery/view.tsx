import { Fragment, type CSSProperties } from "react";
import { Image } from "@/components/ui/Image";
import type { ResolvedMedia } from "@/site-schema/runtime/resolve-media";
import styles from "./floating-gallery.module.css";

type CardRatio = "square" | "portrait" | "tall";

export type FloatingGalleryHeroProps = {
  id: string;
  wordmark: string;
  status: string;
  headline: {
    leadLines: string[];
    accent: string;
  };
  cards: {
    id: string;
    ratio: CardRatio;
    media: ResolvedMedia;
  }[];
};

type SlotMotion = {
  enterDelay: string;
  floatDuration: string;
  floatDelay: string;
  floatY: string;
  driftX: string;
  floatRot: string;
};

const SLOT_CLASSES = [
  styles.slot01,
  styles.slot02,
  styles.slot03,
  styles.slot04,
  styles.slot05,
  styles.slot06,
  styles.slot07,
  styles.slot08,
  styles.slot09,
  styles.slot10,
  styles.slot11,
];

// Per-slot motion, ordered slot01 to slot11.
const SLOT_MOTION: readonly SlotMotion[] = [
  {
    enterDelay: "140ms",
    floatDuration: "8.5s",
    floatDelay: "-2.1s",
    floatY: "-10px",
    driftX: "2.5px",
    floatRot: "0.45deg",
  },
  {
    enterDelay: "240ms",
    floatDuration: "6.8s",
    floatDelay: "-0.8s",
    floatY: "-7px",
    driftX: "2px",
    floatRot: "0.35deg",
  },
  {
    enterDelay: "200ms",
    floatDuration: "7.6s",
    floatDelay: "-3.4s",
    floatY: "-8px",
    driftX: "2.5px",
    floatRot: "-0.4deg",
  },
  {
    enterDelay: "340ms",
    floatDuration: "6.2s",
    floatDelay: "-1.6s",
    floatY: "-6px",
    driftX: "1.5px",
    floatRot: "0.3deg",
  },
  {
    enterDelay: "300ms",
    floatDuration: "7.4s",
    floatDelay: "-4.2s",
    floatY: "-7px",
    driftX: "2px",
    floatRot: "-0.35deg",
  },
  {
    enterDelay: "420ms",
    floatDuration: "9.0s",
    floatDelay: "-5.5s",
    floatY: "-9px",
    driftX: "3px",
    floatRot: "0.45deg",
  },
  {
    enterDelay: "380ms",
    floatDuration: "6.6s",
    floatDelay: "-2.9s",
    floatY: "-6px",
    driftX: "2px",
    floatRot: "-0.3deg",
  },
  {
    enterDelay: "500ms",
    floatDuration: "7.8s",
    floatDelay: "-0.4s",
    floatY: "-8px",
    driftX: "2.5px",
    floatRot: "0.4deg",
  },
  {
    enterDelay: "600ms",
    floatDuration: "9.4s",
    floatDelay: "-6.3s",
    floatY: "-9px",
    driftX: "2.5px",
    floatRot: "-0.45deg",
  },
  {
    enterDelay: "540ms",
    floatDuration: "7.0s",
    floatDelay: "-3.1s",
    floatY: "-7px",
    driftX: "2px",
    floatRot: "0.35deg",
  },
  {
    enterDelay: "680ms",
    floatDuration: "8.8s",
    floatDelay: "-4.8s",
    floatY: "-10px",
    driftX: "3px",
    floatRot: "-0.45deg",
  },
];

const RATIO_CLASSES: Record<CardRatio, string> = {
  square: styles.ratioSquare,
  portrait: styles.ratioPortrait,
  tall: styles.ratioTall,
};

export default function FloatingGalleryHeroView({
  id,
  wordmark,
  status,
  headline,
  cards,
}: FloatingGalleryHeroProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${styles.hero} bg-background font-sans text-foreground`}
    >
      <div className={styles.stage} aria-hidden="true">
        {cards.map((card, index) => {
          const slotClass = SLOT_CLASSES[index] ?? "";
          const ratioClass = RATIO_CLASSES[card.ratio] ?? "";
          const motion = SLOT_MOTION[index];
          const slotStyle = motion
            ? ({
                "--cu-enter-delay": motion.enterDelay,
                "--cu-float-duration": motion.floatDuration,
                "--cu-float-delay": motion.floatDelay,
                "--cu-float-y": motion.floatY,
                "--cu-drift-x": motion.driftX,
                "--cu-float-r": motion.floatRot,
              } as CSSProperties)
            : undefined;
          return (
            <div key={card.id} className={`${styles.slot} ${slotClass}`} style={slotStyle}>
              <div className="animate-cu-card-in motion-reduce:animate-none">
                <div className={`${styles.float} animate-cu-float motion-reduce:animate-none`}>
                  <div className={styles.lift}>
                    <div className={`${styles.frame} ${ratioClass}`}>
                      <span className={styles.window}>
                        <Image
                          media={card.media}
                          className={styles.image}
                          width={card.media.width}
                          height={card.media.height}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.content}>
        <p
          className="mb-[18px] animate-cu-fade text-[23px] font-semibold leading-none tracking-[-0.01em] text-[#888888] motion-reduce:animate-none sm:mb-[20px] sm:text-[27px] desktop:mb-[22px] desktop:text-[31px]"
          style={{ "--cu-enter-delay": "80ms" } as CSSProperties}
        >
          {wordmark}
        </p>
        <h1
          id={headingId}
          className="animate-cu-rise text-foreground text-[length:min(clamp(28px,8.8vw,38px),11.5vh)] font-bold leading-[1.1] tracking-[-0.03em] motion-reduce:animate-none sm:text-[length:min(clamp(34px,6vw,52px),10.5vh)] desktop:text-[length:clamp(44px,4.3vw,66px)]"
          style={{ "--cu-enter-delay": "160ms" } as CSSProperties}
        >
          {headline.leadLines.map((line, index) => (
            <Fragment key={index}>
              {index > 0 ? (
                <>
                  {" "}
                  <br className="desktop:hidden" />
                </>
              ) : null}
              {line}
            </Fragment>
          ))}{" "}
          <br />
          <span className="inline-block whitespace-nowrap bg-[linear-gradient(90deg,#AE7BFF_0%,#FFCF70_50%,#95DB67_100%)] bg-clip-text text-transparent">
            {headline.accent}
          </span>
        </h1>
        <p
          className="mt-[26px] animate-cu-fade pl-[0.22em] text-[12px] font-semibold uppercase leading-none tracking-[0.22em] text-muted-foreground motion-reduce:animate-none sm:mt-[28px] sm:text-[13px] desktop:mt-[30px] desktop:text-[14px]"
          style={{ "--cu-enter-delay": "420ms" } as CSSProperties}
        >
          {status}
        </p>
      </div>
    </section>
  );
}
