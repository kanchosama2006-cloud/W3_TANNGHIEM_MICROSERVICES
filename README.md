# Hiên Nhà

Prototype frontend tiếng Việt cho website tìm kiếm và cho thuê phòng trọ. React + TypeScript + Vite, Motion và Lucide. Không có backend hoặc dịch vụ thanh toán.

## Chạy trên Windows

Yêu cầu Node.js 22 trở lên.

```powershell
npm install
npm run dev
```

Mở địa chỉ Local do Vite hiển thị. Bản production: `npm run build`, sau đó `npm run preview`. Hoặc phục vụ thư mục `dist` bằng một static web server; không mở `dist/index.html` trực tiếp bằng file://.

## Màn hình

- `#/`: trang chủ.
- `#/rooms`: tìm kiếm, lọc, sắp xếp, phân trang, bản đồ minh họa.
- `#/room/room-1`: chi tiết phòng, thư viện ảnh, đặt lịch xem.
- `#/login`, `#/register`, `#/forgot`: đăng nhập đèn kéo dây và form mô phỏng.
- `#/tenant/saved`, `#/tenant/appointments`, `#/tenant/notifications`, `#/tenant/profile`: người tìm trọ.
- `#/owner`, `#/owner/listings`, `#/owner/new`, `#/owner/appointments`: chủ trọ.
- `#/admin`, `#/admin/moderation`, `#/admin/users`: quản trị viên.

## Cách trải nghiệm

Nút **Trải nghiệm** ở góc dưới bên trái cho phép chuyển vai trò mà không cần tài khoản thật. Trang đăng nhập cũng có ba nút vào demo sau khi bật đèn. Không cần nhập thông tin cá nhân hay mật khẩu thật.

Kéo đầu dây đèn xuống và thả để bật/tắt. Kéo chưa đủ ngưỡng sẽ trở về mà không đổi trạng thái. Có nút mở form và hỗ trợ Enter/Space. Reduced motion tuân theo thiết lập của hệ điều hành.

Lịch xem bắt đầu **Chờ xác nhận**. Chuyển sang Chủ trọ → Lịch xem phòng để xác nhận/từ chối, sau đó trở lại Người tìm trọ để xem thay đổi. Một khung giờ của cùng phòng không nhận hai yêu cầu đang chờ/đã xác nhận.

Đăng tin bằng wizard 5 bước → Gửi duyệt → chuyển Quản trị viên → Duyệt tin đăng. Tin đã duyệt mới xuất hiện ở trang tìm kiếm; tình trạng còn/hết phòng tách biệt trạng thái duyệt.

Danh sách phòng, lịch hẹn, hồ sơ, tin thông báo và phòng đã lưu dùng localStorage của trình duyệt. Ảnh chọn từ máy chỉ xử lý cục bộ. Không gửi email, không xác thực thật, không phát JWT. Vai trò trải nghiệm không phải cơ chế bảo mật production.

Mục **Khôi phục dữ liệu** trong menu Trải nghiệm đưa dữ liệu về ban đầu. Kịch bản demo cho phép xem loading/empty/error/phiên hết hạn/không đủ quyền/thao tác quá nhanh.

20 tin mẫu, trong đó 16 tin duyệt công khai ban đầu. Địa chỉ, giá và tài khoản đều minh họa. Hình ảnh không đại diện cho một phòng cho thuê thực tế; nguồn và giấy phép được ghi ở ASSETS.txt. Font được phục vụ cục bộ.

## Tổ chức mã

`PublicPages.tsx` chứa trải nghiệm công khai; `Auth.tsx` chứa đèn và form; `Dashboard.tsx` chứa người tìm trọ/chủ trọ/admin; `store.tsx` là trạng thái dùng chung; `data.ts` là dữ liệu mẫu; `client.ts` là ranh giới tích hợp Gateway sau này. Các dịch vụ Spring Boot, database, broker và Docker thuộc giai đoạn tiếp theo.

## Kiểm tra đã thực hiện

- TypeScript và Vite production build.
- Trình duyệt: bộ lọc được giữ khi tải lại; lưu phòng; mở gallery; validation wizard; gửi tin chờ duyệt; admin duyệt/từ chối có lý do.
- Đặt lịch trùng bị chặn; đặt lịch mới chờ xác nhận; chủ trọ xác nhận và trạng thái cập nhật ở phía người thuê.
- Đèn: kéo chuột đủ ngưỡng, kéo ngắn không đổi, Enter và nút mở form; reduced-motion được bật trong môi trường kiểm tra.
- Kiểm tra bố cục ở 320, 390, 768, 1024, 1440px; trang admin không tràn ngang ở các kích thước này.
- Chưa kiểm tra trên điện thoại vật lý hoặc đo hiệu năng animation 60fps trên thiết bị thật.
