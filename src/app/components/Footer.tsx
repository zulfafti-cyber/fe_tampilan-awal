import React from "react";

const imgGroup = "data:image/svg+xml,%3Csvg%20preserveAspectRatio%3D%22none%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20overflow%3D%22visible%22%20style%3D%22display%3A%20block%3B%22%20viewBox%3D%220%200%2014%2014%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cg%20id%3D%22SVGG1Ot4cAD%22%3E%0A%3Cpath%20id%3D%22Vector%22%20d%3D%22M0%200H14V14H0V0Z%22%20fill%3D%22var(--fill-0%2C%20black)%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E%0A";

const svgPaths = {
  facebook: "M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z",
  instagram: "M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2C22 17.7383 21.3889 19.2135 20.3012 20.3012C19.2135 21.3889 17.7383 22 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8C2 6.26174 2.61107 4.78649 3.69878 3.69878C4.78649 2.61107 6.26174 2 7.8 2ZM7.6 C6.64522 4 5.72955 4.37928 5.05442 5.05442C4.37928 5.72955 4 6.64522 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4C17.3548 20 18.2705 19.6207 18.9456 18.9456C19.6207 18.2705 20 17.3548 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6ZM17.25 5.5C17.5815 5.5 17.8995 5.6317 18.1339 5.86612C18.3683 6.10054 18.5 6.41848 18.5 6.75C18.5 7.08152 18.3683 7.39946 18.1339 7.63388C17.8995 7.8683 17.5815 8 17.25 8C16.9185 8 16.6005 7.8683 16.3661 7.63388C16.1317 7.39946 16 7.08152 16 6.75C16 6.41848 16.1317 6.10054 16.3661 5.86612C16.6005 5.6317 16.9185 5.5 17.25 5.5ZM12 7C13.3261 7 14.5979 7.52678 15.5355 8.46447C16.4732 9.40215 17 10.6739 17 12C17 13.3261 16.4732 14.5979 15.5355 15.5355C14.5979 16.4732 13.3261 17 12 17C10.6739 17 9.40215 16.4732 8.46447 15.5355C7.52678 14.5979 7 13.3261 7 12C7 10.6739 7.52678 9.40215 8.46447 8.46447C9.40215 7.52678 10.6739 7 12 7ZM12 9C11.2044 9 10.4413 9.31607 9.87868 9.87868C9.31607 10.4413 9 11.2044 9 12C9 12.7956 9.31607 13.5587 9.87868 14.1213C10.4413 14.6839 11.2044 15 12 15C12.7956 15 13.5587 14.6839 14.1213 14.1213C14.6839 13.5587 15 12.7956 15 12C15 11.2044 14.6839 10.4413 14.1213 9.87868C13.5587 9.31607 12.7956 9 12 9Z",
  twitter: "M11.025 0H13.172L8.482 5.374L14 12.688H9.68L6.294 8.253L2.424 12.688H0.275L5.291 6.938L0 0.000999987H4.43L7.486 4.054L11.025 0ZM10.27 11.4H11.46L3.78 1.221H2.504L10.27 11.4Z",
  linkedin: "M6.94 5C6.93974 5.53043 6.72877 6.03904 6.35351 6.41392C5.97825 6.78881 5.46943 6.99927 4.939 6.999C4.40857 6.99874 3.89996 6.78777 3.52508 6.41251C3.15019 6.03725 2.93973 5.52843 2.94 4.998C2.94027 4.46757 3.15123 3.95896 3.52649 3.58408C3.90175 3.20919 4.41057 2.99873 4.941 2.999C5.47143 2.99927 5.98004 3.21023 6.35492 3.58549C6.72981 3.96075 6.94027 4.46957 6.94 5ZM7 8.48H3V21H7V8.48ZM13.32 8.48H9.34V21H13.28V14.43C13.28 10.77 18.05 10.43 18.05 14.43V21H22V13.07C22 6.9 14.94 7.13 13.28 10.16L13.32 8.48Z",
  envelope1: "M15.5833 4.95833L9.21471 9.01496C8.99859 9.14048 8.75311 9.2066 8.50319 9.2066C8.25326 9.2066 8.00778 9.14048 7.79167 9.01496L1.41667 4.95833",
  envelope2: "M14.1667 2.83333H2.83333C2.05093 2.83333 1.41667 3.4676 1.41667 4.25V12.75C1.41667 13.5324 2.05093 14.1667 2.83333 14.1667H14.1667C14.9491 14.1667 15.5833 13.5324 15.5833 12.75V4.25C15.5833 3.4676 14.9491 2.83333 14.1667 2.83333Z",
  phone: "M9.79767 11.7357C9.94396 11.8029 10.1088 11.8182 10.2649 11.7792C10.4211 11.7402 10.5594 11.6491 10.6569 11.521L10.9083 11.1917C11.0403 11.0157 11.2114 10.8729 11.4081 10.7746C11.6048 10.6762 11.8217 10.625 12.0417 10.625H14.1667C14.5424 10.625 14.9027 10.7743 15.1684 11.0399C15.4341 11.3056 15.5833 11.6659 15.5833 12.0417V14.1667C15.5833 14.5424 15.4341 14.9027 15.1684 15.1684C14.9027 15.4341 14.5424 15.5833 14.1667 15.5833C10.7852 15.5833 7.54214 14.24 5.15106 11.8489C2.75997 9.45786 1.41667 6.21484 1.41667 2.83333C1.41667 2.45761 1.56592 2.09728 1.8316 1.8316C2.09728 1.56592 2.45761 1.41667 2.83333 1.41667H4.95833C5.33406 1.41667 5.69439 1.56592 5.96007 1.8316C6.22574 2.09728 6.375 2.45761 6.375 2.83333V4.95833C6.375 5.17826 6.32379 5.39517 6.22544 5.59189C6.12708 5.7886 5.98428 5.95971 5.80833 6.09167L5.47683 6.34029C5.3468 6.43958 5.25514 6.58083 5.21744 6.74004C5.17973 6.89925 5.1983 7.0666 5.27 7.21367C6.23807 9.17991 7.83022 10.7701 9.79767 11.7357Z",
  mapPin1: "M16.6667 8.33333C16.6667 12.4942 12.0508 16.8275 10.5008 18.1658C10.3564 18.2744 10.1807 18.3331 10 18.3331C9.81933 18.3331 9.64356 18.2744 9.49917 18.1658C7.94917 16.8275 3.33333 12.4942 3.33333 8.33333C3.33333 6.56522 4.03571 4.86953 5.28595 3.61929C6.5362 2.36905 8.23189 1.66667 10 1.66667C11.7681 1.66667 13.4638 2.36905 14.714 3.61929C15.9643 4.86953 16.6667 6.56522 16.6667 8.33333Z",
  mapPin2: "M10 10.8333C11.3807 10.8333 12.5 9.71405 12.5 8.33333C12.5 6.95262 11.3807 5.83333 10 5.83333C8.61929 5.83333 7.5 6.95262 7.5 8.33333C7.5 9.71405 8.61929 10.8333 10 10.8333Z"
};

