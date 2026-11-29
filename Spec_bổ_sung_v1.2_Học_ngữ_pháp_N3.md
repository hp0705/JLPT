# Spec bổ sung v1.2 — Chế độ học ngữ pháp N3 (25 mẫu cơ bản)

Người đọc: AI code hoặc lập trình viên · Đây là tài liệu mô tả, **không chứa code**.

Tài liệu này **bổ sung** cho "Spec app học từ vựng JLPT N3 v1.1". Mục nào không nhắc ở đây thì giữ nguyên như spec v1.1 (iPhone 14, PWA, offline, không đăng nhập, giao diện tối giản…).

Tài liệu đi kèm: **"Dữ liệu 25 mẫu ngữ pháp N3"** — nguồn nội dung duy nhất của chế độ Ngữ pháp. App không được tự thêm, sửa hay dịch lại nội dung.

## 1. Mục tiêu

- Thêm **chế độ học Ngữ pháp** song song với chế độ Từ vựng, cùng cách học: học thẻ theo đợt → trắc nghiệm → làm lại câu sai → theo dõi tiến độ.
- Chỉ **25 mẫu cơ bản** của N3, chọn theo tiêu chí: *thường gặp trong bài đọc và bài nghe, hiểu sai là hiểu sai cả câu* (bị động, sai khiến, điều kiện, suy đoán, ～ておく…).
- Mục đích là **nhận ra mẫu khi đọc/nghe**, hiểu đúng ý người viết/người nói, không phải học ngữ pháp nâng cao.
- Mỗi lần học **3 / 5 / 8 / 10 mẫu** do người học chọn (ít hơn từ vựng vì mỗi mẫu có nhiều nội dung hơn).

## 2. Phạm vi

**Có trong bản đầu:**

- Công tắc chuyển chế độ Từ vựng ⇄ Ngữ pháp, thẻ học ngữ pháp, trắc nghiệm ngữ pháp, làm lại câu sai.
- Tiến độ riêng cho ngữ pháp, danh sách 25 mẫu có tìm kiếm và lọc theo nhóm, ôn mẫu khó.
- Phát âm câu ví dụ (giọng Nhật có sẵn của iPhone), offline, xuất/nhập tiến độ chung.

**Chưa làm (để bản sau):**

- Bài đọc hiểu đoạn dài, bài nghe có ghi âm thật, bài tập viết câu.
- Thêm mẫu ngoài 25 mẫu, kính ngữ (đã có ở bộ BJT), lịch ôn lặp lại ngắt quãng đầy đủ.

## 3. Thay đổi ở màn hình chính

- Đầu màn hình thêm **thanh chuyển chế độ hai ô: Từ vựng | Ngữ pháp** (cao ≥ 44pt, dễ chạm bằng ngón cái). Ghi nhớ chế độ dùng lần trước.
- Mỗi chế độ có số liệu riêng. Ngữ pháp: **Đã học x/25**, **Đã thuộc y/25** và thanh tiến độ.
- Bốn nút chọn số mẫu mỗi đợt: **3 · 5 · 8 · 10** (nhớ lựa chọn lần trước, **tách riêng** với lựa chọn 5/10/15/20 của từ vựng).
- Thêm bộ lọc **Nhóm** phía trên nút Bắt đầu: **Tất cả** (mặc định) · A · B · C · D · E (xem mục 4). Người học có thể học riêng một nhóm.
- Lối tắt giống chế độ Từ vựng: **Ôn tập (Chưa nhớ · Hơi nhớ · Đã nhớ)**, **Danh sách 25 mẫu**, **Cài đặt & sao lưu**.

## 4. Dữ liệu mỗi mẫu ngữ pháp

Mỗi mẫu có ID cố định G01 đến G25, thuộc một trong năm nhóm:

- **A. Chia động từ** (G01–G05): bị động, sai khiến, sai khiến–bị động, khả năng, ý chí.
- **B. Điều kiện** (G06–G09): ～と, ～ば, ～たら, ～なら.
- **C. Phỏng đoán và truyền đạt** (G10–G14).
- **D. Hành động và trạng thái** (G15–G19).
- **E. Mẫu câu thường gặp** (G20–G25).

Các trường (chi tiết nằm trong tài liệu dữ liệu):

