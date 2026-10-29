---
id: speakease-spec-2026-10-29-video-campaign-scripts
type: spec
product: speakease
title: "SpeakEase — Video campaign scripts (videos 1-8 and G)"
status: draft
updated: 2026-10-29
summary: "Short scripts for the approved SpeakEase video campaign: per video the timed beats, the AI narration, the line a second AI voice speaks into the app, the burned-in text, the post caption and what to check while recording."
tags: [area/video, area/publish, area/voice, surface/macos]
relations:
  derivedFrom: [speakease-spec-2026-10-29-video-campaign, speakease-decisions]
  changes: []
---

# SpeakEase — Kịch bản chiến dịch video (nháp)

Kế hoạch đã duyệt: `2026-10-29-video-campaign.md`. Kịch bản viết bằng tiếng Việt vì người đọc là owner và người xem.

## Quy ước chung

- **Ba lớp tiếng**: *Lời dẫn* = giọng AI thứ nhất, chỉ dẫn chuyện, không bao giờ nói vào app. *Giọng nói vào app* =
  giọng AI thứ hai, khác hẳn giọng dẫn, đọc sẵn từng câu rồi phát vào micro mà SpeakEase đang nghe; owner không phải
  thu âm. *Chữ trên màn hình* = phụ đề in cứng (đa số người xem tắt tiếng).
- **Phát giọng vào app**: chọn một trong hai cách, thử trước khi quay. (a) Loa phát gần micro của Mac, phòng yên
  tĩnh: không cài thêm gì, nhưng tiếng có thể kém đi. (b) Một thiết bị âm thanh ảo (ví dụ BlackHole) chọn làm micro
  trong SpeakEase: sạch nhất, nhưng là phần mềm mới phải cài, cần owner duyệt.
- **Nói rõ là giọng AI**: giọng AI đọc rõ hơn người thật nên kết quả có thể đẹp hơn khi dùng hằng ngày; mỗi video có
  nhãn nhỏ "Giọng đọc AI" ở góc trong lúc giọng thứ hai đang nói.
- **Quay app thật**: bản 0.1.2 đã cài, giao diện tiếng Anh, quay màn hình Mac thật. Không dùng dữ liệu giả của bản
  xem trước (`mockTauri`) như bài website, vì chữ trên màn hình phải là kết quả thật. Bộ công cụ quay đã dùng
  cho bài website vẫn dùng được cho khung máy, phóng to và con trỏ.
- **Số liệu thật**: mọi con số (giây, phút, tỉ lệ) lấy từ lần quay. Chỗ ghi `[đo khi quay]` điền số thật; nếu số
  khác câu mở đầu thì sửa câu mở đầu, không sửa số.
- **Chữ app ra có thể khác câu mẫu dưới đây.** Giữ đúng chữ app ra. Nếu sai nhiều, nói lại cả câu, không cắt ghép.
- **Mở đầu** (0–2 s): câu mở đầu to giữa màn hình + nhãn nhỏ "Cho Mac chip M".
- **Kết** (3 s, chung mọi video): logo SpeakEase, câu chốt *"Việc gì từ giọng nói ra chữ — SpeakEase lo. Miễn phí,
  ngay trên Mac."* (chờ owner chốt câu), đường dẫn trang tải (chờ publishing làm trang).
- **Dòng nhỏ AI**: video có AI sửa câu hoặc dịch thêm dòng "AI sửa câu / dịch: cần Apple Intelligence hoặc khoá API
  của bạn".
- **Cảnh**: chỉ việc cá nhân (nhắn tin, ghi chú, học, du lịch, gia đình). App khác trên màn hình: Notes, Messages
  hoặc một cửa sổ chat trung tính không logo hãng.
- Khung: ngang 16:9 làm trước cho cả 1–8 và G; bản dọc 9:16 cho TikTok, Reels cắt lại từ bản ngang sau.

## Video 1 — 3 lượt chat với AI: gõ Telex hay nói? (tuần 1, ~47 s)

