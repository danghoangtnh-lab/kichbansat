// Sảnh chờ: vụ có mục ở đây chỉ chơi ở các phòng cố định. Máy chủ (server/server.js) đọc chính file này.
// Mỗi kịch bản một phòng: DK01, HS01, TK01.
// Phòng chờ DK01 có mật khẩu (băm scrypt); đổi mật khẩu trên trang quản lý.
window.KBS_SLOTS = {"dem-khong-ai-nho":{"price":"","free":[],"vip":[{"code":"DK01","salt":"YuUZAttCgex/Lk/2fIEdQQ==","hash":"fljeOh6Bkg65zk0w+MBP/UQacQriiCxLK2dMozkHa8o="}]},"hoa-su-p2":{"price":"","free":["HS01"],"vip":[]},"trang-khuyet":{"price":"","free":["TK01"],"vip":[]}};