interface FooterProps {
  topClass: string;
}

export default function Footer({ topClass }: FooterProps) {
  return (
    <div className={`absolute bg-[#101828] content-stretch flex flex-col h-[230px] items-start left-[-1px] pt-[0.884px] px-[295.43px] ${topClass} w-[1441px]`} data-name="Footer">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-solid border-t-[0.885px] inset-0 pointer-events-none"/>
      <div className="absolute h-[230px] left-0 top-0 w-[1440px]" data-name="Container">
        <div className="absolute h-[35.065px] left-[1031px] top-[81px] w-[341.299px]" data-name="Paragraph"/>
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[9px] items-start left-[877px] not-italic top-[30px] w-[168px]">
          <p className="font-['Poppins:SemiBold',sans-serif] leading-[23.669px] relative shrink-0 text-[14px] text-white w-full">Navigasi</p>
          <p className="font-['Poppins:Regular',sans-serif] leading-[17.532px] relative shrink-0 text-[#d1d5dc] text-[12px] w-full">Beranda</p>
          <p className="font-['Poppins:Regular',sans-serif] leading-[17.532px] relative shrink-0 text-[#d1d5dc] text-[12px] w-full">Lowongan</p>
          <p className="font-['Poppins:Regular',sans-serif] h-[50.922px] leading-[17.532px] relative shrink-0 text-[#d1d5dc] text-[12px] w-full">Tentang</p>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[14.026px] h-[88px] items-start left-[1162px] top-[33px] w-[197px]" data-name="Container">
          <div className="h-[23.669px] relative shrink-0 w-full" data-name="Heading 3">
            <p className="[word-break:break-word] absolute font-['Poppins:SemiBold',sans-serif] leading-[23.669px] left-0 not-italic text-[14px] text-white top-[-0.58px] whitespace-nowrap">Media Sosial</p>
          </div>
          <div className="content-stretch flex gap-[14.026px] h-[35.065px] items-start relative shrink-0 w-full" data-name="Container">
            <div className="bg-[#1e2939] relative rounded-[39219428px] shrink-0 size-[35.065px]" data-name="Link">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[11.944px] relative size-full">
                <div className="relative shrink-0 size-[24px]" data-name="ri:facebook-fill">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                    <g id="ri:facebook-fill">
                      <path d={svgPaths.facebook} fill="var(--fill-0, #EEEEEE)" id="Vector"/>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-[#1e2939] relative rounded-[39219428px] shrink-0 size-[35.065px]" data-name="Link">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[12.51px] pr-[12.528px] relative size-full">
                <div className="relative shrink-0 size-[24px]" data-name="mdi:instagram">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                    <g id="mdi:instagram">
                      <path d={svgPaths.instagram} fill="var(--fill-0, #EEEEEE)" id="Vector"/>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-[#1e2939] relative rounded-[39219428px] shrink-0 size-[35.065px]" data-name="Link">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9.752px] relative size-full">
                <div className="relative shrink-0 size-[14px]" data-name="prime:twitter">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
                    <div className="absolute contents inset-0" data-name="Group">
                      <div className="absolute contents inset-0" data-name="Clip path group">
                        <div className="absolute inset-[4.69%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.656px] mask-size-[14px_14px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
                          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 12.688">
                            <g id="Group">
                              <path d={svgPaths.twitter} fill="var(--fill-0, #EEEEEE)" id="Vector"/>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#1e2939] relative rounded-[39219428px] shrink-0 size-[35.065px]" data-name="Link">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[11.761px] relative size-full">
                <div className="relative shrink-0 size-[24px]" data-name="ri:linkedin-fill">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                    <g id="ri:linkedin-fill">
                      <path d={svgPaths.linkedin} fill="var(--fill-0, #EEEEEE)" id="Vector"/>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents left-[27px] top-[10px]">
          <div className="absolute h-[56px] left-[27px] top-[10px] w-[194px]" data-name="Container">
            <div className="absolute h-[71px] left-0 top-0 w-[187px]">
              <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Bright_Gesture_DEMO:Regular',sans-serif] justify-center leading-[0] left-[10px] not-italic text-[#3a60a0] text-[28px] top-[35.5px] tracking-[-0.5129px] whitespace-nowrap">
                <p className="leading-[28.723px]">Vokasi Magang</p>
              </div>
            </div>
          </div>
          <div className="absolute h-[35.065px] left-[37px] top-[71px] w-[341.299px]" data-name="Paragraph">
            <div className="[word-break:break-word] absolute font-['Poppins:Regular',sans-serif] leading-[0] left-0 not-italic text-[#d1d5dc] text-[12px] top-[-0.88px] whitespace-nowrap">
              <p className="leading-[17.532px] mb-0 whitespace-pre">{`Platform terpercaya untuk menemukan `}</p>
              <p className="leading-[17.532px] mb-0 whitespace-pre">{`pekerjaan imipian dan membangun karier `}</p>
              <p className="leading-[17.532px] whitespace-pre">yang sukses.</p>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col h-[60px] items-start left-[27px] pt-[20px] right-[27px] top-[165px]" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#1e2939] border-solid border-t-[1.5px] inset-0 pointer-events-none"/>
          <div className="content-stretch flex h-[22.5px] items-start relative shrink-0 w-full" data-name="Paragraph">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[22.5px] min-w-px not-italic relative text-[#d1d5dc] text-[15.75px] text-center">© 2026 Vokasi Magang. All rights reserved.</p>
          </div>
        </div>
        <div className="absolute contents left-[472px] top-[30px]">
          <div className="absolute content-stretch flex flex-col gap-[14.026px] h-[153px] items-start left-[472px] top-[30px] w-[168px]" data-name="Container">
            <div className="h-[23.669px] relative shrink-0 w-full" data-name="Heading 3">
              <p className="[word-break:break-word] absolute font-['Poppins:SemiBold',sans-serif] leading-[23.669px] left-0 not-italic text-[14px] text-white top-[-0.58px] whitespace-nowrap">Kontak Kami</p>
            </div>
            <div className="content-stretch flex flex-col h-[115.714px] items-start relative shrink-0 w-full" data-name="List">
              <div className="content-stretch flex h-[17.532px] items-start relative shrink-0 w-full" data-name="List Item">
                <div className="flex-[1_0_0] min-w-px relative">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5px] items-start relative size-full">
                    <div className="relative shrink-0 size-[17px]" data-name="Frame">
                      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                        <g id="Frame">
                          <path d={svgPaths.envelope1} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.41667"/>
                          <path d={svgPaths.envelope2} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.41667"/>
                        </g>
                      </svg>
                    </div>
                    <p className="[word-break:break-word] font-['Poppins:Regular',sans-serif] leading-[17.532px] not-italic relative shrink-0 text-[#d1d5dc] text-[12px] w-[153px]">vokasimagang@ub.ac.id</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute content-stretch flex h-[17.532px] items-start left-[472px] top-[95px] w-[168px]" data-name="List Item">
            <div className="flex-[1_0_0] min-w-px relative">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5px] items-start relative size-full">
                <div className="relative shrink-0 size-[17px]" data-name="Frame">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                    <g clipPath="url(#clip0_1_2414)" id="Frame">
                      <path d={svgPaths.phone} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.41667"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_1_2414">
                        <rect fill="white" height="17" width="17"/>
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Regular',sans-serif] leading-[17.532px] not-italic relative shrink-0 text-[#d1d5dc] text-[12px] w-[153px]">(+62)57575757</p>
              </div>
            </div>
          </div>
          <div className="absolute content-stretch flex h-[17.532px] items-start left-[472px] top-[121px] w-[168px]" data-name="List Item">
            <div className="flex-[1_0_0] min-w-px relative">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5px] items-start relative size-full">
                <div className="relative shrink-0 size-[20px]" data-name="Frame">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g id="Frame">
                      <path d={svgPaths.mapPin1} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667"/>
                      <path d={svgPaths.mapPin2} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667"/>
                    </g>
                  </svg>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Regular',sans-serif] leading-[17.532px] not-italic relative shrink-0 text-[#d1d5dc] text-[12px] w-[238px]">Jl. Veteran, Malang, Jawa Timur 65145</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
