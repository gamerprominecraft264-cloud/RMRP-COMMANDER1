const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('commander', {
  loadProfile: () => ipcRenderer.invoke('profile:load'),
  saveProfile: (profile) => ipcRenderer.invoke('profile:save')
});