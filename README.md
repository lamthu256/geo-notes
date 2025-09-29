# Geo-Notes

Geo-Notes là ứng dụng ghi chú theo vị trí địa lý, hỗ trợ đa nền tảng (Web, Android, iOS) sử dụng Vite + React + Capacitor.

## Tính năng chính

- Check-in ghi chú: Chọn vị trí trên bản đồ, nhập tiêu đề và lưu lại ghi chú kèm tọa độ, thời gian.
- Lọc ghi chú theo bán kính: Nhập bán kính (mét) để chỉ hiển thị các ghi chú trong phạm vi từ vị trí hiện tại.
- Xem bản đồ: Hiển thị tất cả các ghi chú trên bản đồ với marker.
- Dẫn đường: Mở Google Maps (Android/Web) hoặc Apple Maps (iOS) để dẫn đường đến vị trí ghi chú.
- Lưu trữ cục bộ: Ghi chú được lưu trên thiết bị, không cần tài khoản.

## Công nghệ sử dụng

- [Vite](https://vitejs.dev/) + [React](https://react.dev/): Giao diện hiện đại, hiệu năng cao.
- [Capacitor](https://capacitorjs.com/): Đóng gói ứng dụng cho Android/iOS/Web.
- [@capacitor/geolocation](https://capacitorjs.com/docs/apis/geolocation): Lấy vị trí GPS.
- [Leaflet](https://leafletjs.com/) + [react-leaflet](https://react-leaflet.js.org/): Hiển thị bản đồ và marker.
- [@capacitor/preferences](https://capacitorjs.com/docs/apis/preferences): Lưu trữ ghi chú cục bộ.

## Hướng dẫn cài đặt & chạy

1. Cài đặt dependencies:
   ```bash
   npm install
   ```
2. Chạy trên web:
   ```bash
   npm run dev
   ```
3. Build & mở trên Android/iOS:
   ```bash
   npx cap sync
   npx cap open android   # hoặc
   npx cap open ios
   ```

## Lưu ý

- Ứng dụng cần quyền truy cập vị trí để lọc và check-in ghi chú.
- Nếu không lấy được vị trí, hãy kiểm tra và cấp quyền vị trí trong phần Cài đặt của thiết bị.

## Hướng dẫn sử dụng

1. Check-in ghi chú:
   - Chọn vị trí trên bản đồ bằng cách nhấn vào điểm mong muốn.
   - Nhập tiêu đề cho ghi chú.
   - Nhấn nút "Check-in" để lưu lại ghi chú tại vị trí đã chọn.
2. Lọc ghi chú theo bán kính:
   - Nhập bán kính (đơn vị mét) vào ô "Bán kính lọc".
   - Ứng dụng sẽ chỉ hiển thị các ghi chú nằm trong phạm vi bán kính từ vị trí hiện tại.
   - Để xem tất cả ghi chú, nhập 0 hoặc để trống ô bán kính.
3. Dẫn đường:
   - Trong danh sách ghi chú, nhấn vào liên kết "Dẫn đường" để mở Google Maps (Android/Web) hoặc Apple Maps (iOS) và dẫn đường đến vị trí ghi chú.
4. Xem bản đồ tổng hợp:
   - Kéo xuống cuối trang để xem bản đồ với tất cả các ghi chú đã lưu.

## Tác giả

- Tên: Trần Thị Lâm Thư
- Mã sinh viên: 22IT295
- Email: thuttl.22it@vku.udn.vn

© 2025 Geo-Notes
