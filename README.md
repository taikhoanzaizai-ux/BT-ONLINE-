# TIẾNG TRUNG THÚY NGA

Website học và làm bài tập tiếng Trung cho học viên. Giai đoạn đầu tập trung **HSK 1 và HSK 2 (3.0)**.

**Đường dẫn dự kiến sau khi kích hoạt GitHub Pages:** https://taikhoanzaizai-ux.github.io/BT-ONLINE-/

## Kích hoạt website (chủ kho thực hiện một lần)

1. Mở https://github.com/taikhoanzaizai-ux/BT-ONLINE-/settings/pages
2. Trong **Build and deployment**, chọn **Source: GitHub Actions** và lưu nếu có nút Save.
3. Kiểm tra tab **Actions**, workflow `Publish HSK Learning Studio`. Nếu chưa chạy thành công, mở workflow và chọn **Run workflow** (nếu có).
4. Sau khi trạng thái **Success**, mở đường dẫn website trên.

**Quan trọng:** nếu Pages chưa bật thì đường dẫn website chưa hoạt động. GitHub Actions hiện không tự kích hoạt Pages được do GitHub Token thiếu quyền thiết lập website; chủ tài khoản cần bật trong Settings một lần.

## Chức năng bản thử nghiệm 1.0.1

- Giao diện nhận diện **TIẾNG TRUNG THÚY NGA**; tương thích điện thoại và máy tính.
- Bài học HSK 1 mẫu; Flashcard, tìm hiểu cấu tạo chữ, viết tay, luyện nghe minh họa, trò chơi ghép từ, theo dõi kết quả trên trình duyệt.
- **Bài tập sách gốc HSK 1 - Bài 8**, đã chuyển đổi **6 dạng**, tổng **74 câu**: nối nghĩa, Pinyin → chữ Hán, điền từ, sắp xếp câu, dịch Việt–Trung, xác định bộ thủ; đáp án được đối chiếu theo trang 160 của vở tập viết.
- Trang giáo viên: nhập gói từ vựng JSON mẫu.
- Kiểm tra cập nhật theo `version.json`.

## Cơ chế cập nhật website

Khi mã nguồn trên nhánh `main` được cập nhật, workflow `.github/workflows/deploy-pages.yml` tự chạy triển khai. Sau khi triển khai thành công, học viên mở lại website hoặc sử dụng nút **Kiểm tra cập nhật**.

## Tình trạng và giới hạn

- Đây là **MVP**, **chưa chuyển đủ 161 trang**. Không đánh dấu các bài chưa nhập là đã hoàn thành.
- Chưa có đăng nhập, đồng bộ nhiều thiết bị, quản lý lớp hoặc giao bài. Cần backend và Supabase.
- Phần luyện viết hiện cho phép viết tự do, **chưa chấm thứ tự nét tự động**.
- Phần luyện nghe hiện dùng giọng tiếng Trung của trình duyệt; **chưa tích hợp gói MP3 XiaoxiaoNeural**.
- Tiến độ lưu tại trình duyệt (localStorage), không tự chuyển sang điện thoại khác.
- Nội dung HSK 2 chưa được nhập.
- Dạng dịch câu chấm theo đáp án mẫu (bỏ dấu câu), có thể không công nhận các cách diễn đạt tương đương.

## Bảo mật và bản quyền

Không đăng API Key, mật khẩu, danh sách học sinh hoặc tài liệu giáo trình chưa có quyền phân phối lên repository **Public**. Khi tích hợp Supabase, phải thiết lập phân quyền và Row Level Security.
