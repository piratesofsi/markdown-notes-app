const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 700,
    backgroundColor: "#000000",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
    },
  });

  // Load React dev server
  win.loadURL("http://localhost:5173");
}

// Test IPC
ipcMain.handle("ping", async () => {
  return "pong from electron 👋";
});

app.whenReady().then(createWindow);

// Quit when all windows closed (except macOS style)
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
