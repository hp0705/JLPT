# Spec app học từ vựng JLPT N3 — 100 từ ưu tiên

Phiên bản 1.1 · Người đọc: AI code hoặc lập trình viên · Đây là tài liệu mô tả, **không chứa code**.

Tài liệu đi kèm: **"Dữ liệu 100 từ JLPT N3 (bản rà soát)"** — nguồn nội dung duy nhất của app. App không được tự thêm, sửa hay dịch lại nội dung từ.

## 1. Mục tiêu

- Người học là người lớn, tiếng mẹ đẻ là tiếng Việt, đang ôn N3.
- Học 100 từ N3 ưu tiên sao cho **hiểu nghĩa, biết cách dùng (cụm đi kèm, trợ từ), biết kanji, cách đọc và âm Hán Việt**.
- Mỗi lần học **5 / 10 / 15 / 20 từ** do người học chọn.
- Học xong có **trắc nghiệm giống dạng thường gặp trong JLPT N3** để nhớ cách dùng và nghĩa.
- Giao diện đơn giản, dùng thoải mái bằng một tay trên **iPhone 14**.

## 2. Phạm vi

**Có trong bản đầu (MVP):**

- Chọn số từ mỗi đợt, học bằng thẻ, trắc nghiệm sau đợt, làm lại câu sai.
- Theo dõi tiến độ từng từ, danh sách 100 từ có tìm kiếm, ôn từ khó.
- Phát âm tiếng Nhật (giọng có sẵn của iPhone), chạy offline, không cần đăng nhập.

**Chưa làm (để bản sau):**

- Thêm từ ngoài 100 từ, luyện nghe, tập viết kanji, đồng bộ nhiều thiết bị, tài khoản.
- Các dạng câu hỏi 表記 (chọn kanji đúng), 言い換え (từ gần nghĩa), 用法 (chọn câu dùng đúng) — cần bộ dữ liệu đáp án sai riêng.
- Lịch ôn lặp lại ngắt quãng (SRS) đầy đủ.

## 3. Nguyên tắc cho iPhone 14

- Màn hình khoảng **390 × 844 pt**, dùng dọc (portrait) là chính. Chừa vùng an toàn phía trên (tai thỏ) và phía dưới (thanh Home).
- Nút chạm tối thiểu **44 × 44 pt**; nút chính đặt ở **nửa dưới màn hình** để bấm bằng ngón cái.
- Cỡ chữ gợi ý: từ chính trên thẻ ≥ 40pt; câu ví dụ ≥ 20pt; nghĩa tiếng Việt ≥ 18pt; chữ phụ không nhỏ hơn 14pt.
- Ưu tiên **font tiếng Việt sạch nét** (`Arial`, `Segoe UI`, `Tahoma`, `-apple-system`, `BlinkMacSystemFont`) trước font tiếng Nhật (`Hiragino Sans`, `Yu Gothic`), kèm `font-family: inherit` cho toàn bộ nút và ô nhập để tránh lỗi tách/đậm dấu tiếng Việt trên Windows locale tiếng Nhật, trong khi chữ Nhật vẫn hiển thị đẹp trên iOS và Windows.
- Là web app dạng PWA: mở bằng Safari, có thể "Thêm vào Màn hình chính", dùng Service Worker chiến lược **network-first** (luôn lấy bản mới khi có mạng, mở được offline khi mất mạng).
- Tiến độ lưu ngay trên máy. Vì iOS có thể xóa dữ liệu web nếu lâu không dùng, cần nút **Xuất / Nhập tiến độ** (file văn bản) trong Cài đặt.
- Phát âm dùng giọng tiếng Nhật có sẵn của iPhone; iOS chỉ phát khi người dùng vừa chạm, nên chỉ phát khi bấm nút loa (có thể thêm tùy chọn tự phát ở Cài đặt). Nếu máy không có giọng Nhật thì ẩn nút loa.
- Tự theo chế độ sáng/tối của hệ thống. Màu đơn giản: đúng = xanh lá, sai = đỏ cam, không dựa vào màu duy nhất (kèm biểu tượng ✓ / ✗).
- Không để cuộn lồng trong cuộn; không có thao tác cần hai ngón tay.
- Gợi ý lưu trữ trang web tĩnh (ví dụ GitHub Pages), không cần máy chủ.

## 4. Dữ liệu mỗi từ

Mỗi từ có ID cố định từ 1 đến 100 và các trường sau (chi tiết nằm trong tài liệu dữ liệu):