| Thời điểm | Hình | Lời dẫn (AI) | Chữ trên màn hình |
| --- | --- | --- | --- |
| 0–2 s | Câu mở đầu | — | "3 lượt chat với AI: gõ Telex hay nói?" · Cho Mac chip M |
| 2–5 s | Chia đôi: hai cửa sổ chat AI giống nhau, không logo hãng; mỗi bên bộ đếm "0/3" và đồng hồ | "Ba lượt hỏi AI để cải tiến app mình đang chạy thử. Bên trái gõ Telex, bên phải chỉ nói." | Gõ Telex · Nói |
| 5–12 s | Cận cảnh ô nhập bên phải: bấm vào ô, con trỏ nhấp nháy; giữ ⌥ Space, thanh ghi âm hiện trong lúc nói; thả ra, cả câu hiện thẳng trong ô, con trỏ ở cuối; Enter gửi | "Bấm vào ô chat, giữ phím, nói. Thả ra là chữ nằm ngay trong ô." | Chữ vào đúng ô đang có con trỏ |
| 12–16 s | Thu về chia đôi. Phải: lượt 1 đã gửi, AI trả lời. Trái: vẫn gõ dòng đầu | — | Bộ đếm 1/3 bên phải |
| 16–34 s | Lượt 2 và 3 nối tiếp ở bên phải; trái mãi mới gửi xong lượt 1 | "Nói xong là hỏi tiếp, không phải dừng lại gõ." | Bộ đếm 3/3 bên phải |
| 34–42 s | Dừng hai bên, phóng to số lượt và tổng thời gian nhập | "Gõ xong một lượt, nói đã xong ba." (đổi theo kết quả thật) | Gõ: [x] lượt, [đo khi quay] s nhập · Nói: 3 lượt, [đo khi quay] s nhập |
| 42–47 s | Kết | "Giữ phím, nói, thả ra. Chữ vào đúng chỗ con trỏ." | Câu chốt + link |

- **Giọng nói vào app**, lượt 1: "App ghi chi tiêu của mình đang có bản chạy thử, khoảng ba trăm người dùng. Nhiều người phản
  hồi là bước chụp hoá đơn hay đọc sai tổng tiền. Gợi ý giúp mình ba cách sửa nhanh trong tuần này."
- **Giọng nói vào app**, lượt 2: "Cách cho sửa tổng tiền ngay sau khi chụp nghe ổn đó. Viết giúp mình mô tả tính năng này cho bản
  cập nhật tới, ngắn gọn, có tiêu chí hoàn thành."
- **Giọng nói vào app**, lượt 3: "Ok. Giờ viết giúp mình ghi chú phát hành cho bản này, giọng thân thiện, dưới năm mươi chữ."
- **Mạch ba lượt**: phản hồi của người dùng → mô tả tính năng → ghi chú phát hành, như một vòng cải tiến app đang
  chạy, không phải làm từ đầu. Lượt 2 nhắc lại đúng cách AI đã gợi ý ở lượt 1.
- **Cảnh con trỏ**: không cắt giữa lúc thả phím và lúc chữ hiện, để người xem thấy chữ là thật, không dựng.
- **Luật đồng hồ**: chỉ chạy khi đang nhập, dừng trong lúc AI trả lời; hai bên dùng cùng một AI, nên chỉ so tốc độ
  nhập. Bên gõ gõ đúng ba câu như bên nói.
- **Câu trả lời của AI**: câu thật, thu nhỏ và mờ hơn để mắt người xem ở trên câu hỏi. Lượt 2 và 3 nối tiếp câu
  trả lời trước, nên lúc quay sửa lời cho khớp với câu AI thật trả lời.
- **Thử trước khi quay**: nói thử ba lượt một lần với mô hình sẽ dùng; nếu chữ "app" hay "hoá đơn" bị nghe sai, thêm
  vào Từ riêng.
- **Cài đặt khi quay**: AI sửa câu tắt (video này chỉ khoe nói thay gõ; phần sửa câu để video 2).
- **Caption**: "Hỏi AI ba lượt liền để cải tiến app mình đang chạy thử: gõ Telex hay nói? Mình bấm giờ thử. SpeakEase:
  nói tiếng Việt ra chữ, miễn phí, nhận dạng ngay trên Mac."

## Video 2 — Đọc chính tả của Mac so với SpeakEase (tuần 1, ~40 s)

