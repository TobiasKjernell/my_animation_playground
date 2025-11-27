import Cards from "./_components/Cards";
import TextTriggers from "./_components/TextTriggers";

export default function Home() {
  // gsap.registerPlugin(ScrollSmoother)
  // const smoother = useRef<ScrollSmoother | null>(null);

  // useGSAP(() => {
  //   smoother.current = ScrollSmoother.create({
  //     smooth: 1
  //   })
  // })
  return (
    <div id="smooth-content" className="flex flex-col">
      <TextTriggers />
      <Cards />
    </div>
  );
}
