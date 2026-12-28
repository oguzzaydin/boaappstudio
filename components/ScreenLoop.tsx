import Image from "next/image";

type ScreenLoopProps = {
  /** Real app screens, cropped to the phone, in the order a person sees them. */
  frames: { src: string; alt: string; /** Where the finger taps, in percent from the top. */ tap?: number }[];
};

const SECONDS = 2.6;

/** A short loop of the app in use. It is made of pictures and CSS, so it is far lighter than a GIF or a video. MotionButton stops it. */
export default function ScreenLoop({ frames }: ScreenLoopProps) {
  return (
    <div className="relative isolate aspect-[560/1088] overflow-hidden rounded-t-[7cqw] border-[1.8cqw] border-b-0 border-[#0b1022] bg-[#0b1022]">
      {frames.map(({ src, alt, tap }, index) => {
        const timing = { animationDuration: `${frames.length * SECONDS}s`, animationDelay: `${index * SECONDS}s` };
        return (
          <div key={src} className="loop-frame absolute inset-0" style={timing}>
            <Image src={src} alt={alt} width={560} height={1088} priority={index === 0} loading={index === 0 ? undefined : "eager"} sizes="260px" className="h-full w-full object-cover object-top" />
            {tap ? <span className="loop-tap" style={{ top: `${tap}%`, ...timing }} /> : null}
          </div>
        );
      })}
    </div>
  );
}
