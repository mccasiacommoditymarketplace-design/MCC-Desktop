const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('mccDesktop', Object.freeze({
  isDesktop: true,
  appName: 'MCC'
}));
