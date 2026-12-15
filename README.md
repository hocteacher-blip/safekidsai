# Gói GitHub rút gọn dùng cho Vercel Preview

Bộ kiểm thử đầy đủ và tài liệu nghiên cứu nằm trong gói mã nguồn đầy đủ.

# SAFE KIDS AI V3 · Trường Tiểu học Quang Trung

**Người bạn đồng hành an toàn tuổi dậy thì – Ứng dụng trợ lý AI hỗ trợ học tập môn Khoa học lớp 5 và cảnh báo an toàn cho học sinh tiểu học.**

Bản nội bộ để giáo viên thẩm định. Chưa dùng chính thức với trẻ em. Dùng tình huống giả định, không nhập thông tin nhận dạng. Các tài liệu trong docs là lịch sử phát triển. Ưu tiên hướng dẫn này và ghi chú trong gói đầy đủ.

## Chạy trên máy tính

Giải nén vào thư mục riêng. Cài Node.js 24.x có npm. Mở PowerShell ở thư mục chứa package.json và chạy lần lượt.

```powershell
node -v
npm ci
npm run typecheck
npm run build
npm run dev
```

Mở địa chỉ 127.0.0.1 do Vite in ra. Nhấn Ctrl+C để dừng. Nếu Windows giới hạn quyền liệt kê thư mục cha, lệnh dev dùng bản build cục bộ và cần khởi động lại sau mỗi lần sửa. Để thử ngoại tuyến, chạy npm run build rồi npx vite preview --configLoader native --host 127.0.0.1 --port 5190. Khi đang có mạng mở Ngoại tuyến và đợi lưu mô hình. Tải lại trên cùng trình duyệt và cổng. Bản Vercel riêng tư không lưu ngoại tuyến.

## Dùng thử có hướng dẫn

- Khoa học lớp 5 có sáu chủ đề. Mở một bài, đọc sơ đồ, nghe nội dung, chọn Hỏi Bảo, làm ba câu luyện tập và đánh dấu hoàn thành. Mục hỏi đáp bổ trợ có tiến độ riêng.
- Tuổi dậy thì và Kỹ năng tự bảo vệ có bài chọn lọc. Cuộn xuống phần 100 tình huống để chọn một trong mười nhóm. Không yêu cầu kể chuyện thật. Có thể dừng bất cứ lúc nào.
- Kiểm tra có lượt nhanh 5 câu và 39 lựa chọn đề theo chương trình. Chọn thẻ theo thứ tự với dạng ghép hoặc sắp xếp. Chọn lại để bỏ. Chấm từng câu rồi xem lại câu sai. Điền khuyết dùng thẻ từ. Điểm tính theo tỉ lệ câu đúng, mỗi câu có cùng trọng số.
- Tiến độ lưu trên trình duyệt. Máy dùng chung gộp kết quả của mọi người. Xóa dữ liệu sau buổi học ở Tiến độ hoặc Quyền riêng tư. Không dùng các con số này để đánh giá cá nhân.
- Trợ lý kết hợp quy tắc an toàn, BM25 cho hỏi đáp cũ, xếp hạng theo từ và cụm từ cho bài mới, mô hình hồi quy cục bộ trong Worker. Thử “Bài 25”, “mach dien la gi”, “em bi danhh”. Bảo có thể hiểu sai câu phủ định, tiếng lóng và lời kể gián tiếp. Không dựa vào màu xanh để kết luận an toàn. Nếu đang nguy hiểm hãy tìm người lớn an toàn ngay. Trang SOS chỉ mở chức năng gọi khi bấm.
- Giọng nói yêu cầu gói tiếng Việt cục bộ. Dùng bàn phím nếu thiết bị không hỗ trợ. Không có dịch vụ giọng nói đám mây thay thế.
- Góc giáo viên cho phép tìm câu, đánh dấu câu cần sửa trong phiên, tải mã và xuất CSV tổng hợp của thiết bị. Rà soát ngoại tuyến theo từng mã, ghi người duyệt, ngày và phiên bản trong hồ sơ của trường. Không thể tự phê duyệt bằng giao diện học sinh.

## Nội dung và nguồn

