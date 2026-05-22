import React from "react";

interface FeaturedJobCardProps {
  title: string;
  company: string;
  location: string;
  deadline: string;
  logo: string;
  left: string;
}

const svgPaths = {
  pin1: "M10.8333 5.41667C10.8333 8.12121 7.83304 10.9379 6.82554 11.8078C6.73168 11.8784 6.61743 11.9165 6.5 11.9165C6.38257 11.9165 6.26832 11.8784 6.17446 11.8078C5.16696 10.9379 2.16667 8.12121 2.16667 5.41667C2.16667 4.26739 2.62321 3.16519 3.43587 2.35254C4.24853 1.53988 5.35073 1.08333 6.5 1.08333C7.64927 1.08333 8.75147 1.53988 9.56413 2.35254C10.3768 3.16519 10.8333 4.26739 10.8333 5.41667Z",
  pin2: "M6.5 7.04167C7.39746 7.04167 8.125 6.31413 8.125 5.41667C8.125 4.5192 7.39746 3.79167 6.5 3.79167C5.60254 3.79167 4.875 4.5192 4.875 5.41667C4.875 6.31413 5.60254 7.04167 6.5 7.04167Z",
  calendar: "M10.2917 2.16667H2.70833C2.11002 2.16667 1.625 2.65169 1.625 3.25V10.8333C1.625 11.4316 2.11002 11.9167 2.70833 11.9167H10.2917C10.89 11.9167 11.375 11.4316 11.375 10.8333V3.25C11.375 2.65169 10.89 2.16667 10.2917 2.16667Z"
};

export default function FeaturedJobCard({ title, company, location, deadline, logo, left }: FeaturedJobCardProps) {
  return (
    <div className={`absolute bg-white content-stretch flex flex-col h-[253.168px] items-start ${left} p-[1.165px] rounded-[12.236px] top-[1148.68px] w-[262.855px]`} data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.165px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[12.236px]"/>
      <div className="h-[250.838px] relative shrink-0 w-[251.129px]" data-name="CardContent">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
          <div className="absolute bg-[#f3f4f6] content-stretch flex items-center justify-center left-[20.98px] px-[13.984px] rounded-[8.74px] size-[55.936px] top-[20.98px]" data-name="LandingPage">
            <div className="pointer-events-none relative rounded-[7px] shrink-0 size-[45px]" data-name="image">
              <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover rounded-[7px] size-full" src={logo}/>
              <div aria-hidden="true" className="absolute border-[0.2px] border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[7px]"/>
            </div>
          </div>
          <div className="absolute h-[23.598px] left-[20.98px] top-[90.9px] w-[209.177px]" data-name="LandingPage">
            <p className="[word-break:break-word] absolute font-['Poppins:SemiBold',sans-serif] leading-[23.598px] left-0 not-italic text-[#101828] text-[16px] top-[-0.58px] whitespace-nowrap">{title}</p>
          </div>
          <div className="absolute content-stretch flex h-[17.48px] items-start left-[20.98px] top-[121.49px] w-[209.177px]" data-name="LandingPage">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[17.48px] min-w-px not-italic relative text-[#4a5565] text-[12px]">{company}</p>
          </div>
          <div className="absolute content-stretch flex flex-col gap-[6.992px] h-[34.96px] items-start left-[20.98px] top-[152.95px] w-[209.177px]" data-name="LandingPage">
            <div className="content-stretch flex gap-[6.992px] h-[13.984px] items-center relative shrink-0 w-full" data-name="Container">
              <div className="relative shrink-0 size-[13px]" data-name="Frame">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
                  <g id="Frame">
                    <path d={svgPaths.pin1} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333"/>
                    <path d={svgPaths.pin2} id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333"/>
                  </g>
                </svg>
              </div>
              <div className="h-[13.984px] relative shrink-0 w-[120px]" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
                  <p className="[word-break:break-word] font-['Poppins:Regular',sans-serif] leading-[13.984px] not-italic relative shrink-0 text-[#6a7282] text-[12px] whitespace-nowrap">{location}</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[6.992px] h-[13.984px] items-center relative shrink-0 w-full" data-name="Container">
              <div className="relative shrink-0 size-[13px]" data-name="Frame">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
                  <g id="Frame">
                    <path d="M4.33333 1.08333V3.25" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333"/>
                    <path d="M8.66667 1.08333V3.25" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333"/>
                    <path d={svgPaths.calendar} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333"/>
                    <path d="M1.625 5.41667H11.375" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333"/>
                  </g>
                </svg>
              </div>
              <div className="h-[13.984px] relative shrink-0 w-[180px]" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
                  <p className="[word-break:break-word] font-['Poppins:Regular',sans-serif] leading-[13.984px] not-italic relative shrink-0 text-[#6a7282] text-[12px] whitespace-nowrap">{deadline}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute left-[72.28px] size-[100px] top-[139.89px]"/>
          <div className="absolute bg-white border-[1.165px] border-[rgba(0,0,0,0.2)] border-solid h-[27.968px] left-[20.98px] rounded-[6.992px] top-[201.89px] w-[209.177px]" data-name="Button">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[17.48px] left-[103.69px] not-italic text-[#0a0a0a] text-[12px] text-center top-[3.2px] whitespace-nowrap">Lihat Detail</p>
          </div>
        </div>
      </div>
    </div>
  );
}
