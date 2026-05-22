import React from "react";

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  type: string;
  duration: string;
  descriptionLines: string[];
  skills: string[];
  logo: string;
  colClass: string;
}

const svgPaths = {
  location1: "M13.3333 6.66667C13.3333 9.99533 9.64067 13.462 8.40067 14.5327C8.28515 14.6195 8.14453 14.6665 8 14.6665C7.85547 14.6665 7.71485 14.6195 7.59933 14.5327C6.35933 13.462 2.66667 9.99533 2.66667 6.66667C2.66667 5.25218 3.22857 3.89562 4.22876 2.89543C5.22896 1.89524 6.58551 1.33333 8 1.33333C9.41449 1.33333 10.771 1.89524 11.7712 2.89543C12.7714 3.89562 13.3333 5.25218 13.3333 6.66667Z",
  location2: "M8 8.66667C9.10457 8.66667 10 7.77124 10 6.66667C10 5.5621 9.10457 4.66667 8 4.66667C6.89543 4.66667 6 5.5621 6 6.66667C6 7.77124 6.89543 8.66667 8 8.66667Z",
  clock: "M8 14.6667C11.6819 14.6667 14.6667 11.6819 14.6667 8C14.6667 4.3181 11.6819 1.33333 8 1.33333C4.3181 1.33333 1.33333 4.3181 1.33333 8C1.33333 11.6819 4.3181 14.6667 8 14.6667Z",
  calendar: "M12.6667 2.66667H3.33333C2.59695 2.66667 2 3.26362 2 4V13.3333C2 14.0697 2.59695 14.6667 3.33333 14.6667H12.6667C13.403 14.6667 14 14.0697 14 13.3333V4C14 3.26362 13.403 2.66667 12.6667 2.66667Z"
};

export default function JobCard({
  title,
  company,
  location,
  type,
  duration,
  descriptionLines,
  skills,
  logo,
  colClass
}: JobCardProps) {
  return (
    <div className={`bg-white ${colClass} h-[474px] justify-self-stretch relative rounded-[24.351px] self-start shrink-0`} data-name="Card">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.3)] border-solid inset-0 pointer-events-none rounded-[24.351px]"/>
      <div className="content-stretch flex flex-col items-start justify-between p-[33.468px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_1.65px_0] rounded-[24.351px] shadow-[0px_4.058px_20.292px_-2.029px_rgba(0,0,0,0.05)]" data-name="Card shadow"/>
        
        {/* Logo Section */}
        <div className="relative shrink-0 w-full" data-name="Margin">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24.351px] relative size-full">
            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
              <div className="bg-[#f3f4f6] content-stretch flex items-center justify-center px-[20px] relative rounded-[12.5px] shrink-0 size-[80px]" data-name="LandingPage">
                <div className="pointer-events-none relative rounded-[10.011px] shrink-0 size-[64.359px]" data-name="image">
                  <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover rounded-[10.011px] size-full" src={logo}/>
                  <div aria-hidden="true" className="absolute border-[0.286px] border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[10.011px]"/>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* View Details Button */}
        <div className="absolute left-[33.47px] rounded-[16.234px] top-[393.4px] w-[328.087px]" data-name="Button">
          <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 pointer-events-none rounded-[16.234px]"/>
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-px py-[13.175px] relative size-full">
            <div className="[word-break:break-word] flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center whitespace-nowrap">
              <p className="leading-[24.351px]">Lihat Detail</p>
            </div>
          </div>
        </div>

        {/* Company Name */}
        <div className="absolute left-[33.47px] top-[141.05px] w-[328.087px]" data-name="Margin">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[4.058px] relative size-full">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[14px] w-full">
                <p className="leading-[16.234px]">{company}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Job Title */}
        <div className="absolute left-[33.47px] top-[168.33px] w-[328.087px]" data-name="Heading 3:margin">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[16.234px] relative size-full">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
              <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d4a8a] text-[20px] w-full">
                <p className="leading-[28.409px]">{title}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Metadata (Location, Type, Duration) */}
        <div className="absolute left-[33.47px] top-[211.79px] w-[236.643px]" data-name="Margin">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24.351px] relative size-full">
            <div className="content-stretch flex gap-[16.234px] h-[17px] items-start relative shrink-0 w-full" data-name="Container">
              <div className="content-stretch flex gap-[4.058px] items-center relative self-stretch shrink-0" data-name="Container">
                <div className="relative shrink-0 size-[16px]" data-name="Frame">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <g id="Frame">
                      <path d={svgPaths.location1} id="Vector" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333"/>
                      <path d={svgPaths.location2} id="Vector_2" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333"/>
                    </g>
                  </svg>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
                  <p className="leading-[16.234px]">{location}</p>
                </div>
              </div>
              <div className="content-stretch flex gap-[4.058px] items-center relative self-stretch shrink-0" data-name="Container">
                <div className="relative shrink-0 size-[16px]" data-name="Frame">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <g id="Frame">
                      <path d={svgPaths.clock} id="Vector" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333"/>
                      <path d="M8 4V8L10.6667 9.33333" id="Vector_2" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333"/>
                    </g>
                  </svg>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
                  <p className="leading-[16.234px]">{type}</p>
                </div>
              </div>
              <div className="content-stretch flex gap-[4.058px] items-center relative self-stretch shrink-0" data-name="Container">
                <div className="relative shrink-0 size-[16px]" data-name="Frame">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <g id="Frame">
                      <path d="M5.33333 1.33333V4" id="Vector" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333"/>
                      <path d="M10.6667 1.33333V4" id="Vector_2" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333"/>
                      <path d={svgPaths.calendar} id="Vector_3" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333"/>
                      <path d="M2 6.66667H14" id="Vector_4" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333"/>
                    </g>
                  </svg>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
                  <p className="leading-[16.234px]">{duration}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description Lines */}
        <div className="absolute left-[33.47px] right-[33.47px] top-[251.37px]" data-name="Margin">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24.351px] relative size-full">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[14px] w-full">
                {descriptionLines.map((line, idx) => (
                  <p key={idx} className={`leading-[20.292px] ${idx === 0 && descriptionLines.length > 1 ? "mb-0" : ""}`}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Skill Tags */}
        <div className="absolute left-[33.47px] right-[33.47px] top-[340.95px]" data-name="Margin">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[32.468px] relative size-full">
            <div className="content-stretch flex gap-[8.117px] h-[25.117px] items-start relative shrink-0 w-full" data-name="Container">
              {skills.map((skill, idx) => (
                <div key={idx} className="bg-[#eff6ff] relative rounded-[10145.091px] self-stretch shrink-0" data-name="Background">
                  <div className="content-stretch flex flex-col items-start px-[12.175px] py-[4.058px] relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f5bff] text-[12px] whitespace-nowrap">
                      <p className="leading-[16.234px]">{skill}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
