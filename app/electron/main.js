const { app, BrowserWindow, dialog } = require("electron");
const path = require("path");

const isDevMode = process.env.DEV_MODE === "1" || !app.isPackaged;
const devUrl = process.env.ELECTRON_RENDERER_URL || "http://localhost:4200";
const rendererIndexPath = path.join(
    __dirname,
    "..",
    "frontend",
    "dist",
    "frontend",
    "browser",
    "index.html"
);

let mainWindow = null;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1366,
        height: 860,
        minWidth: 960,
        minHeight: 640,
        show: false,
        autoHideMenuBar: process.platform !== "darwin",
        backgroundColor: "#111722",
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    mainWindow.once("ready-to-show", () => {
        mainWindow.show();
    });

    mainWindow.on("closed", () => {
        mainWindow = null;
    });

    if (isDevMode) {
        mainWindow.loadURL(devUrl);
        mainWindow.webContents.openDevTools();
        return;
    }

    mainWindow.loadFile(rendererIndexPath);
}

if (!app.requestSingleInstanceLock()) {
    app.quit();
    process.exit(0);
}

app.on("second-instance", () => {
    if (!mainWindow) {
        return;
    }

    if (mainWindow.isMinimized()) {
        mainWindow.restore();
    }

    mainWindow.focus();
});

app.whenReady().then(() => {
    try {
        if (process.platform === "win32" && !isDevMode) {
            app.setAppUserModelId("com.pipefleet.desktop");
        }
    } catch (err) {
        dialog.showErrorBox(
            "PipeFleet Startup Error",
            String(err && err.message ? err.message : err)
        );
        app.quit();
        return;
    }

    createWindow();

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on("window-all-closed", () => {
    app.quit();
});