- **Tên mẫu** (tiếng Nhật) và tên gọi tiếng Việt.
- **Ý nghĩa** bằng tiếng Việt.
- **Cách tạo / cách nối**. Với nhóm A có thêm **bảng chia theo 3 nhóm động từ** (nhóm 1, nhóm 2, nhóm 3 = する・来る).
- **2 đến 3 câu ví dụ** + bản dịch.
- **Lưu ý / dễ nhầm** (khác biệt với mẫu gần giống).
- **Mẹo nhận biết khi đọc/nghe.**
- **Câu điền** (cho trắc nghiệm): câu có chỗ trống + đáp án + 3 đáp án sai soạn sẵn.
- **Chỉ nhóm A có thêm:** **ví dụ theo nhóm động từ** (câu ví dụ riêng cho nhóm 1, nhóm 2 và nhóm 3 = する・来る của từng thể), 3 động từ để **chia thử** ở mặt trước thẻ, **2 câu hỏi chia động từ** (mỗi câu có đáp án + 3 đáp án sai), và một **bảng tổng hợp 5 thể** dùng chung cho cả nhóm A.

Dữ liệu ngữ pháp phải **tách riêng** khỏi giao diện và khỏi dữ liệu từ vựng, để sau này thêm mẫu mới mà không sửa app.

## 5. Thẻ học ngữ pháp

Cùng khung với thẻ từ vựng (mục 6.2 của spec v1.1): tiến độ đợt ở đầu, nút thoát có xác nhận, lật qua lại bằng cách chạm, ba nút mức nhớ dính ở đáy (**Chưa nhớ · Hơi nhớ · Đã nhớ**), vuốt phải / vuốt trái, nút quay lại thẻ trước.

**Mặt trước** (để người học tự nhớ trước khi xem đáp án):

- Hiện **tên mẫu** cỡ lớn (ví dụ 受身形, ～ておく).
- **Nhóm A:** thêm dòng "Thử chia:" kèm 3 động từ (ví dụ 書く・食べる・する) để nhẩm trước.
- **Nhóm B–E:** thêm **một câu ví dụ có che phần mẫu** (hiện thành 〇〇〇) để đoán mẫu và ý nghĩa.
- Nút lớn **Xem giải thích** (hoặc chạm vào thẻ để lật).

**Mặt sau**, từ trên xuống:

1. Tên mẫu + tên gọi tiếng Việt.
2. **Ý nghĩa** (nổi bật nhất).
3. **Cách tạo / cách nối.** Nhóm A: trình bày **bảng 3 dòng** (nhóm 1 / nhóm 2 / nhóm 3), mỗi dòng có quy tắc và một ví dụ chia. Nhóm B–E: công thức nối, chia theo loại từ (động từ, tính từ -い, tính từ -な, danh từ) nếu có.
3b. **Chỉ nhóm A — Ví dụ theo nhóm động từ.** Ngay dưới bảng chia, hiện ba khối tách riêng, mỗi khối có nhãn màu/biểu tượng khác nhau: **Nhóm 1**, **Nhóm 2**, **Nhóm 3 (する・来る)**. Mỗi khối liệt kê các động từ theo dạng "thể từ điển → dạng đã chia" kèm một câu ví dụ + dịch (phần dạng chia được tô nổi). Ba khối luôn nằm cạnh nhau trên cùng màn hình cuộn để người học so sánh được các nhóm, và nút loa phát được từng câu. Nút **"Bảng 5 thể"** mở cửa sổ trượt từ dưới lên, hiện bảng tổng hợp 5 thể × 4 loại động từ (書く / 食べる / する / 来る) từ dữ liệu.
4. **Câu ví dụ** + dịch + nút loa (phần mẫu ngữ pháp trong câu được tô nổi).
5. **Lưu ý / dễ nhầm.**
6. **Mẹo nhận biết khi đọc/nghe** (khung nhỏ, có biểu tượng mắt/tai).

Nếu nội dung dài hơn một màn hình thì cho cuộn dọc, ba nút cuối vẫn dính ở đáy. Bảng chia động từ không được tràn ngang; ưu tiên xếp dọc.

## 6. Trắc nghiệm ngữ pháp

Một câu mỗi màn hình, **4 đáp án xếp dọc** (mỗi nút cao ≥ 56pt), chạm là chốt, không cần nút xác nhận, không có đồng hồ. Sau khi chọn hiện: đúng/sai (✓ / ✗), câu đầy đủ + bản dịch, tên mẫu + ý nghĩa ngắn, nút **Xem thẻ**, nút **Tiếp**.

