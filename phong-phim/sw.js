// Phòng phim luôn lấy bản mới từ mạng, không dùng bộ nhớ đệm của trang cha.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
