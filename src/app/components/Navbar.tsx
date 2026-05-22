import React from "react";

interface NavbarProps {
  activeTab?: "Beranda" | "Lowongan" | "Tentang";
}

export default function Navbar({ activeTab }: NavbarProps) {
  const getTabClass = (tabName: "Beranda" | "Lowongan" | "Tentang") => {
    return activeTab === tabName ? "relative shrink-0 text-[#3a60a0]" : "relative shrink-0 text-[#4a5565]";
  };

  return (
    <div className="absolute bg-white border-[rgba(0,0,0,0.1)] border-b-[0.885px] border-solid drop-shadow-[0px_0.663px_0.995px_rgba(0,0,0,0.1),0px_0.663px_0.663px_rgba(0,0,0,0.1)] h-[82px] left-0 top-[-1px] w-[1440px]" data-name="header Landing Page">
      <div className="absolute h-[71px] left-[16px] top-[10px] w-[187px]">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Bright_Gesture_DEMO:Regular',sans-serif] justify-center leading-[0] left-[10px] not-italic text-[#3a60a0] text-[28px] top-[35.5px] tracking-[-0.5129px] whitespace-nowrap">
          <p className="leading-[28.723px]">Vokasi Magang</p>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[12.333px] h-[37px] items-center left-[1240px] top-[22px] w-[164.937px]" data-name="Container">
        <div className="bg-white h-[37px] relative rounded-[8.222px] shrink-0 w-[78.604px]" data-name="Button">
          <div aria-hidden="true" className="absolute border-[1.37px] border-[rgba(0,0,0,0.3)] border-solid inset-0 pointer-events-none rounded-[8.222px]"/>
          <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[20.556px] left-[38.24px] not-italic text-[#0a0a0a] text-[14.389px] text-center top-[7.19px] whitespace-nowrap">Masuk</p>
          </div>
        </div>
        <div className="bg-[#3a60a0] h-[37px] relative rounded-[8.222px] shrink-0 w-[74px]" data-name="Button">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16.444px] py-[8.222px] relative size-full">
            <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[20.556px] not-italic relative shrink-0 text-[14.389px] text-center text-white whitespace-nowrap">Daftar</p>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex font-['Poppins:Medium',sans-serif] gap-[21px] items-center leading-[13.268px] left-[575px] not-italic text-[18px] top-[35px] whitespace-nowrap">
        <p className={getTabClass("Beranda")}>Beranda</p>
        <p className={getTabClass("Lowongan")}>Lowongan</p>
        <p className={getTabClass("Tentang")}>Tentang</p>
      </div>
    </div>
  );
}
