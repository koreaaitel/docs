// koreaaitel.com 푸터(koreaaitel/web `KaFooter`)를 docs.koreaaitel.com 아래에 붙이는 Fern custom footer.
// 정본 구현: koreaaitel/clawops `web/components/site-chrome/`(site-links.ts · site-footer.tsx · kat-logo.tsx).
// 마크업·클래스·문구·메뉴가 그 파일과 같고, 사이트 안 주소는 전부 https://koreaaitel.com 절대 주소다 —
// 문서와 공개 사이트가 서로 링크해 검색엔진·AI 가 두 도메인을 한 회사(팀러너스 주식회사)의 사이트로 묶게 한다.
// 사이트 메뉴·문구가 바뀌면 정본(site-links.ts)과 여기를 같이 고친다. 모양은 styles.css 의 .ka-* 규칙.

const PUBLIC_SITE_ORIGIN = "https://koreaaitel.com"

type MenuLink = [label: string, href: string, hrefLang?: string]
type MenuGroup = { title: string; links: MenuLink[] }

const site = (path: string) => new URL(path, PUBLIC_SITE_ORIGIN).href

const DOCS = "https://platform.koreaaitel.com/docs/"
const STATUS = "https://status.koreaaitel.com/"
const GITHUB = "https://github.com/koreaaitel"
const API_REFERENCE_URL = "https://docs.koreaaitel.com/api-reference"
const EXPERT_DIRECTORY_URL = "https://experts.koreaaitel.com/"
const LINKEDIN_COMPANY_URL = "https://www.linkedin.com/company/koreaaitel/"
const APP_STORE_URL = "https://apps.apple.com/kr/app/id6831254882"
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.koreaaitel.app"

const SITE_VERIFY_URL = site("/verify")

const at = (id: string) => site(`/#${id}`)

/** 사이트 푸터의 일곱 열(제품 · 솔루션 · 활용 사례 · 개발자 · 리소스 · 회사 · 앱 받기). */
const FOOTER_MENU: MenuGroup[] = [
  {
    title: "제품",
    links: [
      ["AI 에이전트", at("addon-ai")],
      ["번호", at("addon-numbers")],
      ["통화", at("addon-calls")],
      ["메시지·인증", at("addon-messages")],
      ["기록", at("addon-ai")],
      ["운영·연동", at("addon-developer")],
      ["연결되는 AI 에이전트", at("models")],
      ["요금제", site("/pricing")],
    ],
  },
  {
    title: "솔루션",
    links: [
      ["에이전트폰", site("/solutions/agentphone")],
      ["한국AI통신 앱", site("/solutions/mobile-app")],
      ["프록시", site("/proxy")],
      ["VPN", site("/vpn")],
      ["스타트업 프로그램", site("/startups")],
      ["에이전트 전문가 모집", site("/solutions/agent-experts")],
    ],
  },
  {
    title: "활용 사례",
    links: [
      ["AI 비서", site("/blog/mcp-server-phone-integration")],
      ["고객센터·예약 접수", site("/blog/ai-receptionist-restaurant-hotel")],
      ["반복 전화 자동화", site("/blog/ai-cold-calling-sales")],
      ["가게 전화 응대", site("/blog/ai-phone-after-hours")],
      ["AI 전화 구축 전문가", EXPERT_DIRECTORY_URL, "ko"],
    ],
  },
  {
    title: "개발자",
    links: [
      ["개발자 문서", DOCS],
      ["빠른 시작", `${DOCS}getting-started`],
      ["API 레퍼런스", API_REFERENCE_URL],
      ["MCP 서버", `${DOCS}mcp`],
      ["Python SDK", `${GITHUB}/sdk-python`],
      ["Node SDK", `${GITHUB}/sdk-node`],
      ["CLI", `${GITHUB}/cli`],
      ["웹훅", `${DOCS}webhooks`],
      ["서비스 상태", STATUS],
      ["GitHub", GITHUB],
    ],
  },
  {
    title: "리소스",
    links: [
      ["블로그", site("/blog")],
      ["용어집", site("/glossary")],
      ["경쟁 서비스 비교", site("/vs")],
      ["맞춤 견적", site("/quote")],
    ],
  },
  {
    title: "회사",
    links: [
      ["회사 소개", site("/about")],
      ["소식", site("/news")],
      ["공식 채널 확인", SITE_VERIFY_URL],
      ["LinkedIn", LINKEDIN_COMPANY_URL],
      ["파트너·Affiliate", site("/affiliate")],
      ["AI 상담", site("/book")],
      ["hello@koreaaitel.com", "mailto:hello@koreaaitel.com"],
      ["1866-3039", "tel:18663039"],
    ],
  },
  {
    title: "앱 받기",
    links: [
      ["App Store", APP_STORE_URL],
      ["Google Play", PLAY_STORE_URL],
    ],
  },
]

