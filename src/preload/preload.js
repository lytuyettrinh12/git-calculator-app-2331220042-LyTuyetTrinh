const { contextBridge } = require('electron');

// Sử dụng biến contextBridge để không bị báo lỗi thừa
contextBridge.exposeInMainWorld('electronAPI', {
    // Bạn có thể thêm các hàm bổ trợ ở đây sau này
});