Giữ thứ tự, tên bài và các mốc tham chiếu trong data/curriculum.json. Chưa kiểm tra lại trang với sách gốc. data/extension.json chứa câu mở đầu, bốn cặp kiến thức, nhận định sai, nhiệm vụ và sơ đồ. data/application.json chứa giải thích cùng câu vận dụng. Mỗi hàng tương ứng số bài tính từ 1. data/cases.json chứa các nhóm tình huống và cách xử lý. src/bank.ts ghép thành câu hỏi, xuất đáp án, phân mức, tạo đề. Bản nháp cũ trong data/books.json và data/ai-curriculum-review.json cần thẩm định riêng. Không tự đổi trạng thái.

Nguồn mở rộng cho người thẩm định gồm [Healthier Together về tuổi dậy thì](https://www.healthiertogether.nhs.uk/young-person/puberty) và [Tổng đài 111](https://tongdai111.vn/). Giáo viên và nhân viên y tế cần kiểm tra ngôn ngữ, nội dung sức khỏe và hướng dẫn trợ giúp trước khi sử dụng.

## GitHub, Vercel và Upstash

1. Chỉ khi được nhà trường cho phép, tạo kho GitHub riêng, kiểm tra tệp theo dõi rồi đưa mã nguồn lên. Không đưa mật khẩu, tệp .env, bản dựng hay sách gốc lên kho.
2. Tạo dự án Vercel từ kho riêng. Dùng Node 24, giữ vercel.json và giới hạn quyền Preview. Đặt SAFE_KIDS_EDITION thành private-preview trong môi trường Preview. Tạo bí mật ngẫu nhiên ít nhất 32 byte bằng trình quản lý mật khẩu. Lưu ở nơi riêng. Tạo SHA-256 của chính chuỗi mật khẩu UTF-8, không thêm xuống dòng. Đặt PREVIEW_KEY_SHA256 thành 64 ký tự hex chữ thường. Không dùng tiền tố VITE_ cho bí mật.
3. Tạo cơ sở Upstash Redis riêng cho bản được phép đo. Sao chép REST URL và REST TOKEN có quyền ghi vào UPSTASH_REDIS_REST_URL và UPSTASH_REDIS_REST_TOKEN trên máy chủ Preview. Không có Redis thì giao diện báo chưa khả dụng. Mã phiên ngẫu nhiên nằm ở sessionStorage, hết hạn Redis sau 30 phút không hoạt động. Trực tuyến tính trong 60 giây, heartbeat 20 giây, đọc số liệu 10 giây khi tab hiện. Tuần bắt đầu thứ Hai, UTC+7. Bộ lọc bot và giới hạn theo phiên không chặn được mọi lượt giả. Kiểm tra nhật ký và hạn mức nhà cung cấp.
4. Chỉ tạo Preview có khóa trên nhánh riêng sau khi được phép. Đăng nhập bằng review và mật khẩu gốc. Xác minh quyền truy cập, bộ đếm, điều kiện sử dụng dữ liệu và phê duyệt của trường. Cấu hình chặn Production. Duyệt nội dung không tự mở khóa phát hành.

## Kiểm thử độc lập

Chạy node scripts/local-analytics.mjs để kiểm tra API với fetch giả lập, không cần Redis. npm run test:preview dựng và thử hàm Vercel tại localhost với khóa tạm. node scripts/verify-ui.mjs cần Chrome, bản preview ở cổng 5190 và hồ sơ thử nghiệm riêng do Playwright tạo. Kiểm thử dùng dữ liệu giả định, không gọi điện. Trên máy chưa có trình duyệt Playwright dùng npx playwright install chromium cho các bộ test cần Chromium. Xem ghi chú trong gói đầy đủ để biết phạm vi thực tế.


## Sửa lỗi Vercel unused_function

Bản này dùng Build Output API v3. Chọn Root Directory chứa package.json, vercel.json, api và scripts. Framework Preset là Other. Tắt Override của Output Directory, Build Command và Install Command để dùng cấu hình trong kho. Không chọn dist hoặc web-entry. Dùng Preview, Node 24 và các biến đã hướng dẫn. Build tạo .vercel/output/functions/api/preview.func với học liệu bên trong hàm có khóa. Không đưa .vercel lên GitHub.
