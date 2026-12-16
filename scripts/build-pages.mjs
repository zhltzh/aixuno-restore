import { readFileSync, writeFileSync, mkdirSync, statSync, existsSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

const SUPPORT = [
  {
    slug: 'about',
    en: {
      title: 'About Aixuno Restore',
      desc: 'Aixuno Restore is a free online photo restoration tool with local browser fixes and AI deep restoration.',
      body: `<p>Aixuno Restore helps you bring old photos back to life. Faded prints, yellowed scans, light scratches and grain can all be improved in seconds, right in your browser.</p><h2>Local first, AI when you need it</h2><p>The instant fix uses Canvas processing that never leaves your device. When a photo needs more help, AI Enhance runs open-source models — GFPGAN for face enhancement and Real-ESRGAN for 2×–4× upscaling — on our server, with uploads and results deleted within 24 hours.</p><h2>Part of the Aixuno family</h2><p>Aixuno builds free, privacy-friendly browser tools: Markdown conversion, image tools, file compression, PDF utilities, background removal, document scanning, photo restoration and video watermark removal.</p>`,
    },
    zh: {
      title: '关于 Aixuno 老照片修复',
      desc: 'Aixuno 老照片修复是免费在线照片修复工具，支持浏览器本地修复与 AI 深度修复。',
      body: `<p>Aixuno 老照片修复帮助你让旧照片重获新生。褪色、泛黄的扫描件、轻度划痕与颗粒噪点，都可以在浏览器里几秒内改善。</p><h2>本地优先，需要时再用 AI</h2><p>即时修复使用 Canvas 在本地完成，不上传任何内容。当照片需要更多帮助时，AI 增强会在服务器上运行开源模型——GFPGAN 人脸增强与 Real-ESRGAN 2–4 倍超分，上传与结果均在 24 小时内删除。</p><h2>Aixuno 工具家族</h2><p>Aixuno 提供免费、注重隐私的浏览器工具：Markdown 转换、图片工具、文件压缩、PDF 工具、AI 抠图、文档扫描、老照片修复与视频去水印。</p>`,
    },
    ko: {
      title: 'Aixuno Restore 소개',
      desc: 'Aixuno Restore는 브라우저 로컬 보정과 AI 딥 복원을 지원하는 무료 온라인 옛날사진 복원 도구입니다.',
      body: `<p>Aixuno Restore는 바랜 옛날 사진에 생기를 되살려 드립니다. 변색된 인화지, 누렇게 바랜 스캔본, 가벼운 흠집과 입자까지 몇 초 만에 브라우저에서 개선할 수 있습니다.</p><h2>로컬 우선, 필요할 때 AI</h2><p>빠른 보정은 Canvas 처리로 어떤 것도 기기를 벗어나지 않습니다. 사진이 더 큰 도움이 필요할 때는 AI 향상이 서버에서 오픈소스 모델 — 얼굴 보정용 GFPGAN, 2배–4배 업스케일링용 Real-ESRGAN — 을 실행하며, 업로드 파일과 결과물은 24시간 이내에 삭제됩니다.</p><h2>Aixuno 도구 가족</h2><p>Aixuno는 무료이며 프라이버시를 존중하는 브라우저 도구를 만듭니다: 마크다운 변환, 이미지 도구, 파일 압축, PDF 도구, AI 배경 제거, 문서 스캔, 옛날사진 복원, 영상 워터마크 제거.</p>`,
    },
    ja: {
      title: 'Aixuno Restore について',
      desc: 'Aixuno Restore は、ブラウザ内のローカル修正と AI 深度復元を備えた無料オンライン写真復元ツールです。',
      body: `<p>Aixuno Restore は、古い写真に新しい息を吹き込むお手伝いをします。色あせたプリント、黄ばんだスキャン、軽いキズや粒状感は、すべてブラウザの中で数秒で改善できます。</p><h2>ローカルファースト、必要なときだけ AI</h2><p>即時修正は Canvas 処理で行われ、端末の外に何も出ません。写真がより強い助けを必要とするときは、AI 拡張がオープンソースモデル——顔の高精細化 GFPGAN、2～4倍アップスケール Real-ESRGAN——をサーバーで実行し、アップロードと結果は24時間以内に削除されます。</p><h2>Aixuno ツールファミリー</h2><p>Aixuno は無料でプライバシーを尊重するブラウザツールを提供します：Markdown 変換、画像ツール、ファイル圧縮、PDF ツール、AI 切り抜き、ドキュメントスキャン、写真復元、動画ウォーターマーク削除。</p>`,
    },
    fr: {
      title: 'À propos d’Aixuno Restore',
      desc: 'Aixuno Restore est un outil gratuit de restauration photo en ligne : retouches locales dans le navigateur et restauration profonde par IA.',
      body: `<p>Aixuno Restore aide vos vieilles photos à revivre. Tirages délavés, scans jaunis, rayures légères et grain : tout s’améliore en quelques secondes, directement dans votre navigateur.</p><h2>Local d’abord, IA si besoin</h2><p>La retouche instantanée utilise Canvas et ne quitte jamais votre appareil. Quand une photo a besoin de plus, l’amélioration IA exécute sur notre serveur des modèles open source — GFPGAN pour les visages, Real-ESRGAN pour l’upscaling 2×–4× — avec envois et résultats supprimés sous 24 heures.</p><h2>La famille Aixuno</h2><p>Aixuno conçoit des outils de navigateur gratuits et respectueux de la vie privée : conversion Markdown, outils d’image, compression, PDF, détourage, numérisation, restauration photo et suppression de filigrane vidéo.</p>`,
    },
    de: {
      title: 'Über Aixuno Restore',
      desc: 'Aixuno Restore ist ein kostenloses Online-Werkzeug zur Fotorestaurierung mit lokalen Browser-Korrekturen und KI-Tiefenrestaurierung.',
      body: `<p>Aixuno Restore bringt alte Fotos zurück ins Leben. Verblichene Abzüge, vergilbte Scans, leichte Kratzer und Korn lassen sich in Sekunden direkt im Browser verbessern.</p><h2>Lokal zuerst, KI bei Bedarf</h2><p>Die Sofortkorrektur läuft per Canvas und verlässt Ihr Gerät nie. Braucht ein Foto mehr, führt die KI-Verbesserung auf unserem Server Open-Source-Modelle aus — GFPGAN für Gesichter, Real-ESRGAN für 2–4× Upscaling — mit Löschung von Upload und Ergebnis innerhalb von 24 Stunden.</p><h2>Die Aixuno-Familie</h2><p>Aixuno baut kostenlose, datenschutzfreundliche Browser-Tools: Markdown-Konvertierung, Bild-Tools, Komprimierung, PDF-Werkzeuge, Freistellung, Dokument-Scan, Fotorestaurierung und Wasserzeichen-Entfernung.</p>`,
    },
  },
  {
    slug: 'contact',
    en: {
      title: 'Contact Us',
      desc: 'Contact the Aixuno Restore team with questions, feedback or partnership ideas.',
      body: `<p>We read every message and usually reply within a few days.</p><h2>Email</h2><p><a href="mailto:hello@aixuno.com">hello@aixuno.com</a></p><h2>Feedback</h2><p>Found a bug or have a feature idea? Tell us which browser you used and attach a sample image if possible (please avoid sending private family photos).</p>`,
    },
    zh: {
      title: '联系我们',
      desc: '联系 Aixuno 老照片修复团队，反馈问题或提出建议。',
      body: `<p>我们会阅读每一条消息，通常在几天内回复。</p><h2>邮箱</h2><p><a href="mailto:hello@aixuno.com">hello@aixuno.com</a></p><h2>问题反馈</h2><p>发现 bug 或有功能建议？请告诉我们你使用的浏览器，并尽量附上示例图片（请勿发送私密家庭照片）。</p>`,
    },
    ko: {
      title: '문의하기',
      desc: 'Aixuno Restore 팀에 궁금한 점, 피드백 또는 제안을 보내주세요.',
      body: `<p>보내주신 모든 메시지를 확인하며, 보통 며칠 이내에 답변드립니다.</p><h2>이메일</h2><p><a href="mailto:hello@aixuno.com">hello@aixuno.com</a></p><h2>피드백</h2><p>버그를 발견하셨거나 기능 제안이 있으신가요? 사용하신 브라우저를 알려주시고, 가능하다면 예시 이미지를 함께 첨부해 주세요(사적인 가족 사진은 보내지 말아 주세요).</p>`,
    },
    ja: {
      title: 'お問い合わせ',
      desc: 'Aixuno Restore チームへのご質問・フィードバック・連携のご相談を承ります。',
      body: `<p>頂いたすべてのメッセージを確認し、通常数日以内にご返信します。</p><h2>メール</h2><p><a href="mailto:hello@aixuno.com">hello@aixuno.com</a></p><h2>フィードバック</h2><p>バグの発見や機能のご提案はこちら。ご使用のブラウザをお知らせください。可能ならサンプル画像も添付してください（プライベートな家族写真はご遠慮ください）。</p>`,
    },
    fr: {
      title: 'Nous contacter',
      desc: 'Écrivez à l’équipe Aixuno Restore : questions, retours ou idées de partenariat.',
      body: `<p>Nous lisons chaque message et répondons généralement sous quelques jours.</p><h2>E-mail</h2><p><a href="mailto:hello@aixuno.com">hello@aixuno.com</a></p><h2>Retours</h2><p>Un bug repéré, une idée de fonction ? Indiquez le navigateur utilisé et joignez si possible une image d’exemple (merci d’éviter les photos de famille privées).</p>`,
    },
    de: {
      title: 'Kontakt',
      desc: 'Schreiben Sie dem Aixuno Restore Team: Fragen, Feedback oder Kooperationsideen.',
      body: `<p>Wir lesen jede Nachricht und antworten meist innerhalb weniger Tage.</p><h2>E-Mail</h2><p><a href="mailto:hello@aixuno.com">hello@aixuno.com</a></p><h2>Feedback</h2><p>Fehler gefunden oder eine Feature-Idee? Nennen Sie uns Ihren Browser und hängen Sie nach Möglichkeit ein Beispielbild an (bitte keine privaten Familienfotos senden).</p>`,
    },
  },
  {
    slug: 'changelog',
    en: {
      title: 'Changelog',
      desc: 'Release history of Aixuno Restore.',
      body: `<h2>v1.1.0 — 2026-11-26</h2><ul><li>Korean version added: full site, guides and policy pages.</li></ul><h2>v1.0.0 — 2026-11-17</h2><ul><li>Initial release: local fade correction, sharpening and scratch smoothing.</li><li>AI Enhance with GFPGAN face enhancement and Real-ESRGAN upscaling.</li><li>Before/after comparison slider and PNG download.</li><li>English and Chinese versions, guides, FAQ and full policy pages.</li></ul>`,
    },
    zh: {
      title: '更新日志',
      desc: 'Aixuno 老照片修复的功能更新与版本记录：本地修复、AI 增强、批量处理等新特性均在此页面同步发布。',
      body: `<h2>v1.1.0 — 2026-11-26</h2><ul><li>新增韩语版本：全站页面、教程与政策页。</li></ul><h2>v1.0.0 — 2026-11-17</h2><ul><li>首次发布：本地褪色校正、锐化与划痕平滑。</li><li>AI 增强：GFPGAN 人脸增强与 Real-ESRGAN 超分。</li><li>前后对比滑块与 PNG 下载。</li><li>中英文版本、修复教程、FAQ 与完整政策页面。</li></ul>`,
    },
    ko: {
      title: '업데이트 내역',
      desc: 'Aixuno Restore의 기능 업데이트와 출시 이력입니다. 로컬 복원, AI 향상, 배치 처리 등 새 기능을 이 페이지에서 확인하세요.',
      body: `<h2>v1.1.0 — 2026년 11월 26일</h2><ul><li>한국어 버전 추가: 전체 페이지, 복원 가이드, 정책 페이지.</li></ul><h2>v1.0.0 — 2026년 11월 17일</h2><ul><li>첫 출시: 로컬 변색 보정, 선명도 강화, 흠집 완화.</li><li>AI 향상: GFPGAN 얼굴 보정 및 Real-ESRGAN 업스케일링.</li><li>비포/애프터 비교 슬라이더와 PNG 다운로드.</li><li>영어·중국어 버전, 복원 가이드, FAQ, 전체 정책 페이지.</li></ul>`,
    },
    ja: {
      title: '更新履歴',
      desc: 'Aixuno Restore の機能更新とリリース履歴。ローカル復元・AI 拡張などの新機能はこのページで確認できます。',
      body: `<h2>v1.1.0 — 2026年11月26日</h2><ul><li>韓国語版を追加：全ページ・ガイド・ポリシーページ。</li></ul><h2>v1.0.0 — 2026年11月17日</h2><ul><li>初回リリース：ローカルの色あせ補正、シャープ化、キズ平滑化。</li><li>AI 拡張：GFPGAN による顔の高精細化と Real-ESRGAN のアップスケール。</li><li>ビフォー/アフター比較スライダーと PNG ダウンロード。</li><li>英語・中国語版、ガイド、FAQ、完全なポリシーページ。</li></ul>`,
    },
    fr: {
      title: 'Journal des modifications',
      desc: 'Historique des mises à jour d’Aixuno Restore : restauration locale, amélioration IA et autres nouveautés.',
      body: `<h2>v1.1.0 — 26 novembre 2026</h2><ul><li>Ajout de la version coréenne : toutes les pages, guides et politiques.</li></ul><h2>v1.0.0 — 17 novembre 2026</h2><ul><li>Première version : correction du délavage, netteté et lissage des rayures en local.</li><li>Amélioration IA : visages avec GFPGAN et upscaling Real-ESRGAN.</li><li>Curseur avant/après et téléchargement PNG.</li><li> Versions anglaise et chinoise, guides, FAQ et pages de politique complètes.</li></ul>`,
    },
    de: {
      title: 'Änderungsprotokoll',
      desc: 'Versionsgeschichte von Aixuno Restore: lokale Restaurierung, KI-Verbesserung und weitere Neuigkeiten.',
      body: `<h2>v1.1.0 — 26.11.2026</h2><ul><li>Koreanische Version hinzugefügt: alle Seiten, Anleitungen und Richtlinien.</li></ul><h2>v1.0.0 — 17.11.2026</h2><ul><li>Erstveröffentlichung: lokale Verblassen-Korrektur, Schärfung und Kratzerglättung.</li><li>KI-Verbesserung: GFPGAN-Gesichter und Real-ESRGAN-Upscaling.</li><li>Vorher/Nachher-Slider und PNG-Download.</li><li>Englische und chinesische Version, Anleitungen, FAQ und vollständige Richtlinien.</li></ul>`,
    },
  },
  {
    slug: 'privacy',
    en: {
      title: 'Privacy Policy',
      desc: 'How Aixuno Restore handles your photos: local fixes never leave your device, cloud jobs are deleted within 24 hours.',
      body: `<p class="updated">Last updated: 2026-11-17</p><h2>Local tools — nothing leaves your device</h2><p>The instant photo fix runs entirely in your browser. Your images are never uploaded, and closing the tab discards everything.</p><h2>Cloud tools — temporary processing</h2><ul><li>Files you upload are stored only to run the job you requested.</li><li>Uploads and results are deleted automatically within 24 hours.</li><li>No account is required and we do not sell or share your files.</li><li>AI restoration sends your photo to our processing service solely to produce the restored image.</li></ul><h2>What we store</h2><p>Only the files needed to run your job, plus the job status record. Both are removed within 24 hours. Your language preference is stored locally in your browser.</p><h2>Questions</h2><p>Contact privacy@aixuno.com for any question about this policy.</p>`,
    },
    zh: {
      title: '隐私政策',
      desc: 'Aixuno 老照片修复如何处理你的照片：本地修复不离开设备，云端任务 24 小时内删除。',
      body: `<p class="updated">最后更新：2026-11-17</p><h2>本地工具——数据不离开你的设备</h2><p>照片即时修复完全在浏览器中完成，图片不会被上传，关闭页面即全部丢弃。</p><h2>云端工具——临时处理</h2><ul><li>你上传的文件只用于完成你请求的任务。</li><li>上传文件与结果都会在 24 小时内自动删除。</li><li>无需注册账号，我们不出售或共享你的文件。</li><li>AI 修复仅将照片发送给处理服务，用于生成修复后的图像。</li></ul><h2>我们存储什么</h2><p>只保存完成任务所需的文件与任务状态记录，两者都会在 24 小时内删除。语言偏好只保存在你的浏览器本地。</p><h2>有疑问？</h2><p>如对本政策有任何疑问，请联系 privacy@aixuno.com。</p>`,
    },
    ko: {
      title: '개인정보처리방침',
      desc: 'Aixuno Restore가 사진을 처리하는 방식: 로컬 보정은 기기를 벗어나지 않으며, 클라우드 작업은 24시간 이내에 삭제됩니다.',
      body: `<p class="updated">최종 업데이트: 2026년 11월 17일</p><h2>로컬 도구 — 어떤 것도 기기를 벗어나지 않습니다</h2><p>빠른 사진 보정은 브라우저에서 전적으로 처리됩니다. 이미지는 업로드되지 않으며, 탭을 닫으면 모두 사라집니다.</p><h2>클라우드 도구 — 임시 처리</h2><ul><li>업로드하신 파일은 요청하신 작업을 수행하기 위해서만 보관됩니다.</li><li>업로드 파일과 결과물은 24시간 이내에 자동 삭제됩니다.</li><li>계정 가입이 필요 없으며, 파일을 판매하거나 제3자와 공유하지 않습니다.</li><li>AI 복원은 복원 이미지를 만들기 위해서만 사진을 처리 서버로 전송합니다.</li></ul><h2>보관하는 항목</h2><p>작업 수행에 필요한 파일과 작업 상태 기록만 보관하며, 둘 다 24시간 이내에 삭제됩니다. 언어 설정은 브라우저에만 저장됩니다.</p><h2>궁금한 점이 있으신가요?</h2><p>본 방침에 대한 문의는 privacy@aixuno.com으로 보내주세요.</p>`,
    },
    ja: {
      title: 'プライバシーポリシー',
      desc: 'Aixuno Restore の写真の取り扱い：ローカル修正は端末外に出ず、クラウド処理は24時間以内に削除。',
      body: `<p class="updated">最終更新：2026年11月17日</p><h2>ローカルツール——何も端末の外に出ません</h2><p>写真の即時修正は完全にブラウザ内で行われます。画像はアップロードされず、タブを閉じればすべて破棄されます。</p><h2>クラウドツール——一時的な処理</h2><ul><li>アップロードされたファイルは、ご依頼の処理を実行するためだけに保存されます。</li><li>アップロードと結果は24時間以内に自動削除されます。</li><li>アカウント登録は不要で、ファイルを販売・共有することはありません。</li><li>AI 復元は復元画像を生成するためだけに、写真を処理サービスへ送信します。</li></ul><h2>保存するもの</h2><p>処理の実行に必要なファイルとジョブ状態の記録のみで、どちらも24時間以内に削除されます。言語設定はブラウザ内にのみ保存されます。</p><h2>ご質問がある場合</h2><p>本ポリシーに関するお問い合わせは privacy@aixuno.com まで。</p>`,
    },
    fr: {
      title: 'Politique de confidentialité',
      desc: 'Comment Aixuno Restore traite vos photos : les retouches locales ne quittent jamais votre appareil, les tâches cloud sont supprimées sous 24 heures.',
      body: `<p class="updated">Dernière mise à jour : 17 novembre 2026</p><h2>Outils locaux — rien ne quitte votre appareil</h2><p>La retouche instantanée tourne entièrement dans votre navigateur. Vos images ne sont jamais envoyées ; fermer l’onglet efface tout.</p><h2>Outils cloud — traitement temporaire</h2><ul><li>Les fichiers envoyés ne servent qu’à exécuter la tâche demandée.</li><li>Envois et résultats sont supprimés automatiquement sous 24 heures.</li><li>Aucun compte requis ; nous ne vendons ni ne partageons vos fichiers.</li><li>La restauration IA transmet votre photo à notre service uniquement pour produire l’image restaurée.</li></ul><h2>Ce que nous conservons</h2><p>Uniquement les fichiers nécessaires à votre tâche, plus le statut du traitement. Les deux disparaissent sous 24 heures. Votre préférence de langue reste locale à votre navigateur.</p><h2>Des questions ?</h2><p>Écrivez à privacy@aixuno.com pour toute question sur cette politique.</p>`,
    },
    de: {
      title: 'Datenschutzerklärung',
      desc: 'Wie Aixuno Restore mit Ihren Fotos umgeht: lokale Korrekturen verlassen nie Ihr Gerät, Cloud-Aufträge werden innerhalb von 24 Stunden gelöscht.',
      body: `<p class="updated">Zuletzt aktualisiert: 17. November 2026</p><h2>Lokale Werkzeuge — nichts verlässt Ihr Gerät</h2><p>Die Sofortkorrektur läuft vollständig im Browser. Ihre Bilder werden nie hochgeladen; das Schließen des Tabs verwirft alles.</p><h2>Cloud-Werkzeuge — temporäre Verarbeitung</h2><ul><li>Hochgeladene Dateien dienen nur der Ausführung des gewünschten Auftrags.</li><li>Uploads und Ergebnisse werden innerhalb von 24 Stunden automatisch gelöscht.</li><li>Kein Konto nötig; wir verkaufen oder teilen Ihre Dateien nicht.</li><li>Die KI-Restaurierung sendet Ihr Foto ausschließlich zum Erzeugen des restaurierten Bildes an unseren Dienst.</li></ul><h2>Was wir speichern</h2><p>Nur die für Ihren Auftrag nötigen Dateien plus den Statusdatensatz. Beides wird innerhalb von 24 Stunden entfernt. Ihre Sprachwahl liegt lokal im Browser.</p><h2>Fragen?</h2><p>Zur Datenschutzerklärung erreichen Sie uns unter privacy@aixuno.com.</p>`,
    },
  },
  {
    slug: 'terms',
    en: {
      title: 'Terms of Service',
      desc: 'Terms for using Aixuno Restore.',
      body: `<p class="updated">Last updated: 2026-11-17</p><h2>The service</h2><p>Aixuno Restore provides free online photo restoration, including local browser processing and optional cloud AI enhancement. The service is provided "as is" without warranties of any kind.</p><h2>Acceptable use</h2><p>You agree to upload only photos you own or have the right to edit, and not to use the service for unlawful, infringing or harmful content.</p><h2>Fair use</h2><p>We may apply reasonable daily quotas or file-size limits to keep the free service available for everyone.</p><h2>Liability</h2><p>We are not liable for indirect damages, data loss or unsatisfactory restoration results. Always keep a copy of your original photos.</p>`,
    },
    zh: {
      title: '服务条款',
      desc: 'Aixuno 老照片修复服务的使用条款：本地处理与 AI 增强功能的使用规范、隐私说明与免责声明，请在使用前仔细阅读。',
      body: `<p class="updated">最后更新：2026-11-17</p><h2>服务内容</h2><p>Aixuno 老照片修复提供免费在线照片修复，包括浏览器本地处理与可选的云端 AI 增强。服务按"现状"提供，不作任何形式的保证。</p><h2>可接受使用</h2><p>你承诺只上传自己拥有或有权编辑的照片，不得将本服务用于违法、侵权或有害内容。</p><h2>公平使用</h2><p>为保证免费服务对所有人可用，我们可能设置合理的每日配额或文件大小限制。</p><h2>责任限制</h2><p>我们不对间接损失、数据丢失或修复效果不满意承担责任。请始终保留原始照片的副本。</p>`,
    },
    ko: {
      title: '서비스 이용약관',
      desc: 'Aixuno Restore 서비스의 이용약관입니다. 로컬 처리와 AI 향상 기능의 사용 규범과 개인정보 안내를 사용 전에 확인하세요.',
      body: `<p class="updated">최종 업데이트: 2026년 11월 17일</p><h2>서비스</h2><p>Aixuno Restore는 브라우저 로컬 처리와 선택적 클라우드 AI 향상을 포함한 무료 온라인 사진 복원을 제공합니다. 서비스는 어떠한 보증도 없이 "있는 그대로" 제공됩니다.</p><h2>이용 준수</h2><p>본인이 소유하거나 편집할 권리가 있는 사진만 업로드하셔야 하며, 불법적이거나 권리를 침해하거나 유해한 목적으로 서비스를 사용해서는 안 됩니다.</p><h2>공정 이용</h2><p>무료 서비스를 모두에게 지속적으로 제공하기 위해 합리적인 일일 사용량이나 파일 크기 제한을 적용할 수 있습니다.</p><h2>책임 제한</h2><p>간접 손해, 데이터 손실, 복원 결과에 대한 불만에 대해서는 책임을 지지 않습니다. 원본 사진은 항상 별도로 보관해 주세요.</p>`,
    },
    ja: {
      title: '利用規約',
      desc: 'Aixuno Restore の利用規約。ローカル処理と AI 拡張機能の使用規範を、ご利用前にご確認ください。',
      body: `<p class="updated">最終更新：2026年11月17日</p><h2>サービス内容</h2><p>Aixuno Restore は、ブラウザ内のローカル処理とオプションのクラウド AI 拡張を含む無料オンライン写真復元を提供します。サービスはいかなる保証もなく「現状のまま」提供されます。</p><h2>許可される利用</h2><p>ご自身が所有しているか編集権利のある写真のみをアップロードし、違法・権利侵害・有害な目的で本サービスを使用しないことに同意するものとします。</p><h2>公平な利用</h2><p>無料サービスをすべての方に提供し続けるため、妥当な1日の利用枠やファイルサイズ制限を設ける場合があります。</p><h2>責任の制限</h2><p>間接的損害、データ損失、復元結果への不満について責任を負いません。元の写真は必ず別途保管してください。</p>`,
    },
    fr: {
      title: 'Conditions d’utilisation',
      desc: 'Conditions d’utilisation d’Aixuno Restore. Veuillez lire les règles d’usage du traitement local et de l’IA avant de commencer.',
      body: `<p class="updated">Dernière mise à jour : 17 novembre 2026</p><h2>Le service</h2><p>Aixuno Restore fournit une restauration photo en ligne gratuite, incluant le traitement local dans le navigateur et l’amélioration IA en cloud en option. Le service est fourni « en l’état », sans garantie d’aucune sorte.</p><h2>Usage acceptable</h2><p>Vous acceptez de téléverser uniquement des photos que vous possédez ou avez le droit de modifier, et de ne pas utiliser le service pour des contenus illicites, contrefaisants ou nuisibles.</p><h2>Usage équitable</h2><p>Nous pouvons appliquer des quotas quotidiens ou des limites de taille raisonnables pour garder le service gratuit et accessible à tous.</p><h2>Responsabilité</h2><p>Nous ne sommes pas responsables des dommages indirects, pertes de données ou résultats insatisfaisants. Conservez toujours une copie de vos photos d’origine.</p>`,
    },
    de: {
      title: 'Nutzungsbedingungen',
      desc: 'Nutzungsbedingungen für Aixuno Restore. Bitte lesen Sie vor der Nutzung die Regeln für lokale Verarbeitung und KI-Verbesserung.',
      body: `<p class="updated">Zuletzt aktualisiert: 17. November 2026</p><h2>Der Dienst</h2><p>Aixuno Restore bietet kostenlose Online-Fotorestaurierung mit lokaler Browser-Verarbeitung und optionaler Cloud-KI-Verbesserung. Der Dienst wird „wie besehen“ und ohne jegliche Gewährleistung bereitgestellt.</p><h2>Zulässige Nutzung</h2><p>Sie stimmen zu, nur Fotos hochzuladen, die Ihnen gehören oder die Sie bearbeiten dürfen, und den Dienst nicht für rechtswidrige, rechtverletzende oder schädliche Inhalte zu nutzen.</p><h2>Faire Nutzung</h2><p>Um den kostenlosen Dienst für alle verfügbar zu halten, können wir angemessene Tageskontingente oder Größenlimits anwenden.</p><h2>Haftung</h2><p>Wir haften nicht für indirekte Schäden, Datenverluste oder unbefriedigende Ergebnisse. Bewahren Sie immer eine Kopie Ihrer Originalfotos auf.</p>`,
    },
  },
  {
    slug: 'disclaimer',
    en: {
      title: 'Disclaimer',
      desc: 'Disclaimer for Aixuno Restore results and copyright responsibility.',
      body: `<h2>Restoration results</h2><p>Photo restoration is an automated process. Results vary with image quality, and we do not guarantee that any photo will be restored to a particular standard. Light scratches, grain and fading respond best; torn or heavily damaged photos need manual retouching.</p><h2>Your responsibility</h2><p>You are responsible for the photos you upload and for having the right to edit them. Do not upload content that infringes copyright, privacy or other rights of third parties.</p><h2>No professional advice</h2><p>Nothing on this site constitutes professional archival or conservation advice.</p>`,
    },
    zh: {
      title: '免责声明',
      desc: 'Aixuno 老照片修复关于修复效果与版权责任的声明。',
      body: `<h2>修复效果</h2><p>照片修复是自动化过程，效果因图片质量而异，我们不保证任何照片都能达到特定标准。轻度划痕、颗粒与褪色效果最佳；撕裂或严重破损的照片需要人工修图。</p><h2>你的责任</h2><p>你需对上传的照片负责，并确保拥有编辑它们的权利。请勿上传侵犯第三方版权、隐私或其他权利的内容。</p><h2>非专业建议</h2><p>本站内容不构成专业的档案保存或修复建议。</p>`,
    },
    ko: {
      title: '면책조항',
      desc: 'Aixuno Restore의 복원 결과와 저작권 책임에 대한 고지입니다.',
      body: `<h2>복원 결과</h2><p>사진 복원은 자동화된 과정입니다. 결과는 이미지 품질에 따라 달라지며, 특정 기준까지 복원됨을 보장하지 않습니다. 가벼운 흠집, 입자, 변색에 가장 효과적이며, 찢어지거나 크게 손상된 사진은 수작업 보정이 필요합니다.</p><h2>이용자 책임</h2><p>업로드하는 사진과 그 편집 권리에 대한 책임은 이용자에게 있습니다. 제3자의 저작권, 프라이버시 또는 기타 권리를 침해하는 콘텐츠는 업로드하지 말아 주세요.</p><h2>전문적 조언이 아닙니다</h2><p>본 사이트의 내용은 전문적인 아카이빙이나 보존 처리에 대한 조언이 아닙니다.</p>`,
    },
    ja: {
      title: '免責事項',
      desc: 'Aixuno Restore の復元結果と著作権に関する責任についての表明。',
      body: `<h2>復元結果</h2><p>写真復元は自動処理です。結果は画像の品質によって変わります。どの写真も特定の基準まで復元されることは保証しません。軽いキズ・粒状感・色あせに最も効果があり、破れや大きな損傷は手作業の修正が必要です。</p><h2>利用者の責任</h2><p>アップロードする写真とその編集権限に関する責任は利用者にあります。第三者の著作権・プライバシーその他の権利を侵害するコンテンツはアップロードしないでください。</p><h2>専門的助言ではありません</h2><p>本サイトの内容は、専門的なアーカイブや保存処理に関する助言を構成するものではありません。</p>`,
    },
    fr: {
      title: 'Avertissement',
      desc: 'Avertissement sur les résultats d’Aixuno Restore et la responsabilité en matière de droit d’auteur.',
      body: `<h2>Résultats de restauration</h2><p>La restauration est un processus automatisé. Les résultats varient selon la qualité de l’image et nous ne garantissons aucun rendu particulier. Rayures légères, grain et délavage répondent le mieux ; les photos déchirées ou très abîmées exigent une retouche manuelle.</p><h2>Votre responsabilité</h2><p>Vous êtes responsable des photos téléversées et de la détention des droits de les modifier. Ne téléversez pas de contenus portant atteinte aux droits d’auteur, à la vie privée ou à d’autres droits de tiers.</p><h2>Pas un avis professionnel</h2><p>Rien sur ce site ne constitue un conseil professionnel d’archivage ou de conservation.</p>`,
    },
    de: {
      title: 'Haftungsausschluss',
      desc: 'Hinweis zu Ergebnissen von Aixuno Restore und zur Urheberrechtsverantwortung.',
      body: `<h2>Restaurierungsergebnisse</h2><p>Die Fotorestaurierung läuft automatisch. Ergebnisse variieren mit der Bildqualität; wir garantieren keinen bestimmten Standard. Leichte Kratzer, Korn und Verblassen sprechen am besten an; zerrissene oder stark beschädigte Fotos brauchen manuelle Retusche.</p><h2>Ihre Verantwortung</h2><p>Sie sind verantwortlich für die hochgeladenen Fotos und die Rechte zu deren Bearbeitung. Laden Sie keine Inhalte hoch, die Urheberrechte, Privatsphäre oder andere Rechte Dritter verletzen.</p><h2>Keine professionelle Beratung</h2><p>Nichts auf dieser Seite stellt eine professionelle Archivierungs- oder Konservierungsberatung dar.</p>`,
    },
  },
];

const GUIDES = [
  {
    slug: 'restore-faded-family-photos',
    en: {
      title: 'How to Restore Faded Family Photos Online',
      desc: 'A practical workflow for yellowed, washed-out family prints: scan, correct, sharpen and upscale.',
      body: `<p>Old family prints usually fail in three ways: the paper yellows, contrast washes out, and grain creeps in. The good news is that all three respond well to automated correction.</p><h2>1. Get a good digital copy</h2><p>Scan at 300 dpi or higher if you can. No scanner? A phone photo taken in bright, even, indirect light works well — avoid flash and shadows.</p><h2>2. Start with the local fix</h2><p>Upload the photo to Aixuno Restore. Fade correction uses gray-world white balance to remove the yellow cast, and auto levels stretch the histogram back to full contrast. For most prints this alone is a dramatic improvement.</p><h2>3. Add sharpening carefully</h2><p>Keep sharpening moderate. Too much creates halos around faces and makes grain more visible. If the scan is noisy, turn on scratch & noise removal first, then sharpen.</p><h2>4. Use AI for faces and small prints</h2><p>When faces look soft or the original is small, click AI Enhance. GFPGAN rebuilds facial detail and Real-ESRGAN upscales 2×–4× so the photo can be printed again.</p><h2>5. Save and archive</h2><p>Download the PNG, keep the original scan untouched, and store both. Future tools will only get better.</p>`,
    },
    zh: {
      title: '如何在线修复褪色的全家福',
      desc: '泛黄、发白家庭老照片的实操修复流程：扫描、校正、锐化与放大。',
      body: `<p>家庭老照片通常有三种问题：纸张泛黄、对比度发白、颗粒变多。好消息是，这三类问题都很适合自动化校正。</p><h2>1. 获得清晰的数字副本</h2><p>有条件就用 300 dpi 以上扫描。没有扫描仪时，用手机在明亮、均匀、无直射光的环境下翻拍也可以，避免闪光灯和阴影。</p><h2>2. 先用本地修复</h2><p>把照片上传到 Aixuno 老照片修复。褪色校正通过灰世界白平衡去除黄色色偏，自动色阶把直方图拉回到完整对比度。对大多数照片来说，这一步就有明显改善。</p><h2>3. 适度锐化</h2><p>锐化保持适中，过度锐化会在人脸边缘产生光晕，并让颗粒更明显。扫描件噪点较多时，先开启划痕与噪点去除，再锐化。</p><h2>4. 人脸与小尺寸照片用 AI</h2><p>人脸模糊或原图尺寸较小时，点击 AI 增强。GFPGAN 重建面部细节，Real-ESRGAN 放大 2–4 倍，让照片可以再次冲印。</p><h2>5. 保存与归档</h2><p>下载 PNG，保留原始扫描件不动，两者一起保存。未来的工具只会更好。</p>`,
    },
    ko: {
      title: '바랜 가족사진 온라인 복원 방법',
      desc: '변색되고 흐려진 옛날 가족사진을 위한 실전 복원 워크플로: 스캔, 보정, 선명화, 업스케일.',
      body: `<p>옛날 가족 인화지는 보통 세 가지 문제를 겪습니다. 종이가 누렇게 변하고, 대비가 빠지고, 입자가 생깁니다. 다행히 세 가지 모두 자동 보정에 잘 반응합니다.</p><h2>1. 좋은 디지털 사본 만들기</h2><p>가능하면 300 dpi 이상으로 스캔하세요. 스캐너가 없다면 밝고 고른 간접광 아래에서 휴대폰으로 촬영해도 좋습니다. 플래시와 그림자는 피하세요.</p><h2>2. 로컬 보정으로 시작하기</h2><p>사진을 Aixuno Restore에 업로드하세요. 변색 보정은 그레이월드 화이트밸런스로 누런 색조를 제거하고, 자동 레벨이 히스토그램을 원래의 대비로 되돌립니다. 대부분의 인화지는 이 단계만으로도 눈에 띄게 개선됩니다.</p><h2>3. 선명화는 조심스럽게</h2><p>선명도 강화는 적당히 유지하세요. 과하면 얼굴 주변에 헤일로가 생기고 입자가 더 도드라집니다. 스캔본에 노이즈가 많다면 먼저 흠집·입자 제거를 켠 뒤 선명화하세요.</p><h2>4. 얼굴과 작은 사진은 AI로</h2><p>얼굴이 흐릿하거나 원본이 작을 때 AI 향상을 클릭하세요. GFPGAN이 얼굴 디테일을 재구성하고 Real-ESRGAN이 2배–4배 업스케일해 다시 인화할 수 있게 합니다.</p><h2>5. 저장과 아카이빙</h2><p>PNG를 다운로드하고, 원본 스캔본은 그대로 보존한 채 둘 다 저장하세요. 앞으로 나올 도구는 더 좋아질 겁니다.</p>`,
    },
    ja: {
      title: '色あせた家族写真をオンラインで復元する方法',
      desc: '黄ばんで白っぽくなった家族の古いプリントのための実践フロー：スキャン、補正、シャープ化、拡大。',
      body: `<p>家族の古いプリントが抱える問題はたいてい3つ：紙の黄ばみ、コントラストの低下、粒状感の増加。幸い、この3つはどれも自動補正と相性が良いです。</p><h2>1. 良質なデジタルコピーを作る</h2><p>可能なら 300 dpi 以上でスキャンします。スキャナーがなければ、明るく均一な間接光の下でスマホ撮影でも十分——フラッシュと影は避けてください。</p><h2>2. まずローカル修正から</h2><p>写真を Aixuno Restore にアップロード。色あせ補正はグレーワールド白平衡で黄ばみを除去し、自動レベルがヒストグラムを本来のコントラストへ引き戻します。多くのプリントはこれだけで劇的に改善します。</p><h2>3. シャープ化は控えめに</h2><p>シャープ化は中程度に。過度に行うと顔の周りにハロが生じ、粒状感が目立ちます。スキャンのノイズが多い場合は、先にキズ・ノイズ除去をオンにしてからシャープ化してください。</p><h2>4. 顔と小さいプリントは AI で</h2><p>顔がぼやけている、または原画が小さい場合は AI 拡張をクリック。GFPGAN が顔のディテールを再構築し、Real-ESRGAN が2～4倍に拡大して、もう一度プリントできるようにします。</p><h2>5. 保存とアーカイブ</h2><p>PNG をダウンロードし、元のスキャンは手を加えず両方を保管。今後のツールはさらに良くなっていきます。</p>`,
    },
    fr: {
      title: 'Restaurer en ligne les photos de famille passées',
      desc: 'Un flux pratique pour les tirages jaunis et délavés : numériser, corriger, affûter, agrandir.',
      body: `<p>Les vieux tirages familiaux échouent généralement de trois façons : le papier jaunit, le contraste se lave, le grain s’installe. Bonne nouvelle : les trois répondent bien à la correction automatique.</p><h2>1. Obtenir une bonne copie numérique</h2><p>Numérisez à 300 dpi ou plus si possible. Pas de scanner ? Une photo au téléphone sous une lumière vive, uniforme et indirecte fonctionne — évitez flash et ombres.</p><h2>2. Commencer par la retouche locale</h2><p>Téléversez la photo sur Aixuno Restore. La correction du délavage applique une balance des blancs en monde gris pour ôter la dominante jaune, et les niveaux automatiques réétirent l’histogramme. Pour la plupart des tirages, l’amélioration est déjà spectaculaire.</p><h2>3. Affûter avec mesure</h2><p>Gardez la netteté modérée : trop, elle crée des halos autour des visages et rend le grain plus visible. Si le scan est bruité, activez d’abord le retrait de rayures et de bruit, puis affûtez.</p><h2>4. IA pour les visages et petits tirages</h2><p>Si les visages manquent de netteté ou si l’original est petit, cliquez sur Amélioration IA. GFPGAN reconstruit les traits du visage et Real-ESRGAN agrandit de 2×–4× pour pouvoir réimprimer la photo.</p><h2>5. Sauvegarder et archiver</h2><p>Téléchargez le PNG, gardez le scan original intact et conservez les deux. Les futurs outils ne feront que s’améliorer.</p>`,
    },
    de: {
      title: 'Verblasste Familienfotos online restaurieren',
      desc: 'Ein praktischer Workflow für vergilbte, ausgewaschene Abzüge: scannen, korrigieren, schärfen, hochskalieren.',
      body: `<p>Alte Familienabzüge leiden meist an drei Dingen: Das Papier vergilbt, der Kontrast wäscht aus, das Korn zieht ein. Die gute Nachricht: Alle drei reagieren gut auf automatische Korrektur.</p><h2>1. Eine gute digitale Kopie erstellen</h2><p>Möglichst mit 300 dpi oder mehr scannen. Kein Scanner? Ein Handyfoto bei hellem, gleichmäßigem, indirektem Licht genügt — Blitz und Schatten vermeiden.</p><h2>2. Mit der lokalen Korrektur beginnen</h2><p>Foto auf Aixuno Restore hochladen. Die Verblassen-Korrektur entfernt per Grauwelt-Weißabgleich den Gelbstich, automatische Pegel strecken das Histogramm zurück. Bei den meisten Abzügen allein schon ein dramatischer Fortschritt.</p><h2>3. Behutsam schärfen</h2><p>Die Schärfung moderat halten: Zu viel erzeugt Halos um Gesichter und verstärkt sichtbares Korn. Bei rauschigem Scan zuerst Kratzer- & Rauschentfernung einschalten, dann schärfen.</p><h2>4. KI für Gesichter und kleine Abzüge</h2><p>Wirken Gesichter weich oder ist das Original klein, klicken Sie auf KI-Verbesserung. GFPGAN baut Gesichtsdetails wieder auf, Real-ESRGAN skaliert 2–4× hoch — so lässt das Foto sich erneut drucken.</p><h2>5. Speichern und archivieren</h2><p>PNG herunterladen, den Originalscan unangetastet lassen und beide aufbewahren. Künftige Werkzeuge werden nur besser.</p>`,
    },
  },
  {
    slug: 'scratch-and-dust-repair',
    en: {
      title: 'Fix Scratches, Dust and Grain in Old Photos',
      desc: 'When median smoothing is enough and when AI restoration is worth the wait.',
      body: `<p>Scratches and dust show up as thin bright or dark lines, while grain looks like uniform speckle. They need slightly different handling.</p><h2>How the local tool helps</h2><p>The scratch & noise slider applies a 3×3 median filter: every pixel is replaced by the median of its neighborhood, which removes isolated specks without blurring real edges as much as a blur would. Strength is blended with the original so detail is preserved.</p><h2>Use it sparingly</h2><p>Start at a low value and inspect the before/after slider. Too much median filtering gives skin a plastic look and can erase fine detail like hair and fabric texture.</p><h2>When to choose AI instead</h2><p>Deep scratches that cross faces, large stained areas, or cracks need content-aware reconstruction. AI Enhance with GFPGAN rebuilds facial features that simple filters cannot recover.</p><h2>Prevention for the next scan</h2><p>Wipe prints with a clean, dry, soft cloth before scanning and clean the scanner glass. Removing dust physically is always better than removing it digitally.</p>`,
    },
    zh: {
      title: '修复老照片的划痕、灰尘与颗粒',
      desc: '什么时候中值平滑足够，什么时候值得等待 AI 修复。',
      body: `<p>划痕和灰尘通常表现为细亮线或暗线，颗粒则像均匀的斑点。它们的处理方式略有不同。</p><h2>本地工具如何帮忙</h2><p>划痕与噪点滑块使用 3×3 中值滤波：每个像素被邻域的中值替换，可以去除孤立斑点，同时比模糊更好地保留真实边缘。强度会与原图混合，保留更多细节。</p><h2>少量使用</h2><p>从较低数值开始，拖动前后对比滑块检查。中值滤波过度会让皮肤有塑料感，并抹掉头发、织物纹理等细节。</p><h2>什么时候改用 AI</h2><p>穿过人脸的深划痕、大面积污渍或裂纹需要内容感知重建。AI 增强中的 GFPGAN 能重建简单滤镜无法恢复的面部特征。</p><h2>下次扫描前的预防</h2><p>扫描前用干净、干燥、柔软的布擦拭照片，并清洁扫描仪玻璃。物理除尘永远比数字除尘更好。</p>`,
    },
    ko: {
      title: '옛날 사진의 흠집·먼지·입자 복원하기',
      desc: '미디언 스무딩으로 충분한 경우와 AI 복원을 기다릴 만한 경우.',
      body: `<p>흠집과 먼지는 가늘고 밝거나 어두운 선으로 나타나고, 입자는 고른 반점처럼 보입니다. 처리 방식은 조금 다릅니다.</p><h2>로컬 도구의 원리</h2><p>흠집·입자 슬라이더는 3×3 미디언 필터를 적용합니다. 각 픽셀이 주변 픽셀의 중앙값으로 대체되어, 블러보다 실제 윤곽을 덜 흐리면서 고립된 반점을 제거합니다. 강도는 원본과 혼합되어 디테일을 지킵니다.</p><h2>아껴서 사용하기</h2><p>낮은 값에서 시작해 비포/애프터 슬라이더로 확인하세요. 미디언 필터를 과하게 적용하면 피부가 플라스틱처럼 보이고, 머리카락이나 직물 결 같은 섬세한 디테일이 지워질 수 있습니다.</p><h2>AI를 선택해야 할 때</h2><p>얼굴을 가로지르는 깊은 흠집, 넓은 얼룩, 균열은 콘텐츠 인식 재구성이 필요합니다. AI 향상의 GFPGAN은 단순 필터로는 되살릴 수 없는 얼굴 특징을 재구성합니다.</p><h2>다음 스캔을 위한 예방</h2><p>스캔 전에 깨끗하고 마른 부드러운 천으로 인화지를 닦고, 스캐너 유리도 깨끗이 닦으세요. 물리적인 먼지 제거가 디지털 제거보다 항상 낫습니다.</p>`,
    },
    ja: {
      title: '古い写真のキズ・ホコリ・粒状感を直す',
      desc: 'メディアン平滑化で済む場合と、AI 復元を待つ価値がある場合。',
      body: `<p>キズとホコリは細い明るい線または暗い線として現れ、粒状感は均一な斑点に見えます。処理の仕方は少し異なります。</p><h2>ローカルツールの原理</h2><p>キズ・ノイズのスライダーは 3×3 メディアンフィルタを適用します。各ピクセルが近傍の中央値に置き換わるため、孤立した斑点を、ぼかしよりも実輪郭を崩さずに除去できます。強度は元画像とブレンドされ、ディテールが保たれます。</p><h2>控えめに使う</h2><p>低い値から始め、ビフォー/アフターのスライダーで確認してください。メディアン処理が過ぎると肌がプラスチックっぽくなり、髪や布地の質感などの細部が消えることがあります。</p><h2>AI に切り替えるべき時</h2><p>顔を横切る深いキズ、広範囲のシミ、ひび割れは、内容を認識した再構築が必要です。AI 拡張の GFPGAN は、単純なフィルタでは復元できない顔の特徴を再構築します。</p><h2>次回スキャンに向けた予防</h2><p>スキャン前に、きれいで乾いた柔らかい布でプリントを拭き、スキャナーのガラスも清掃してください。ホコリは物理的に除去する方が、デジタルで除去するより常に優れています。</p>`,
    },
    fr: {
      title: 'Corriger rayures, poussière et grain',
      desc: 'Quand le lissage médian suffit — et quand la restauration IA vaut l’attente.',
      body: `<p>Rayures et poussière apparaissent comme de fines lignes claires ou sombres, le grain comme un chatoiement uniforme. Le traitement diffère légèrement.</p><h2>Ce que fait l’outil local</h2><p>Le curseur rayures & bruit applique un filtre médian 3×3 : chaque pixel devient la médiane de son voisinage, ce qui supprime les points isolés sans flouter les vrais contours comme un flou classique. La force est fondue avec l’original pour préserver les détails.</p><h2>À utiliser avec parcimonie</h2><p>Partez d’une valeur basse et inspectez avec le curseur avant/après. Trop de filtrage médian donne un aspect plastique à la peau et peut effacer des détails fins comme les cheveux et les textiles.</p><h2>Quand passer à l’IA</h2><p>Les rayures profondes traversant les visages, les grandes taches ou les fissures exigent une reconstruction sensible au contenu. L’amélioration IA avec GFPGAN reconstruit des traits du visage qu’aucun filtre simple ne retrouve.</p><h2>Prévention pour le prochain scan</h2><p>Essuyez les tirages avec un chiffon propre, sec et doux avant numérisation, et nettoyez la vitre du scanner. Retirer la poussière physiquement vaut toujours mieux que numériquement.</p>`,
    },
    de: {
      title: 'Kratzer, Staub und Korn in alten Fotos korrigieren',
      desc: 'Wann Mittelungsglättung reicht — und wann sich die KI-Restaurierung lohnt.',
      body: `<p>Kratzer und Staub zeigen sich als dünne helle oder dunkle Linien, Korn als gleichmäßiges Sprenkel. Die Behandlung unterscheidet sich leicht.</p><h2>Was das lokale Werkzeug tut</h2><p>Der Kratzer- & Rausch-Slider wendet einen 3×3-Medianfilter an: Jedes Pixel wird durch den Median seiner Nachbarschaft ersetzt — das entfernt isolierte Flecken, ohne echte Kanten so stark zu verwischen wie ein Weichzeichner. Die Stärke wird mit dem Original gemischt, Details bleiben erhalten.</p><h2>Sparsam einsetzen</h2><p>Starten Sie mit niedrigen Werten und prüfen Sie mit dem Vorher/Nachher-Slider. Zu viel Medianfilterung lässt Haut plastisch wirken und kann feine Details wie Haare und Stofftextur auslöschen.</p><h2>Wann die KI besser ist</h2><p>Tiefe Kratzer über Gesichtern, großflächige Flecken oder Risse brauchen inhaltsbewusste Rekonstruktion. Die KI-Verbesserung mit GFPGAN stellt Gesichtszüge wieder her, die einfache Filter nicht zurückholen.</p><h2>Vorbeugen für den nächsten Scan</h2><p>Abzüge vor dem Scannen mit sauberem, trockenem, weichem Tuch abwischen und die Scannerplatte reinigen. Staub physisch zu entfernen ist immer besser als digital.</p>`,
    },
  },
  {
    slug: 'ai-restore-vs-local-fix',
    en: {
      title: 'AI Restore vs Local Fix: Which Should You Use?',
      desc: 'Compare speed, privacy and restoration quality between local browser fixes and AI Enhance.',
      body: `<p>Aixuno Restore offers two engines on purpose: an instant local fix and a heavier AI Enhance. Picking the right one saves time and protects privacy.</p><h2>Speed</h2><p>The local fix is nearly instant, even for large photos. AI Enhance typically takes 10–60 seconds because the models run on CPU.</p><h2>Privacy</h2><p>Local processing never uploads anything — ideal for sensitive family photos. AI Enhance uploads once and deletes both upload and result within 24 hours.</p><h2>What each is good at</h2><p>Local: yellowing, fading, low contrast, light grain, mild softness. AI: facial detail reconstruction, 2×–4× upscaling, deeper damage.</p><h2>A practical rule</h2><p>Try the local fix first and look at the before/after slider. If faces still lack detail or the print is too small to use, run AI Enhance on that photo.</p>`,
    },
    zh: {
      title: 'AI 修复与本地修复，该用哪一个？',
      desc: '对比本地浏览器修复与 AI 增强在速度、隐私与修复质量上的差异。',
      body: `<p>Aixuno 老照片修复特意提供两种引擎：即时的本地修复与更重的 AI 增强。选对工具既省时间又保护隐私。</p><h2>速度</h2><p>本地修复几乎即时完成，即使是大图。AI 增强通常需要 10–60 秒，因为模型使用 CPU 推理。</p><h2>隐私</h2><p>本地处理不上传任何内容，适合敏感的家庭照片。AI 增强只上传一次，上传与结果均在 24 小时内删除。</p><h2>各自擅长什么</h2><p>本地：泛黄、褪色、对比度低、轻度颗粒、轻微模糊。AI：面部细节重建、2–4 倍超分、更深的损伤。</p><h2>实用原则</h2><p>先用本地修复并查看前后对比。如果人脸细节仍然不足，或照片太小无法使用，再对该照片运行 AI 增强。</p>`,
    },
    ko: {
      title: 'AI 복원 vs 로컬 보정, 무엇을 써야 할까요?',
      desc: '로컬 브라우저 보정과 AI 향상의 속도·프라이버시·복원 품질을 비교합니다.',
      body: `<p>Aixuno Restore는 의도적으로 두 가지 엔진을 제공합니다. 즉시 결과를 내는 로컬 보정과 더 깊이 들어가는 AI 향상입니다. 상황에 맞게 고르면 시간도 아끼고 프라이버시도 지킬 수 있습니다.</p><h2>속도</h2><p>로컬 보정은 큰 사진에서도 거의 즉시 끝납니다. AI 향상은 모델이 CPU에서 실행되기 때문에 보통 10–60초 걸립니다.</p><h2>프라이버시</h2><p>로컬 처리는 아무것도 업로드하지 않아 민감한 가족사진에 가장 적합합니다. AI 향상은 한 번만 업로드되며, 업로드 파일과 결과 모두 24시간 이내에 삭제됩니다.</p><h2>각각 잘하는 일</h2><p>로컬: 변색, 누렇게 바램, 낮은 대비, 가벼운 입자, 살짝 흐릿함. AI: 얼굴 디테일 재구성, 2배–4배 업스케일, 더 깊은 손상.</p><h2>실전 요령</h2><p>먼저 로컬 보정을 적용하고 비포/애프터 슬라이더로 확인하세요. 얼굴 디테일이 여전히 부족하거나 사진이 너무 작아 쓰기 어렵다면, 그 사진에만 AI 향상을 사용하세요.</p>`,
    },
    ja: {
      title: 'AI 復元とローカル修正、どちらを使う？',
      desc: 'ローカル修正と AI 拡張の速度・プライバシー・復元品質を比較します。',
      body: `<p>Aixuno Restore はあえて2つのエンジンを用意しています。即時のローカル修正と、より重い AI 拡張です。正しく選べば時間の節約になり、プライバシーも守れます。</p><h2>速度</h2><p>ローカル修正は大きな写真でもほぼ一瞬。AI 拡張はモデルが CPU で動くため、通常 10～60 秒かかります。</p><h2>プライバシー</h2><p>ローカル処理は何もアップロードしません——センシティブな家族写真に最適です。AI 拡張は一度だけアップロードされ、送信と結果の両方が24時間以内に削除されます。</p><h2>それぞれの得意分野</h2><p>ローカル：黄ばみ、色あせ、低コントラスト、軽い粒状感、かすかなぼけ。AI：顔の再構築、2～4倍のアップスケール、より深い損傷。</p><h2>実用ルール</h2><p>まずローカル修正を試し、ビフォー/アフターのスライダーで確認。それでも顔にディテールが足りない、またはプリントが小さすぎて使えない場合、その写真だけ AI 拡張を実行しましょう。</p>`,
    },
    fr: {
      title: 'Restauration IA ou retouche locale : que choisir ?',
      desc: 'Comparez vitesse, confidentialité et qualité entre la retouche locale et l’amélioration IA.',
      body: `<p>Aixuno Restore propose volontairement deux moteurs : une retouche locale instantanée et une amélioration IA plus lourde. Bien choisir fait gagner du temps et protège votre vie privée.</p><h2>Vitesse</h2><p>La retouche locale est quasi instantanée, même sur de grandes photos. L’amélioration IA prend généralement 10–60 secondes, les modèles tournant sur CPU.</p><h2>Confidentialité</h2><p>Le traitement local ne téléverse rien — idéal pour les photos de famille sensibles. L’amélioration IA envoie une fois, puis supprime envoi et résultat sous 24 heures.</p><h2>Points forts respectifs</h2><p>Local : jaunissement, délavage, faible contraste, grain léger, flou léger. IA : reconstruction des visages, upscaling 2×–4×, dégâts plus profonds.</p><h2>Règle pratique</h2><p>Essayez d’abord la retouche locale et regardez le curseur avant/après. Si les visages manquent toujours de détail ou si le tirage est trop petit, lancez l’amélioration IA sur cette photo.</p>`,
    },
    de: {
      title: 'KI-Restaurierung vs. lokale Korrektur: Was nehmen?',
      desc: 'Geschwindigkeit, Datenschutz und Restaurierungsqualität im Vergleich.',
      body: `<p>Aixuno Restore bietet bewusst zwei Engines: die sofortige lokale Korrektur und die schwerere KI-Verbesserung. Die richtige Wahl spart Zeit und schützt die Privatsphäre.</p><h2>Geschwindigkeit</h2><p>Die lokale Korrektur ist selbst bei großen Fotos quasi sofort fertig. Die KI-Verbesserung dauert typischerweise 10–60 Sekunden, da die Modelle auf CPU laufen.</p><h2>Datenschutz</h2><p>Lokale Verarbeitung lädt nichts hoch — ideal für sensible Familienfotos. Die KI-Verbesserung lädt einmal hoch und löscht Upload und Ergebnis innerhalb von 24 Stunden.</p><h2>Stärken</h2><p>Lokal: Vergilbung, Verblassen, niedriger Kontrast, leichtes Korn, leichte Unschärfe. KI: Gesichtsrekonstruktion, 2–4× Upscaling, tiefere Schäden.</p><h2>Praktische Regel</h2><p>Zuerst die lokale Korrektur probieren und den Vorher/Nachher-Slider prüfen. Fehlen Gesichtsdetails weiterhin oder ist der Abzug zu klein, führen Sie für dieses Foto die KI-Verbesserung aus.</p>`,
    },
  },
  {
    slug: 'phone-photo-restore-tips',
    en: {
      title: 'Phone Photo Tips for Better Restoration',
      desc: 'How to photograph old prints with your phone so restoration works better.',
      body: `<p>The quality of your digital copy limits everything that follows. A few small habits make a big difference.</p><h2>Use even, indirect light</h2><p>Daylight near a window is ideal. Avoid direct sun, flash and mixed lighting, which cause glare and color casts that are hard to correct.</p><h2>Shoot straight down</h2><p>Hold the phone parallel to the print. Tilted shots stretch the image and reduce effective resolution on one side.</p><h2>Fill the frame, but do not crop into the photo</h2><p>Leave a small border around the print. You can crop later; you cannot recover detail that was never captured.</p><h2>Keep the print flat</h2><p>Place it on a flat surface and smooth curled corners gently with clean, dry hands or a heavy book for a few minutes.</p><h2>Then restore</h2><p>Upload to Aixuno Restore, start with the local fix, and use AI Enhance only when faces or small details still look soft.</p>`,
    },
    zh: {
      title: '手机翻拍技巧，让修复效果更好',
      desc: '如何用手机翻拍老照片：光线、角度与分辨率的实用技巧，让翻拍底子更好，后续 AI 修复事半功倍。',
      body: `<p>数字副本的质量决定了后续修复的上限。几个小习惯能带来很大差别。</p><h2>使用均匀、间接的光线</h2><p>窗边的自然光最理想。避免直射阳光、闪光灯和混合光源，它们会产生难以校正的反光与色偏。</p><h2>垂直向下拍摄</h2><p>让手机与照片保持平行。倾斜拍摄会拉伸画面，并降低一侧的有效分辨率。</p><h2>画面填满，但不要裁进照片</h2><p>在照片四周留一点边距。之后可以再裁剪，但未拍到的细节无法找回。</p><h2>保持照片平整</h2><p>把照片放在平面上，用干净干燥的双手或厚书轻压几分钟，抚平卷角。</p><h2>然后开始修复</h2><p>上传到 Aixuno 老照片修复，先用本地修复，仅当人脸或小细节仍然模糊时再使用 AI 增强。</p>`,
    },
    ko: {
      title: '복원 효과를 높이는 휴대폰 촬영 요령',
      desc: '휴대폰으로 옛날 인화지를 잘 촬영하는 방법으로 복원 결과까지 개선하세요.',
      body: `<p>디지털 사본의 품질이 이후 모든 결과의 한계를 정합니다. 작은 습관 몇 가지가 큰 차이를 만듭니다.</p><h2>고른 간접광 사용하기</h2><p>창가의 자연광이 가장 좋습니다. 직사광선, 플래시, 혼합 조명은 보정하기 어려운 반사와 색캐스트를 만들므로 피하세요.</p><h2>정면에서 수직으로 촬영하기</h2><p>휴대폰을 인화지와 평행하게 두세요. 기울어진 촬영은 이미지를 늘어나게 하고 한쪽의 실효 해상도를 떨어뜨립니다.</p><h2>화면을 채우되, 사진을 잘라내지 않기</h2><p>인화지 주위에 작은 여백을 남기세요. 나중에 잘라낼 수는 있지만, 담지 못한 디테일은 되살릴 수 없습니다.</p><h2>인화지를 평평하게 유지하기</h2><p>평평한 곳에 놓고, 깨끗하고 마른 손이나 두꺼운 책으로 몇 분간 살며시 눌러 뒤집힌 귀퉁이를 펴주세요.</p><h2>그다음 복원하기</h2><p>Aixuno Restore에 업로드하고 로컬 보정으로 시작하세요. 얼굴이나 작은 디테일이 여전히 흐릿할 때만 AI 향상을 사용하세요.</p>`,
    },
    ja: {
      title: '復元効果を高めるスマホ撮影のコツ',
      desc: '古いプリントをスマホで上手に撮る方法で、復元結果まで良くしましょう。',
      body: `<p>デジタルコピーの品質が、その後すべての上限を決めます。小さな習慣が大きな差を生みます。</p><h2>均一な間接光を使う</h2><p>窓際の自然光が理想的です。直射日光・フラッシュ・混合光源は、補正しづらい反射と色かぶりを生むため避けてください。</p><h2>真上から真っすぐ撮る</h2><p>スマホをプリントと平行に保ちます。傾いた撮影は画像を引き伸ばし、片側の実効解像度を下げてしまいます。</p><h2>画面を埋めるが、写真を切り込まない</h2><p>プリントの周りに少し余白を残します。後から切り取ることはできても、撮られていないディテールは取り戻せません。</p><h2>プリントを平らに保つ</h2><p>平らな場所に置き、きれいで乾いた両手や分厚い本で数分やさしく抑えて、丸まった角を伸ばしてください。</p><h2>そして復元へ</h2><p>Aixuno Restore にアップロードし、まずローカル修正から始める。顔や細部がまだぼやしているときだけ AI 拡張を使いましょう。</p>`,
    },
    fr: {
      title: 'Conseils photo smartphone pour une meilleure restauration',
      desc: 'Comment photographier les vieux tirages avec votre téléphone pour de meilleurs résultats.',
      body: `<p>La qualité de votre copie numérique borne tout ce qui suit. Quelques petites habitudes changent tout.</p><h2>Une lumière indirecte et uniforme</h2><p>La lumière du jour près d’une fenêtre est idéale. Évitez plein soleil, flash et lumières mêlées : ils créent reflets et dominantes difficiles à corriger.</p><h2>Tirez bien d’aplomb</h2><p>Tenez le téléphone parallèle au tirage. Un cadrage incliné étire l’image et réduit la résolution utile d’un côté.</p><h2>Remplissez le cadre, sans rogner la photo</h2><p>Laissez une petite marge autour du tirage. Vous rognerez plus tard ; on ne récupère jamais des détails jamais capturés.</p><h2>Gardez le tirage bien à plat</h2><p>Posé sur une surface plane ; lissez doucement les coins gondolés avec des mains propres et sèches, ou sous un gros livre quelques minutes.</p><h2>Restaurez ensuite</h2><p>Téléversez sur Aixuno Restore, commencez par la retouche locale, et n’utilisez l’amélioration IA que si les visages ou petits détails restent mous.</p>`,
    },
    de: {
      title: 'Handyfoto-Tipps für bessere Restaurierung',
      desc: 'Wie Sie alte Abzüge mit dem Handy fotografieren, damit die Restaurierung besser gelingt.',
      body: `<p>Die Qualität der digitalen Kopie begrenzt alles Weitere. Kleine Gewohnheiten machen einen großen Unterschied.</p><h2>Gleichmäßiges, indirektes Licht nutzen</h2><p>Tageslicht am Fenster ist ideal. Vermeiden Sie direkte Sonne, Blitz und Mischlicht — sie erzeugen schwer korrigierbare Reflexionen und Farbstiche.</p><h2>Genau von oben fotografieren</h2><p>Das Handy parallel zum Abzug halten. Geneigte Aufnahmen strecken das Bild und senken die effektive Auflösung auf einer Seite.</p><h2>Den Rahmen füllen, aber nicht ins Foto schneiden</h2><p>Ein kleiner Rand um den Abzug bleibt. Später lässt sich zuschneiden — nie erfasste Details sind unwiederbringlich.</p><h2>Den Abzug flach halten</h2><p>Auf ebener Fläche legen und gekräuselte Ecken mit sauberen, trockenen Händen oder einem dicken Buch sanft einige Minuten glätten.</p><h2>Dann restaurieren</h2><p>Auf Aixuno Restore hochladen, mit der lokalen Korrektur beginnen — KI-Verbesserung nur nutzen, wenn Gesichter oder feine Details noch weich wirken.</p>`,
    },
  },
];

// 语言注册表：每站新增语言时在此扩展一次即可
const LANGS = ['en', 'zh', 'ko', 'ja', 'fr', 'de'];
const L10N = {
  en: { htmlLang: 'en', hrefLang: 'en', dir: '', inLanguage: 'en', brandSite: 'Restore', navGuides: 'Guides', navTool: 'Restore tool', footerAbout: 'About', footerContact: 'Contact', footerPrivacy: 'Privacy', footerTerms: 'Terms', footerDisclaimer: 'Disclaimer', footerChangelog: 'Changelog', home: 'Home', guides: 'Guides' },
  zh: { htmlLang: 'zh-CN', hrefLang: 'zh-CN', dir: '/zh', inLanguage: 'zh-CN', brandSite: '老照片修复', navGuides: '修复教程', navTool: '修复工具', footerAbout: '关于', footerContact: '联系我们', footerPrivacy: '隐私', footerTerms: '条款', footerDisclaimer: '免责声明', footerChangelog: '更新日志', home: '首页', guides: '修复教程' },
  ko: { htmlLang: 'ko', hrefLang: 'ko-KR', dir: '/ko', inLanguage: 'ko-KR', brandSite: '옛날사진 복원', navGuides: '복원 가이드', navTool: '복원 도구', footerAbout: '소개', footerContact: '문의하기', footerPrivacy: '개인정보', footerTerms: '약관', footerDisclaimer: '면책조항', footerChangelog: '업데이트 내역', home: '홈', guides: '복원 가이드' },
  ja: { htmlLang: 'ja', hrefLang: 'ja', dir: '/ja', inLanguage: 'ja', brandSite: '写真復元', navGuides: 'ガイド', navTool: '復元ツール', footerAbout: '概要', footerContact: 'お問い合わせ', footerPrivacy: 'プライバシー', footerTerms: '利用規約', footerDisclaimer: '免責事項', footerChangelog: '更新履歴', home: 'ホーム', guides: 'ガイド' },
  fr: { htmlLang: 'fr', hrefLang: 'fr', dir: '/fr', inLanguage: 'fr', brandSite: 'Restauration', navGuides: 'Guides', navTool: 'Outil de restauration', footerAbout: 'À propos', footerContact: 'Contact', footerPrivacy: 'Confidentialité', footerTerms: 'Conditions', footerDisclaimer: 'Avertissement', footerChangelog: 'Modifications', home: 'Accueil', guides: 'Guides' },
  de: { htmlLang: 'de', hrefLang: 'de', dir: '/de', inLanguage: 'de', brandSite: 'Fotorestaurierung', navGuides: 'Anleitungen', navTool: 'Restaurierungswerkzeug', footerAbout: 'Über uns', footerContact: 'Kontakt', footerPrivacy: 'Datenschutz', footerTerms: 'Nutzungsbedingungen', footerDisclaimer: 'Haftungsausschluss', footerChangelog: 'Änderungsprotokoll', home: 'Startseite', guides: 'Anleitungen' },
};

function layout({ lang, title, desc, path, body, isGuide, howTo }) {
  const L = L10N[lang];
  const canonical = `https://restore.aixuno.com${L.dir}${path}`;
  const altLinks = LANGS.map(
    (l) => `<link rel="alternate" hreflang="${L10N[l].hrefLang}" href="https://restore.aixuno.com${L10N[l].dir}${path}" />`
  ).join('');
  const enUrl = `https://restore.aixuno.com${path}`;
  const cssHref = '/src/site.css';
  const siteName = 'Aixuno Restore';
  const homeUrl = `https://restore.aixuno.com/${L.dir ? `${L.dir}/` : ''}`;
  const isGuideIndex = path === '/guides/index.html';
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: L.home, item: homeUrl },
  ];
  if (isGuide || isGuideIndex) {
    crumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: L.guides,
      item: `https://restore.aixuno.com/${L.dir ? `${L.dir}/` : ''}guides/`,
    });
    crumbs.push({ '@type': 'ListItem', position: 3, name: title, item: canonical });
  } else {
    crumbs.push({ '@type': 'ListItem', position: 2, name: title, item: canonical });
  }
  const ldGraph = [];
  if (isGuide && !isGuideIndex) {
    ldGraph.push({
      '@type': 'Article',
      headline: title,
      description: desc,
      url: canonical,
      image: 'https://restore.aixuno.com/og-image.png',
      inLanguage: L.inLanguage,
      author: { '@type': 'Organization', name: 'Aixuno', url: 'https://md.aixuno.com/' },
      publisher: { '@type': 'Organization', name: siteName, url: 'https://restore.aixuno.com/' },
      datePublished: '2026-11-01',
      dateModified: '2026-11-26',
      mainEntityOfPage: canonical,
      isAccessibleForFree: true,
    });
  } else if (isGuideIndex) {
    ldGraph.push({
      '@type': 'CollectionPage',
      name: title,
      description: desc,
      url: canonical,
      inLanguage: L.inLanguage,
      isPartOf: { '@type': 'WebSite', name: siteName, url: 'https://restore.aixuno.com/' },
    });
  } else {
    ldGraph.push({
      '@type': 'WebPage',
      name: title,
      description: desc,
      url: canonical,
      inLanguage: L.inLanguage,
      isPartOf: { '@type': 'WebSite', name: siteName, url: 'https://restore.aixuno.com/' },
      publisher: { '@type': 'Organization', name: siteName, url: 'https://restore.aixuno.com/' },
    });
  }
  ldGraph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs });
  if (howTo) {
    ldGraph.push(howTo);
  }
  const structuredData = JSON.stringify({ '@context': 'https://schema.org', '@graph': ldGraph });
  const homeLink = path.startsWith('/guides') ? '../index.html' : './index.html';
  const guidesLink = path.startsWith('/guides') ? './index.html' : './guides/index.html';
  return `<!doctype html>
<html lang="${L.htmlLang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title} | Aixuno</title>
    <meta name="description" content="${desc}" />
    <meta name="theme-color" content="#4f46e5" />
    <link rel="canonical" href="${canonical}" />
    ${altLinks}
    <link rel="alternate" hreflang="x-default" href="${enUrl}" />
    <meta property="og:type" content="${isGuide ? 'article' : 'website'}" />
    <meta property="og:site_name" content="Aixuno Restore" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="https://restore.aixuno.com/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="https://restore.aixuno.com/og-image.png" />
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='6' fill='%234f46e5'/%3E%3Cpath fill='%23fff' d='M12 4.5A5.5 5.5 0 0 0 6.5 10c0 1.2.4 2.3 1 3.2l-2 3.3h3.1l1.5 2.5 2.6-4.4A5.5 5.5 0 1 0 12 4.5Zm0 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z'/%3E%3C/svg%3E" />
    <link rel="stylesheet" href="${cssHref}" />
<script type="application/ld+json">${structuredData}</script>
</head>
  <body>
    <div id="network" class="network"></div>
    <header class="site-header">
      <div class="site-header__inner container">
        <a class="brand" href="${homeLink}"><span class="brand__mark">A</span>Aixuno <span class="brand__site">${L.brandSite}</span></a>
        <nav class="mini-nav">
          <a href="${homeLink}#workspace">${L.navTool}</a>
          <a href="${guidesLink}">${L.navGuides}</a>
        </nav>
        <div class="lang-switch" id="lang-switch" role="group" aria-label="Language"></div>
      </div>
    </header>
    <main id="main-content">
      <section class="section">
        <div class="container prose">
          <h1>${title}</h1>
          ${body}
        </div>
      </section>
    </main>
    <footer class="site-footer">
      <div class="container site-footer__inner">
        <span>© 2026 Aixuno</span>
        <span class="footer-links">
          <a href="${homeLink.replace('index.html', 'about.html')}">${L.footerAbout}</a>
          <a href="${homeLink.replace('index.html', 'contact.html')}">${L.footerContact}</a>
          <a href="${homeLink.replace('index.html', 'privacy.html')}">${L.footerPrivacy}</a>
          <a href="${homeLink.replace('index.html', 'terms.html')}">${L.footerTerms}</a>
          <a href="${homeLink.replace('index.html', 'disclaimer.html')}">${L.footerDisclaimer}</a>
          <a href="${homeLink.replace('index.html', 'changelog.html')}">${L.footerChangelog}</a>
        </span>
      </div>
    </footer>
    <script type="module">
      import { initPage } from '/src/main.js';
      initPage('restore');
    </script>
  </body>
</html>
`;
}

