/**
 * Browser preview of the settings window (SpeakEase dev tool).
 *
 * `bun run dev` in a plain browser has no Tauri backend, so every command
 * would fail and the window would render empty. When there is no backend,
 * this module stands one in: the real model list and settings shape
 * (fixtures captured from the app, API keys blank), example history in
 * Vietnamese, and change_* commands that write to an in-memory copy.
 *
 * It does nothing inside the real app (`__TAURI_INTERNALS__` exists there)
 * and is only imported in dev builds.
 */
import { emit } from "@tauri-apps/api/event";
import { mockIPC, mockWindows } from "@tauri-apps/api/mocks";
import modelsFixture from "./models.fixture.json";
import settingsFixture from "./settings.fixture.json";
import type { MeetingEntry } from "@/bindings";

type Json = Record<string, unknown>;

const hasBackend = "__TAURI_INTERNALS__" in window;

const MINUTE = 60_000;
const now = Date.now();
const history = [
  {
    text: "ờ thì là cuộc họp ngày mai lúc hai giờ chiều với anh nam bên công ty abc nhé nhớ mang theo báo cáo quý ba",
    ai: "Cuộc họp ngày mai lúc 2 giờ chiều với anh Nam bên công ty ABC nhé, nhớ mang theo báo cáo quý ba.",
    ago: 4,
    saved: true,
    prompt: "speakease_vi_cleanup",
  },
  {
    text: "em gửi anh cái link figma rồi đó anh check giúp em phần onboarding với nha",
    ai: "I sent you the Figma link. Could you check the onboarding part for me?",
    ago: 26,
    saved: false,
    prompt: "speakease_translate_en",
  },
  {
    text: "doanh thu tháng này tăng mười lăm phần trăm so với tháng trước tức là khoảng ba trăm hai mươi triệu đồng",
    ai: null,
    ago: 95,
    saved: false,
  },
  {
    text: "nhắc mình mua sữa với trứng trên đường về",
    ai: null,
    ago: 60 * 26,
    saved: false,
  },
].map((entry, index) => ({
  id: 100 - index,
  file_name: `speakease-${index}.wav`,
  timestamp: Math.floor((now - entry.ago * MINUTE) / 1000),
  saved: entry.saved,
  title: "",
  transcription_text: entry.text,
  post_processed_text: entry.ai,
  // The app stores the prompt's text, not its id.
  post_process_prompt:
    (
      settingsFixture.post_process_prompts as { id: string; prompt: string }[]
    ).find((p) => p.id === (entry as { prompt?: string }).prompt)?.prompt ??
    null,
  post_process_requested: entry.ai !== null,
}));

// A transcript made from a file (Files page), as transcribe_media saves it.
const FILE_TEXT =
  "Xin chào các bạn, hôm nay mình sẽ chia sẻ cách mình lên kế hoạch cho một video trên kênh YouTube. Đầu tiên mình viết ra ý tưởng chính trong một câu ngắn. Sau đó mình chia nội dung thành ba phần: mở đầu, phần chính và phần kết. Ở phần mở đầu, mình cố gắng nói rõ người xem sẽ nhận được gì sau khi xem hết video. Phần chính là nơi mình đưa ra ví dụ cụ thể, số liệu và những sai lầm mình từng gặp. Cuối cùng, mình tóm tắt lại ba điều quan trọng nhất và mời mọi người để lại bình luận. Một mẹo nhỏ là mình luôn quay thử một đoạn ngắn trước để kiểm tra âm thanh và ánh sáng. Nếu âm thanh bị rè, cả video sẽ mất đi nhiều giá trị. Mình thường dùng một chiếc micro cài áo và ngồi trong phòng có nhiều rèm để giảm tiếng vang.";
history.unshift({
  id: 101,
  file_name: "file-1760000000000.wav",
  timestamp: Math.floor((now - 40 * MINUTE) / 1000),
  saved: false,
  title: "vlog-len-ke-hoach-video.mp4",
  transcription_text: FILE_TEXT,
  post_processed_text: null,
  post_process_prompt: null,
  post_process_requested: false,
});

// `?slow` stretches the file jobs tenfold, to watch the progress bar
// through a long step.
const SLOW = new URLSearchParams(location.search).has("slow") ? 10 : 1;
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms * SLOW));
let fileCancelled = false;

