# Báo cáo Nghiên cứu Liên ngành: Tại Sao Chúng Ta Yêu Thiên Chúa Khác Nhau?

Một trang web đọc báo cáo nghiên cứu dài (Academic Long-Read) trực quan, thanh lịch và tối ưu hóa trải nghiệm người dùng, được thiết kế theo phong cách học thuật Công giáo (Catholic Academic Style). 

Trang web này lưu trữ và trình bày nghiên cứu liên ngành toàn diện kết hợp Thần học, Tâm lý học và Xã hội học về Tính Độc bản trong Trải nghiệm Đức tin.

---

## 🛠️ Công nghệ sử dụng (Tech Stack)

*   **Framework:** Next.js 15 (App Router)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS (v4)
*   **Fonts:** 
    *   `Playfair Display` cho các tiêu đề chính và chữ cái lớn đầu đoạn (Drop Caps).
    *   `Lora` cho nội dung bài viết chính (hỗ trợ hoàn hảo dấu tiếng Việt và đem lại trải nghiệm đọc học thuật).
    *   `Inter` cho các thành phần điều khiển UI.

---

## ✨ Các tính năng nổi bật

### 1. Thẩm mỹ Học thuật & Đọc chuyên sâu
*   **Chế độ Đọc tập trung (Focus Mode):** Ẩn hoàn toàn thanh điều khiển và mục lục để người đọc đắm chìm vào nội dung bài báo cáo.
*   **Thực đơn Mục lục (TOC) thông minh:** Thanh mục lục cố định bên trái (Desktop) hoặc dạng Drawer trượt ra (Mobile), tự động theo dõi và làm nổi bật phần độc giả đang đọc.

### 2. Tùy chỉnh trải nghiệm đọc (Reading Preferences)
*   **Chuyển đổi giao diện Đa dạng (Themes):** Hỗ trợ 3 chế độ nền: **Sáng (Ivory/Parchment)**, **Sepia (Hoài cổ/Dịu mắt)**, và **Tối (Dark mode)**.
*   **Điều chỉnh cỡ chữ (Font Sizer):** Nút phóng to và thu nhỏ cỡ chữ trực tiếp ngay trên Header.

### 3. Tối ưu học thuật & Trải nghiệm di động
*   **Thời gian đọc động:** Tự động tính toán số phút cần thiết để đọc hết toàn bộ bài nghiên cứu.
*   **Chú thích nổi (Footnote Popovers):** Rê chuột hoặc nhấn vào các số chú thích để xem trực tiếp trích dẫn mà không cần cuộn xuống cuối trang.
*   **Cuộn lên đầu trang (Scroll to Top):** Nút trượt nhanh lên đầu trang dành cho điện thoại.
*   **Chống tràn trang (No horizontal scroll):** Thiết kế hoàn toàn khép kín chiều ngang, không xảy ra hiện tượng vỡ bố cục trên mobile.

---

## 📁 Cấu trúc thư mục dự án

```text
├── content/
│   └── khacnhau.md           # Nội dung báo cáo nghiên cứu gốc (Markdown)
├── src/
│   ├── app/
│   │   ├── globals.css       # Các biến màu sắc (Liturgical, Ivory), Typography và Focus mode
│   │   ├── layout.tsx        # SEO Metadata, Open Graph, JSON-LD Schema
│   │   └── page.tsx          # Trang chủ chính bố cục bài viết
│   ├── components/
│   │   ├── Header.tsx        # Menu điều khiển font size, theme, focus mode
│   │   ├── HeroSection.tsx   # Tiêu đề báo cáo, metadata bài viết, thời gian đọc
│   │   ├── TableOfContents.tsx # Thanh mục lục bám dính (Desktop) và Drawer (Mobile)
│   │   ├── ArticleContent.tsx # Parser Markdown thành văn bản và bảng APA
│   │   └── FootnoteSection.tsx # Danh sách trích dẫn cuối bài
│   └── lib/
│       └── content.ts        # Thuật toán trích xuất TOC, Sources, Word count
```

---

## 🚀 Cài đặt và Chạy thử local

1. **Cài đặt các thư viện (Dependencies):**
   ```bash
   npm install
   ```

2. **Khởi động server phát triển (Development mode):**
   ```bash
   npm run dev
   ```
   Sau đó mở trình duyệt tại địa chỉ `http://localhost:3000`.

3. **Biên dịch bản sản xuất (Production Build):**
   ```bash
   npm run build
   ```
   Lệnh này sẽ kiểm tra TypeScript và tối ưu hóa trước khi triển khai chính thức.
