const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld('pipeFleetDesktop', {
    runtime: 'electron',
    version: '1.0.0'
});