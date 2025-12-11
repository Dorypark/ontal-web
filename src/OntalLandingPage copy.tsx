import React from "react";

export default function OntalLandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-400 to-violet-500 text-sm font-bold text-slate-950 shadow-lg">
              ON
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight text-slate-50">
                ONTAL
              </span>
              <span className="text-[11px] text-slate-400">
                온전히 벗어나는 애프터라이프
              </span>
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#about" className="hover:text-slate-50">
              서비스 소개
            </a>
            <a href="#why" className="hover:text-slate-50">
              온탈이 필요한 이유
            </a>
            <a href="#features" className="hover:text-slate-50">
              핵심 기능
            </a>
            <a href="#flow" className="hover:text-slate-50">
              서비스 흐름
            </a>
            <a href="#pricing" className="hover:text-slate-50">
              요금제
            </a>
            <button className="ml-4 rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/20 hover:bg-cyan-300">
              지금 준비 시작하기
            </button>
          </nav>

          {/* Mobile CTA */}
          <button className="inline-flex items-center rounded-full bg-cyan-400 px-4 py-1.5 text-xs font-semibold text-slate-950 shadow-md shadow-cyan-500/20 md:hidden">
            시작하기
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 md:pt-14">
        {/* SECTION 1: HERO */}
        <section className="grid gap-10 md:grid-cols-2 md:items-center" id="about">
          {/* Left: Text */}
          <div>
            <p className="mb-4 inline-flex items-center rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
              토탈 애프터라이프 서비스
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-50 md:text-5xl">
              당신의 마지막을,
              <br />
              가장 온전히.
            </h1>
            <p className="mb-8 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
              사후에 가족이 해야 할 복잡한 일들을
              <br />
              온탈이 대신 정리해 드립니다.
              <br />
              디지털 계정, 상속·법률, 장례, 심리 케어까지
              <span className="text-cyan-300"> 한 번에</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 hover:bg-cyan-300">
                내 사후 준비 시작하기
              </button>
              <button className="rounded-full border border-slate-600 px-6 py-3 text-sm font-medium text-slate-100 hover:border-slate-400">
                서비스 흐름 보기
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                데이터 암호화 보관
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                전담 애프터라이프 컨설턴트
              </div>
            </div>
          </div>

          {/* Right: Timeline Card */}
          <div className="md:justify-self-end">
            <div className="relative">
              {/* Glow */}
              <div className="pointer-events-none absolute -inset-8 -z-10 bg-gradient-to-tr from-cyan-500/20 via-violet-500/10 to-transparent blur-3xl" />

              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-900/70">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
                  ONTAL FLOW
                </p>
                <p className="mb-5 text-sm font-semibold text-slate-100">
                  온탈은 이렇게 작동합니다
                </p>

                <ol className="space-y-4 text-sm">
                  {[
                    {
                      step: 1,
                      title: "생전 준비",
                      desc: "온탈 가입과 기본 정보 등록, 전담 컨설턴트 매칭",
                    },
                    {
                      step: 2,
                      title: "정보 정리",
                      desc: "디지털 계정, 재산, 유언·메시지를 안전하게 저장",
                    },
                    {
                      step: 3,
                      title: "사망 인증",
                      desc: "사전에 지정한 인증자가 온탈에 사망을 알림",
                    },
                    {
                      step: 4,
                      title: "온탈 자동 실행",
                      desc: "디지털 삭제·상속 절차·메시지 전달이 자동으로 시작",
                    },
                    {
                      step: 5,
                      title: "가족 케어",
                      desc: "장례·상속·심리 상담까지 유가족을 끝까지 동행",
                    },
                  ].map((item) => (
                    <li key={item.step} className="flex gap-3">
                      <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-cyan-500/15 text-[11px] font-semibold text-cyan-300">
                        {item.step}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-100 md:text-sm">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-400 md:text-xs">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3">
                  <div>
                    <p className="text-xs font-medium text-slate-200">
                      준비 상태 예시
                    </p>
                    <p className="text-[11px] text-slate-400">
                      디지털·상속·유언·장례 4가지 영역
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-950">
                      <svg
                        className="h-10 w-10 -rotate-90 text-cyan-400"
                        viewBox="0 0 36 36"
                      >
                        <path
                          className="text-slate-700"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          fill="none"
                          d="M18 3a15 15 0 1 1 0 30 15 15 0 1 1 0-30"
                          opacity="0.25"
                        />
                        <path
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          fill="none"
                          d="M18 3a15 15 0 1 1 0 30 15 15 0 1 1 0-30"
                          strokeDasharray="94.2"
                          strokeDashoffset={94.2 * (1 - 0.65)}
                        />
                      </svg>
                      <span className="absolute text-xs font-semibold text-slate-50">
                        65%
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400">
                      샘플 사용자 기준
                      <br />
                      준비 완료 상태
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: WHY ONTAL (WHY) */}
        <section id="why" className="mt-20">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
                왜 지금, 사후 준비가 필요할까요?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400 md:text-base">
                고령화, 1인 가구, 디지털 자산의 폭발적인 증가.
                <br />
                준비하지 않으면, 모든 부담은 남겨진 가족의 몫이 됩니다.
              </p>
            </div>
            <p className="text-xs text-slate-500 md:text-sm">
              온탈은 이 현실적인 문제들을
              <span className="text-cyan-300"> 구체적인 서비스</span>로 풀어냅니다.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {[
              {
                label: "현실 01",
                title: "사망 후 해야 할 일 100+ 가지",
                desc: "장례, 상속, 각종 해지와 정산, 유품 정리까지… 가족이 혼자 감당해야 합니다.",
              },
              {
                label: "현실 02",
                title: "디지털 흔적은 그대로 남습니다",
                desc: "SNS, 메일, 사진, 구독 서비스. 본인이 아니면 정리하기 어려운 계정들.",
              },
              {
                label: "현실 03",
                title: "상속·법률 절차의 복잡함",
                desc: "상속세 신고, 상속등기, 채무·보험 정리. 전문가 조력 없이 버거운 과정입니다.",
              },
              {
                label: "현실 04",
                title: "가장 힘든 시기에 가장 힘든 일",
                desc: "정신적으로 가장 힘든 시점에, 행정·법률·디지털 업무까지 모두 몰립니다.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-4"
              >
                <span className="mb-3 inline-flex w-fit rounded-full bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-300">
                  {item.label}
                </span>
                <h3 className="mb-2 text-sm font-semibold text-slate-50 md:text-base">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-400 md:text-[13px]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: FEATURES (핵심 기능) */}
        <section id="features" className="mt-20">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
                온탈의 핵심 기능
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400 md:text-base">
                법률·세무·디지털·정서·장례까지.
                <br />
                흩어져 있던 사후 업무를 하나의 플랫폼에서 관리합니다.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                badge: "컨설팅",
                title: "애프터라이프 전담 컨설턴트",
                desc: "사후에 가족이 해야 할 일들을, 생전부터 함께 정리하고 설계합니다. 실제 발생 시에는 가족 대신 실행까지 도와줍니다.",
                bullets: [
                  "생전 상담 및 설계",
                  "사후 실행 담당자 지정",
                  "가족과의 커뮤니케이션 지원",
                ],
              },
              {
                badge: "디지털",
                title: "디지털 장례식(계정·데이터 정리)",
                desc: "SNS·메일·클라우드·구독 서비스 등의 계정과 데이터를, 사망 인증과 함께 체계적으로 정리·삭제합니다.",
                bullets: [
                  "주요 계정 목록 등록",
                  "사망 인증 후 삭제·정리 실행",
                  "유가족 전달이 필요한 데이터는 별도 보관",
                ],
              },
              {
                badge: "법률·세무",
                title: "상속·세무·법률 원스톱",
                desc: "상속세 신고, 상속등기, 채무·보험 정리 등 복잡한 절차를 제휴 전문가와 함께 원스톱으로 처리합니다.",
                bullets: [
                  "상속세 신고 지원",
                  "상속등기·재산 이전 절차",
                  "채무·보험 정리 및 컨설팅",
                ],
              },
              {
                badge: "정서·메시지",
                title: "유서 공증·유언 영상·가족 심리 상담",
                desc: "법적 효력을 갖춘 유언과, 마음을 담은 메시지를 안전하게 남기고, 사후에는 유가족의 심리도 살핍니다.",
                bullets: [
                  "유서 공증 연계",
                  "영상·편지 메시지 암호화 보관",
                  "유가족 심리 상담 매칭",
                ],
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex h-full flex-col rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950 p-5"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-[11px] font-medium text-slate-200">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mb-2 text-base font-semibold text-slate-50 md:text-lg">
                  {item.title}
                </h3>
                <p className="mb-3 text-xs leading-relaxed text-slate-400 md:text-[13px]">
                  {item.desc}
                </p>
                <ul className="mt-auto space-y-1.5 text-[11px] text-slate-300 md:text-xs">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-[5px] h-1 w-1 rounded-full bg-cyan-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: FLOW (서비스 흐름) */}
        <section id="flow" className="mt-20">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
                생전부터 사후까지, 온탈의 여정
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400 md:text-base">
                단순한 서비스가 아니라, 삶의 마무리를 함께 설계하는
                <br />
                온탈의 End-to-End 여정을 한눈에 확인해 보세요.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/60 p-5 md:p-7">
            <div className="grid gap-6 md:grid-cols-[1.1fr,1fr] md:items-center">
              {/* Step List */}
              <div className="space-y-4">
                {[
                  {
                    step: "STEP 01",
                    title: "가입 및 컨설턴트 매칭",
                    desc: "온탈에 가입하고, 나의 상황(가족, 재산, 디지털 사용 패턴)에 맞는 전담 컨설턴트를 배정받습니다.",
                  },
                  {
                    step: "STEP 02",
                    title: "정보 정리 및 보관",
                    desc: "디지털 계정, 재산·상속 정보, 남기고 싶은 메시지, 사망 인증자, 장례 선호 등을 하나씩 정리합니다.",
                  },
                  {
                    step: "STEP 03",
                    title: "정기 업데이트",
                    desc: "재산이나 관계가 바뀌면 컨설턴트와 함께 내용을 업데이트합니다. 최신 상태를 유지하는 것이 핵심입니다.",
                  },
                  {
                    step: "STEP 04",
                    title: "사망 인증 & 자동 실행",
                    desc: "사망 인증자가 온탈에 사망 사실을 알리면, 미리 설계된 플랜에 따라 디지털·법률·정서 서비스를 자동 실행합니다.",
                  },
                  {
                    step: "STEP 05",
                    title: "유가족 케어 및 마무리",
                    desc: "장례, 상속 절차, 심리 상담까지 유가족이 혼자 감당하지 않도록 끝까지 동행합니다.",
                  },
                ].map((item, idx) => (
                  <div
                    key={item.step}
                    className="flex gap-4 rounded-2xl border border-slate-800/60 bg-slate-900/60 p-4"
                  >
                    <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/20 via-sky-400/10 to-violet-500/20 text-[11px] font-semibold text-cyan-200">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        {item.step}
                      </p>
                      <p className="text-sm font-semibold text-slate-100">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400 md:text-[13px]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Side Highlight */}
              <div className="relative mt-2 md:mt-0">
                <div className="pointer-events-none absolute -inset-6 -z-10 bg-gradient-to-b from-cyan-500/20 via-violet-500/10 to-transparent blur-3xl" />
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                  <p className="text-xs font-medium text-cyan-200">
                    LIFE JOURNEY
                  </p>
                  <p className="mt-2 text-base font-semibold text-slate-50">
                    삶의 마지막을
                    <br />
                    미루지 않고 준비하는 사람들
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    “언젠가”가 아니라
                    <br />
                    “지금” 준비하는 것이,
                    <br />
                    남겨질 가족에게 가장 큰 배려입니다.
                  </p>
                  <div className="mt-5 rounded-xl bg-slate-950/80 p-4 text-xs text-slate-300">
                    <p className="mb-1 font-semibold text-slate-100">
                      온탈이 대신해 드립니다
                    </p>
                    <ul className="space-y-1.5">
                      <li className="flex items-start gap-2">
                        <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        <span>디지털 계정·데이터 정리</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        <span>상속세 신고·상속등기 지원</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        <span>유서·유언 영상 전달</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        <span>유가족 심리 상담 연계</span>
                      </li>
                    </ul>
                  </div>
                  <button className="mt-4 rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/30 hover:bg-cyan-300">
                    온탈 여정 설계받기
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: PRICING (요금제) */}
        <section id="pricing" className="mt-20">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
                나에게 맞는 온탈 플랜 선택
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400 md:text-base">
                생전 준비 정도와 사후에 원하는 지원 범위에 따라
                <br />
                온탈의 플랜을 선택할 수 있습니다.
              </p>
            </div>
            <p className="text-xs text-slate-500 md:text-sm">
              * 실제 가격은 서비스 런칭 시점에 변경될 수 있습니다.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {/* Basic */}
            <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <div className="mb-3 text-xs font-semibold text-slate-400">
                Basic
              </div>
              <div className="mb-4">
                <span className="text-2xl font-bold text-slate-50">
                  월 9,900원
                </span>
                <p className="text-xs text-slate-500">기본 사후 준비 시작</p>
              </div>
              <ul className="mb-5 space-y-2 text-xs text-slate-300">
                <li>· 디지털 계정 목록 관리</li>
                <li>· 기본 사후 안내 문서 제공</li>
                <li>· 온라인 장례·상속 체크리스트</li>
              </ul>
              <button className="mt-auto rounded-full border border-slate-600 px-4 py-2 text-xs font-medium text-slate-100 hover:border-cyan-400">
                Basic 플랜 선택
              </button>
            </div>

            {/* Standard */}
            <div className="relative flex h-full flex-col rounded-2xl border border-cyan-500/60 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-5 shadow-xl shadow-cyan-500/20">
              <div className="absolute right-4 top-4 rounded-full bg-cyan-500 px-3 py-1 text-[10px] font-semibold text-slate-950">
                가장 많이 선택
              </div>
              <div className="mb-3 text-xs font-semibold text-cyan-200">
                Standard
              </div>
              <div className="mb-4">
                <span className="text-2xl font-bold text-slate-50">
                  월 29,900원
                </span>
                <p className="text-xs text-slate-300">
                  디지털·상속·유언까지 핵심 포함
                </p>
              </div>
              <ul className="mb-5 space-y-2 text-xs text-slate-100">
                <li>· 디지털 계정 정리·삭제 자동 실행</li>
                <li>· 기본 상속·세무 상담 연계</li>
                <li>· 유언/메시지 작성 및 보관</li>
                <li>· 사망 인증자 등록 및 안내</li>
              </ul>
              <button className="mt-auto rounded-full bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md shadow-cyan-500/30 hover:bg-cyan-300">
                Standard 플랜 선택
              </button>
            </div>

            {/* Premium */}
            <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <div className="mb-3 text-xs font-semibold text-slate-400">
                Premium
              </div>
              <div className="mb-4">
                <span className="text-2xl font-bold text-slate-50">
                  연 120만 원~
                </span>
                <p className="text-xs text-slate-500">
                  패밀리오피스형 풀 매니지먼트
                </p>
              </div>
              <ul className="mb-5 space-y-2 text-xs text-slate-300">
                <li>· 전담 애프터라이프 컨설턴트 배정</li>
                <li>· 상속세 신고·상속등기 풀 매니지먼트</li>
                <li>· 유언 영상 촬영·보안 보관</li>
                <li>· 유가족 심리 상담 패키지</li>
                <li>· 맞춤형 애프터라이프 요청 수행</li>
              </ul>
              <button className="mt-auto rounded-full border border-slate-600 px-4 py-2 text-xs font-medium text-slate-100 hover:border-cyan-400">
                상담 후 Premium 플랜 신청
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-slate-300">ONTAL 온탈</p>
            <p className="text-[11px] text-slate-500">
              삶의 마지막을 준비하는 가장 따뜻한 방법.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#" className="hover:text-slate-300">
              이용약관
            </a>
            <a href="#" className="hover:text-slate-300">
              개인정보처리방침
            </a>
            <span className="text-[11px] text-slate-600">
              © {new Date().getFullYear()} ONTAL. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