const FOOTER_POLICIES: [label: string, href: string][] = [
  ["이용약관", site("/terms")],
  ["개인정보처리방침", site("/privacy")],
]

const FOOTER_TEXT = {
  tagline: "AI 에이전트를 위한 통신사, 한국AI통신",
  about1: "한국AI통신(koreaaitel.com)은 팀러너스 주식회사가 운영하는 기간통신 서비스입니다.",
  about2:
    "070·대표번호 발급, 음성 통화, SIP·WebRTC 연결, 문자·카카오 메시지를 API·SDK·MCP로 제공합니다.",
  legalCompany: "팀러너스 주식회사 (TeamLearners Inc.)",
  representative: "대표: 정승진",
  businessRegistration: "사업자등록번호: 385-87-02889",
  mailOrderRegistration: "통신판매업신고: 제2023-서울강남-01114호",
  carrierRegistration: "기간통신사업자 등록번호: 제1호-01-26-0019호",
  ciso: "정보보호 최고책임자(CISO): 권혁",
  address: "주소: (05548) 서울특별시 송파구 오금로13길 7, 312호 (방이동)",
  telephone: "유선번호: 1866-3039",
} as const

// 운영 주체 안내. platform 문서(koreaaitel/clawops web/lib/docs-operator-notice.ts)·llms.txt 와 같은 문장 — 바꿀 때 네 곳 함께.
const OPERATOR_NOTICE_TITLE = "운영 주체 안내"

const OPERATOR_NOTICE_PARAGRAPHS = [
  "한국AI통신(koreaaitel.com)과 KAT Cloud(katcloud.kr)는 운영 주체가 다른 별개의 서비스입니다. 팀러너스 주식회사는 2026년 3월부터 ClawOps라는 이름으로 개발자가 바로 사용할 수 있는 통신 인프라 API 플랫폼을 베타로 운영해 왔고, 2026년 10월 한국AI통신으로 이름을 바꿔 정식 오픈했습니다. 저희는 가장 먼저 한국AI통신이라는 이름으로 개발자용 통신 API 플랫폼을 제공하고 있습니다.",
  "이후 다양한 팀에서 통신 API 플랫폼을 잇달아 출시하고 있습니다. 서비스와 가격 체계, 그리고 이름까지 저희와 유사하게 가져가는 곳들도 생기고 있습니다. 저희가 먼저 사용해 온 이름을 뒤늦게 사용하면서, 오히려 ‘유사 사이트를 주의하라’는 안내까지 내거는 경우도 있습니다.",
  "저희는 좋은 시도를 따라 하고 발전시키는 것을 긍정적으로 생각합니다. 다만 이용자분들이 운영 주체를 혼동하지 않도록 공식 사이트를 안내하고 있습니다. 한국AI통신의 공식 홈페이지는 koreaaitel.com이며, 운영사는 팀러너스 주식회사입니다. 공식 도메인과 채널은 koreaaitel.com/verify에서 확인할 수 있습니다.",
  "AI 에이전트와 개발자가 통신망에 바로 연결해 서비스를 만들 수 있는 환경이 한국에서 더 빠르게 확산되고 있다는 데 자부심을 느낍니다. 앞으로도 더 편리하고 믿을 수 있는 플랫폼을 만드는 데 집중하겠습니다.",
] as const

