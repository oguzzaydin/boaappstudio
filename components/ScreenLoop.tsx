import Image from "next/image";

type ScreenLoopProps = {
  /** Real app screens, cropped to the phone, in the order a person sees them. */
  frames: { src: string; alt: string; /** Where the finger taps, in percent. */ tap?: [x: number, y: number] }[];
  size: [width: number, height: number];
};

const SECONDS = 2.6;

/** A short loop of the app in use. It is made of pictures and CSS, so it is far lighter than a GIF or a video. MotionButton stops it. */
export default function ScreenLoop({ frames, size: [width, height] }: ScreenLoopProps) {
  return (
    <div style={{ aspectRatio: width / height }} className={`loop-${frames.length} relative isolate overflow-hidden rounded-t-[7cqw] border-[1.8cqw] border-b-0 border-[#0b1022] bg-[#0b1022]`}>
      {frames.map(({ src, alt, tap }, index) => {
        const timing = { animationDuration: `${frames.length * SECONDS}s`, animationDelay: `${index * SECONDS}s` };
        return (
          <div key={src} className="loop-frame absolute inset-0" style={timing}>
            <Image src={src} alt={alt} width={width} height={height} priority={index === 0} loading={index === 0 ? undefined : "eager"} sizes="260px" className="h-full w-full object-cover object-top" />
            {tap ? <span className="loop-tap" style={{ left: `${tap[0]}%`, top: `${tap[1]}%`, ...timing }} /> : null}
          </div>
        );
      })}
    </div>
  );
}
