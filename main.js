const { app, BrowserWindow } = require('electron');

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

  win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(`
    <!DOCTYPE html>
    <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <title>RMRP COMMANDER</title>
        <style>
          body {
            margin: 0;
            background: #111318;
            color: #e5e7eb;
            font-family: Arial, sans-serif;
            display: grid;
            place-items: center;
            height: 100vh;
          }
          .panel {
            text-align: center;
            padding: 40px;
            border: 1px solid #30343d;
            border-top: 3px solid #a83232;
            background: #191c23;
            border-radius: 10px;
          }
          h1 { letter-spacing: 3px; }
          p { color: #9299a5; }
          span { color: #c34a4a; }
        </style>
      </head>
      <body>
        <div class="panel">
          <h1>RMRP <span>COMMANDER</span></h1>
          <p>Система служебного управления</p>
          <p>Тактический интерфейс загружен.</p>
        </div>
      </body>
    </html>
  `));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});