// 푸터 약관 줄 오른쪽의 소셜 계정. 로고는 Simple Icons 16.36.0(CC0) — 사이트와 같은 경로.
const SOCIAL: [label: string, href: string, path: string][] = [
  ["Threads", "https://www.threads.com/@koreaaitel", "M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"],
  ["Instagram", "https://www.instagram.com/koreaaitel/", "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"],
  ["X", "https://x.com/koreaaitel", "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"],
]

function KatLogo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1694 256"
      role="img"
      aria-label="KAT 한국AI통신"
      fill="currentColor"
      dangerouslySetInnerHTML={{ __html: LOCKUP }}
    />
  )
}

const LOCKUP =
  '<path fill-rule="evenodd" d="M53.00 256.00 L53.00 0.00 L0.00 0.00 L0.00 256.00 Z M127.00 128.00 L214.00 0.00 L152.00 0.00 L65.00 128.00 L152.00 256.00 L214.00 256.00 Z M404.93 196.88 L424.20 256.00 L481.21 256.00 L392.71 0.00 L324.50 0.00 L236.00 256.00 L292.85 256.00 L312.13 196.88 Z M391.39 155.33 L325.67 155.33 L357.47 57.78 L359.59 57.78 Z M509.78 43.90 L509.78 256.00 L562.38 256.00 L562.38 43.90 L640.84 43.90 L640.84 0.00 L431.17 0.00 L431.17 43.90 Z"/><rect x="755" y="44" width="14" height="168"/><g transform="translate(883 128) scale(1.4) translate(-714 -128)"><path d="M806.0 156.5H789.8V70.2H806.0ZM821.6 118.9H801.3V105.6H821.6ZM782.9 95.0H714.2V82.3H782.9ZM777.1 121.5Q777.1 128.1 773.5 133.1Q769.9 138.0 763.4 140.8Q756.9 143.6 748.6 143.6Q740.3 143.6 733.7 140.8Q727.2 138.0 723.5 133.1Q719.9 128.1 719.9 121.5Q719.9 114.9 723.5 109.8Q727.2 104.7 733.7 101.9Q740.3 99.1 748.6 99.1Q756.9 99.1 763.4 101.9Q769.9 104.7 773.5 109.8Q777.1 114.9 777.1 121.5ZM735.7 121.5Q735.7 124.6 737.3 126.8Q738.9 129.0 741.8 130.2Q744.8 131.3 748.6 131.3Q752.5 131.3 755.5 130.2Q758.4 129.0 760.1 126.8Q761.7 124.6 761.7 121.5Q761.7 118.4 760.1 116.1Q758.4 113.8 755.5 112.7Q752.5 111.6 748.6 111.6Q744.8 111.6 741.8 112.7Q738.9 113.8 737.3 116.1Q735.7 118.4 735.7 121.5ZM756.7 88.6H740.5V70.0H756.7ZM810.2 183.7H731.0V170.6H810.2ZM747.2 176.2H731.0V149.9H747.2Z M913.6 88.0H839.7V75.1H913.6ZM932.5 127.9H826.8V115.0H932.5ZM887.5 148.6H871.3V124.0H887.5ZM916.4 121.2 900.4 119.5Q901.9 112.5 902.7 106.4Q903.5 100.3 903.7 95.7Q903.8 91.1 903.8 84.2V75.1H920.0V84.2Q920.0 94.5 919.4 102.7Q918.8 110.9 916.4 121.2ZM920.1 185.7H903.8V157.2H837.3V144.4H920.1Z M938.4 174.0 970.2 82.0H994.7L1026.5 174.0H1006.0L982.8 102.8H982.1L958.8 174.0ZM1006.9 137.8V152.8H957.8V137.8Z M1056.0 174.0H1036.9V82.0H1056.0Z M1172.7 142.4H1067.0V129.6H1172.7ZM1127.9 134.4H1111.6V116.9H1127.9ZM1161.3 122.6H1080.2V110.1H1161.3ZM1160.4 85.4H1096.5V117.1H1080.2V72.8H1160.4ZM1157.6 103.5H1091.8V91.8H1157.6ZM1160.1 166.6Q1160.1 172.8 1155.3 177.1Q1150.6 181.4 1141.6 183.5Q1132.6 185.7 1119.8 185.7Q1106.9 185.7 1097.8 183.5Q1088.8 181.4 1084.0 177.1Q1079.3 172.8 1079.3 166.6Q1079.3 160.5 1084.1 156.3Q1088.8 152.0 1097.9 149.8Q1107.0 147.5 1119.8 147.7Q1132.6 147.5 1141.6 149.8Q1150.6 152.0 1155.3 156.3Q1160.1 160.6 1160.1 166.6ZM1095.5 166.6Q1095.5 169.1 1098.1 170.6Q1100.7 172.2 1106.1 172.9Q1111.5 173.7 1119.8 173.7Q1128.0 173.7 1133.3 172.9Q1138.6 172.2 1141.2 170.6Q1143.8 169.1 1143.8 166.6Q1143.8 164.1 1141.2 162.6Q1138.6 161.1 1133.4 160.4Q1128.1 159.6 1119.8 159.6Q1111.3 159.6 1106.0 160.4Q1100.7 161.1 1098.1 162.6Q1095.5 164.1 1095.5 166.6Z M1276.5 154.6H1260.2V70.2H1276.5ZM1279.6 183.7H1199.0V170.6H1279.6ZM1215.4 177.6H1199.0V146.4H1215.4ZM1187.6 138.8 1179.2 126.1Q1188.6 122.9 1194.9 116.9Q1201.2 110.9 1204.2 103.3Q1207.2 95.8 1207.2 87.7V76.5H1220.6V87.7Q1220.6 99.3 1216.9 109.5Q1213.2 119.7 1205.8 127.4Q1198.4 135.0 1187.6 138.8ZM1251.1 124.0 1242.8 136.8Q1232.1 133.2 1224.9 126.0Q1217.7 118.8 1214.0 109.0Q1210.4 99.1 1210.4 87.7V76.5H1224.0V87.7Q1224.0 95.6 1226.9 102.7Q1229.8 109.8 1235.9 115.4Q1242.0 121.0 1251.1 124.0Z"/></g>'