Hai dạng câu hỏi:

**Dạng G1 — Điền mẫu vào câu (文の文法).** Dùng "câu điền" của mẫu, chỗ trống ghi （　）, 4 đáp án = đáp án đúng + 3 đáp án sai trong dữ liệu. Áp dụng cho **cả 25 mẫu**.

**Dạng G2 — Chia động từ.** Hiện một động từ ở thể từ điển và yêu cầu chọn đúng dạng cần chia (ví dụ: 「言う」→ thể bị động). Dùng "câu hỏi chia động từ" trong dữ liệu. Áp dụng **chỉ cho nhóm A** (G01–G05).

Quy tắc ra đề:

- Số câu = số mẫu vừa học; **mỗi mẫu đúng một câu**.
- Chế độ mặc định **Hỗn hợp**: mẫu nhóm A chọn ngẫu nhiên G1 hoặc G2 (và một mẫu nhóm A không lặp lại cùng câu hỏi ở hai đợt liên tiếp nếu còn câu khác); các nhóm B–E luôn dùng G1. Ở màn Tổng kết đợt, người học chọn được riêng **Chỉ điền mẫu (G1)** hoặc **Chỉ chia động từ (G2, chỉ hiện khi đợt có mẫu nhóm A)**.
- Thứ tự câu và thứ tự đáp án đều xáo trộn.
- Câu sai được đưa lại **đúng một lần** ở cuối bài (đổi thứ tự đáp án); điểm tính theo **lần làm đầu tiên**.
- Trong đợt ôn nhóm Chưa nhớ / Hơi nhớ / Khó, ưu tiên cho ra câu chưa làm gần đây.

## 7. Cách chọn mẫu cho mỗi đợt

Giống mục 7 của spec v1.1, áp dụng trên 25 mẫu và theo bộ lọc **Nhóm** đang chọn:

- Mặc định lấy mẫu **chưa học**, theo thứ tự ID tăng dần.
- Nếu còn ít mẫu chưa học hơn số đã chọn: lấy hết mẫu mới, phần thiếu bù theo thứ tự **Chưa nhớ → Khó → Hơi nhớ → học đã lâu nhất**.
- Khi đã học hết hoặc khi chọn **Ôn tập**: ưu tiên **Chưa nhớ**, rồi **Khó**, **Hơi nhớ**, cuối cùng là mẫu có số lần đúng thấp nhất.
- Tùy chọn ở Cài đặt: theo danh sách (mặc định) hoặc xáo trộn.

## 8. Theo dõi tiến độ

Dùng **đúng quy tắc mục 9 của spec v1.1** (Mới · Đang học · Đã thuộc · Khó), áp dụng riêng cho từng mẫu ngữ pháp. Điểm khác:

- Tiến độ ngữ pháp và tiến độ từ vựng **lưu tách riêng**, không ảnh hưởng nhau.
- **Xuất / Nhập tiến độ** là **một file chung** chứa cả hai chế độ. File xuất từ phiên bản cũ (chỉ có từ vựng) vẫn nhập được; phần ngữ pháp để trống.
- **Đặt lại tiến độ** cho phép chọn: chỉ Từ vựng, chỉ Ngữ pháp, hoặc cả hai (vẫn xác nhận hai bước).

## 9. Danh sách mẫu ngữ pháp

- Đủ 25 mẫu, có ô tìm kiếm (theo tiếng Nhật, kana hoặc tiếng Việt) và bộ lọc theo **Nhóm** và theo trạng thái (Mới · Đang học · Đã thuộc · Khó).
- Mỗi dòng: ID, tên mẫu, tên tiếng Việt ngắn, nhãn mức nhớ. Chạm để mở thẻ.
- Các mẫu dễ nhầm trỏ tới nhau trong mục "Lưu ý / dễ nhầm" (ví dụ ～と / ～ば / ～たら / ～なら, ～そうだ / ～ようだ / ～らしい). Chạm vào tên mẫu liên quan thì mở thẻ đó dạng cửa sổ trượt từ dưới lên, giống cách từ vựng làm với "Gần nghĩa / dễ nhầm".

## 10. Quy tắc hiển thị nội dung