| Thời điểm | Hình | Lời dẫn (AI) | Chữ trên màn hình |
| --- | --- | --- | --- |
| 0–2 s | Câu mở đầu | — | "Mac có sẵn đọc chính tả. Nhưng tiếng Việt ra thế này…" · Cho Mac chip M |
| 2–12 s | Đọc chính tả của Mac (phím tắt đọc chính tả của máy), giọng AI thứ hai nói câu dưới, chữ hiện ra | "Đọc chính tả có sẵn nghe được tiếng Việt, nhưng chữ ra một mạch, không dấu câu." | — |
| 12–24 s | SpeakEase, AI sửa câu bật, cùng câu nói | "SpeakEase thêm dấu câu, viết hoa, đổi số thành chữ số, bỏ ờ, ừm." | Dòng nhỏ AI |
| 24–34 s | Đặt hai kết quả cạnh nhau, tô những chỗ khác | — | Không dấu câu · Có dấu câu |
| 34–40 s | Kết | — | Câu chốt + link |

- **Giọng nói vào app** (cố ý có từ đệm): "Ờ thì mai họp nhóm lúc ba giờ chiều ở thư viện, ừm, nhớ mang theo laptop với bản in
  bài tập nhé."
- **Kiểm khi quay**: lời dẫn ở 2–12 s dựa trên danh sách của Apple (tiếng Việt không có tự thêm dấu câu, đọc ngày
  28/10). Nếu khi quay Mac lại tự thêm dấu câu, đổi lời dẫn theo kết quả thật.
- **Caption**: "Đọc chính tả của Mac có sẵn, nhưng tiếng Việt chưa có dấu câu. SpeakEase sửa câu giúp bạn."

## Video 3 — Nói prompt tiếng Việt cho AI chat (tuần 2, ~35 s; đăng cả group AI)

| Thời điểm | Hình | Lời dẫn (AI) | Chữ trên màn hình |
| --- | --- | --- | --- |
| 0–2 s | Câu mở đầu | — | "Prompt dài, không gõ chữ nào" · Cho Mac chip M |
| 2–6 s | Ô chat AI trống, con trỏ nhấp nháy | "Prompt càng chi tiết, AI trả lời càng sát ý. Nhưng gõ dài bằng Telex thì ngại." | — |
| 6–26 s | Giữ ⌥ Space, giọng AI thứ hai nói, thả ra, cả đoạn vào ô chat | — | Phụ đề lời nói |
| 26–30 s | Bấm gửi (dừng ở lúc gửi) | "Giữ phím, nói, gửi." | — |
| 30–35 s | Kết | — | Câu chốt + link |

- **Giọng nói vào app**: "Mình đang làm một app nhỏ giúp sinh viên ghi lại bài giảng bằng giọng nói. Người dùng chính là sinh
  viên năm nhất, hay học trên laptop ở thư viện. Viết giúp mình ba câu chuyện người dùng cho tính năng ghi âm, kèm
  tiêu chí hoàn thành, và chỉ ra rủi ro lớn nhất cần kiểm tra trước khi làm."
- **Cài đặt khi quay**: AI sửa câu bật (mẫu Sửa câu tiếng Việt) để prompt có dấu câu.
- **Lưu ý**: dừng ở lúc bấm gửi, không quay câu trả lời của AI (đó là sản phẩm khác, không phải SpeakEase).
- **Caption**: "Viết prompt tiếng Việt dài cho ChatGPT, Claude hay Gemini mà không gõ: giữ phím, nói, gửi."

## Video 4 — Nói tiếng Việt, gửi đi tiếng Anh (tuần 2, ~35 s)

| Thời điểm | Hình | Lời dẫn (AI) | Chữ trên màn hình |
| --- | --- | --- | --- |
| 0–2 s | Câu mở đầu | — | "Nói tiếng Việt, gửi đi tiếng Anh" · Cho Mac chip M |
| 2–14 s | Messages, giữ ⌃ ⌥ Space, giọng AI thứ hai nói tiếng Việt, bản tiếng Anh hiện ra | "Giữ phím dịch, nói tiếng Việt. Chữ dán ra là tiếng Anh." | Dòng nhỏ AI |
| 14–20 s | Phóng to bản tiếng Anh | "Đọc lại bản dịch, học luôn cách người ta nói." | — |
| 20–30 s | Menu bar: chọn nghe tiếng Anh, giọng AI thứ hai nói một câu tiếng Anh, xem chữ ra | "Muốn luyện nói? Chọn nghe tiếng Anh, nói thử, xem máy nghe ra gì." | Tự kiểm, không chấm điểm |
| 30–35 s | Kết | — | Câu chốt + link |

- **Giọng nói vào app** (tiếng Việt): "Chào cậu, cảm ơn vì đã gửi tài liệu hôm qua. Mình đọc xong rồi và có vài câu hỏi, cuối
  tuần này cậu rảnh gọi video không?"
