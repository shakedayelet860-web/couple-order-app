// 服务器配置

// 本地开发环境
const LOCAL_SERVER = 'http://localhost:3001';

// 生产环境 - 修改成你的Render地址
// 例如：https://couple-order-server.onrender.com
const PROD_SERVER = 'https://dorder7.onrender.com';

// 自动判断环境
// @ts-ignore
export const SERVER_URL = typeof import.meta.env !== 'undefined' && import.meta.env.PROD ? PROD_SERVER : LOCAL_SERVER;

// Socket.io 配置
export const SOCKET_CONFIG = {
  transports: ['websocket', 'polling'],
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
};

// 房间配置
export const ROOM_CONFIG = {
  idLength: 6,
  idPrefix: '',
};