/** transcribe_media as the app does it: progress events, then a new entry. */
async function mockTranscribeMedia(source: { kind: string; value: string }) {
  fileCancelled = false;
  const name =
    source.kind === "url"
      ? "youtube-video"
      : (source.value.split("/").pop() ?? "file");
  const steps: [string, number][] = [
    ...(source.kind === "url" ? ([["download", 1]] as [string, number][]) : []),
    ["read", 1000],
    ["transcribe", 6],
  ];
  for (const [phase, total] of steps) {
    for (let done = 0; done <= total; done += total === 1000 ? 250 : 1) {
      if (fileCancelled) throw "cancelled";
      await emit("file-progress", { phase, done, total });
      await wait(250);
    }
  }
  const entry = {
    id: Date.now() % 1_000_000,
    file_name: `file-${Date.now()}.wav`,
    timestamp: Math.floor(Date.now() / 1000),
    saved: false,
    title: name,
    transcription_text: FILE_TEXT,
    post_processed_text: null,
    post_process_prompt: null,
    post_process_requested: false,
  };
  history.unshift(entry);
  await emit("history-update-payload", { action: "added", entry });
  return entry;
}

async function mockEnhance(
  id: number,
  enhancement: { kind: string; value: string },
) {
  const entry = history.find((e) => e.id === id);
  if (!entry) throw "not found";
  if (!settings.post_process_enabled) throw "ai off";
  for (let done = 0; done <= 3; done++) {
    await emit("file-progress", { phase: "enhance", done, total: 3 });
    await wait(300);
  }
  entry.post_processed_text =
    enhancement.kind === "translate"
      ? "Hi everyone, today I'll share how I plan a video for my YouTube channel. First I write the main idea in one short sentence. Then I split the content into three parts: the opening, the main part and the ending."
      : "Xin chào các bạn! Hôm nay mình chia sẻ cách lên kế hoạch cho một video YouTube.\n\nĐầu tiên, viết ý tưởng chính trong một câu ngắn. Sau đó chia nội dung thành ba phần: mở đầu, phần chính và phần kết.";
  entry.post_process_prompt = enhancement.value;
  await emit("history-update-payload", { action: "updated", entry });
  return entry;
}

const settings: Json = structuredClone(settingsFixture) as Json;
let dictating = false;
const models = structuredClone(modelsFixture) as Json[];

// On-device AI models (local_ai.rs): one downloaded and in use, the rest to
// download, so the AI page shows every state.
const aiModels: Json[] = [
  ["qwen3.5-2b", "Qwen3.5 2B", 1221, 1700, 95, 70, "light", false],
  ["gemma-4-e2b", "Gemma 4 E2B", 3194, 3500, 88, 82, "balanced", false],
  ["qwen3.5-4b", "Qwen3.5 4B", 2614, 3500, 75, 84, "best", false],
  ["gemma-4-e4b", "Gemma 4 E4B", 4746, 5100, 72, 85, null, true],
  ["qwen3.5-9b", "Qwen3.5 9B", 5417, 6300, 55, 88, null, true],
].map(([id, name, size_mb, ram_mb, speed, accuracy, pick, heavy]) => ({
  id,
  name,
  family: "",
  parameters: "",
  size_mb,
  ram_mb,
  license: "Apache-2.0",
  speed_score: speed,
  accuracy_score: accuracy,
  pick,
  heavy,
  is_downloaded: id === "gemma-4-e2b",
  is_downloading: false,
  partial_mb: 0,
  is_active: id === "gemma-4-e2b",
}));
const providers = settings.post_process_providers as Json[];
if (!providers.some((provider) => provider.id === "local_ai")) {
  providers.push({
    id: "local_ai",
    label: "On-device model",
    base_url: "http://127.0.0.1/v1",
    allow_base_url_edit: false,
    models_endpoint: null,
    supports_structured_output: false,
  });
}

// `?onboarding` previews first run: nothing downloaded, onboarding not done.
if (new URLSearchParams(location.search).has("onboarding")) {
  settings.onboarding_completed = false;
  settings.selected_model = "";
  for (const model of models) model.is_downloaded = false;
}

// `?subtitles` previews live subtitles (behind Experimental).
if (new URLSearchParams(location.search).has("subtitles")) {
  settings.experimental_enabled = true;
}
// `?subtitles&noai` also turns AI off in AI & Translate.
if (new URLSearchParams(location.search).has("noai")) {
  settings.post_process_enabled = false;
}
let subtitlesRunning: string | null = null;
let subtitlesTranslate = true;
const SUBTITLE_APPS = [
  { bundle_id: "com.google.Chrome", name: "Google Chrome", playing: true },
  {
    bundle_id: "com.apple.QuickTimePlayerX",
    name: "QuickTime Player",
    playing: false,
  },
  { bundle_id: "us.zoom.xos", name: "zoom.us", playing: false },
];