- **Từ** (kanji hoặc kana) và **cách đọc** (hiragana).
- **Âm Hán Việt**: mỗi âm tiết ứng với một chữ kanji theo đúng thứ tự. Từ chỉ viết bằng kana thì không có.
- **Loại từ**: danh từ, danh từ + する, động từ nhóm 1 / nhóm 2 (kèm tự / tha động từ), tính từ -い, tính từ -な, phó từ, từ tượng thanh/tượng hình.
- **Nghĩa tiếng Việt.**
- **Cụm hay đi kèm** (cách dùng, trợ từ).
- **Câu ví dụ** + bản dịch.
- **Câu điền từ** (dùng cho trắc nghiệm) + đáp án + 3 đáp án sai đã soạn sẵn.
- **Lưu ý** (nếu có): sắc thái, khác biệt với từ dễ nhầm.
- **Gần nghĩa / dễ nhầm** (nếu có).

Dữ liệu phải tách riêng khỏi giao diện để sau này thêm từ mới mà không phải sửa app.

## 5. Luồng sử dụng

1. Mở app → **Màn hình chính**.
2. Chọn **5 / 10 / 15 / 20 từ** → bấm **Bắt đầu học**.
3. Học từng thẻ trong đợt.
4. Hết thẻ → màn **Tổng kết đợt** → bấm **Làm trắc nghiệm**.
5. Làm trắc nghiệm → xem **Kết quả** → làm lại câu sai (nếu có).
6. Chọn **Học đợt tiếp** hoặc về màn hình chính. Tiến độ được lưu tự động sau mỗi thao tác.

## 6. Các màn hình

### 6.1 Màn hình chính

- Tiêu đề và hai số: **Đã học x/100**, **Đã thuộc y/100**, kèm thanh tiến độ.
- Bốn nút lớn **5 · 10 · 15 · 20** (chọn một; nhớ lựa chọn lần trước).
- Nút chính **Bắt đầu học** (to, nằm gần đáy màn hình).
- Lối tắt: **Ôn tập (Chưa nhớ · Hơi nhớ · Đã nhớ)** hiển thị số từ từng nhóm và mở bảng chọn nhóm để ôn bằng thẻ học + trắc nghiệm, **Danh sách 100 từ**, **Cài đặt & sao lưu**.

### 6.2 Thẻ học

Đầu màn hình: tiến độ đợt (ví dụ 3/10) và nút thoát (có hỏi xác nhận).

**Mặt trước** — giúp người học tự nhớ trước:

- Chỉ hiển thị **từ tiếng Nhật** cỡ lớn (không hiện cách đọc/furigana và âm Hán Việt ở mặt trước), kèm nút loa (nếu có giọng Nhật).
- Nút lớn **Xem nghĩa & cách dùng** (hoặc chạm vào thẻ để lật).

**Mặt sau** — đầy đủ, theo thứ tự trên xuống:

1. Từ + cách đọc + âm Hán Việt + loại từ.
2. **Nghĩa tiếng Việt** (nổi bật nhất).
3. **Tách kanji**: mỗi chữ kanji kèm âm Hán Việt của nó (ví dụ 欠 khuyết · 点 điểm).
4. **Cụm hay đi kèm** (dạng nhãn nhỏ).
5. **Câu ví dụ** + dịch + nút loa.
6. **Lưu ý** (chỉ hiện khi có).
7. **Gần nghĩa / dễ nhầm** (chỉ hiện khi có; chạm vào mở thẻ của từ đó nếu từ đó nằm trong 100 từ, dạng cửa sổ trượt từ dưới lên).

Chạm vào vùng thẻ ở mặt sau sẽ **lật ngược lại mặt trước** (lật qua lật lại tự do).

Thao tác: ba nút mức độ nhớ dính ở đáy — **Chưa nhớ** (thẻ quay lại cuối đợt và ưu tiên ôn trước), **Hơi nhớ** (sang thẻ sau, ưu tiên ôn sau nhóm Chưa nhớ) và **Đã nhớ** (sang thẻ sau). Có thể vuốt phải (Chưa nhớ) / vuốt trái (Đã nhớ). Có nút quay lại thẻ trước.

Nếu nội dung mặt sau dài hơn một màn hình, cho cuộn dọc nhưng ba nút cuối luôn dính ở đáy.

### 6.3 Tổng kết đợt

- Danh sách từ vừa học (kanji + nghĩa ngắn), sắp xếp ưu tiên nhóm **Chưa nhớ** lên đầu kèm nhãn mức nhớ; chạm vào để xem lại thẻ.
- Bộ chọn kiểu câu hỏi trắc nghiệm: **Hỗn hợp 3 dạng** (mặc định) · **Từ → Cách đọc** · **Từ → Nghĩa** · **Điền từ vào câu**.
- Nút lớn **Làm trắc nghiệm**.

### 6.4 Trắc nghiệm

Một câu mỗi màn hình: thanh tiến độ, câu hỏi, **4 đáp án** xếp dọc (mỗi nút cao ≥ 56pt). Chạm một đáp án là chốt, **không cần nút xác nhận**.

