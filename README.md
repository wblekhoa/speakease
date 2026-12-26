<p align="center"><img src="assets/readme/cover.en.png" width="100%" alt="SpeakEase: Hold a key, speak, and it types. The Speak page with its pink microphone button and the last sentence"></p>

# SpeakEase

**English** · [Tiếng Việt](README.vi.md) · [Website](https://www.khoajak.design/en/speakease/)

**Free and source-available, for noncommercial use** ([PolyForm Noncommercial 1.0.0](LICENSE); the Handy code it is built on stays MIT, see [NOTICE.md](NOTICE.md)).

A dictation app for macOS. Hold a key, speak, let go, and the text is pasted where your cursor is, in any app. Speech is recognised **on your Mac**, and the audio never leaves it. SpeakEase was made for Vietnamese first; it also hears English and the other languages of the model you pick.

<p align="center">
  <img src="assets/screenshots/en-history.png" width="400" alt="History: past dictations with search and typing time saved">
  <img src="assets/screenshots/en-meetings.png" width="400" alt="Meetings: notes with a summary, decisions and action items">
</p>
<p align="center">
  <img src="assets/screenshots/en-files.png" width="400" alt="Files and links: text taken from a video or an audio file">
  <img src="assets/screenshots/en-recognition.png" width="400" alt="Recognition: speech models to download and choose from">
</p>
<p align="center"><sub>History · Meetings (beta) · Files &amp; links · Recognition. Taken from the interface preview, with example data.</sub></p>

## What it does

- **Dictate anywhere.** Hold <kbd>⌥ Space</kbd> or click the microphone, speak, let go. The text lands in the app you are using.
- **On-device recognition.** The first launch suggests three models. Download one and it works offline.
- **AI cleanup.** Adds punctuation, fixes capitals, writes numbers as digits and drops filler words. Comes with prompts for Vietnamese, for English and for emails; add your own.
- **Translate as you speak.** Speak Vietnamese, paste English, or one of 11 other languages.
- **Your choice of AI.** Apple Intelligence, an AI model you download inside the app, or a service you have a key for.
- **Meeting notes (beta).** Records the call and your microphone, then writes a summary, decisions and action items. Ask questions about the meeting, or get help while it runs. Needs macOS 14.2.
- **Live subtitles (beta).** Subtitles, with translation, for the sound of an app you choose. Needs macOS 14.2.
- **Text from files and videos.** Drop in MP3, M4A, WAV, FLAC, OGG, Opus, MP4, MOV, MKV or WebM, or paste a link (YouTube links need yt-dlp). A 10-minute video takes about 11 seconds. Rewrite the text with your own instruction, translate it, or save it as .txt.
- **Custom words.** Teach it names, brands and terms so it spells them right.
- **History.** Search, play back, copy or transcribe again, and see how much typing you saved.
- **Quick changes from the menu bar.** Language, model, AI cleanup and translation, without opening the window.
- **English and Vietnamese interface**, following your Mac's language.

### Default shortcuts

| Keys                 | What it does                                                                                  |
| -------------------- | --------------------------------------------------------------------------------------------- |
| <kbd>⌥ Space</kbd>   | Dictate: hold or tap to talk; the text lands where your cursor is                             |
| <kbd>⌃ ⌥ Space</kbd> | Translate: pastes a translation, in the language set in _AI & Translate_ (English by default) |
| <kbd>⌥ ⇧ Space</kbd> | Dictate with AI: AI rewrites what you said with the AI shortcut's prompt                      |
| <kbd>⌃ ⌥ ⌘ M</kbd>   | Meeting notes: start or stop                                                                  |
| <kbd>Esc</kbd>       | Cancel the recording                                                                          |

Change them in **Settings › Recording**.

### Which model hears Vietnamese best?

Measured on 60 read sentences (12.9 minutes) of Google FLEURS Vietnamese, with the app's own engine. Word error rate, lower is better:

| Model                       | WER       |
| --------------------------- | --------- |
| Cohere Transcribe           | **6.3 %** |
| Qwen3-ASR 1.7B              | 6.8 %     |
| Fun-ASR MLT Nano            | 7.4 %     |
| Moonshine Base (vi)         | 7.8 % ¹   |
| Whisper Large v3 Turbo      | 8.2 %     |
| Qwen3-ASR 0.6B              | 8.5 %     |
| Nemotron 3.5 Streaming 0.6B | 11.7 %    |

<sub>¹ Moonshine could not transcribe the two clips longer than ~25 seconds, so its rate covers 58 sentences.</sub>

## Install

**Download the ready-made build** (Apple Silicon, signed and notarized by Apple): open the [latest release](https://github.com/wblekhoa/speakease/releases/latest), download `SpeakEase-…-arm64.dmg`, open it and drag **SpeakEase** into **Applications**. The app tells you when a new version is out and installs it when you agree.

Or build it from source:

1. Install the Xcode Command Line Tools (`xcode-select --install`), [Rust](https://rustup.rs/) and [Bun](https://bun.sh/).
2. Run:

   ```bash
   git clone https://github.com/wblekhoa/speakease.git
   cd speakease
   bun install
   bun run tauri build --bundles app --config '{"bundle":{"macOS":{"signingIdentity":"-"}}}'
   ```

3. Drag `src-tauri/target/release/bundle/macos/SpeakEase.app` into **Applications**.

The command signs the app ad hoc, since you do not have the author's certificate. On first launch macOS asks for **Microphone** (to listen) and **Accessibility** (to paste into other apps). Development setup: [BUILD.md](BUILD.md).

### Requirements

| Requirement | Details                                                                                                                                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mac         | Apple Silicon (M1 or later)                                                                                                                                                                                   |
| macOS       | Tested on macOS 27. Meeting notes and live subtitles need 14.2 or later. Apple Intelligence needs macOS 26 on a supported Mac; without it, download an AI model in the app, use your own key, or leave AI off |
| Disk        | The app, plus the model you choose (Cohere Transcribe is about 1.6 GB)                                                                                                                                        |
| Network     | To download models, check for updates, open links you paste, and use an online AI service if you choose one                                                                                                   |

## Privacy

- **Audio never leaves your Mac.** History and recordings live in `~/Library/Application Support/com.wblekhoa.speakease/`.
- Apple Intelligence and downloaded models run on your Mac. **Text** is sent out only if you add your own key for a service (OpenAI, Anthropic, OpenRouter…), straight to that service. Meeting notes can use that key too.
- No account, no ads, no usage tracking. The update check can be switched off.

Details: [PRIVACY.md](PRIVACY.md).

## Bugs and contributions

Found a bug? Open [an issue](https://github.com/wblekhoa/speakease/issues/new/choose). Security problems go privately, as [SECURITY.md](SECURITY.md) describes. How to contribute: [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence and thanks

SpeakEase is built on [Handy](https://github.com/cjpais/Handy) by CJ Pais, an excellent open-source transcription app. Handy's code keeps its MIT licence ([LICENSE-MIT-HANDY](LICENSE-MIT-HANDY)); what SpeakEase adds is under PolyForm Noncommercial 1.0.0 ([LICENSE](LICENSE)). Where one ends and the other begins: [NOTICE.md](NOTICE.md).

Speech models come from their publishers under their own licences, and are only downloaded when you choose them.
