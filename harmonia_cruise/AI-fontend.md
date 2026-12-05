# Quy tắc AI code frontend

Tài liệu này là checklist bắt buộc khi AI tạo mới hoặc chỉnh sửa frontend của Harmonia Cruise. Ưu tiên giữ đúng thiết kế hiện có, thay đổi nhỏ và có thể kiểm chứng; không tự ý mở rộng phạm vi công việc.

## 1. Bối cảnh dự án

- Ứng dụng dùng **React 19**, **Vite**, **JavaScript/JSX** và **Tailwind CSS 3**.
- Mã nguồn frontend nằm trong `fontend/`.
- Ưu tiên tái sử dụng component, hook, data và utility đã có trước khi tạo mới.
- Đọc `harmonia_cruise_design_system.md` trước khi xây dựng UI hoặc thay đổi visual.
- Không sửa các thay đổi chưa liên quan của người dùng. Không reset, ghi đè hoặc xóa file ngoài phạm vi yêu cầu.

## 2. Nguyên tắc triển khai

1. Đọc các component và style liên quan trước khi sửa.
2. Xác định đúng nguyên nhân gốc; không dùng workaround chỉ để che lỗi.
3. Thực hiện thay đổi nhỏ, rõ ràng, phù hợp với pattern hiện có.
4. Không thêm dependency mới nếu React, Tailwind hoặc helper hiện tại đã đáp ứng được yêu cầu.
5. Không hard-code dữ liệu lặp lại trong JSX. Đưa dữ liệu hiển thị vào file data phù hợp.
6. Không tạo component trừu tượng quá sớm. Chỉ tách component khi có trách nhiệm rõ ràng hoặc được tái sử dụng.
7. Không để lại `console.log`, code chết, placeholder hoặc TODO không cần thiết.
8. Không nuốt lỗi bằng `catch` rộng, giá trị mặc định gây hiểu nhầm hoặc UI báo thành công khi thao tác thất bại.

## 3. Quy tắc thiết kế Harmonia

### Màu sắc

Chỉ dùng token đã có trong `tailwind.config.cjs` hoặc CSS variables tương ứng:

- Nền chính: `cream-ground` (`#FAF7F2`).
- Nền phụ: `sand-surface` (`#EFE9DF`).
- Khu vực booking/charter: `espresso-surface` (`#1E1714`).
- Chữ chính: `on-cream-ground` hoặc `on-sand-surface`.
- Chữ phụ: `teak`, `sand-text`.
- Điểm nhấn: `champagne`, `bronze`.
- Đường viền: `outline-hairline`, `outline-espresso`.

Không thêm màu rực, gradient trang trí, shadow nặng hoặc hiệu ứng glassmorphism nếu không có yêu cầu thiết kế rõ ràng. Luôn kiểm tra độ tương phản của chữ trên nền.

### Typography

- Tiêu đề, heading và số liệu dùng **Cormorant Garamond**.
- Nội dung, label, điều hướng và form dùng **Montserrat**.
- Ưu tiên các utility typography đã định nghĩa: `font-display`, `font-headline`, `font-title`, `font-body`, `font-label`, `font-numeral`.
- Không tự ý dùng font family, font weight, font size hoặc letter spacing mới khi token hiện có phù hợp.
- Tiêu đề có thể uppercase nhưng không lạm dụng. Nội dung tiếng Việt phải tự nhiên, ngắn gọn, trang nhã và không dùng dấu chấm than trong thông điệp thương hiệu.

### Bố cục và hình khối

- Dùng container có max-width khoảng `1280px`, desktop có lề rộng; mobile dùng padding khoảng `24px`.
- Giữ nhịp dọc thoáng: ưu tiên `section` (`96px`) và `section-lg` (`128px`) cho các section lớn.
- Card, button, input và khung ảnh mặc định có góc vuông (`rounded-none`). Chỉ dùng bo tròn khi có yêu cầu cụ thể.
- Ưu tiên khoảng trắng, hairline border và thay đổi sắc độ nền thay cho shadow.
- Không làm vỡ scroll-snap, hero, header hoặc footer hiện có khi sửa một section riêng lẻ.

### Ảnh và motion