- **Giọng nói vào app** (tiếng Anh, đoạn 20–30 s): "I'd love to join the study group next weekend."
- **Lưu ý**: SpeakEase không chấm phát âm; nhãn "Tự kiểm, không chấm điểm" để không hứa quá.
- **Caption**: "Nghĩ bằng tiếng Việt, cần gửi tiếng Anh? Giữ phím dịch và nói."

## Video 5 — Tay mỏi? Để giọng nói gõ thay (tuần 3, ~30 s)

| Thời điểm | Hình | Lời dẫn (AI) | Chữ trên màn hình |
| --- | --- | --- | --- |
| 0–2 s | Câu mở đầu | — | "Tay mỏi? Để giọng nói gõ thay." · Cho Mac chip M |
| 2–6 s | Hai tay đặt nghỉ cạnh bàn phím | "Không cần nhớ Telex, không cần gõ lâu." | — |
| 6–22 s | Bấm ⌥ Space một lần, giọng AI thứ hai nói thong thả, bấm lần nữa, ghi chú hiện trong Notes | "Bấm một lần, nói thoải mái, bấm lần nữa là xong." | Bấm một lần · Nói · Bấm lần nữa |
| 22–26 s | Trang Nói: nút micro lớn | "Hoặc bấm nút micro ngay trong app." | — |
| 26–30 s | Kết | — | Câu chốt + link |

- **Giọng nói vào app** (giọng chậm, lớn tuổi hơn, như ghi chú gia đình): "Chủ nhật này cả nhà về ăn cơm lúc mười một giờ trưa. Nhớ mua thêm
  trái cây, và gọi cho bà ngoại hỏi xem bà muốn ăn món gì."
- **Kiểm khi quay**: chế độ bấm một lần (không cần giữ) hoạt động với phím mặc định (SE-REC-002).
- **Lưu ý**: chỉ nói về tiện và nhẹ tay; không nói chữa đau hay hỗ trợ bệnh.
- **Caption**: "Ngại gõ phím lâu? Bấm một lần, nói, chữ tự hiện ra. Hợp cả ông bà, bố mẹ dùng Mac."

## Video 6 — Video 10 phút, ra chữ trong 11 giây (tuần 3, ~35 s)

| Thời điểm | Hình | Lời dẫn (AI) | Chữ trên màn hình |
| --- | --- | --- | --- |
| 0–2 s | Câu mở đầu | — | "Video 10 phút, ra chữ trong [đo khi quay] giây" · Cho Mac chip M |
| 2–8 s | Kéo một file video vào cửa sổ Files & links, đồng hồ chạy | "Kéo video vào. App chỉ đọc phần tiếng." | — |
| 8–20 s | Chữ hiện ra, dừng đồng hồ | "[đo khi quay] giây cho 10 phút video." | [x] s |
| 20–30 s | Bấm Translate (hoặc Rewrite), lưu .txt | "Sau đó dịch, viết gọn lại, hoặc lưu thành file chữ." | Dòng nhỏ AI |
| 30–35 s | Kết | — | Câu chốt + link |

- **File dùng**: video do chính owner quay (bài nói, vlog, buổi học của mình) để không vướng bản quyền. Không dùng
  video YouTube của người khác.
- **Kiểm khi quay**: README ghi "khoảng 11 giây" cho 10 phút; nếu số đo khác thì sửa câu mở đầu theo số thật.
- **Caption**: "Có video bài giảng hay buổi nói chuyện dài? Kéo vào SpeakEase, lấy chữ trong vài giây."

## Video 7 — Tắt wifi. Vẫn nói được. (tuần 4, ~25 s)

| Thời điểm | Hình | Lời dẫn (AI) | Chữ trên màn hình |
| --- | --- | --- | --- |
| 0–2 s | Câu mở đầu | — | "Tắt wifi. Vẫn nói được." · Cho Mac chip M |
| 2–6 s | Phóng vào menu bar, tắt Wi-Fi | — | Wi-Fi: Off |
| 6–16 s | Giữ ⌥ Space, giọng AI thứ hai nói, chữ hiện trong Notes | "Giọng bạn được nhận dạng ngay trên máy. Không gửi đi đâu, không cần tài khoản." | — |
| 16–20 s | Giữ Wi-Fi tắt trong khung | — | Không mạng · Không tài khoản · Miễn phí |
| 20–25 s | Kết | — | Câu chốt + link |

