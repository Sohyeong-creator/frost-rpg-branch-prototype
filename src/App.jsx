import { useState } from "react";
import {
  Home, MessageSquare, Clock, GitBranch, BarChart2, Brain,
  History, Settings, ChevronRight, Plus, ArrowRight, Sparkles,
  RotateCcw, Eye, Trash2, Check, Zap, Link, Send, Lightbulb,
  Filter, Layers, Sun, Moon,
} from "lucide-react";

/* ─── Accent (identical in both modes) ────────────────────────────────────── */
const ACCENT = "#D7FF89";

/* ─── Theme tokens ─────────────────────────────────────────────────────────── */
function makeTheme(dark) {
  if (dark) {
    return {
      dark: true,
      /* ── backgrounds ── */
      sidebar:      "#08090f",
      pageBg:       "#0f1117",
      cardBg:       "#181c28",
      elevatedCard: "#1d2535",
      headerBg:     "#0b0d14",
      userBubble:   "#1d2535",
      aiBubble:     "#181c28",
      panelBg:      "#08090f",
      inputBg:      "#181c28",
      /* ── borders ── */
      border:       "#1a1f2e",
      borderStrong: "#2d3748",
      /* ── text ── */
      text0: "#f3f4f6",
      text1: "#d1d5db",
      text2: "#9ca3af",
      text3: "#6b7280",
      text4: "#374151",
      /* ── accent variants ── */
      accentBg:     `${ACCENT}10`,
      accentBorder: `${ACCENT}35`,
      accentText:   ACCENT,
      /* ── misc ── */
      shadow:       "rgba(0,0,0,0.35)",
      shadowCard:   "0 2px 12px rgba(0,0,0,0.35)",
    };
  }
  /* ── LIGHT MODE ── */
  return {
    dark: false,
    sidebar:      "#111827",   /* stays dark navy */
    pageBg:       "#FAFAFA",
    cardBg:       "#FFFFFF",
    elevatedCard: "#F4FBE8",   /* very light lime for user bubble */
    headerBg:     "#FFFFFF",
    userBubble:   "#F0FADB",   /* light lime */
    aiBubble:     "#FFFFFF",
    panelBg:      "#FFFFFF",
    inputBg:      "#FFFFFF",
    border:       "#E5E7EB",
    borderStrong: "#D1D5DB",
    text0: "#111827",
    text1: "#1F2937",
    text2: "#4B5563",
    text3: "#6B7280",
    text4: "#9CA3AF",
    accentBg:     "#F4FBE8",
    accentBorder: "#B8E55A",
    accentText:   "#3D6200",
    shadow:       "rgba(0,0,0,0.05)",
    shadowCard:   "0 1px 4px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)",
  };
}

/* ─── Mock data ────────────────────────────────────────────────────────────── */
const BRANCHES = [
  {
    id: "root",
    name: "Official World",
    status: "active",
    messages: 24,
    topics: ["세계관 전반", "기본 설정"],
    summary: "Frost RPG 전체 세계관의 기반이 되는 루트 브랜치입니다.",
    created: "2025.05.01",
    updated: "오늘",
  },
  {
    id: "magic",
    name: "마법 시스템 구성",
    status: "active",
    messages: 18,
    topics: ["냉기 마나", "마나 회로", "사용 제약"],
    summary: "얼음 왕국 마법의 원천·사용 방식·제약 조건을 집중 탐구하는 브랜치입니다.",
    created: "2025.05.03",
    updated: "2시간 전",
  },
  {
    id: "world",
    name: "세계 구조",
    status: "reference",
    messages: 12,
    topics: ["지리", "왕국 관계", "역사"],
    summary: "대륙의 지형과 왕국 간 관계, 역사적 사건들을 정리하는 브랜치입니다.",
    created: "2025.05.04",
    updated: "어제",
  },
  {
    id: "characters",
    name: "주요 인물",
    status: "archived",
    messages: 9,
    topics: ["주인공", "조력자", "적대 세력"],
    summary: "주요 등장인물의 배경·능력·관계도를 정리한 브랜치입니다.",
    created: "2025.05.05",
    updated: "3일 전",
  },
];

const DELETED_FLOWS = [
  { id: "d1", name: "신화 시대 기원설",   date: "2025.05.06", reason: "방향 전환으로 삭제됨" },
  { id: "d2", name: "마법 대 기술 문명",  date: "2025.05.07", reason: "범위 초과로 삭제됨"  },
];

const COMPARE_ROWS = [
  { label: "핵심 개념",   values: ["냉기 마나 기반 원소 체계",    "대륙 분열과 왕국 연합",      "영웅과 배신자의 서사"] },
  { label: "핵심 원천",   values: ["고대 룬 문자 & 빙심석",       "신화 시대 전쟁의 유산",      "인물 각자의 동기와 트라우마"] },
  { label: "주요 구성",   values: ["냉기 + 4원소 체계",           "5왕국 + 중립 지대",          "주인공 3인 + NPC 8인"] },
  { label: "상호 연관",   values: ["마법이 왕국 권력 구조 결정",  "지형이 마법 원천에 영향",    "인물 능력이 마법 체계 반영"] },
  { label: "차이점",      values: ["규칙 중심 하드 매직",          "지정학·역사적 접근",         "심리·감정 중심 묘사"] },
  { label: "확장 방향",   values: ["금기 마법과 저주 체계",        "숨겨진 제6왕국 탐구",        "적대 세력 내부 갈등"] },
];

const BRANCH_ICONS = { root: "🌍", magic: "🌀", world: "🗺️", characters: "👥" };