// The subtitle bar's own page plays a short scripted session.
if (location.pathname.includes("/src/subtitles/")) {
  const script: [number, Json][] = [
    [300, { kind: "context", app_name: "Google Chrome", playing: null }],
    [600, { kind: "tapping", model: "demo" }],
    [
      1200,
      {
        kind: "line",
        index: 1,
        source: "That's exactly what happened to Krafton.",
      },
    ],
    [
      2200,
      {
        kind: "translation",
        index: 1,
        target: "Đó chính là điều đã xảy ra với Krafton.",
      },
    ],
    [
      2600,
      {
        kind: "line",
        index: 2,
        source:
          "During a PUBG tournament that had a seventy-thousand-dollar prize pool,",
      },
    ],
    [
      3600,
      {
        kind: "translation",
        index: 2,
        target: "Trong một giải đấu PUBG có tổng giải thưởng 70.000 đô la,",
      },
    ],
    [4000, { kind: "partial", index: 3, source: "Team Korea accused" }],
    [
      4800,
      {
        kind: "line",
        index: 3,
        source: "Team Korea accused Team Vietnam of cheating.",
      },
    ],
    [
      5800,
      {
        kind: "translation",
        index: 3,
        target: "Đội Hàn Quốc cáo buộc Đội Việt Nam gian lận.",
      },
    ],
    [
      6400,
      {
        kind: "rejoin",
        indexes: [2, 3],
        source:
          "During a PUBG tournament that had a seventy-thousand-dollar prize pool, Team Korea accused Team Vietnam of cheating.",
        target:
          "Trong một giải đấu PUBG có tổng giải thưởng 70.000 đô la, Đội Hàn Quốc đã cáo buộc Đội Việt Nam gian lận.",
      },
    ],
    [
      7000,
      {
        kind: "partial",
        index: 4,
        source: "And this became a massive controversy",
      },
    ],
  ];

  for (const [at, payload] of script) {
    setTimeout(() => emit("live-subtitle", payload), at);
  }
}

/** `change_foo_bar_setting` → `foo_bar`, with the few names that differ. */
const SETTING_ALIASES: Record<string, string> = {
  audio_feedback_volume: "audio_feedback_volume",
  update_checks: "update_checks_enabled",
  autostart: "autostart_enabled",
  post_process_enabled: "post_process_enabled",
  experimental_enabled: "experimental_enabled",
  vad_enabled: "vad_enabled",
};

function applyChange(cmd: string, args: Json) {
  const match = /^change_(.+)_setting$/.exec(cmd);
  if (!match) return false;
  const key = SETTING_ALIASES[match[1]] ?? match[1];
  const value = Object.values(args ?? {})[0];
  settings[key] = value;
  return true;
}