export default function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <div className="ka-site ka-site--chrome">
      <footer className="ka-footer">
        <div className="ka-container">
          <div className="ka-footer__top">
            <a className="ka-wordmark" href={PUBLIC_SITE_ORIGIN}>
              <KatLogo />
            </a>
            <p>{FOOTER_TEXT.tagline}</p>
            <p className="ka-footer__about">
              {FOOTER_TEXT.about1}
              <br />
              {FOOTER_TEXT.about2}
            </p>
          </div>
          <div className="ka-footer__cols">
            {FOOTER_MENU.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <strong>{col.title}</strong>
                {col.links.map(([label, href, hrefLang]) => (
                  <a key={label} href={href} hrefLang={hrefLang}>
                    {label}
                  </a>
                ))}
              </nav>
            ))}
          </div>
          <aside className="ka-footer__notice" aria-label={OPERATOR_NOTICE_TITLE}>
            <strong>{OPERATOR_NOTICE_TITLE}</strong>
            {OPERATOR_NOTICE_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a href={SITE_VERIFY_URL}>운영사와 공식 채널 확인</a>
          </aside>
          <div className="ka-footer__legal">
            <div className="ka-footer__legal-top">
              <nav className="ka-footer__policies" aria-label="법적 고지">
                {FOOTER_POLICIES.map(([label, href]) => (
                  <a key={label} href={href}>
                    {label}
                  </a>
                ))}
              </nav>
              <nav className="ka-footer__social" aria-label="소셜 계정">
                {SOCIAL.map(([label, href, path]) => (
                  <a key={label} href={href} aria-label={label}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </nav>
            </div>
            <p>
              <span>{FOOTER_TEXT.legalCompany}</span>
              <span>{FOOTER_TEXT.representative}</span>
              <span>{FOOTER_TEXT.businessRegistration}</span>
              <span>{FOOTER_TEXT.mailOrderRegistration}</span>
            </p>
            <p>
              <span>{FOOTER_TEXT.carrierRegistration}</span>
              <span>{FOOTER_TEXT.ciso}</span>
            </p>
            <p>
              <span>{FOOTER_TEXT.address}</span>
              <span>{FOOTER_TEXT.telephone}</span>
              <span>© {year} 한국AI통신. All rights reserved.</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