/* ─── Tiny atoms ───────────────────────────────────────────────────────────── */
function StatusChip({ status }) {
  const map = {
    active:    { label: "활성",    bg: ACCENT,    fg: "#0f1117" },
    reference: { label: "참조 중", bg: "#3b82f6", fg: "#fff"    },
    archived:  { label: "보관됨",  bg: "#6b7280", fg: "#fff"    },
  };
  const s = map[status] || map.archived;
  return (
    <span style={{
      background: s.bg, color: s.fg,
      fontSize: 10, fontWeight: 700,
      padding: "2px 9px", borderRadius: 20,
    }}>
      {s.label}
    </span>
  );
}

function SectionLabel({ label, t }) {
  return (
    <p style={{
      color: t.text3, fontSize: 10, fontWeight: 700,
      letterSpacing: 0.8, textTransform: "uppercase",
      marginBottom: 8, marginTop: 0,
    }}>
      {label}
    </p>
  );
}

function AiAvatar({ t }) {
  return (
    <div style={{
      width: 28, height: 28, borderRadius: "50%",
      background: t.accentBg,
      border: `1.5px solid ${t.accentBorder}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, marginTop: 2,
    }}>
      <Sparkles size={13} color={ACCENT} />
    </div>
  );
}

function UserAvatar() {
  return (
    <div style={{
      width: 28, height: 28, borderRadius: "50%",
      background: "linear-gradient(135deg,#a78bfa,#60a5fa)",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, color: "#fff", fontSize: 11, fontWeight: 700, marginTop: 2,
    }}>
      L
    </div>
  );
}

function MsgBubble({ role, text, t }) {
  const isUser = role === "user";
  return (
    <div style={{
      display: "flex",
      justifyContent: isUser ? "flex-end" : "flex-start",
      marginBottom: 16,
    }}>
      {!isUser && <div style={{ marginRight: 10 }}><AiAvatar t={t} /></div>}
      <div style={{
        maxWidth: "62%",
        background: isUser ? t.userBubble : t.aiBubble,
        border: `1px solid ${t.border}`,
        borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
        padding: "11px 16px",
        color: t.text1,
        fontSize: 13.5,
        lineHeight: 1.7,
        boxShadow: t.shadowCard,
      }}>
        {text}
      </div>
      {isUser && <div style={{ marginLeft: 10 }}><UserAvatar /></div>}
    </div>
  );
}

function ChatInputBar({ placeholder, t }) {
  return (
    <div style={{
      padding: "10px 20px 16px",
      borderTop: `1px solid ${t.border}`,
      background: t.headerBg,
    }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 8,
        background: t.inputBg,
        border: `1px solid ${t.borderStrong}`,
        borderRadius: 16,
        padding: "9px 14px",
        boxShadow: t.shadowCard,
      }}>
        <input
          placeholder={placeholder}
          style={{
            flex: 1, background: "transparent",
            border: "none", outline: "none",
            color: t.text0, fontSize: 13,
          }}
        />
        <button style={{
          width: 32, height: 32, borderRadius: 10,
          background: ACCENT, border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <Send size={14} color="#0b0d14" />
        </button>
      </div>
    </div>
  );
}

function PageHeader({ icon: Icon, title, sub, t, children }) {
  return (
    <div style={{
      padding: "14px 24px",
      borderBottom: `1px solid ${t.border}`,
      background: t.headerBg,
      display: "flex", alignItems: "center", gap: 10,
    }}>
      <Icon size={15} color={ACCENT} />
      <div style={{ flex: 1 }}>
        <div style={{ color: t.text0, fontWeight: 600, fontSize: 13.5 }}>{title}</div>
        <div style={{ color: t.text3, fontSize: 11, marginTop: 1 }}>{sub}</div>
      </div>
      {children}
    </div>
  );
}

function RightPanel({ title, children, t }) {
  return (
    <aside style={{
      width: 276, minWidth: 276,
      background: t.panelBg,
      borderLeft: `1px solid ${t.border}`,
      display: "flex", flexDirection: "column",
      overflow: "hidden",
    }}>
      <div style={{
        padding: "14px 18px",
        borderBottom: `1px solid ${t.border}`,
      }}>
        <div style={{ color: t.text0, fontWeight: 600, fontSize: 12.5 }}>{title}</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px" }}>
        {children}
      </div>
    </aside>
  );
}

function InfoCard({ children, t, accent = false }) {
  return (
    <div style={{
      background: accent ? t.accentBg : t.cardBg,
      border: `1px solid ${accent ? t.accentBorder : t.border}`,
      borderRadius: 12,
      padding: "11px 13px",
      marginBottom: 12,
      boxShadow: t.shadowCard,
    }}>
      {children}
    </div>
  );
}

/* ─── Sidebar ──────────────────────────────────────────────────────────────── */
const NAV = [
  { id: "home",           icon: Home,          label: "홈" },
  { id: "conversations",  icon: MessageSquare, label: "대화 목록" },
  { id: "recent",         icon: Clock,         label: "최근 대화" },
  { id: "branch-detect",  icon: Zap,           label: "흐름 감지",   divider: true },
  { id: "branch-map",     icon: GitBranch,     label: "브랜치 맵" },
  { id: "branch-detail",  icon: Layers,        label: "브랜치 상세" },
  { id: "branch-compare", icon: BarChart2,     label: "브랜치 비교" },
  { id: "ai-status",      icon: Brain,         label: "AI 인식 상태", divider: true },
  { id: "history",        icon: History,       label: "히스토리" },
  { id: "settings",       icon: Settings,      label: "설정" },
];

function Sidebar({ page, setPage, dark, setDark }) {
  /* sidebar is always dark-navy regardless of mode */
  const sb = {
    bg:        "#111827",
    border:    "#1f2937",
    text:      "#9ca3af",
    textActive: ACCENT,
    navActive: "rgba(215,255,137,0.12)",
    muted:     "#374151",
  };

  return (
    <aside style={{
      width: 216, minWidth: 216,
      background: sb.bg,
      borderRight: `1px solid ${sb.border}`,
      display: "flex", flexDirection: "column",
      height: "100vh", position: "sticky", top: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: "18px 16px 12px", borderBottom: `1px solid ${sb.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
          <div style={{
            width: 27, height: 27, borderRadius: 8,
            background: ACCENT,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <GitBranch size={14} color="#0b0d14" />
          </div>
          <span style={{ color: "#f9fafb", fontWeight: 700, fontSize: 14, letterSpacing: -0.3 }}>
            Frost RPG
          </span>
        </div>
        <div style={{ color: sb.muted, fontSize: 10, paddingLeft: 35 }}>
          사고 흐름 관리
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "8px 6px", overflowY: "auto" }}>
        {NAV.map((item) => (
          <div key={item.id}>
            {item.divider && (
              <div style={{ height: 1, background: sb.border, margin: "5px 8px" }} />
            )}
            <button
              onClick={() => setPage(item.id)}
              style={{
                width: "100%",
                display: "flex", alignItems: "center", gap: 9,
                padding: "7px 10px", borderRadius: 9,
                border: "none", cursor: "pointer",
                background: page === item.id ? sb.navActive : "transparent",
                color: page === item.id ? sb.textActive : sb.text,
                fontSize: 12.5,
                fontWeight: page === item.id ? 600 : 400,
                textAlign: "left",
                borderLeft: page === item.id ? `2px solid ${ACCENT}` : "2px solid transparent",
                transition: "all 0.12s",
              }}
            >
              <item.icon size={14} />
              {item.label}
            </button>
          </div>
        ))}
      </nav>

      {/* User + theme toggle */}
      <div style={{ borderTop: `1px solid ${sb.border}` }}>
        {/* User */}
        <div style={{
          padding: "10px 14px",
          borderBottom: `1px solid ${sb.border}`,
          display: "flex", alignItems: "center", gap: 9,
        }}>
          <div style={{
            width: 30, height: 30, borderRadius: "50%",
            background: "linear-gradient(135deg,#a78bfa,#60a5fa)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: 12, fontWeight: 700, flexShrink: 0,
          }}>
            L
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: "#f9fafb", fontSize: 12.5, fontWeight: 600 }}>Luna</div>
            <div style={{ color: sb.muted, fontSize: 10 }}>작가 · 세계관 설계자</div>
          </div>
        </div>

        {/* Theme toggle */}
        <div style={{
          padding: "10px 14px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <span style={{ color: sb.muted, fontSize: 11 }}>
            {dark ? "다크 모드" : "라이트 모드"}
          </span>
          <button
            onClick={() => setDark(!dark)}
            title={dark ? "라이트 모드로 전환" : "다크 모드로 전환"}
            style={{
              width: 52, height: 26, borderRadius: 13,
              background: dark ? "#1e2a3a" : "#e5e7eb",
              border: `1px solid ${dark ? "#2d3f55" : "#d1d5db"}`,
              cursor: "pointer",
              position: "relative",
              transition: "background 0.2s",
              flexShrink: 0,
            }}
          >
            <Sun
              size={11}
              color={dark ? sb.muted : "#f59e0b"}
              style={{
                position: "absolute",
                left: 6, top: "50%",
                transform: "translateY(-50%)",
              }}
            />
            <Moon
              size={11}
              color={dark ? ACCENT : sb.muted}
              style={{
                position: "absolute",
                right: 6, top: "50%",
                transform: "translateY(-50%)",
              }}
            />
            <div style={{
              width: 18, height: 18, borderRadius: "50%",
              background: dark ? ACCENT : "#ffffff",
              boxShadow: "0 1px 4px rgba(0,0,0,0.25)",
              position: "absolute",
              top: "50%", transform: "translateY(-50%)",
              left: dark ? "calc(100% - 22px)" : 3,
              transition: "left 0.2s, background 0.2s",
            }} />
          </button>
        </div>
      </div>
    </aside>
  );
}

/* ─── Page 1 · Branch Detection ───────────────────────────────────────────── */
function BranchDetectPage({ setPage, t }) {
  const [proposed, setProposed] = useState(true);

  const msgs = [
    {
      role: "ai",
      text: "얼음 왕국은 혹한과 고립된 지형을 중심으로 구성할 수 있어요. 북쪽은 만년 빙하로 막혀 있고, 남쪽에는 설원 마을들이 점점이 흩어진 구조가 자연스럽습니다. 이 환경 위에 어떤 이야기를 얹을지 방향을 잡아볼까요?",
    },
    {
      role: "user",
      text: "그럼 이 지역에서 마법은 어떻게 구성하면 좋을까?",
    },
    {
      role: "ai",
      text: "지역 환경과 마법 체계를 연결하면 세계관이 훨씬 유기적으로 느껴져요. 예를 들어 빙하에서 흘러내리는 냉기를 마나의 원천으로 삼고, 사용 방식이나 제약 조건을 따로 탐구할 수 있어요. 이 주제는 꽤 깊이 파고들 수 있어서, 별도로 관리하면 나중에 참고하기 훨씬 편합니다.",
    },
  ];

  return (
    <div style={{ display: "flex", flex: 1, height: "100vh", overflow: "hidden" }}>
      {/* Chat */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: t.pageBg }}>
        <PageHeader
          icon={MessageSquare}
          title="얼음 왕국 방향"
          sub="지역 설정 대화 · 12개 메시지"
          t={t}
        >
          <StatusChip status="active" />
        </PageHeader>

        <div style={{ flex: 1, overflowY: "auto", padding: "24px 24px 8px" }}>
          {msgs.map((m, i) => <MsgBubble key={i} {...m} t={t} />)}

          {/* Detection card */}
          {proposed && (
            <div style={{ display: "flex", marginBottom: 16 }}>
              <div style={{ marginRight: 10 }}><AiAvatar t={t} /></div>
              <div style={{
                maxWidth: "65%",
                background: t.cardBg,
                border: `1.5px solid ${t.accentBorder}`,
                borderRadius: "18px 18px 18px 4px",
                padding: "16px 18px",
                boxShadow: t.shadowCard,
              }}>
                {/* Badge */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 7,
                    background: t.accentBg,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Zap size={13} color={ACCENT} />
                  </div>
                  <span style={{ color: t.accentText, fontSize: 12, fontWeight: 700 }}>
                    새로운 탐색 흐름이 감지되었어요
                  </span>
                </div>

                <p style={{ color: t.text2, fontSize: 13, lineHeight: 1.7, margin: "0 0 14px" }}>
                  마법 체계 탐구는 지금 진행 중인{" "}
                  <strong style={{ color: t.text0, fontWeight: 600 }}>얼음 왕국 방향</strong>{" "}
                  대화에서 파생된 새로운 흐름이에요. Branch로 분리하면 지역 설정 맥락과 뒤섞이지 않고 더 깊이 발전시킬 수 있어요.
                </p>

                {/* Preview box */}
                <div style={{
                  background: t.accentBg,
                  border: `1px solid ${t.accentBorder}`,
                  borderRadius: 12, padding: "10px 14px", marginBottom: 14,
                  display: "flex", alignItems: "center", gap: 10,
                }}>
                  <span style={{ fontSize: 20 }}>🌀</span>
                  <div>
                    <div style={{ color: t.text0, fontSize: 13, fontWeight: 600 }}>
                      마법 시스템 구성
                    </div>
                    <div style={{ color: t.text3, fontSize: 11, marginTop: 2 }}>
                      상위 흐름: 얼음 왕국 방향
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => { setProposed(false); setPage("branch-map"); }}
                    style={{
                      background: ACCENT, color: "#0b0d14",
                      border: "none", borderRadius: 10,
                      padding: "8px 16px", fontSize: 13, fontWeight: 700,
                      cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 6,
                    }}
                  >
                    <Plus size={13} /> Branch 생성
                  </button>
                  <button
                    onClick={() => setProposed(false)}
                    style={{
                      background: "transparent",
                      color: t.text3,
                      border: `1px solid ${t.borderStrong}`,
                      borderRadius: 10, padding: "8px 14px",
                      fontSize: 13, cursor: "pointer",
                    }}
                  >
                    나중에 하기
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <ChatInputBar placeholder="이어서 대화를 계속하세요…" t={t} />
      </div>

      {/* Right panel */}
      <RightPanel title="감지된 흐름 미리보기" t={t}>
        {/* Proposed branch card */}
        <InfoCard t={t} accent>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 10 }}>
            <span style={{ fontSize: 22 }}>🌀</span>
            <div>
              <div style={{ color: t.text0, fontWeight: 600, fontSize: 13 }}>
                마법 시스템 구성
              </div>
              <div style={{ color: t.text3, fontSize: 10, marginTop: 2 }}>
                새 Branch 제안
              </div>
            </div>
          </div>
          <p style={{ color: t.text2, fontSize: 12, lineHeight: 1.65, marginBottom: 10 }}>
            얼음 왕국의 마법 원천·사용 방식·제약 조건을 독립적으로 탐구하기 위한 브랜치입니다.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {["냉기 마나", "사용 방식", "제약 조건"].map(tag => (
              <span key={tag} style={{
                background: t.dark ? "#1a1f2e" : "#f0f4f8",
                color: t.text3,
                fontSize: 10, padding: "3px 8px", borderRadius: 6,
              }}>{tag}</span>
            ))}
          </div>
        </InfoCard>

        <SectionLabel label="현재 대화 맥락" t={t} />
        {["얼음 왕국 지형", "빙하와 설원 마을", "지역 환경 묘사"].map(item => (
          <div key={item} style={{
            background: t.cardBg,
            border: `1px solid ${t.border}`,
            borderRadius: 8, padding: "7px 11px",
            color: t.text2, fontSize: 12, marginBottom: 6,
            display: "flex", alignItems: "center", gap: 8,
            boxShadow: t.shadowCard,
          }}>
            <div style={{
              width: 5, height: 5, borderRadius: "50%",
              background: t.text4, flexShrink: 0,
            }} />
            {item}
          </div>
        ))}

        <div style={{ marginTop: 18 }}>
          <InfoCard t={t} accent>
            <div style={{ color: t.accentText, fontSize: 10, fontWeight: 700, marginBottom: 5 }}>
              AI 분석
            </div>
            <div style={{ color: t.text2, fontSize: 11, lineHeight: 1.65 }}>
              주제 전환 패턴 감지 · 신뢰도 94%<br />
              상위 흐름:{" "}
              <span style={{ color: t.text0, fontWeight: 600 }}>얼음 왕국 방향</span>
            </div>
          </InfoCard>
        </div>
      </RightPanel>
    </div>
  );
}

/* ─── Page 2 · Branch Map ──────────────────────────────────────────────────── */
function BranchMapPage({ setPage, t }) {
  const [selId, setSelId] = useState("magic");
  const sel = BRANCHES.find(b => b.id === selId);

  return (
    <div style={{ display: "flex", flex: 1, height: "100vh", overflow: "hidden" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: t.pageBg }}>
        <PageHeader
          icon={GitBranch}
          title="브랜치 맵"
          sub="Frost RPG · 사고 흐름 전체 구조"
          t={t}
        >
          <button style={{
            background: ACCENT, color: "#0b0d14",
            border: "none", borderRadius: 9,
            padding: "7px 14px", fontSize: 12, fontWeight: 700,
            cursor: "pointer",
            display: "flex", alignItems: "center", gap: 5,
          }}>
            <Plus size={13} /> 새 Branch
          </button>
        </PageHeader>

        <div style={{ flex: 1, overflowY: "auto", padding: "32px 28px" }}>
          {/* Tree */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <BranchCard
              branch={BRANCHES[0]}
              selected={selId === "root"}
              onSelect={() => setSelId("root")}
              onOpen={() => setPage("branch-detail")}
              t={t}
            />
            <div style={{ width: 2, height: 30, background: t.borderStrong }} />
            <div style={{ position: "relative", display: "flex", gap: 20 }}>
              <div style={{
                position: "absolute", top: 0,
                left: "calc(50% - 218px)", width: 436,
                height: 2, background: t.borderStrong,
              }} />
              {BRANCHES.slice(1).map(b => (
                <div key={b.id} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 2, height: 24, background: t.borderStrong }} />
                  <BranchCard
                    branch={b}
                    selected={selId === b.id}
                    onSelect={() => setSelId(b.id)}
                    onOpen={() => setPage("branch-detail")}
                    t={t}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 10, marginTop: 40 }}>
            {[
              ["전체 Branch", "4"],
              ["활성",        "1"],
              ["총 메시지",   "63"],
              ["연결 흐름",   "3"],
            ].map(([label, value]) => (
              <div key={label} style={{
                flex: 1,
                background: t.cardBg,
                border: `1px solid ${t.border}`,
                borderRadius: 12,
                padding: "12px 14px",
                boxShadow: t.shadowCard,
              }}>
                <div style={{ color: t.text3, fontSize: 11, marginBottom: 5 }}>{label}</div>
                <div style={{ color: t.text0, fontSize: 22, fontWeight: 700 }}>{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <RightPanel title="브랜치 정보" t={t}>
        {sel && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ fontSize: 24 }}>{BRANCH_ICONS[sel.id]}</span>
              <div>
                <div style={{ color: t.text0, fontWeight: 600, fontSize: 13, marginBottom: 4 }}>
                  {sel.name}
                </div>
                <StatusChip status={sel.status} />
              </div>
            </div>

            <p style={{ color: t.text2, fontSize: 12.5, lineHeight: 1.65, marginBottom: 16 }}>
              {sel.summary}
            </p>

            {[
              ["생성일",          sel.created],
              ["마지막 업데이트", sel.updated],
              ["메시지 수",       `${sel.messages}개`],
            ].map(([l, v]) => (
              <div key={l} style={{
                display: "flex", justifyContent: "space-between",
                marginBottom: 8,
              }}>
                <span style={{ color: t.text3, fontSize: 11.5 }}>{l}</span>
                <span style={{ color: t.text1, fontSize: 11.5 }}>{v}</span>
              </div>
            ))}

            <div style={{ marginTop: 6, display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 18 }}>
              {sel.topics.map(tag => (
                <span key={tag} style={{
                  background: t.dark ? "#1a1f2e" : "#f0f4f8",
                  border: `1px solid ${t.border}`,
                  color: t.text2, fontSize: 10.5,
                  padding: "3px 9px", borderRadius: 6,
                }}>
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => setPage("branch-detail")}
              style={{
                width: "100%", background: ACCENT, color: "#0b0d14",
                border: "none", borderRadius: 11, padding: "10px",
                fontSize: 13, fontWeight: 700, cursor: "pointer",
                marginBottom: 7,
              }}
            >
              대화 열기 →
            </button>
            <button style={{
              width: "100%", background: "transparent", color: t.text3,
              border: `1px solid ${t.borderStrong}`,
              borderRadius: 11, padding: "10px",
              fontSize: 13, cursor: "pointer",
            }}>
              보관하기
            </button>
          </>
        )}
      </RightPanel>
    </div>
  );
}

function BranchCard({ branch, selected, onSelect, onOpen, t }) {
  return (
    <div
      onClick={onSelect}
      style={{
        width: 194,
        background: selected
          ? (t.dark ? t.cardBg : t.accentBg)
          : t.cardBg,
        border: `1.5px solid ${selected ? t.accentBorder : t.border}`,
        borderRadius: 14, padding: "14px",
        cursor: "pointer",
        boxShadow: selected
          ? `0 0 0 2px ${ACCENT}30, ${t.shadowCard}`
          : t.shadowCard,
        transition: "all 0.15s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <span style={{ fontSize: 18 }}>{BRANCH_ICONS[branch.id]}</span>
        <div style={{
          color: t.text0, fontWeight: 600, fontSize: 12.5,
          flex: 1, overflow: "hidden",
          textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {branch.name}
        </div>
      </div>
      <div style={{ marginBottom: 9 }}><StatusChip status={branch.status} /></div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: t.text3, fontSize: 11 }}>
          {branch.messages}개 메시지
        </span>
        <button
          onClick={e => { e.stopPropagation(); onOpen(); }}
          style={{
            background: "none", border: "none",
            cursor: "pointer", color: t.text3,
            display: "flex", padding: 0,
          }}
        >
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

/* ─── Page 3 · Branch Detail ───────────────────────────────────────────────── */
function BranchDetailPage({ setPage, t }) {
  const msgs = [
    {
      role: "ai",
      text: "마법 시스템 구성 브랜치예요. 앞서 '얼음 왕국 방향' 대화에서 마법 원천 이야기가 나왔는데, 여기서 본격적으로 파고들어볼게요. 빙하에서 흘러내리는 냉기 에너지를 마나의 원천으로 삼는 방식은 어떨까요?",
    },
    {
      role: "user",
      text: "좋아. 그럼 냉기 마나를 쓸 수 있는 사람과 없는 사람은 어떻게 달라?",
    },
    {
      role: "ai",
      text: "크게 두 가지 요소가 작용해요. 첫째는 타고난 '마나 감응력'으로, 이게 없으면 냉기 마나 자체를 인식하지 못합니다. 둘째는 수련으로 키우는 '마나 회로 제어력'이에요. 감응력이 문을 열어준다면, 수련은 그 문 너머를 채우는 과정이라고 보면 됩니다.",
    },
    {
      role: "user",
      text: "마나를 너무 많이 쓰면 어떻게 돼?",
    },
    {
      role: "ai",
      text: "냉기 마나 과부하가 오면 '빙결 역류' 현상이 일어나요. 마나가 몸 밖으로 방출되지 못하고 내부에서 응결되면서 신체 조직을 얼리기 시작합니다. 경증이면 손끝부터 감각을 잃고, 심하면 마나 회로 자체가 파괴되어 마법을 영영 쓸 수 없게 돼요. 그래서 얼음 왕국 마법사들은 '절제'를 가장 중요한 덕목으로 여깁니다.",
    },
  ];

  const suggested = [
    "마나 감응력은 어떻게 확인해?",
    "수련 기간은 얼마나 걸려?",
    "빙결 역류를 치료할 수 있어?",
  ];

  return (
    <div style={{ display: "flex", flex: 1, height: "100vh", overflow: "hidden" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: t.pageBg }}>
        {/* Breadcrumb */}
        <div style={{
          padding: "12px 24px",
          borderBottom: `1px solid ${t.border}`,
          background: t.headerBg,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 6 }}>
            <button
              onClick={() => setPage("branch-map")}
              style={{
                background: "none", border: "none",
                color: t.text3, fontSize: 11.5, cursor: "pointer", padding: 0,
              }}
            >
              브랜치 맵
            </button>
            <ChevronRight size={11} color={t.text4} />
            <span style={{ color: t.accentText, fontSize: 11.5, fontWeight: 600 }}>
              마법 시스템 구성
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ fontSize: 17 }}>🌀</span>
            <div style={{ color: t.text0, fontWeight: 600, fontSize: 14 }}>
              마법 시스템 구성
            </div>
            <StatusChip status="active" />
            <div style={{ marginLeft: "auto" }}>
              <button
                onClick={() => setPage("branch-compare")}
                style={{
                  background: "transparent",
                  border: `1px solid ${t.borderStrong}`,
                  color: t.text2, borderRadius: 9,
                  padding: "5px 12px", fontSize: 12, cursor: "pointer",
                }}
              >
                비교 보기
              </button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "22px 24px 8px" }}>
          {msgs.map((m, i) => <MsgBubble key={i} {...m} t={t} />)}
        </div>

        {/* Suggested chips + input */}
        <div style={{ borderTop: `1px solid ${t.border}`, background: t.headerBg }}>
          <div style={{
            padding: "10px 22px 0",
            display: "flex", gap: 6, flexWrap: "wrap",
          }}>
            {suggested.map(q => (
              <button key={q} style={{
                background: t.cardBg,
                border: `1px solid ${t.border}`,
                color: t.text2, borderRadius: 20,
                padding: "5px 12px", fontSize: 11.5,
                cursor: "pointer",
                display: "flex", alignItems: "center", gap: 5,
                boxShadow: t.shadowCard,
              }}>
                <Lightbulb size={11} color={ACCENT} />
                {q}
              </button>
            ))}
          </div>
          <ChatInputBar placeholder="이 Branch 안에서 계속 탐구하세요…" t={t} />
        </div>
      </div>

      {/* Right panel */}
      <RightPanel title="브랜치 정보" t={t}>
        <InfoCard t={t}>
          <SectionLabel label="현재 상태" t={t} />
          <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
            <StatusChip status="active" />
            <span style={{ color: t.text3, fontSize: 11 }}>
              18개 메시지 · 2시간 전
            </span>
          </div>
        </InfoCard>

        <div style={{ marginBottom: 14 }}>
          <SectionLabel label="주제 요약" t={t} />
          <div style={{
            background: t.cardBg,
            border: `1px solid ${t.border}`,
            borderRadius: 10, padding: 11,
            color: t.text2, fontSize: 12, lineHeight: 1.7,
            boxShadow: t.shadowCard,
          }}>
            냉기 마나 원천 기반 마법 체계 탐구 중. 마나 감응력(선천)과 마나 회로 수련(후천)의 이중 구조, 과부하 시 빙결 역류가 핵심 제약으로 확립됨.
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <SectionLabel label="핵심 키워드" t={t} />
          {["냉기 마나 원천", "마나 감응력", "마나 회로 수련", "빙결 역류"].map(tag => (
            <div key={tag} style={{
              background: t.cardBg,
              border: `1px solid ${t.border}`,
              borderRadius: 7, padding: "6px 10px",
              color: t.text1, fontSize: 12, marginBottom: 5,
              display: "flex", alignItems: "center", gap: 8,
              boxShadow: t.shadowCard,
            }}>
              <div style={{
                width: 5, height: 5, borderRadius: "50%",
                background: ACCENT, flexShrink: 0,
              }} />
              {tag}
            </div>
          ))}
        </div>

        <div>
          <SectionLabel label="연결된 Branch" t={t} />
          {["세계 구조", "주요 인물"].map(b => (
            <div key={b} style={{
              background: t.cardBg,
              border: `1px solid ${t.border}`,
              borderRadius: 9, padding: "8px 11px",
              color: t.text2, fontSize: 12, marginBottom: 5,
              display: "flex", justifyContent: "space-between", alignItems: "center",
              cursor: "pointer", boxShadow: t.shadowCard,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <Link size={12} color={t.text4} />
                {b}
              </div>
              <ArrowRight size={12} color={t.text4} />
            </div>
          ))}
        </div>
      </RightPanel>
    </div>
  );
}

/* ─── Page 4 · Branch Compare ─────────────────────────────────────────────── */
function BranchComparePage({ t }) {
  const colBg = [
    t.dark ? "#1d2535" : "#F4FBE8",   /* magic – accent tint */
    t.dark ? "#181c28" : "#FFFFFF",   /* world */
    t.dark ? "#0f1117" : "#FAFAFA",   /* characters */
  ];
  const colStatus = ["active", "reference", "archived"];
  const colHeaders = ["🌀 마법 시스템 구성", "🗺️ 세계 구조", "👥 주요 인물"];

  return (
    <div style={{ display: "flex", flex: 1, height: "100vh", overflow: "hidden" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: t.pageBg, overflow: "hidden" }}>
        <PageHeader
          icon={BarChart2}
          title="브랜치 비교"
          sub="3개 Branch · 6개 비교 항목"
          t={t}
        >
          <button style={{
            background: "transparent",
            border: `1px solid ${t.borderStrong}`,
            color: t.text2, borderRadius: 9,
            padding: "6px 12px", fontSize: 12, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 5,
          }}>
            <Filter size={12} /> 항목 선택
          </button>
        </PageHeader>

        <div style={{ flex: 1, overflowY: "auto", padding: "22px 24px" }}>

          {/* ── Responsive compare table ── */}
          <div style={{
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            borderRadius: 16,
            border: `1px solid ${t.border}`,
            boxShadow: t.shadowCard,
            marginBottom: 28,
          }}>
            <table style={{
              width: "100%",
              minWidth: 640,
              borderCollapse: "collapse",
              background: t.cardBg,
              borderRadius: 16,
              overflow: "hidden",
            }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${t.border}` }}>
                  <th style={{
                    padding: "14px 16px",
                    textAlign: "left",
                    color: t.text3, fontSize: 11, fontWeight: 700,
                    background: t.dark ? "#0b0d14" : "#f8f9fb",
                    minWidth: 120,
                  }}>
                    비교 항목
                  </th>
                  {colHeaders.map((h, ci) => (
                    <th key={h} style={{
                      padding: "14px 16px",
                      textAlign: "left",
                      color: t.text0, fontWeight: 600, fontSize: 13,
                      background: colBg[ci],
                      borderLeft: `1px solid ${t.border}`,
                      minWidth: 180,
                    }}>
                      <div style={{ marginBottom: 6 }}>{h}</div>
                      <StatusChip status={colStatus[ci]} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row, ri) => (
                  <tr key={row.label} style={{
                    borderBottom: ri < COMPARE_ROWS.length - 1
                      ? `1px solid ${t.border}` : "none",
                  }}>
                    <td style={{
                      padding: "13px 16px",
                      color: t.text3, fontSize: 11.5, fontWeight: 600,
                      background: t.dark ? "#0b0d14" : "#f8f9fb",
                      verticalAlign: "top",
                      whiteSpace: "nowrap",
                    }}>
                      {row.label}
                    </td>
                    {row.values.map((v, ci) => (
                      <td key={ci} style={{
                        padding: "13px 16px",
                        color: t.text1, fontSize: 13, lineHeight: 1.65,
                        background: colBg[ci],
                        borderLeft: `1px solid ${t.border}`,
                        verticalAlign: "top",
                        wordBreak: "keep-all",
                        overflowWrap: "break-word",
                      }}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ── Deleted flows ── */}
          <div>
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              marginBottom: 12,
            }}>
              <RotateCcw size={13} color={t.text3} />
              <span style={{ color: t.text3, fontSize: 11.5, fontWeight: 700 }}>
                삭제된 흐름 복구
              </span>
              <div style={{ flex: 1, height: 1, background: t.border }} />
            </div>

            <div style={{
              display: "flex", gap: 10,
              flexWrap: "wrap",
            }}>
              {DELETED_FLOWS.map(f => (
                <div key={f.id} style={{
                  flex: "1 1 280px",
                  background: t.cardBg,
                  border: `1px dashed ${t.borderStrong}`,
                  borderRadius: 12, padding: "12px 14px",
                  display: "flex", alignItems: "center", gap: 10,
                  boxShadow: t.shadowCard,
                }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: 9,
                    background: t.dark ? "#1a1f2e" : "#f0f4f8",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Trash2 size={15} color={t.text4} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      color: t.text1, fontWeight: 600,
                      fontSize: 12.5, marginBottom: 2,
                    }}>
                      {f.name}
                    </div>
                    <div style={{ color: t.text4, fontSize: 10.5 }}>
                      {f.date} · {f.reason}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    <button style={{
                      background: "transparent",
                      border: `1px solid ${t.borderStrong}`,
                      color: t.text3, borderRadius: 7,
                      padding: "5px 10px", fontSize: 11, cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 4,
                    }}>
                      <Eye size={11} /> 상세 보기
                    </button>
                    <button style={{
                      background: t.accentBg,
                      border: `1px solid ${t.accentBorder}`,
                      color: t.accentText,
                      borderRadius: 7, padding: "5px 10px",
                      fontSize: 11, cursor: "pointer", fontWeight: 700,
                      display: "flex", alignItems: "center", gap: 4,
                    }}>
                      <RotateCcw size={11} /> 복구
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <RightPanel title="비교 요약" t={t}>
        <InfoCard t={t} accent>
          <div style={{
            color: t.accentText, fontSize: 10, fontWeight: 700, marginBottom: 5,
          }}>
            AI 종합 분석
          </div>
          <div style={{ color: t.text2, fontSize: 12, lineHeight: 1.7 }}>
            세 Branch는 마법·지형·인물이 유기적으로 얽혀 있습니다. '마법 시스템 구성'이 나머지 두 Branch의 전제가 되는 핵심 흐름입니다.
          </div>
        </InfoCard>

        <SectionLabel label="공통 특징" t={t} />
        {[
          "세계관 내 권력 구조가 반영됨",
          "역사적 맥락이 현재 설정에 영향",
          "마법·정치·인물이 상호 의존",
        ].map(item => (
          <div key={item} style={{
            display: "flex", alignItems: "flex-start", gap: 7,
            marginBottom: 8, color: t.text2,
            fontSize: 12, lineHeight: 1.6,
          }}>
            <Check size={12} color={ACCENT} style={{ marginTop: 2, flexShrink: 0 }} />
            {item}
          </div>
        ))}

        <div style={{ height: 1, background: t.border, margin: "16px 0" }} />
        <SectionLabel label="정리 및 관리" t={t} />

        <button style={{
          width: "100%", background: ACCENT, color: "#0b0d14",
          border: "none", borderRadius: 10, padding: "10px",
          fontSize: 12.5, fontWeight: 700, cursor: "pointer",
          marginBottom: 7,
        }}>
          통합 요약 보고서 생성
        </button>
        <button style={{
          width: "100%", background: "transparent", color: t.text3,
          border: `1px solid ${t.borderStrong}`,
          borderRadius: 10, padding: "10px",
          fontSize: 12.5, cursor: "pointer", marginBottom: 7,
        }}>
          불필요한 Branch 보관
        </button>
        <button style={{
          width: "100%", background: "transparent", color: t.text3,
          border: `1px solid ${t.borderStrong}`,
          borderRadius: 10, padding: "10px",
          fontSize: 12.5, cursor: "pointer",
        }}>
          내보내기 (JSON)
        </button>

        <div style={{ height: 1, background: t.border, margin: "14px 0" }} />
        <div style={{
          background: t.cardBg,
          border: `1px solid ${t.border}`,
          borderRadius: 9, padding: "9px 11px",
          color: t.text2, fontSize: 11.5,
          display: "flex", alignItems: "center", gap: 7,
          boxShadow: t.shadowCard,
        }}>
          <RotateCcw size={12} color={t.text4} />
          복구 가능한 흐름 2개
        </div>
      </RightPanel>
    </div>
  );
}

/* ─── Placeholder ──────────────────────────────────────────────────────────── */
function PlaceholderPage({ label, t }) {
  return (
    <div style={{
      flex: 1, display: "flex",
      alignItems: "center", justifyContent: "center",
      background: t.pageBg,
      flexDirection: "column", gap: 10,
    }}>
      <div style={{ color: t.text3, fontSize: 14 }}>{label}</div>
      <div style={{ color: t.text4, fontSize: 12 }}>준비 중입니다</div>
    </div>
  );
}

/* ─── Root ─────────────────────────────────────────────────────────────────── */
export default function App() {
  const [page,  setPage]  = useState("branch-detect");
  const [dark,  setDark]  = useState(false);   /* default = light */
  const t = { ...makeTheme(dark), dark };

  const renderPage = () => {
    switch (page) {
      case "branch-detect":  return <BranchDetectPage  setPage={setPage} t={t} />;
      case "branch-map":     return <BranchMapPage     setPage={setPage} t={t} />;
      case "branch-detail":  return <BranchDetailPage  setPage={setPage} t={t} />;
      case "branch-compare": return <BranchComparePage setPage={setPage} t={t} />;
      default:               return <PlaceholderPage   label={page}     t={t} />;
    }
  };

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      overflow: "hidden",
      background: dark ? "#08090f" : "#111827",   /* sidebar bg bleeds at root */
      fontFamily: "'Inter', 'Apple SD Gothic Neo', 'Pretendard', sans-serif",
      transition: "background 0.2s",
    }}>
      <Sidebar page={page} setPage={setPage} dark={dark} setDark={setDark} />
      <main style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {renderPage()}
      </main>
    </div>
  );
}
