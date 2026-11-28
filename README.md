# HSK LEARNING STUDIO

Ứng dụng web học tiếng Trung dành cho học sinh Việt Nam. Giai đoạn đầu tập trung HSK 1 và HSK 2 (3.0).

## Chạy thử

Mở `index.html` trong trình duyệt, hoặc truy cập website GitHub Pages khi đã kích hoạt.

## Cập nhật website qua GitHub

1. Vào **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Mỗi khi thay đổi mã trên nhánh `main`, workflow `.github/workflows/deploy-pages.yml` sẽ tự triển khai phiên bản mới.
3. Trong ứng dụng, bấm **Kiểm tra cập nhật** để tải lại khi phiên bản mới đã được triển khai.

**Lưu ý:** phiên bản khởi tạo là MVP minh họa với dữ liệu bài học/bài tập mẫu được xác định rõ, chưa phải bản chuyển đổi toàn bộ 161 trang, chưa có tài khoản hoặc chấm nét thông minh. Bản này lưu tiến độ trên từng trình duyệt bằng localStorage; đồng bộ tài khoản cần cấu hình Supabase về sau.

## Bảo mật và bản quyền

Không đưa khóa bí mật, thông tin học sinh hay sách có bản quyền lên repository công khai. Khi triển khai Supabase phải có chính sách Row Level Security và phân quyền giáo viên/học sinh.