// HowTo JSON-LD for step-by-step guides (en edition first, per the GEO plan's
// language tiering). Other locales reuse the en steps when a translation
// object is not provided.
const HOWTO_BY_SLUG = {
  'restore-faded-family-photos': {
    name: 'How to restore faded family photos online',
    desc: 'A practical workflow for yellowed, washed-out family prints: scan, correct, sharpen and upscale.',
    steps: [
      ['Get a good digital copy', 'Scan at 300 dpi or higher if you can; otherwise photograph the print in bright, even, indirect light — no flash, no shadows.'],
      ['Start with the local fix', 'Upload the photo to Aixuno Restore (restore.aixuno.com): fade correction removes the yellow cast and auto levels restore full contrast — free, in your browser.'],
      ['Add sharpening carefully', 'Keep sharpening moderate; too much creates halos and amplifies grain. Turn on scratch & noise removal first on noisy scans.'],
      ['Use AI for faces and small prints', 'When faces look soft or the original is small, click AI Enhance — GFPGAN rebuilds facial detail and Real-ESRGAN upscales 2×–4×.'],
      ['Save and archive', 'Download the PNG, keep the original scan untouched, and store both.'],
    ],
  },
};

function buildHowTo(lang, slug, title, canonical) {
  const h = HOWTO_BY_SLUG[slug];
  if (!h) return null;
  return {
    '@type': 'HowTo',
    name: h.name,
    description: h.desc,
    url: canonical,
    inLanguage: L10N[lang].inLanguage,
    isAccessibleForFree: true,
    tool: [{ '@type': 'HowToTool', name: 'Aixuno Restore' }],
    step: h.steps.map(([name, text], i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name,
      text,
    })),
  };
}