- Câu ví dụ ngữ pháp **không** gắn furigana tự sinh (không dùng thư viện đoán chữ vì dễ sai). Các dạng chia động từ trong bảng chia luôn kèm cách đọc hiragana nếu có kanji.
- **Không** hiển thị câu kiểu "thường ra trong đề thi" hoặc số lần xuất hiện, vì danh sách 25 mẫu được chọn theo tiêu chí ở mục 1, chưa được kiểm chứng bằng thống kê đề thi. Nếu cần nhãn, chỉ dùng "Ngữ pháp cơ bản N3".
- Mục "Mẹo nhận biết khi đọc/nghe" là gợi ý học tập của biên soạn, không phải quy tắc chấm điểm.
- Giữ nguyên chính tả và dấu tiếng Việt như trong dữ liệu.

## 11. Tiêu chí nghiệm thu bổ sung (iPhone 14, Safari)

Nối tiếp 13 mục của spec v1.1:

14. Thanh Từ vựng | Ngữ pháp hoạt động, nhớ chế độ lần trước; số liệu hai chế độ không lẫn nhau.
15. Chọn 3, 5, 8, 10 mẫu đều ra đúng số thẻ và số câu hỏi; chọn Nhóm A chỉ ra G01–G05.
16. Thẻ nhóm A: mặt trước có "Thử chia", mặt sau có bảng chia 3 nhóm và ba khối ví dụ Nhóm 1 / Nhóm 2 / Nhóm 3 (đủ các động từ trong dữ liệu), nút "Bảng 5 thể" mở đúng bảng; không có phần nào tràn ngang.
17. Thẻ nhóm B–E: mặt trước che đúng phần mẫu trong câu ví dụ; mặt sau đủ các mục ở mục 5.
18. Trắc nghiệm G1 chạy cho cả 25 mẫu; G2 chỉ xuất hiện với G01–G05.
19. Chọn đáp án là chốt ngay, hiện đúng/sai, dịch câu, tên mẫu; câu sai quay lại đúng một lần.
20. Trạng thái mẫu (Mới / Đang học / Đã thuộc / Khó) khớp quy tắc mục 9 của spec v1.1.
21. Xuất tiến độ (cả hai chế độ), đặt lại riêng từng chế độ, nhập lại → khôi phục đủ; nhập file cũ chỉ có từ vựng không báo lỗi.
22. Nội dung từng mẫu **khớp 100%** tài liệu dữ liệu (kiểm tra ngẫu nhiên ít nhất 6 mẫu, gồm ít nhất 2 mẫu nhóm A).

## 12. Hướng dẫn giao việc cho AI code

- Đọc kỹ cả hai tài liệu mới này cùng spec v1.1 trước khi bắt đầu; không có thông tin thì hỏi, không tự bịa.
- **Không tự sửa nội dung ngữ pháp.** Nếu nghi ngờ lỗi (câu có hai đáp án hợp lý, sai chính tả, ví dụ lạ), ghi vào danh sách "Nội dung cần xem lại" và gửi lại cho người dùng.
- Làm theo giai đoạn, **dừng sau mỗi giai đoạn để người dùng thử trên iPhone 14** (đánh số tiếp sau ba giai đoạn của spec v1.1):
  - **Giai đoạn 4:** thanh chuyển chế độ, nạp dữ liệu ngữ pháp, chọn số mẫu và Nhóm, thẻ học (mặt trước/mặt sau), Tổng kết đợt, Danh sách 25 mẫu.
  - **Giai đoạn 5:** trắc nghiệm G1 và G2, kết quả, làm lại câu sai.
  - **Giai đoạn 6:** theo dõi tiến độ ngữ pháp, Ôn tập, Cài đặt (xuất/nhập chung, đặt lại riêng từng chế độ).
- Sau mỗi giai đoạn, báo cáo từng mục trong checklist mục 11 đã đạt / chưa đạt.
- **Không phá chế độ Từ vựng đã chạy ổn.** Sau khi thêm Ngữ pháp, phải kiểm tra lại các mục 1–13 của spec v1.1.
- Giữ giao diện tối giản: không quảng cáo, không hiệu ứng rườm rà, không bắt đăng nhập, không dùng thư viện tải từ mạng khi chạy.

## 13. Hướng mở rộng (bản sau)

- Thêm các mẫu N3 tiếp theo (ví dụ ～ばかりか, ～ものの, ～わけにはいかない) và mẫu N2 nền tảng.
- Bài đọc hiểu ngắn, bài nghe ngắn dùng chính các mẫu đã học.
- Gom từ vựng và ngữ pháp vào một lịch ôn chung (SRS).
