const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('aura', {
  getConfig: () => ipcRenderer.invoke('config:get'), saveConfig: c => ipcRenderer.invoke('config:save', c), loadModels: a => ipcRenderer.invoke('models:load', a), startTask: g => ipcRenderer.invoke('task:start', g), stopTask: () => ipcRenderer.invoke('task:stop'), taskStatus: () => ipcRenderer.invoke('task:status'), observe: () => ipcRenderer.invoke('shell:observe'), scroll: a => ipcRenderer.invoke('scroll:control', a), toggleWindow: () => ipcRenderer.invoke('window:toggle'),
  on: (channel, fn) => { const allowed = ['status','transcript','models:loaded','observation','overlay:cursor','overlay:drag']; if (allowed.includes(channel)) ipcRenderer.on(channel, (_, data) => fn(data)); },
  sendOverlay: (channel, data) => { if (channel === 'overlay:command') ipcRenderer.send(channel, data); }
});