function words(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

// Local time, so the list's "dd/mm HH:MM" matches each title (meeting.rs).
const localSeconds = (
  y: number,
  m: number,
  d: number,
  h: number,
  min: number,
) => Math.floor(new Date(y, m - 1, d, h, min).getTime() / 1000);

const MEETINGS: MeetingEntry[] = [
  {
    // SE-MEET-020: a microphone-only meeting: no app in its row, no speaker
    // labels, a dictation still marked.
    title: "Micro · 11/11 08:45",
    transcript:
      "Sáng nay mình rà lại danh sách việc của tuần.\nBản thiết kế trang giá cần xong trước thứ Năm.\n[đọc chính tả] nhắc anh Minh gửi bảng giá mới",
    meeting: {
      history_id: 42,
      app_name: "",
      started_at: localSeconds(2026, 11, 11, 8, 45),
      duration_ms: 6 * 60_000,
      kind: "meeting",
      notes:
        "## Tóm tắt ngắn\nRà lại việc trong tuần; trang giá cần xong trước thứ Năm.\n\n## Quyết định\nKhông có\n\n## Đề xuất chưa chốt\nKhông có\n\n## Việc cần làm\n- [ ] gửi bảng giá mới — Anh Minh",
      notes_state: "done",
      notes_engine: "apple",
    },
  },
  {
    title: "zoom.us · 31/10 09:30",
    transcript:
      "[Người khác] Chào mọi người, hôm nay mình họp nhanh về kế hoạch ra mắt ứng dụng trong tháng mười một.\n[Tôi] Bên thiết kế đã xong màn hình đăng ký, còn trang thanh toán cần thêm một tuần.\n[Người khác] Chúng ta thống nhất ngày ra mắt là 15 tháng 11. Anh Minh chuẩn bị bài đăng giới thiệu trước ngày 12.\n[Tôi (đọc chính tả)] nhắc chị Lan kiểm tra giá gói năm\n[Người khác] Có đề xuất giảm giá 20 phần trăm cho người dùng đầu tiên, tuần sau bàn tiếp.",
    meeting: {
      history_id: 41,
      app_name: "zoom.us",
      started_at: localSeconds(2026, 10, 31, 9, 30),
      duration_ms: 41 * 60_000,
      kind: "meeting",
      notes:
        "## Tóm tắt ngắn\nNgày ra mắt là 15 tháng 11; trang thanh toán cần thêm một tuần.\n\n## Quyết định\n- Ra mắt ngày 15 tháng 11.\n\n## Đề xuất chưa chốt\n- Giảm giá 20 phần trăm cho người dùng đầu tiên.\n\n## Việc cần làm\n- [ ] chuẩn bị bài đăng giới thiệu — Anh Minh, trước ngày 12\n- [ ] kiểm tra lại giá gói năm — Chị Lan",
      notes_state: "done",
      notes_engine: "apple",
    },
  },
  {
    title: "Microsoft Teams · 30/10 14:00",
    transcript: "[Người khác] alo alo\n[Tôi] ừ nghe không",
    meeting: {
      history_id: 40,
      app_name: "Microsoft Teams",
      started_at: localSeconds(2026, 10, 30, 14, 0),
      duration_ms: 95_000,
      kind: "call",
      notes: "Cuộc gọi không có nội dung đáng kể (4 từ).",
      notes_state: "empty",
      notes_engine: null,
    },
  },
  {
    title: "Google Chrome · 29/10 10:15",
    transcript:
      "[Người khác] Phần hôm nay nói về định luật bảo toàn năng lượng.",
    meeting: {
      history_id: 39,
      app_name: "Google Chrome",
      started_at: localSeconds(2026, 10, 29, 10, 15),
      duration_ms: 52 * 60_000,
      kind: null,
      notes: null,
      notes_state: "no_ai:nothing_available",
      notes_engine: null,
    },
  },
  {
    title: "Slack · 28/10 16:00",
    transcript: "[Tôi] Mình chốt lịch họp tuần sau vào thứ Ba nhé.",
    meeting: {
      history_id: 38,
      app_name: "Slack",
      started_at: localSeconds(2026, 10, 28, 16, 0),
      duration_ms: 12 * 60_000,
      kind: null,
      notes: null,
      notes_state: "failed",
      notes_engine: "apple",
    },
  },
  {
    // A recording brought in from Files ("Meeting notes" on its card): no
    // app, no speaker labels; the notes as Apple Intelligence wrote them.
    title: "bai-giang-thue-vat.m4a",
    transcript:
      "Chào cả lớp, hôm nay chúng ta học về thuế giá trị gia tăng.\nThuế giá trị gia tăng là thuế tính trên phần giá trị tăng thêm của hàng hoá và dịch vụ.\nỞ Việt Nam, mức thuế phổ biến là mười phần trăm.\nMột số mặt hàng thiết yếu như nước sạch chỉ chịu năm phần trăm.\nVí dụ, một cửa hàng mua áo với giá một trăm nghìn và bán ra một trăm năm mươi nghìn.\nPhần giá trị tăng thêm là năm mươi nghìn, nên thuế phải nộp là năm nghìn đồng.\nDoanh nghiệp được khấu trừ thuế đầu vào khi có hoá đơn hợp lệ.\nTuần sau chúng ta sẽ học cách lập tờ khai thuế hằng tháng.\nCác em về nhà đọc chương ba và làm bài tập số hai.",
    meeting: {
      history_id: 37,
      app_name: "bai-giang-thue-vat.m4a",
      started_at: localSeconds(2026, 10, 27, 9, 0),
      duration_ms: 3 * 60_000,
      kind: "lecture",
      notes:
        "## Dàn ý theo chủ đề\n\n## Khái niệm và định nghĩa\n- Thuế giá trị gia tăng: thuế tính trên phần giá trị tăng thêm của hàng hoá và dịch vụ.\n- Mức thuế phổ biến ở Việt Nam: mười phần trăm.\n- Mặt hàng thiết yếu như nước sạch: chịu năm phần trăm.\n\n## Ví dụ được nêu\n- Cửa hàng mua áo giá một trăm nghìn, bán ra một trăm năm mươi nghìn; phần giá trị tăng thêm là năm mươi nghìn, thuế nộp là năm nghìn đồng.\n\n## Câu hỏi ôn tập\n- Làm thế nào để tính thuế giá trị gia tăng?\n- Phần giá trị tăng thêm được tính dựa trên giá mua và giá bán; thuế nộp bằng phần giá trị tăng thêm nhân với mức thuế.",
      notes_state: "done",
      notes_engine: "apple",
    },
  },
];

// As meeting_live.rs: the live panel at `?level=`, with AI off under `?noai`.
function mockLive() {
  const params = new URLSearchParams(location.search);
  const level = Number(params.get("level") ?? "2");
  const lines = [
    [
      900,
      false,
      "Chào mọi người, hôm nay mình họp nhanh về kế hoạch ra mắt ứng dụng trong tháng mười một.",
    ],
    [6800, false, "Bên thiết kế đã xong màn hình đăng ký."],
    [9700, false, "Còn trang thanh toán thì cần thêm một tuần nữa."],
    [
      12700,
      true,
      "Vậy mình thống nhất ngày ra mắt là mười lăm tháng mười một nhé.",
    ],
    [16300, false, "Anh Minh sẽ chuẩn bị bài đăng giới thiệu trước ngày 12."],
    [
      25600,
      false,
      "Có đề xuất giảm giá hai mươi phần trăm cho người dùng đầu tiên.",
    ],
    [29800, true, "Nhưng mình chưa chốt việc này, tuần sau bàn tiếp."],
  ].map(([at_ms, me, text]) => ({ at_ms, me, text }));
  // `?mic`: a microphone-only meeting (SE-MEET-020), every line the
  // microphone's, shown with no labels.
  const microphoneOnly = params.has("mic");
  if (microphoneOnly) lines.forEach((line) => (line.me = true));
  // With no AI there is no summary and there are no suggestions.
  const ai = !params.has("noai");
  return {
    level,
    panel_open: params.has("panel"),
    lines,
    summary:
      ai && level >= 4
        ? "- Ra mắt 15/11.\n- Thiết kế xong màn đăng ký; thanh toán cần thêm một tuần.\n- Giảm giá 20% chưa chốt."
        : null,
    suggestions:
      ai && level >= 5
        ? [
            {
              kind: "question",
              text: "Ai chịu trách nhiệm trang thanh toán?",
              at_ms: 10000,
            },
            {
              kind: "unsettled",
              text: "Giảm giá 20% cho người dùng đầu tiên: tuần sau bàn tiếp.",
              at_ms: 30000,
            },
          ]
        : [],
    ai_missing: ai ? null : "ai_off",
    microphone_only: microphoneOnly,
  };
}

// As meeting.rs `meeting_sources`: `?sources=none|one|several` (several by
// default) is what is running; Automatic is the first call app, else the
// microphone only (null).
function mockMeetingSources() {
  const app = (bundle_id: string, name: string, playing: boolean) => ({
    bundle_id,
    name,
    playing,
  });
  const which =
    new URLSearchParams(location.search).get("sources") ?? "several";
  const apps =
    which === "none"
      ? []
      : which === "one"
        ? [app("us.zoom.xos", "zoom.us", true)]
        : [
            app("us.zoom.xos", "zoom.us", false),
            app("com.microsoft.teams2", "Microsoft Teams", false),
            app("com.google.Chrome", "Google Chrome", true),
          ];
  return { automatic: apps[0] ?? null, apps };
}

// As meeting_ask.rs, after a moment: an answer with the lines it used;
// "ngân sách" is not in the meeting, "tắt" is AI switched off, "dòng" an
// answer that cites no line.
async function mockAsk(question: string) {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (question.includes("tắt")) throw "no_ai:ai_off";
  if (question.includes("ngân sách")) {
    return { text: "", lines: [], found: false };
  }
  if (question.includes("dòng")) {
    return {
      text: "Tuần sau bàn tiếp đề xuất giảm giá.",
      lines: [],
      found: true,
    };
  }
  return {
    text: "Anh Minh chuẩn bị bài đăng giới thiệu trước ngày 12.",
    lines: [3],
    found: true,
  };
}

function handle(cmd: string, args: Json): unknown {
  if (applyChange(cmd, args)) return null;
  switch (cmd) {
    case "get_app_settings":
      return settings;
    case "get_default_settings":
      return settingsFixture;
    case "get_available_models":
      return models;
    case "get_current_model":
      return settings.selected_model;
    case "get_model_info":
      return models.find((m) => m.id === args.modelId) ?? null;
    case "get_transcription_model_status":
    case "is_model_loading":
      return cmd === "is_model_loading" ? false : settings.selected_model;
    case "get_model_load_status":
      return { is_loaded: true, current_model: settings.selected_model };
    case "transcribe_media":
      return mockTranscribeMedia(
        args.source as { kind: string; value: string },
      );
    case "enhance_history_entry":
      return mockEnhance(
        args.id as number,
        args.enhancement as { kind: string; value: string },
      );
    case "cancel_file_job":
      fileCancelled = true;
      return null;
    case "write_text_file":
      return null;
    // `?meeting=asking|recording|transcribing|notes|error` previews the meeting bar
    // (src/meeting/index.html).
    case "meeting_state": {
      const phase =
        new URLSearchParams(location.search).get("meeting") ?? "recording";
      return phase === "error"
        ? {
            phase: "idle",
            started_at: null,
            app_name: null,
            error: "no-app: com.hnc.Discord is not running",
            history_id: null,
          }
        : {
            phase,
            started_at: Math.floor(Date.now() / 1000) - 754,
            // `&mic`: a microphone-only meeting names no app.
            app_name:
              phase === "asking"
                ? "Microsoft Teams"
                : new URLSearchParams(location.search).has("mic")
                  ? null
                  : "zoom.us",
            error: null,
            history_id: null,
          };
    }
    // `?meeting=recording&level=1-5&panel` previews the live panel.
    case "meeting_live":
      return mockLive();
    // The preview's panel opens and closes as the app's does.
    case "set_meeting_panel": {
      const url = new URL(location.href);
      if (args.open) url.searchParams.set("panel", "");
      else url.searchParams.delete("panel");
      window.history.replaceState(null, "", url);
      void emit("meeting-live", mockLive());
      return null;
    }
    case "set_meeting_live_level":
    case "change_meeting_live_level_setting":
    case "fit_meeting_bar":
      return null;
    case "meeting_catch_up":
      return new Promise((r) => setTimeout(r, 800)).then(
        () =>
          "- Ngày ra mắt chốt 15/11.\n- Anh Minh gửi bài giới thiệu trước ngày 12.\n- Giảm giá 20% chưa chốt, tuần sau bàn tiếp.",
      );
    case "meeting_sources":
      return mockMeetingSources();
    case "start_meeting": {
      // As meeting.rs `start`: Automatic falls back to the microphone only;
      // a named app must be running.
      const source = args.source as { kind: string; value?: string };
      // `?fail=no-app|microphone|no-model|…` makes every start fail with that code.
      const fail = new URLSearchParams(location.search).get("fail");
      if (fail) return Promise.reject(`${fail}: preview`);
      const sources = mockMeetingSources();
      const named = sources.apps.find((a) => a.bundle_id === source.value);
      if (source.kind === "app" && !named) {
        return Promise.reject(`no-app: ${source.value} is not running`);
      }
      // `?meeting=asking`: Automatic records the app the bar asks about
      // (meeting.rs `source_when_asked`).
      const asking =
        new URLSearchParams(location.search).get("meeting") === "asking";
      const recorded =
        source.kind === "app"
          ? named
          : source.kind === "automatic"
            ? asking
              ? { name: "Microsoft Teams" }
              : sources.automatic
            : null;
      emit("meeting-state", {
        phase: "recording",
        started_at: Math.floor(Date.now() / 1000),
        app_name: recorded?.name ?? null,
        error: null,
        history_id: null,
      });
      return null;
    }
    case "stop_meeting":
    case "close_meeting_bar":
    case "answer_meeting_ask":
      return null;
    // Meetings shows without Experimental (SE-MEET-022), with these entries.
    case "list_meetings":
      // `?meetings=none` previews the page before the first meeting;
      // `?meetings=fail` a list that cannot be read.
      if (new URLSearchParams(location.search).get("meetings") === "none") {
        return [];
      }
      if (new URLSearchParams(location.search).get("meetings") === "fail") {
        return Promise.reject("database: preview");
      }
      // A fresh copy each time, as the backend sends.
      return structuredClone(MEETINGS);
    case "meeting_ai_missing":
      // `?subtitles&noai` shows the Q&A with AI off.
      return new URLSearchParams(location.search).has("noai") ? "ai_off" : null;
    case "ask_meeting":
      return mockAsk(String(args.question).toLowerCase());
    case "note_file_as_meeting": {
      // As meeting.rs `note_file`: listed now, the notes written later (the
      // notes Apple Intelligence wrote for FILE_TEXT on 01/11, guessed as a
      // lecture).
      // `?notefail` shows the card when adding fails.
      if (new URLSearchParams(location.search).has("notefail")) {
        return Promise.reject("missing: no such entry");
      }
      if (MEETINGS.some((m) => m.meeting.history_id === args.historyId)) {
        return Promise.reject("exists: already a meeting");
      }
      const entry = history.find((e) => e.id === args.historyId);
      if (!entry) return Promise.reject("missing: no such entry");
      const added: MeetingEntry = {
        title: entry.title,
        transcript: entry.transcription_text,
        meeting: {
          history_id: entry.id,
          app_name: entry.title,
          started_at: entry.timestamp,
          duration_ms: 4 * 60_000,
          kind: null,
          notes: null,
          notes_state: "writing",
          notes_engine: null,
        },
      };
      MEETINGS.unshift(added);
      emit("meeting-notes-updated", entry.id);
      setTimeout(() => {
        added.meeting.kind = "lecture";
        added.meeting.notes =
          "## Dàn ý theo chủ đề\n\n## Khái niệm và định nghĩa\n- kế hoạch video\n\n## Ví dụ được nêu\n- quay thử một đoạn ngắn để kiểm tra âm thanh và ánh sáng\n- nếu âm thanh bị rè, cả video sẽ mất đi nhiều giá trị\n- dùng micro cài áo và ngồi trong phòng có nhiều rèm để giảm tiếng vang\n- quay thử một đoạn ngắn trước khi phát video\n\n## Câu hỏi ôn tập\n- Nếu âm thanh bị rè, điều gì sẽ xảy ra với video?\n- Vì sao cần quay thử một đoạn ngắn trước khi phát video?";
        added.meeting.notes_state = "done";
        added.meeting.notes_engine = "apple";
        emit("meeting-notes-updated", entry.id);
      }, 4000 * SLOW);
      return null;
    }
    case "rewrite_meeting_notes": {
      const found = MEETINGS.find(
        (m) => m.meeting.history_id === args.historyId,
      );
      if (found) {
        // As meeting.rs: "writing" with the old notes kept, then the new ones.
        const done = found.meeting.notes_state;
        found.meeting.notes_state = "writing";
        emit("meeting-notes-updated", found.meeting.history_id);
        setTimeout(() => {
          found.meeting.kind = args.kind as string;
          found.meeting.notes_state = done;
          emit("meeting-notes-updated", found.meeting.history_id);
        }, 1500);
      }
      return null;
    }
    case "live_subtitles_supported":
      return true;
    case "live_subtitle_apps":
      return SUBTITLE_APPS;
    case "live_subtitles_state":
      return {
        running: subtitlesRunning !== null,
        bundle_id: subtitlesRunning,
        error: null,
        translate: subtitlesTranslate,
      };
    case "start_live_subtitles":
      subtitlesRunning = args.bundleId as string;
      settings.live_subtitle_app = args.bundleId;
      settings.live_subtitle_source = args.source;
      settings.live_subtitle_target = args.target;
      emit("live-subtitles-state", {
        running: true,
        bundle_id: subtitlesRunning,
        error: null,
        translate: subtitlesTranslate,
      });
      return null;
    case "set_live_subtitles_translate":
      subtitlesTranslate = args.on as boolean;
      emit("live-subtitles-state", {
        running: subtitlesRunning !== null,
        bundle_id: subtitlesRunning,
        error: null,
        translate: subtitlesTranslate,
      });
      return null;
    case "live_subtitles_play_pause":
      return true;
    case "show_live_subtitles_panel":
      return null;
    case "ai_models_supported":
      return true;
    case "list_ai_models":
      return structuredClone(aiModels);
    case "mac_memory_gb":
      return 16;
    case "has_local_ai_model":
      return aiModels.some((model) => model.is_active);
    case "set_active_ai_model":
      aiModels.forEach((model) => {
        model.is_active = model.id === args.id && Boolean(model.is_downloaded);
      });
      emit("ai-models-updated", null);
      return null;
    case "download_ai_model":
    case "delete_ai_model":
    case "cancel_ai_model_download":
      return null;
    case "change_live_subtitle_translator_setting":
      settings.live_subtitle_translator = args.value;
      return null;
    case "stop_live_subtitles":
      subtitlesRunning = null;
      emit("live-subtitles-state", {
        running: false,
        bundle_id: null,
        error: null,
        translate: subtitlesTranslate,
      });
      return null;
    case "ytdlp_available":
      // The preview plays a Mac without yt-dlp, to show the guide.
      return false;
    case "plugin:dialog|open":
      return (args.options as { multiple?: boolean } | undefined)?.multiple
        ? [
            "/Users/you/Movies/phong-van-khach-hang.mov",
            "/Users/you/Music/podcast-tap-12.mp3",
          ]
        : "/Users/you/Movies/phong-van-khach-hang.mov";
    case "plugin:dialog|save":
      return "/Users/you/Documents/phong-van-khach-hang.txt";
    case "get_history_entries":
      return { entries: history, has_more: false };
    case "search_history_entries": {
      const q = String(args.query ?? "").toLowerCase();
      return history.filter((e) =>
        `${e.transcription_text} ${e.post_processed_text ?? ""}`
          .toLowerCase()
          .includes(q),
      );
    }
    case "get_history_stats": {
      const total = history.reduce(
        (n, e) => n + words(e.post_processed_text ?? e.transcription_text),
        0,
      );
      const saved = (n: number) => Math.round((n / 40 - n / 150) * 10) / 10;
      const dayOf = (ts: number) => new Date(ts * 1000).toDateString();
      const days = Array.from({ length: 14 }, (_, i) => {
        const day = new Date();
        day.setDate(day.getDate() - (13 - i));
        const on = history.filter(
          (e) => dayOf(e.timestamp) === day.toDateString(),
        );
        const n = on.reduce(
          (sum, e) =>
            sum + words(e.post_processed_text ?? e.transcription_text),
          0,
        );
        const date = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
        return { date, entries: on.length, words: n, minutes_saved: saved(n) };
      });
      return {
        entries: history.length,
        words: total,
        minutes_saved: saved(total),
        days,
      };
    }
    case "get_available_microphones":
      return [
        { index: "default", name: "Default", is_default: true },
        { index: "1", name: "MacBook Pro Microphone", is_default: false },
        { index: "2", name: "AirPods Pro", is_default: false },
      ];
    case "get_available_output_devices":
      return [
        { index: "default", name: "Default", is_default: true },
        { index: "1", name: "MacBook Pro Speakers", is_default: false },
      ];
    case "set_selected_microphone":
      settings.selected_microphone = args.deviceName;
      return null;
    case "set_active_model":
      settings.selected_model = args.modelId;
      return null;
    case "get_selected_microphone":
    case "get_selected_output_device":
      return "Default";
    case "toggle_dictation":
      // The Speak page's microphone: start, then stop and "transcribe".
      if (!dictating) {
        dictating = true;
        void emit("dictation-state", "recording");
      } else {
        dictating = false;
        void emit("dictation-state", "transcribing");
        setTimeout(() => {
          const entry = {
            ...history[0],
            id: Date.now(),
            timestamp: Math.floor(Date.now() / 1000),
            transcription_text: "thử nói một câu ngắn từ nút micro",
            post_processed_text: "Thử nói một câu ngắn từ nút micro.",
          };
          void emit("history-update-payload", { action: "added", entry });
          void emit("dictation-state", "idle");
        }, 900);
      }
      return null;
    case "check_custom_sounds":
      return { start: false, stop: false };
    case "get_microphone_channels":
      return [];
    case "get_available_typing_tools":
      return ["auto"];
    case "get_available_accelerators":
      return { transcribe: ["auto"], ort: ["auto"], gpu_devices: [] };
    case "get_keyboard_implementation":
      return settings.keyboard_implementation ?? "tauri";
    case "check_apple_intelligence_available":
      return true;
    case "is_portable":
    case "is_update_checks_locked":
    case "is_recording":
    case "is_laptop":
      return cmd === "is_update_checks_locked";
    case "get_secure_input_status":
      return { active: false };
    case "get_app_dir_path":
      return "/Users/you/Library/Application Support/com.wblekhoa.speakease";
    case "get_log_dir_path":
      return "/Users/you/Library/Logs/com.wblekhoa.speakease";
    case "set_post_process_selected_prompt":
      settings.post_process_selected_prompt_id = args.id;
      return null;
    case "set_post_process_provider":
      settings.post_process_provider_id = args.providerId;
      return null;
    case "fetch_post_process_models":
      return [];
    case "plugin:app|version":
      return "0.1.0";
    case "plugin:app|name":
      return "SpeakEase";
    case "plugin:autostart|is_enabled":
      return false;
    case "plugin:macos-permissions|check_accessibility_permission":
    case "plugin:macos-permissions|check_microphone_permission":
      return true;
    default:
      if (!cmd.startsWith("plugin:event|")) {
        console.debug("[mockTauri] unhandled", cmd, args);
      }
      return null;
  }
}

if (!hasBackend) {
  // Marks the page as the preview, so code that asks "is this the Mac
  // app?" by looking for the Tauri internals is not fooled by the mock.
  (window as unknown as Json).__SPEAKEASE_PREVIEW__ = true;
  (window as unknown as Json).__TAURI_OS_PLUGIN_INTERNALS__ = {
    platform: "macos",
    os_type: "macos",
    family: "unix",
    version: "26.0",
    arch: "aarch64",
    eol: "\n",
    exe_extension: "",
  };
  mockWindows("main");
  mockIPC((cmd, args) => handle(cmd, (args ?? {}) as Json), {
    shouldMockEvents: true,
  });
  // A debug hook: `__mockEmit("model-state-changed", {...})` from the console.
  (window as unknown as Json).__mockEmit = emit;
}
