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

- **Ba lớp tiếng**: *Lời dẫn* = giọng AI thứ nhất (video 1: Trâm, giọng nữ; owner đổi 29/10, trước đó là giọng nam), chỉ dẫn chuyện, không bao giờ nói vào app. *Giọng nói vào app* =
  giọng AI thứ hai (video 1: Khoav2, giọng nam; owner đổi 29/10, trước đó là giọng nữ), khác hẳn giọng dẫn, đọc sẵn từng câu rồi phát vào micro mà SpeakEase đang nghe; owner không phải
  thu âm. *Chữ trên màn hình* = phụ đề in cứng (đa số người xem tắt tiếng).
- **Phát giọng vào app**: chọn một trong hai cách, thử trước khi quay. (a) Loa phát gần micro của Mac, phòng yên
  tĩnh: không cài thêm gì, nhưng tiếng có thể kém đi. (b) Một thiết bị âm thanh ảo (ví dụ BlackHole) chọn làm micro
  trong SpeakEase: sạch nhất, nhưng là phần mềm mới phải cài, cần owner duyệt.
- **Nói rõ là giọng AI**: giọng AI đọc rõ hơn người thật nên kết quả có thể đẹp hơn khi dùng hằng ngày; mỗi video có
  nhãn nhỏ "Giọng đọc AI" ở góc trong lúc giọng thứ hai đang nói (video 1 không có nhãn: owner chốt 31/10).
- **Quay app thật**: video 1 quay trên bản 0.1.1 đang cài (owner chốt 29/10), các video sau dùng bản mới nhất; giao diện tiếng Anh, quay màn hình Mac thật. Không dùng dữ liệu giả của bản
  xem trước (`mockTauri`) như bài website, vì chữ trên màn hình phải là kết quả thật. Bộ công cụ quay đã dùng
  cho bài website vẫn dùng được cho khung máy, phóng to và con trỏ.
- **Số liệu thật**: mọi con số (giây, phút, tỉ lệ) lấy từ lần quay. Chỗ ghi `[đo khi quay]` điền số thật; nếu số
  khác câu mở đầu thì sửa câu mở đầu, không sửa số.
- **Chữ app ra có thể khác câu mẫu dưới đây.** Giữ đúng chữ app ra. Nếu sai nhiều, nói lại cả câu, không cắt ghép.
- **Mở đầu** (0–2 s): câu mở đầu to giữa màn hình + nhãn nhỏ "Cho Mac chip M".
- **Kết** (3 s, chung mọi video): logo SpeakEase, câu chốt *"Gõ ít đi, nói nhiều hơn. SpeakEase, miễn phí cho Mac."*
  (owner chốt 29/10), đường dẫn trang tải (chờ publishing làm trang).
- **Dòng nhỏ AI**: video có AI sửa câu hoặc dịch thêm dòng "AI sửa câu / dịch: cần Apple Intelligence hoặc khoá API
  của bạn".
- **Cảnh**: chỉ việc cá nhân (nhắn tin, ghi chú, học, du lịch, gia đình). App khác trên màn hình: Notes, Messages
  hoặc một cửa sổ chat trung tính không logo hãng.
- Khung: ngang 16:9 làm trước cho cả 1–8 và G; bản dọc 9:16 cho TikTok, Reels cắt lại từ bản ngang sau.

## Video 1 — Ý nghĩ chạy nhanh hơn ngón tay (tuần 1, ~57 s, lời v7, hình hướng A, đang ở dạng wireframe)

Chốt 29/10 (owner): so với gõ phím thông thường; người làm tự kể "mình làm luôn một tính năng"; lời liền mạch, thân
thiện. Giọng dẫn Trâm (ElevenLabs, giọng nữ miền Nam); giọng nói vào app Khoav2. App bật/tắt bằng một phím: bấm để nghe,
bấm lần nữa để dừng. Nguồn kịch bản: `script-v7.script.md` cạnh video (ngoài repo này). Hình hướng A: chữ trên sương hồng
→ logo nở → desktop Mac hình nền dịu, cửa sổ chat dữ liệu thật → cảnh tối cho số liệu → sương hồng để kết.

