const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  openFile: () => ipcRenderer.invoke('dialog:openFile'),
  saveFile: (data) => ipcRenderer.invoke('dialog:saveFile', data),
  uploadImage: () => ipcRenderer.invoke('dialog:uploadImage'),
  exportPNG: (canvasData) => ipcRenderer.invoke('dialog:exportPNG', canvasData),
});