- **Giọng nói vào app**: "Đang ngồi quán cà phê không có wifi mà vẫn ghi chú được, tiện ghê."
- **Cài đặt khi quay**: AI sửa câu dùng Apple Intelligence (chạy trên máy) hoặc tắt; không dùng khoá API vì mất mạng
  thì không chạy.
- **Caption**: "Không wifi vẫn nói ra chữ: SpeakEase nhận dạng giọng nói ngay trên Mac, giọng không rời máy."

## Video 8 — Bốn tuần nói thay gõ (tuần 4, ~30 s)

| Thời điểm | Hình | Lời dẫn (AI) | Chữ trên màn hình |
| --- | --- | --- | --- |
| 0–2 s | Câu mở đầu | — | "Bốn tuần nói thay gõ: tiết kiệm bao nhiêu phút?" · Cho Mac chip M |
| 2–10 s | Trang History, ba ô thống kê, phóng vào số phút tiết kiệm | "Đây là số phút mình không phải gõ trong bốn tuần qua." | [số thật] phút |
| 10–20 s | Mở một lần đọc: bản gốc dưới bản đã sửa; gõ tìm một chữ | "Lần nào cũng lưu lại, tìm được, nghe lại được. Tất cả nằm trên máy." | — |
| 20–25 s | Lướt nhanh các tính năng đã giới thiệu | "Nói thay gõ, sửa câu, dịch, lấy chữ từ video." | — |
| 25–30 s | Kết | — | Câu chốt + link |

- **Dữ liệu**: History thật của owner sau 4 tuần. Trước khi quay, chọn các lần đọc được phép lộ và che phần còn lại;
  lịch sử có thể chứa tin riêng.
- **Caption**: "Bốn tuần dùng SpeakEase: mình đã bớt được [số thật] phút gõ phím."

## Video G — Giới thiệu SpeakEase cho group AI (tuần 1, 60–90 s, 1:1 hoặc 16:9)

| Thời điểm | Hình | Lời dẫn (AI) |
| --- | --- | --- |
| 0–5 s | Logo + "Nói tiếng Việt ra chữ, ngay trên Mac" | "Mình làm một app nhỏ cho Mac: nói tiếng Việt, chữ hiện ra ở bất kỳ app nào." |
| 5–20 s | Đoạn cắt từ video 1 | "Giữ phím, nói, thả ra. Chữ vào đúng chỗ con trỏ." |
| 20–35 s | Đoạn cắt từ video 2 | "AI sửa câu: thêm dấu câu, viết hoa, bỏ ờ, ừm. Chạy bằng Apple Intelligence ngay trên máy, hoặc khoá API của bạn." |
| 35–50 s | Đoạn cắt từ video 3 | "Viết prompt dài cho AI chat mà không gõ." |
| 50–62 s | Đoạn cắt từ video 6 | "Kéo video vào, lấy chữ trong vài giây, rồi dịch hoặc viết lại." |
| 62–75 s | Bảng nhỏ: mô hình nghe tiếng Việt tốt nhất 6,3 % lỗi từ (đo trên 60 câu FLEURS) | "Nhận dạng chạy trên máy, không gửi giọng đi đâu. Miễn phí, mã nguồn công khai, dùng cá nhân." |
| 75–80 s | Kết | Câu chốt + link |

- **Bài đăng kèm** (owner sửa theo giọng mình): "Mình làm SpeakEase, app đọc chính tả cho Mac chip M, làm cho tiếng Việt
  trước tiên. Nhận dạng chạy ngay trên máy, AI sửa câu và dịch bằng Apple Intelligence hoặc khoá API của bạn. Miễn
  phí cho dùng cá nhân. Mọi người dùng thử và góp ý giúp mình nhé: [link trang tải]."
- **Lưu ý**: đọc luật từng group trước khi đăng; group cấm quảng bá thì hỏi admin trước.

## Việc owner cần làm khi quay

1. Phát hành 0.1.2, cài bản đó, chuyển giao diện sang tiếng Anh.
2. Chọn giọng AI thứ hai và cách phát vào app; tạo sẵn file tiếng cho các câu ở mục *Giọng nói vào app*; giữ đúng
   chữ app ra.
3. Chốt câu chốt và hai câu mở đầu đã sửa (video 1, 5).
4. Chuẩn bị file video của chính mình cho video 6.