| Cảnh | Hình | Lời dẫn (Trâm) |
| --- | --- | --- |
| Nêu vấn đề | Chữ từng từ; thẻ ý tưởng bay; thẻ gõ tay chậm | "Bạn có hay chat với AI cả ngày không? Mình thì có, mà ý tưởng cứ chạy vèo vèo trong đầu, còn tay gõ thì lạch cạch mãi chưa xong." |
| Sản phẩm | Khựng, zoom-nhoè; "tính năng nhỏ"; logo nở, nhãn "cho Mac", "chạy ngay trên máy", "Nói là ra chữ." | "Thế nên mình làm luôn một tính năng nhỏ trong SpeakEase, ứng dụng cho Mac chạy ngay trên máy: nói là ra chữ." |
| Bấm để nói | Desktop; phím ⌥ Space bấm một lần, "Đang nghe…" | "Bấm một cái, rồi cứ thế mà nói." |
| Lượt 1 (Khoav2) | Sóng âm theo giọng thật, thanh Recording | (giọng nói vào app) |
| Bấm để dừng | Bấm lần nữa, chữ vào ô chat | "Nói xong thì bấm thêm cái nữa, là chữ nằm ngay trong ô chat, có dấu, có cả chấm phẩy luôn." |
| Hỏi tiếp | AI trả lời thật; lượt 2, 3 tua nhanh ×3 (có nhãn) | "AI trả lời xong thì mình nói tiếp, thêm lượt nữa cũng vẫn nói, chẳng phải gõ chữ nào." |
| Số liệu (nền tối) | Hai thẻ chạy lại 25,2 s: nói 3/3, gõ tay 64% câu đầu | "Tính ra ba lượt hỏi chỉ mất hai mươi lăm giây, trong khi cũng chừng đó thời gian, gõ tay mới được hơn nửa câu đầu." |
| Kết | "Gõ ít đi, nói nhiều hơn." + logo, "Miễn phí cho Mac" | "Vậy nên, gõ ít đi, nói nhiều hơn nhé. SpeakEase, miễn phí cho Mac." |

- **Hình nền desktop**: vẽ bằng SVG trong video (phong cảnh đồi, trời hồng nhạt). Higgsfield web chưa đăng nhập trong
  trình duyệt của app nên chưa tạo ảnh; có thể thay khi owner đăng nhập.
- **Giọng nói vào app** (Khoav2), lượt 1: "Bạn ơi, app ghi chi tiêu của mình đang chạy thử, hay bị đọc sai tổng tiền khi chụp hoá đơn. Gợi ý giúp mình ba cách sửa nhanh nhé."
- Lượt 2: "Cách cho sửa tổng tiền ngay sau khi chụp nghe ổn đó. Bạn viết giúp mình mô tả tính năng này nhé, ngắn thôi."
- Lượt 3: "Ok, giờ viết giúp mình ghi chú phát hành cho bản này nhé, kiểu thân thiện thôi." ("giọng" bị nghe thành "Dòng" hai lần nên đổi chữ; kết quả không bao giờ bị sửa lúc dựng).
- **Số thật của bản này** (Khoav2): ba lượt nhập hết 25,2 s (9,9 + 8,2 + 7,1); gõ phím 40 từ/phút trong 25,2 s được 83 ký tự = khoảng 64% câu đầu. Owner 29/10: không đo thêm nữa.
- **Chữ trên màn hình**: chữ SpeakEase nghe ra, thời gian đo, câu trả lời AI thật (rút gọn khi hiển thị); chỉ khung cửa sổ là dựng. Nhãn "Giọng đọc AI" khi giọng nữ nói; nhãn "Tua nhanh ×3" khi tua.
- **Cài đặt khi thu**: SpeakEase 0.1.1, micro đi qua JoyCast, AI sửa câu tắt.
- **Chưa có**: nhạc nền (chưa có nguồn rõ), bản dọc 9:16, link trang tải ở khung cuối.
- **Caption**: "Chat với AI cả ngày mà gõ tay không theo kịp ý nghĩ? Mình thử nói thay gõ. SpeakEase: nói tiếng Việt ra chữ, miễn phí, nhận dạng ngay trên Mac."

## Video 2 — Đọc chính tả của Mac so với SpeakEase (tuần 1, ~40 s)

> Thay ngày 2026-11-12 (owner, vòng 5): video 2 thành "prompt dài cho AI chat, gõ tay so với nói", khoảng 30 s,
> bản ngang trước. Kịch bản mới: media-forge `projects/speakease/campaign/v2/source/beat-sheet.md`. Bảng dưới giữ làm
> lịch sử. Video 3 bên dưới trùng hướng này; chọn lại video 3 sau tuần 2 theo số liệu.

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

1. Video 2–8: phát hành bản mới nhất, cài, chuyển giao diện sang tiếng Anh (video 1 dùng 0.1.1).
2. Chọn một giọng nữ dễ nghe cho giọng thứ hai và cách phát vào app; tạo sẵn file tiếng cho các câu ở mục *Giọng nói vào app*; giữ đúng
   chữ app ra.
3. Chốt hai câu mở đầu đã sửa (video 1, 5).
4. Chuẩn bị file video của chính mình cho video 6.
