<p align="center"><img src="assets/readme/cover.vi.png" width="100%" alt="SpeakEase: Giữ một phím rồi nói, chữ tự hiện ra. Trang Nói với nút micro hồng và câu vừa nói"></p>

# SpeakEase

[English](README.md) · **Tiếng Việt** · [Trang giới thiệu](https://www.khoajak.design/speakease/)

**Miễn phí, mã nguồn công khai, dùng phi thương mại** ([PolyForm Noncommercial 1.0.0](LICENSE); phần gốc Handy vẫn là MIT, xem [NOTICE.md](NOTICE.md)).

Ứng dụng đọc chính tả cho macOS, **làm cho tiếng Việt trước tiên**. Giữ một phím, nói, thả ra là chữ được dán vào đúng chỗ con trỏ, trong bất kỳ app nào. Giọng nói được nhận dạng **ngay trên máy bạn**, âm thanh không bao giờ rời khỏi máy.

<p align="center">
  <img src="assets/screenshots/vi-history.png" width="400" alt="Lịch sử: các lần đọc chính tả, ô tìm kiếm và thời gian gõ đã tiết kiệm">
  <img src="assets/screenshots/vi-meetings.png" width="400" alt="Cuộc họp: ghi chú có tóm tắt, quyết định và việc cần làm">
</p>
<p align="center">
  <img src="assets/screenshots/vi-files.png" width="400" alt="Tệp và liên kết: lấy chữ từ video hoặc file âm thanh">
  <img src="assets/screenshots/vi-recognition.png" width="400" alt="Nhận dạng: các mô hình giọng nói để tải và chọn">
</p>
<p align="center"><sub>Lịch sử · Cuộc họp (beta) · Tệp/liên kết · Nhận dạng. Ảnh chụp từ bản xem trước giao diện, dữ liệu là ví dụ.</sub></p>

## Làm được gì

- **Đọc chính tả ở mọi nơi.** Giữ <kbd>⌥ Space</kbd> hoặc bấm nút micro, nói, thả ra. Chữ được dán vào app đang mở.
- **Nhận dạng trên máy.** Lần đầu mở, app gợi ý ba mô hình. Tải một cái là dùng được khi không có mạng.
- **AI sửa câu.** Thêm dấu câu, viết hoa tên riêng, đổi số đọc thành chữ số, bỏ từ đệm. Có sẵn mẫu cho tiếng Việt, tiếng Anh và email; bạn thêm được mẫu của mình.
- **Dịch khi nói.** Nói tiếng Việt, dán ra tiếng Anh hoặc 11 ngôn ngữ khác.
- **Tự chọn AI.** Apple Intelligence, mô hình AI tải ngay trong app, hoặc dịch vụ bạn có khoá.
- **Ghi chú cuộc họp (beta).** Ghi tiếng cuộc gọi và micro của bạn, rồi viết tóm tắt, quyết định và việc cần làm. Hỏi lại được về cuộc họp, hoặc nhờ trợ giúp ngay khi đang họp. Cần macOS 14.2.
- **Phụ đề trực tiếp (beta).** Hiện phụ đề kèm bản dịch cho tiếng của app bạn chọn. Cần macOS 14.2.
- **Lấy chữ từ file và video.** Kéo vào MP3, M4A, WAV, FLAC, OGG, Opus, MP4, MOV, MKV, WebM, hoặc dán link (link YouTube cần cài yt-dlp). Video 10 phút mất khoảng 11 giây. Sau đó viết lại theo lời dặn của bạn, dịch, hoặc lưu .txt.
- **Từ riêng.** Dạy app tên người, tên công ty, thuật ngữ để nó viết đúng.
- **Lịch sử.** Tìm, nghe lại, sao chép, nhận dạng lại, và xem đã tiết kiệm bao nhiêu thời gian gõ.
- **Đổi nhanh từ thanh menu.** Ngôn ngữ, mô hình, AI sửa câu và dịch, không cần mở cửa sổ.
- **Giao diện tiếng Việt và tiếng Anh**, tự theo ngôn ngữ của máy.

### Phím tắt mặc định

| Phím                 | Làm gì                                                                    |
| -------------------- | ------------------------------------------------------------------------- |
| <kbd>⌥ Space</kbd>   | Đọc chính tả: giữ hoặc bấm để nói, chữ được dán vào chỗ con trỏ           |
| <kbd>⌃ ⌥ Space</kbd> | Dịch: dán bản dịch, sang ngôn ngữ chọn ở _AI & dịch_ (mặc định tiếng Anh) |
| <kbd>⌥ ⇧ Space</kbd> | Đọc + AI sửa câu: AI viết lại theo mẫu của phím AI                        |
| <kbd>⌃ ⌥ ⌘ M</kbd>   | Ghi chú cuộc họp: bắt đầu hoặc dừng                                       |
| <kbd>Esc</kbd>       | Huỷ lần ghi âm đang chạy                                                  |

Đổi phím ở **Cài đặt › Ghi âm**.

### Mô hình nào nghe tiếng Việt tốt nhất?

Đo trên 60 câu đọc (12,9 phút) của bộ Google FLEURS tiếng Việt, bằng chính bộ máy của app. Tỉ lệ lỗi từ (WER), càng thấp càng tốt:

| Mô hình                     | WER       |
| --------------------------- | --------- |
| Cohere Transcribe           | **6,3 %** |
| Qwen3-ASR 1.7B              | 6,8 %     |
| Fun-ASR MLT Nano            | 7,4 %     |
| Moonshine Base (vi)         | 7,8 % ¹   |
| Whisper Large v3 Turbo      | 8,2 %     |
| Qwen3-ASR 0.6B              | 8,5 %     |
| Nemotron 3.5 Streaming 0.6B | 11,7 %    |

<sub>¹ Moonshine không chép được hai đoạn dài hơn ~25 giây, nên tính trên 58 câu.</sub>

## Cài đặt

**Tải bản cài sẵn** (Mac chip Apple, đã ký và được Apple công chứng): mở [bản mới nhất](https://github.com/wblekhoa/speakease/releases/latest), tải `SpeakEase-…-arm64.dmg`, mở ra rồi kéo **SpeakEase** vào **Applications**. Khi có bản mới, app báo và chỉ cài khi bạn đồng ý.

Hoặc build từ mã nguồn:

1. Cài Xcode Command Line Tools (`xcode-select --install`), [Rust](https://rustup.rs/) và [Bun](https://bun.sh/).
2. Chạy:

   ```bash
   git clone https://github.com/wblekhoa/speakease.git
   cd speakease
   bun install
   bun run tauri build --bundles app --config '{"bundle":{"macOS":{"signingIdentity":"-"}}}'
   ```

3. Kéo `src-tauri/target/release/bundle/macos/SpeakEase.app` vào thư mục **Applications**.

Lệnh trên ký app theo kiểu ad-hoc vì bạn không có chứng chỉ của tác giả. Khi mở lần đầu, macOS sẽ hỏi quyền **Micro** (để nghe) và **Trợ năng** (để dán chữ vào app khác). Dựng môi trường phát triển: [BUILD.md](BUILD.md).

### Máy cần gì

| Yêu cầu    | Chi tiết                                                                                                                                                                                            |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Máy Mac    | Apple Silicon (M1 trở lên)                                                                                                                                                                          |
| macOS      | Đã thử trên macOS 27. Ghi chú cuộc họp và phụ đề trực tiếp cần 14.2 trở lên. Apple Intelligence cần macOS 26 trên máy hỗ trợ; không có thì tải mô hình AI trong app, dùng khoá của bạn, hoặc tắt AI |
| Dung lượng | App, cộng mô hình bạn chọn tải (ví dụ Cohere Transcribe ~1,6 GB)                                                                                                                                    |
| Mạng       | Để tải mô hình, kiểm tra bản mới, mở link bạn dán, và dùng dịch vụ AI trên mạng nếu bạn chọn                                                                                                        |

## Quyền riêng tư

- **Âm thanh không bao giờ rời khỏi máy.** Lịch sử và bản ghi âm nằm ở `~/Library/Application Support/com.wblekhoa.speakease/`.
- Apple Intelligence và mô hình tải về chạy ngay trên máy. **Chữ** chỉ được gửi đi khi bạn tự thêm khoá của một dịch vụ (OpenAI, Anthropic, OpenRouter…), và gửi thẳng tới dịch vụ đó. Ghi chú cuộc họp cũng có thể dùng khoá này.
- Không tài khoản, không quảng cáo, không đo lường sử dụng. Tắt được việc kiểm tra bản mới.

Chi tiết: [PRIVACY.md](PRIVACY.md).

## Báo lỗi và đóng góp

Gặp lỗi? Mở [một issue](https://github.com/wblekhoa/speakease/issues/new/choose). Lỗi bảo mật thì báo riêng theo [SECURITY.md](SECURITY.md). Cách đóng góp: [CONTRIBUTING.md](CONTRIBUTING.md).

## Giấy phép và lời cảm ơn

SpeakEase được xây trên [Handy](https://github.com/cjpais/Handy) của CJ Pais, một app chép lời mã nguồn mở rất tốt. Phần của Handy giữ giấy phép MIT ([LICENSE-MIT-HANDY](LICENSE-MIT-HANDY)); phần SpeakEase viết thêm theo PolyForm Noncommercial 1.0.0 ([LICENSE](LICENSE)). Ranh giới giữa hai phần: [NOTICE.md](NOTICE.md).

Mô hình nhận dạng do các nhà phát hành của chúng cung cấp, theo giấy phép riêng, và chỉ được tải khi bạn chọn.
