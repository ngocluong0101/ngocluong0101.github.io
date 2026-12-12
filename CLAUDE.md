# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Tổng quan

Portfolio một trang của Trần Ngọc Lương (HTML, CSS, JavaScript thuần), công bố qua GitHub Pages tại `https://ngocluong0101.github.io/my-portfolio-final/`. Không có bước build, thư viện, test hay linter. Giao tiếp bằng tiếng Việt; nội dung trang viết bằng tiếng Anh.

Repo này không liên quan đến Blockchain-R. Nếu ngữ cảnh có một `CLAUDE.md` ở thư mục cha mô tả FastAPI/React, hãy bỏ qua tệp đó.

## Chạy cục bộ

```bash
python3 -m http.server 8000   # chạy ở thư mục gốc, mở http://localhost:8000
```

## Kiến trúc

- `index.html`: toàn bộ nội dung, viết thẳng trong HTML (không nạp JSON).
- `assets/css/style.css`: màu khai báo bằng biến CSS. Bảng màu tối được khai báo **hai lần** (`prefers-color-scheme` và `[data-theme="dark"]`), sửa phải sửa cả hai.
- `assets/js/main.js`: đổi theme (lưu `localStorage` khóa `theme`), menu mobile, đổi ảnh chụp dự án (tên tệp ghép từ `data-shot`).
- `assets/js/background.js`: nền động mạng nơ-ron (canvas `#bg`), lấy màu từ biến `--mark`, đứng yên khi người dùng bật giảm chuyển động.
- `assets/images/logo.svg`: logo AI ở phần đầu trang. Muốn dùng ảnh khác thì đổi `src` của `.hero-logo` trong `index.html`.
- `404.html`: tự chứa CSS, vì GitHub Pages trả tệp này ở mọi độ sâu đường dẫn.
- `myCV/`: CV riêng tư, bị git bỏ qua.
- `assets/images/og.png`: ảnh xem trước khi chia sẻ link, chụp từ phần đầu trang.

## Quy tắc nội dung

- Chủ trang **không tìm việc**: không viết câu kiểu "open to internships", "looking for", "seeking".
- Chủ trang đang tham gia chương trình AI của Vingroup, **khóa VI** (CV bản tháng 12/2026 còn ghi khóa V).
- **CV là tài liệu riêng tư**, chủ trang tự gửi cho nhà tuyển dụng: không đưa tệp CV hay nút Resume lên trang.
- Không đưa **số điện thoại**, GPA hay câu "final-year student" lên trang.
- Số liệu dự án lấy từ CV và README của từng repo, luôn kèm điều kiện đo (tập dữ liệu, phần cứng, giới hạn). Không làm tròn đẹp hơn hay bỏ phần giới hạn.
- Đường dẫn nội bộ phải là đường dẫn tương đối, vì trang nằm dưới `/my-portfolio-final/`.
