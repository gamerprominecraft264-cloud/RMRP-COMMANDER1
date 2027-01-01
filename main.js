const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');

const profilePath = () =>
  path.join(app.getPath('userData'), 'profile.json');

ipcMain.handle('profile:load', async () => {
  try {
    const data = await fs.readFile(profilePath(), 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return {};
    }

    throw error;
  }
});

ipcMain.handle('profile:save', async (_event, profile) => {
  if (
    !profile ||
    typeof profile !== 'object' ||
    Array.isArray(profile)
  ) {
    throw new Error('Некорректные данные профиля');
  }

  await fs.writeFile(
    profilePath(),
    JSON.stringify(profile, null, 2),
    'utf8'
  );

  return { success: true };
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 650,
    title: 'RMRP COMMANDER',
    backgroundColor: '#101217',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile('src/index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});