Sau khi chọn, hiện ngay:

- Đáp án đúng/sai (✓ / ✗), đáp án đúng được tô nổi.
- Câu đầy đủ với đáp án điền vào + bản dịch.
- Từ đó + nghĩa; nút **Xem thẻ**.
- Nút **Tiếp**.

Không có đồng hồ bấm giờ ở bản đầu.

### 6.5 Kết quả

- Điểm (ví dụ 8/10) và một câu nhận xét ngắn.
- Danh sách từ sai: từ, nghĩa, đáp án đúng.
- Nút: **Làm lại câu sai**, **Xem lại thẻ từ sai**, **Học đợt tiếp**, **Về màn hình chính**.

### 6.6 Danh sách từ

- 100 từ, có ô tìm kiếm (theo kanji, kana hoặc tiếng Việt).
- Mỗi dòng có nhãn mức nhớ (**Chưa nhớ · Hơi nhớ · Đã nhớ**) hoặc trạng thái (**Mới · Đang học · Đã thuộc · Khó**), kèm bộ lọc theo từng nhóm. Chạm để mở thẻ.

### 6.7 Cài đặt

- Bật/tắt: tự phát âm khi mở thẻ, hiện âm Hán Việt, hiện furigana.
- Xuất / Nhập tiến độ.
- Đặt lại toàn bộ tiến độ (có xác nhận hai bước).

## 7. Cách chọn từ cho mỗi đợt

- Mặc định lấy **từ chưa học**, theo thứ tự ID tăng dần, đủ số từ người học chọn.
- Nếu số từ chưa học còn ít hơn số đã chọn: lấy hết từ mới, phần thiếu bù theo thứ tự ưu tiên: **Chưa nhớ** → **Khó** → **Hơi nhớ** → học đã lâu nhất.
- Khi đã học hết 100 từ hoặc khi chọn **Ôn tập** theo nhóm: ưu tiên nhóm **Chưa nhớ** trước, sau đó đến **Khó**, **Hơi nhớ**, rồi mới đến từ có số lần đúng thấp nhất.
- Tùy chọn ở Cài đặt: thứ tự **theo danh sách** (mặc định) hoặc **xáo trộn**.

## 8. Trắc nghiệm theo kiểu JLPT N3

Phần từ vựng của N3 có các dạng: đọc kanji (読み), chọn kanji (表記), điền từ theo ngữ cảnh (文脈規定), từ gần nghĩa (言い換え類義), cách dùng (用法). Bản đầu làm **ba dạng trắc nghiệm chính**:

**Dạng A — Từ → Cách đọc (読み).** Hiện từ mục tiêu kèm câu ví dụ của thẻ (từ mục tiêu được gạch chân). Hỏi cách đọc, 4 đáp án hiragana. Đáp án sai được tạo bằng thay đổi nhỏ kiểu đề thi thật: thêm/bớt trường âm, âm ngắn っ, đổi âm đục ↔ âm trong. Điều kiện: không trùng đáp án đúng và không phải một cách đọc hợp lệ khác của từ đó. **Danh sách đáp án sai được xuất tại `data/reading_distractors_review.md` để người dùng duyệt.**

**Dạng B — Từ → Nghĩa.** Hiện từ mục tiêu (kèm furigana nếu bật ở Cài đặt). Hỏi nghĩa tiếng Việt, 4 đáp án lấy từ nghĩa của 100 từ trong dữ liệu (không trùng lặp).

**Dạng C — Điền từ theo câu ví dụ (文脈規定).** Hiện **câu điền từ riêng** của từ đó (khác câu ví dụ trên thẻ, để không học vẹt), chỗ trống ghi （　）. 4 đáp án = đáp án đúng + 3 đáp án sai đã soạn sẵn trong dữ liệu. Với động từ/tính từ, đáp án đã chia sẵn đúng dạng cần điền.

Quy tắc ra đề:

- Số câu = số từ vừa học; **mỗi từ đúng một câu**.
- Chế độ mặc định **Hỗn hợp 3 dạng**: với từ có kanji, chia đều Dạng A / B / C; với từ chỉ viết bằng kana, chia đều Dạng B và Dạng C. Người học có thể chọn riêng từng dạng ở màn Tổng kết đợt.
- Thứ tự câu và thứ tự đáp án đều xáo trộn.
- Câu sai được đưa lại **đúng một lần** ở cuối bài (đổi thứ tự đáp án); điểm tính theo **lần làm đầu tiên**.
- Trong đợt ôn tập nhóm Chưa nhớ / Hơi nhớ / Khó, ưu tiên Dạng C và Dạng B.

## 9. Theo dõi tiến độ

