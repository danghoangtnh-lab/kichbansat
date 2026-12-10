// Sảnh chờ: vụ có mục ở đây chỉ chơi ở các phòng cố định (phòng thường + phòng VIP có mật khẩu).
// Máy chủ (server/server.js) đọc chính file này. Mật khẩu VIP chỉ lưu dạng băm scrypt; tạo mật khẩu mới: node tools/vip-pass.js <số phòng VIP>
window.KBS_SLOTS = {};