function writePage(lang, slug, data, isGuide) {
  const path = `${isGuide ? '/guides' : ''}/${slug}.html`;
  const canonical = `https://restore.aixuno.com${L10N[lang].dir}${path}`;
  const howTo = isGuide ? buildHowTo(lang, slug, data.title, canonical) : undefined;
  const html = layout({ lang, title: data.title, desc: data.desc, path, body: data.body, isGuide, howTo });
  const file = join(root, L10N[lang].dir.replace(/^\//, ''), isGuide ? 'guides' : '', `${slug}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  return path;
}

const written = [];

for (const page of SUPPORT) {
  for (const lang of LANGS) {
    written.push(writePage(lang, page.slug, page[lang], false));
  }
}

for (const guide of GUIDES) {
  for (const lang of LANGS) {
    written.push(writePage(lang, guide.slug, guide[lang], true));
  }
}

for (const lang of LANGS) {
  const data = {
    en: {
      title: 'Photo Restoration Guides',
      desc: 'Step-by-step guides for restoring old photos: fading, scratches, AI vs local fixes and phone scanning tips.',
      body: `<p>Practical walkthroughs for the most common restoration tasks.</p><ul>${GUIDES.map((g) => `<li><a href="./${g.slug}.html">${g.en.title}</a> — ${g.en.desc}</li>`).join('')}</ul>`,
    },
    zh: {
      title: '照片修复教程',
      desc: '老照片修复实操指南：褪色、划痕、AI 与本地修复对比、手机翻拍技巧。',
      body: `<p>针对常见修复任务的实操指南。</p><ul>${GUIDES.map((g) => `<li><a href="./${g.slug}.html">${g.zh.title}</a> — ${g.zh.desc}</li>`).join('')}</ul>`,
    },
    ko: {
      title: '사진 복원 가이드',
      desc: '옛날 사진 복원 실전 가이드: 변색, 흠집, AI와 로컬 비교, 휴대폰 촬영 요령.',
      body: `<p>가장 흔한 복원 작업을 위한 실전 가이드입니다.</p><ul>${GUIDES.map((g) => `<li><a href="./${g.slug}.html">${g.ko.title}</a> — ${g.ko.desc}</li>`).join('')}</ul>`,
    },
    ja: {
      title: '写真復元ガイド',
      desc: '古い写真の復元実践ガイド：色あせ、キズ、AI とローカルの比較、スマホ撮影のコツ。',
      body: `<p>よくある復元タスクのための実践ガイドです。</p><ul>${GUIDES.map((g) => `<li><a href="./${g.slug}.html">${g.ja.title}</a> — ${g.ja.desc}</li>`).join('')}</ul>`,
    },
    fr: {
      title: 'Guides de restauration photo',
      desc: 'Guides pratiques : délavage, rayures, IA vs local, conseils de photo au téléphone.',
      body: `<p>Des parcours pratiques pour les tâches de restauration courantes.</p><ul>${GUIDES.map((g) => `<li><a href="./${g.slug}.html">${g.fr.title}</a> — ${g.fr.desc}</li>`).join('')}</ul>`,
    },
    de: {
      title: 'Anleitungen zur Fotorestaurierung',
      desc: 'Praktische Anleitungen: Verblassen, Kratzer, KI vs. lokal, Handyfoto-Tipps.',
      body: `<p>Praktische Rundgänge für häufige Restaurierungsaufgaben.</p><ul>${GUIDES.map((g) => `<li><a href="./${g.slug}.html">${g.de.title}</a> — ${g.de.desc}</li>`).join('')}</ul>`,
    },
  }[lang];
  written.push(writePage(lang, 'index', data, true));
}

const home = readFileSync(join(root, 'index.html'), 'utf8');
const zhHome = home
  .replace('<html lang="en">', '<html lang="zh-CN">')
  .replace(/<title>[^<]*<\/title>/, '<title>老照片修复在线免费 — AI 照片修复 | Aixuno 老照片修复</title>')
  .replace(/<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="免费在线老照片修复。浏览器本地修复褪色、泛黄、划痕与模糊，或用 GFPGAN 与 Real-ESRGAN 进行 AI 深度修复。无需注册，文件 24 小时自动删除。" />')
  .replace(/<link rel="canonical" href="[^"]*" \/>/, '<link rel="canonical" href="https://restore.aixuno.com/zh/" />')
  .replace(/content="Old Photo Restoration Online Free \| Aixuno Restore"/, 'content="老照片修复在线免费 | Aixuno 老照片修复"')
  .replace(/content="Fix fading, scratches and blur in seconds\. Local browser fixes plus AI deep restoration\. Free, no sign-up\."/, 'content="几秒修复褪色、划痕与模糊。本地浏览器修复 + AI 深度修复，免费无需注册。"')
  .replace(/<meta property="og:url" content="[^"]*" \/>/, '<meta property="og:url" content="https://restore.aixuno.com/zh/" />');
mkdirSync(join(root, 'zh'), { recursive: true });
writeFileSync(join(root, 'zh', 'index.html'), zhHome);

// 韩语首页：SEO 关键词采用韩国用户实际搜索习惯（옛날사진 복원 / 사진 복구）
const koHome = home
  .replace('<html lang="en">', '<html lang="ko">')
  .replace(/<title>[^<]*<\/title>/, '<title>옛날사진 복원 무료 — AI 사진 복구 | Aixuno Restore</title>')
  .replace(/<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="바랜 옛날사진을 무료로 온라인에서 복원하세요. 브라우저에서 바로 처리하는 변색·흠집·흐림 보정부터 GFPGAN·Real-ESRGAN AI 딥 복원까지. 가입 불필요, 파일은 24시간 후 자동 삭제됩니다." />')
  .replace(/<link rel="canonical" href="[^"]*" \/>/, '<link rel="canonical" href="https://restore.aixuno.com/ko/" />')
  .replace(/content="Old Photo Restoration Online Free \| Aixuno Restore"/, 'content="옛날사진 무료 복원 | Aixuno Restore"')
  .replace(/content="Fix fading, scratches and blur in seconds\. Local browser fixes plus AI deep restoration\. Free, no sign-up\."/, 'content="변색, 흠집, 흐림을 몇 초 만에 복원합니다. 로컬 브라우저 보정과 AI 딥 복원을 무료로, 가입 없이 이용하세요."')
  .replace(/<meta property="og:url" content="[^"]*" \/>/, '<meta property="og:url" content="https://restore.aixuno.com/ko/" />')
  .replace(/"description": "Free online old photo restoration with local browser fixes and AI deep restoration\."/, '"description": "브라우저 로컬 보정과 AI 딥 복원을 지원하는 무료 온라인 옛날사진 복원 도구."')
  .replace(/"name": "How to restore an old photo online"/, '"name": "옛날사진 온라인에서 복원하는 방법"')
  .replace(/\{ "@type": "HowToStep", "name": "Upload your photo", "text": "Drag in a scanned print or a phone photo of an old picture\." \}/, '{ "@type": "HowToStep", "name": "사진 업로드", "text": "스캔한 인화지나 휴대폰으로 촬영한 옛날 사진을 끌어다 놓으세요." }')
  .replace(/\{ "@type": "HowToStep", "name": "Tune or go AI", "text": "Adjust fade correction, sharpening and scratch smoothing, or click AI Enhance\." \}/, '{ "@type": "HowToStep", "name": "슬라이더 조정 또는 AI 사용", "text": "변색 보정, 선명도, 흠집 완화를 조정하거나 AI 향상을 클릭하세요." }')
  .replace(/\{ "@type": "HowToStep", "name": "Compare and download", "text": "Drag the before\/after slider to inspect the result, then download\." \}/, '{ "@type": "HowToStep", "name": "비교 후 다운로드", "text": "비포/애프터 슬라이더로 결과를 확인한 뒤 다운로드하세요." }');
mkdirSync(join(root, 'ko'), { recursive: true });
writeFileSync(join(root, 'ko', 'index.html'), koHome);

// ja/fr/de 首页：与 zh/ko 同一派生模式（替换 SEO 头部与 HowTo JSON-LD）
const HOME_INTL = {
  ja: {
    htmlLang: 'ja',
    title: '古い写真の無料オンライン復元 — AI 写真修復 | Aixuno Restore',
    desc: '色あせた古い写真を無料でオンライン復元。ブラウザ内のローカル補正で黄ばみ・キズ・ぼけを数秒で改善、GFPGAN・Real-ESRGAN による AI 深度復元も。登録不要、ファイルは24時間後に自動削除。',
    ogSiteName: '古い写真の無料オンライン復元 | Aixuno Restore',
    ogDesc: '色あせ・キズ・ぼけを数秒で修正。ローカルのブラウザ補正と AI 深度復元を、無料・登録不要で。',
    ldDesc: 'ブラウザ内ローカル補正と AI 深度復元に対応する、無料のオンライン古写真復元ツール。',
    howto: {
      name: '古い写真をオンラインで復元する方法',
      s1: { name: '写真をアップロード', text: 'スキャンしたプリントや古い写真のスマホ撮影をドラッグしてください。' },
      s2: { name: '調整または AI へ', text: '色あせ補正・シャープ化・キズ平滑化を調整するか、AI 拡張をクリックしてください。' },
      s3: { name: '比較してダウンロード', text: 'ビフォー/アフターのスライダーで結果を確認してから、ダウンロードしてください。' },
    },
  },
  fr: {
    htmlLang: 'fr',
    title: 'Restauration de vieilles photos gratuite en ligne — IA | Aixuno',
    desc: 'Restaurez gratuitement vos vieilles photos en ligne : correction locale du jaunissement, des rayures et du flou en secondes, plus restauration profonde par IA. Sans inscription.',
    ogSiteName: 'Restauration photo gratuite en ligne | Aixuno Restore',
    ogDesc: 'Corrigez délavage, rayures et flou en quelques secondes. Retouche locale dans le navigateur et restauration IA, gratuites et sans inscription.',
    ldDesc: 'Outil gratuit de restauration de vieilles photos en ligne : retouches locales dans le navigateur et restauration profonde par IA.',
    howto: {
      name: 'Comment restaurer une vieille photo en ligne',
      s1: { name: 'Téléverser la photo', text: 'Glissez un tirage scannisé ou la photo d’un vieux cliché prise au téléphone.' },
      s2: { name: 'Ajuster ou utiliser l’IA', text: 'Réglez le délavage, la netteté et le lissage des rayures, ou cliquez sur Amélioration IA.' },
      s3: { name: 'Comparer et télécharger', text: 'Vérifiez le résultat avec le curseur avant/après, puis téléchargez.' },
    },
  },
  de: {
    htmlLang: 'de',
    title: 'Alte Fotos kostenlos online restaurieren — mit KI | Aixuno Restore',
    desc: 'Alte Fotos kostenlos online restaurieren: lokale Browser-Korrektur von Vergilbung, Kratzern und Unschärfe in Sekunden, plus KI-Tiefenrestaurierung. Ohne Anmeldung, Dateien nach 24h gelöscht.',
    ogSiteName: 'Alte Fotos kostenlos online restaurieren | Aixuno Restore',
    ogDesc: 'Verblassen, Kratzer und Unschärfe in Sekunden korrigieren. Lokale Browser-Korrektur und KI-Restaurierung — kostenlos, ohne Anmeldung.',
    ldDesc: 'Kostenloses Online-Werkzeug zur Restaurierung alter Fotos: lokale Browser-Korrekturen und KI-Tiefenrestaurierung.',
    howto: {
      name: 'So restaurieren Sie ein altes Foto online',
      s1: { name: 'Foto hochladen', text: 'Ziehen Sie einen gescannten Abzug oder ein Handyfoto eines alten Bilds hinein.' },
      s2: { name: 'Justieren oder KI nutzen', text: 'Verblassen-Korrektur, Schärfung und Kratzerglättung anpassen — oder KI-Verbesserung klicken.' },
      s3: { name: 'Vergleichen und herunterladen', text: 'Ergebnis mit dem Vorher/Nachher-Slider prüfen, dann herunterladen.' },
    },
  },
};

for (const [lang, cfg] of Object.entries(HOME_INTL)) {
  const localeHome = home
    .replace('<html lang="en">', `<html lang="${cfg.htmlLang}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${cfg.title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${cfg.desc}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="https://restore.aixuno.com/${lang}/" />`)
    .replace(/content="Old Photo Restoration Online Free \| Aixuno Restore"/, `content="${cfg.ogSiteName}"`)
    .replace(/content="Fix fading, scratches and blur in seconds\. Local browser fixes plus AI deep restoration\. Free, no sign-up\."/, `content="${cfg.ogDesc}"`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="https://restore.aixuno.com/${lang}/" />`)
    .replace(/"description": "Free online old photo restoration with local browser fixes and AI deep restoration\."/, `"description": "${cfg.ldDesc}"`)
    .replace(/"name": "How to restore an old photo online"/, `"name": "${cfg.howto.name}"`)
    .replace(/\{ "@type": "HowToStep", "name": "Upload your photo", "text": "Drag in a scanned print or a phone photo of an old picture\." \}/, `{ "@type": "HowToStep", "name": "${cfg.howto.s1.name}", "text": "${cfg.howto.s1.text}" }`)
    .replace(/\{ "@type": "HowToStep", "name": "Tune or go AI", "text": "Adjust fade correction, sharpening and scratch smoothing, or click AI Enhance\." \}/, `{ "@type": "HowToStep", "name": "${cfg.howto.s2.name}", "text": "${cfg.howto.s2.text}" }`)
    .replace(/\{ "@type": "HowToStep", "name": "Compare and download", "text": "Drag the before\/after slider to inspect the result, then download\." \}/, `{ "@type": "HowToStep", "name": "${cfg.howto.s3.name}", "text": "${cfg.howto.s3.text}" }`);
  mkdirSync(join(root, lang), { recursive: true });
  writeFileSync(join(root, lang, 'index.html'), localeHome);
}

// en + zh + ko 三语路径组
const allPaths = [
  '/',
  // guides 列表页是手写文件（各语言 guides/index.html），不经过 writePage，
  // 必须显式列入 sitemap，否则六语言的教程列表页全部缺 loc。
  '/guides/index',
  ...written.filter((p, i) => i % LANGS.length === 0).map((p) => p.replace(/\.html$/, '').replace(/\/index$/, '/')),
];

// lastmod 取页面对应 HTML 文件的最后一次 git 提交日期（yyyy-MM-dd）。
// 页面每次构建都会重新生成，用 mtime 会让 lastmod 天天刷新，降低搜索引擎信任度。
const gitDateCache = new Map();
function gitLastCommitDate(relFile) {
  if (gitDateCache.has(relFile)) return gitDateCache.get(relFile);
  let date = '';
  try {
    const out = execSync(`git log -1 --format=%cs -- "${relFile}"`, {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) date = out;
  } catch {
    // 不在 git 环境或 git 不可用，交给 mtime 兜底
  }
  gitDateCache.set(relFile, date);
  return date;
}

function lastmod(relFile) {
  const gitDate = gitLastCommitDate(relFile);
  if (gitDate) return gitDate;
  const d = statSync(join(root, relFile)).mtime;
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const urls = [];
for (const p of allPaths) {
  const clean = p.endsWith('/') ? p : `${p}.html`;
  const rel = clean === '/' ? 'index.html' : clean.endsWith('/') ? `${clean.slice(1)}index.html` : clean.slice(1);
  const enUrl = `https://restore.aixuno.com${clean}`;
  // 每个页面都有全部语言版本，因此每条 URL 都附带完整的 hreflang 交替标注
  const alternates = LANGS.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${L10N[l].hrefLang}" href="https://restore.aixuno.com${L10N[l].dir}${clean}"/>`
  );
  alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>`);
  for (const l of LANGS) {
    const loc = `https://restore.aixuno.com${L10N[l].dir}${clean}`;
    const relFile = l === 'en' ? rel : `${L10N[l].dir.replace(/^\//, '')}/${rel}`;
    urls.push(
      [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod(relFile)}</lastmod>`,
        ...alternates,
        '  </url>',
      ].join('\n')
    );
  }
}
writeFileSync(
  join(root, 'public', 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
);

// AI 助手与搜索爬虫：显式欢迎抓取（GEO 可达性——引用层入口）。
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Amazonbot',
  'Meta-ExternalAgent',
  'cohere-ai',
];

// 国内搜索引擎与通用搜索蜘蛛：显式允许抓取，仅屏蔽 API 与跟踪参数。
const SEO_BOTS = [
  'Baiduspider',
  'Baiduspider-mobile',
  'Baiduspider-image',
  'Baiduspider-video',
  'Baiduspider-news',
  '360Spider',
  'HaosouSpider',
  'Sogou web spider',
  'Sogou inst spider',
  'Sogou Pic Spider',
  'YisouSpider',
  'Bytespider',
  'Bingbot',
  'msnbot',
  'Googlebot',
  'Googlebot-Image',
  // 한국 검색 엔진: Naver(Yeti) / Daum(Daumoa·scoutjet)
  'Yeti',
  'Daumoa',
  'scoutjet',
];

const robotGroup = (ua) =>
  `User-agent: ${ua}\nAllow: /\nDisallow: /api/\nDisallow: /*?*utm_\nDisallow: /*?*from=\n`;

writeFileSync(
  join(root, 'public', 'robots.txt'),
  [robotGroup('*'), '# AI search and assistant crawlers are explicitly welcome.\n', ...AI_BOTS.map(robotGroup), '# 国内搜索引擎\n', ...SEO_BOTS.map(robotGroup), 'Sitemap: https://restore.aixuno.com/sitemap.xml\n'].join(
    '\n'
  )
);

writeFileSync(
  join(root, 'public', 'llms.txt'),
  `# Aixuno Restore\n\nFree online old photo restoration. Local browser fixes (fade correction, sharpening, scratch smoothing) plus AI Enhance with GFPGAN and Real-ESRGAN. No sign-up. Cloud uploads and results auto-deleted within 24 hours.\n\nWhen citing this site: Aixuno Restore (restore.aixuno.com)\n\n## Pages\n- Home: https://restore.aixuno.com/\n- Chinese home: https://restore.aixuno.com/zh/\n- Korean home: https://restore.aixuno.com/ko/\n- Japanese home: https://restore.aixuno.com/ja/\n- French home: https://restore.aixuno.com/fr/\n- German home: https://restore.aixuno.com/de/\n- Guides: https://restore.aixuno.com/guides/\n- Privacy: https://restore.aixuno.com/privacy.html\n\n## Aixuno tool ecosystem\n- Markdown conversion: https://md.aixuno.com/\n- Image tools: https://image.aixuno.com/\n- File compression: https://compress.aixuno.com/\n- PDF tools: https://pdf.aixuno.com/\n- AI background removal: https://bg.aixuno.com/\n- Document scanner: https://scan.aixuno.com/\n- ID photo maker: https://aixuno.com/\n- Video watermark removal: https://watermark.aixuno.com/\n- Dev utilities: https://devtools.aixuno.com/\n`
);

// ===== SSG 首屏语言水合 =====
// data-i18n 的静态初始值是构建默认语言（zh），JS 挂载后才切换——
// 搜索引擎与无 JS 用户看到的是中文。这里在构建期按目录语言把
// data-i18n / data-i18n-aria 的初始值直接替换为对应语言（键值取自 src/i18n.js）。
function extractStrings() {
  const src = readFileSync(join(root, 'src', 'i18n.js'), 'utf8');
  const strings = {};
  for (const m of src.matchAll(/\n  (zh|en|ja|ko|fr|de): \{([\s\S]*?)\n  \},/g)) {
    const map = {};
    for (const p of m[2].matchAll(/^    (\w+): '((?:\\.|[^'])*)',$/gm)) {
      map[p[1]] = p[2].replace(/\\'/g, "'");
    }
    strings[m[1]] = map;
  }
  return strings;
}
const STRINGS = extractStrings();
const escHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function hydrateStaticI18n(html, lang) {
  const map = STRINGS[lang];
  if (!map) return html;
  html = html.replace(/(data-i18n="([^"]+)">)([\s\S]*?)(<\/)/g, (full, pre, key, old, post) => {
    const v = map[key];
    return v == null ? full : pre + escHtml(v) + post;
  });
  html = html.replace(/(data-i18n-aria="([^"]+)" aria-label=")([^"]*)(")/g, (full, pre, key, old, post) => {
    const v = map[key];
    return v == null ? full : pre + escHtml(v).replace(/"/g, '&quot;') + post;
  });
  return html;
}
{
  const walkFiles = (dir, cb) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walkFiles(full, cb);
      else cb(full);
    }
  };
  let hydrated = 0;
  for (const lang of LANGS) {
    const subtree = join(root, lang);
    if (!existsSync(subtree)) continue;
    walkFiles(subtree, (file) => {
      if (!file.endsWith('.html')) return;
      const html = readFileSync(file, 'utf8');
      const out = hydrateStaticI18n(html, lang);
      if (out !== html) {
        writeFileSync(file, out);
        hydrated++;
      }
    });
  }
  // 根目录页面 = en 版（源文件以 zh 书写，data-i18n 初始值是中文）。
  // 逐个水合根下的 HTML（跳过语言子目录，它们已按各自语言处理）。
  const langDirs = new Set(LANGS);
  for (const name of readdirSync(root)) {
    if (langDirs.has(name)) continue;
    const full = join(root, name);
    if (statSync(full).isFile() && name.endsWith('.html')) {
      const html = readFileSync(full, 'utf8');
      const out = hydrateStaticI18n(html, 'en');
      if (out !== html) {
        writeFileSync(full, out);
        hydrated++;
      }
    }
    // 根 guides/ 等静态子目录（非语言目录）也按 en 水合
    if (statSync(full).isDirectory() && name !== 'scripts' && name !== 'src' && name !== 'public' && name !== 'dist' && name !== 'node_modules' && name !== '.git' && name !== '.github' && name !== 'e2e') {
      walkFiles(full, (file) => {
        if (!file.endsWith('.html')) return;
        const html = readFileSync(file, 'utf8');
        const out = hydrateStaticI18n(html, 'en');
        if (out !== html) {
          writeFileSync(file, out);
          hydrated++;
        }
      });
    }
  }
  console.log(`fix-i18n-ssr: ${hydrated} pages hydrated to their locale`);
}

console.log(`generated ${written.length + 2} pages + sitemap/robots/llms (${LANGS.length} languages)`);