Với mỗi từ lưu: đã xem thẻ chưa, số lần đúng, số lần sai, số lần đúng liên tiếp, lần học gần nhất.

- **Mới**: chưa xem thẻ.
- **Đang học**: đã xem thẻ, chưa đủ điều kiện "Đã thuộc".
- **Đã thuộc**: đúng liên tiếp ở **2 lần trắc nghiệm** khác nhau.
- **Khó**: sai từ 2 lần trở lên và chưa đạt "Đã thuộc". Một lần trả lời sai làm chuỗi đúng liên tiếp về 0.

## 10. Quy tắc hiển thị nội dung

- Furigana luôn hiện trên **từ mục tiêu**. Ở bản đầu, các chữ kanji khác trong câu ví dụ **không** gắn furigana (người học N3 được xem là đọc được); không tự sinh furigana bằng thư viện đoán chữ vì dễ sai.
- Từ chỉ viết bằng kana: ở chỗ âm Hán Việt hiển thị "Thường viết bằng kana" hoặc ẩn dòng này; không có phần tách kanji.
- **Không** hiển thị câu nào dạng "thường xuất hiện trong đề thi" hoặc số lần xuất hiện, vì danh sách gốc chưa được xác minh bằng thống kê đề thi. Nếu cần nhãn, chỉ dùng "Từ ưu tiên N3".
- Giữ nguyên chính tả và dấu tiếng Việt như trong dữ liệu.

## 11. Tiêu chí nghiệm thu (thử trên iPhone 14, Safari)

1. Mở bằng Safari, thêm vào Màn hình chính, mở lại thấy tiến độ còn nguyên.
2. Tắt mạng sau lần tải đầu vẫn học và làm trắc nghiệm được.
3. Chọn 5, 10, 15, 20 từ đều ra đúng số thẻ và đúng số câu hỏi.
4. Thẻ hiển thị đủ các mục ở 6.2; từ chỉ viết bằng kana (ví dụ ぎりぎり) hiển thị đúng, không lỗi trống.
5. Không chữ nào bị cắt hoặc tràn màn hình; không phải kéo ngang.
6. Mọi nút chạm dễ bấm bằng ngón cái; không bấm nhầm khi vuốt.
7. Nút loa phát được tiếng Nhật; nếu không có giọng Nhật thì nút bị ẩn, không báo lỗi.
8. Trắc nghiệm: chọn đáp án là chốt ngay, hiện đúng/sai, dịch câu, nghĩa từ; câu sai quay lại đúng một lần.
9. Điểm và trạng thái từ (Mới / Đang học / Đã thuộc / Khó) khớp quy tắc mục 9.
10. Tìm kiếm ở Danh sách từ hoạt động với kanji, kana và tiếng Việt.
11. Xuất tiến độ, đặt lại, nhập lại → tiến độ khôi phục đủ.
12. Chế độ tối đọc rõ, không mất chữ.
13. Nội dung từng từ **khớp 100%** tài liệu dữ liệu (kiểm tra ngẫu nhiên ít nhất 10 từ).

## 12. Hướng dẫn giao việc cho AI code

- Đọc kỹ cả hai tài liệu trước khi bắt đầu; không có thông tin thì hỏi, không tự bịa.
- **Không tự sửa nội dung từ vựng.** Nếu thấy nghi ngờ lỗi (sai chữ, sai nghĩa, câu lạ), ghi vào danh sách "Nội dung cần xem lại" và gửi lại cho người dùng.
- Làm theo giai đoạn, **dừng sau mỗi giai đoạn để người dùng thử trên iPhone 14**:
  - Giai đoạn 1: nạp dữ liệu, màn hình chính, chọn số từ, thẻ học, tổng kết đợt.
  - Giai đoạn 2: trắc nghiệm dạng A và B, kết quả, làm lại câu sai.
  - Giai đoạn 3: theo dõi tiến độ, Danh sách từ, Ôn từ khó, Cài đặt, xuất/nhập.
- Sau mỗi giai đoạn, báo cáo từng mục trong checklist mục 11 đã đạt / chưa đạt.
- Không dùng thư viện cần tải từ mạng khi đang chạy; nếu cần dùng thư viện, nói rõ tên và lý do.
- Giữ giao diện tối giản: không quảng cáo, không hiệu ứng rườm rà, không bắt đăng nhập.

## 13. Hướng mở rộng (bản sau)

- Thêm các dạng câu hỏi 表記, 言い換え, 用法 (cần soạn thêm đáp án sai).
- Lịch ôn lặp lại ngắt quãng, thêm 100 từ N3 tiếp theo, chế độ thi thử có đồng hồ.
- Gắn nhãn nguồn và số lần xuất hiện **chỉ khi** có bằng chứng từ đề thật được kiểm chứng.