- Dùng ảnh trong `fontend/images/` hoặc nguồn đã được dự án cho phép; không nhúng ảnh base64 hoặc URL không rõ nguồn.
- Ảnh phải có `alt` mô tả đúng mục đích. Ảnh trang trí dùng `alt=""`.
- Giữ tỷ lệ ảnh bằng `object-fit` và tránh layout shift.
- Transition mặc định 250–350ms, nhẹ và có chủ đích. Không dùng bounce, pulse hoặc flash.
- Tôn trọng `prefers-reduced-motion`; animation phải được tắt hoặc giảm khi người dùng yêu cầu.

## 4. React và cấu trúc code

- Component dùng PascalCase; hook bắt đầu bằng `use`; biến và hàm dùng camelCase.
- Mỗi component nên có một trách nhiệm chính. Đưa logic state hoặc side effect phức tạp vào hook riêng.
- Dùng `key` ổn định khi render danh sách; không dùng index nếu danh sách có thể thay đổi.
- Tránh state dư thừa có thể suy ra từ props hoặc data.
- Không mutating props, state hoặc data dùng chung.
- Event handler phải có tên mô tả hành động, ví dụ `handleBookingSubmit`.
- Link dùng cho điều hướng; button dùng cho hành động. Không dùng `div` giả lập control tương tác.
- Không thêm `useEffect` nếu phép tính hoặc tương tác có thể xử lý trực tiếp trong render/event handler.
- Khi thêm form, phải có label liên kết với input, trạng thái focus rõ ràng và thông báo lỗi cụ thể.

## 5. Responsive và accessibility

- Thiết kế mobile trước khi mở rộng cho desktop; kiểm tra tối thiểu ở khoảng `390px`, `768px` và desktop.
- Không dùng chiều cao cố định làm mất nội dung trên màn hình nhỏ.
- Các nút và vùng tương tác phải dễ chạm, có trạng thái `hover`, `focus-visible`, `active` và `disabled` phù hợp.
- Nội dung phải dùng semantic HTML (`header`, `nav`, `main`, `section`, `footer`, heading đúng thứ tự).
- Đảm bảo keyboard navigation, focus không bị che và không chỉ truyền đạt trạng thái bằng màu.
- Modal, menu mobile và dropdown phải quản lý focus, đóng được bằng `Escape` nếu phù hợp, và không để nội dung phía sau tương tác ngoài ý muốn.
- Không tự ý tắt outline focus hoặc dùng `outline-none` nếu không có kiểu focus thay thế.

## 6. Tailwind và CSS

- Ưu tiên utility class và token trong `tailwind.config.cjs`.
- Không lặp lại chuỗi class dài ở nhiều nơi; tách component hoặc helper khi việc lặp làm giảm khả năng đọc.
- CSS global chỉ dành cho reset, typography nền tảng, animation dùng chung hoặc hành vi thật sự cần selector global.
- Giữ selector hiện có như `.legacy-page`, `.home-scroll-section`, `.luxury-reveal` nếu chúng đang phục vụ tương thích hoặc animation của trang.
- Không thêm `!important` trừ khi xử lý xung đột được xác định rõ.
- Không sửa cấu hình Tailwind chỉ để giải quyết một style cục bộ.

## 7. Kiểm tra trước khi hoàn tất

Sau mỗi thay đổi có ảnh hưởng code:

1. Chạy lint từ thư mục `fontend/`:

   ```bash
   npm run lint
   ```

2. Chạy build production:

   ```bash
   npm run build
   ```

3. Nếu có thay đổi tương tác hoặc responsive, kiểm tra thủ công bằng dev server ở mobile và desktop.
4. Kiểm tra console không có lỗi, ảnh không hỏng, link và form hoạt động đúng.
5. Xem lại diff để chắc chắn chỉ sửa đúng phạm vi yêu cầu.

Không báo hoàn tất nếu lint/build thất bại. Nếu không thể chạy kiểm tra, phải nêu rõ lệnh nào chưa chạy và lý do.

## 8. Tiêu chí hoàn thành

Một thay đổi frontend chỉ được xem là hoàn tất khi:

- Đúng yêu cầu chức năng và không phá vỡ hành vi hiện có.
- Phù hợp design system về màu, typography, spacing, hình khối và motion.
- Responsive ở kích thước màn hình chính.
- Có accessibility cơ bản và trạng thái tương tác đầy đủ.
- Không có lỗi lint/build và không phát sinh warning có thể tránh.
- Diff gọn, không chứa file tạm, dependency thừa hoặc thay đổi ngoài phạm vi.
