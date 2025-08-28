import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex text-white flex-col gap-4 justify-center items-center h-[44vh] px-5 md:px-0 text-xs md:text-base">
        <div className="font-bold flex justify-center items-center gap-6 md:gap-2 md:text-5xl text-3xl">
          Get Me A Chai
          <span>
            <img  className="invertImg" src="/tea.gif" width={88} alt="" />
          </span>
        </div>
        <p className="text-center md:text-left">
          A crowdfunding platform for creators. Get funded by your fans and
          followers. Start now!
        </p>
        <div>
          <Link href={"/login"}>
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
          >
            Start Here
          </button>
          </Link>

          <Link href={"/about"}>
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
          >
            Read More
          </button>
          </Link>
        </div>
      </div>
      <div className="bg-white h-1 opacity-10"></div>
      <div className="container mx-auto  max-w-screen-lg pb-32 pt-14 px-10">
        <h2 className="font-bold  text-white text-3xl text-center mb-14">
          Your Fans can buy you a Chai
        </h2>
        <div className="flex gap-5  text-white justify-around">
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <img
              className="bg-slate-400 rounded-full p-2"
              width={88}
              src="/man.gif"
              alt=""
            />
            <p className="font-bold text-center">Fans want to help</p>
            <p className="text-center">
              Your Fans are available to you for your help
            </p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <img
              className="bg-slate-400 rounded-full p-2"
              width={88}
              src="/coin.gif"
              alt=""
            />
            <p className="font-bold text-center">Fans want to help</p>
            <p className="text-center">
              Your Fans are available to you for your help
            </p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <img
              className="bg-slate-400 rounded-full p-2"
              width={88}
              src="/group.gif"
              alt=""
            />
            <p className="font-bold text-center">Fans want to help</p>
            <p className="text-center">
              Your Fans are available to you for your help
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white h-1 opacity-10"></div>
      <div className="container text-center mx-auto pb-32 pt-14 flex justify-center items-center flex-col">
        <h2 className="font-bold text-white text-3xl text-center mb-14">
          Your Fans can buy you a Chai
        </h2>
        {/* Responsive youtube embed */}
        <div className="w-[90%] h-[40vh] md:w-[50%] md:h-[40vh] lg:h-[40vh] lg:w-[50%] xl:w-[50%] xl:h-[40vh]">
        <iframe className="w-full h-full"
          src="https://www.youtube.com/embed/QtaorVNAwbI?si=Wr44hqh2rJ--kb5o"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
        </div>
      </div>
    </>
  );
}
