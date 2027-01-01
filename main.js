const {app,BrowserWindow}=require('electron');
const path=require('path');
app.whenReady().then(()=>{const w=new BrowserWindow({width:1250,height:850,minWidth:760,minHeight:600,backgroundColor:'#edf1f8',autoHideMenuBar:true,webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});w.loadFile(path.join(__dirname,'index.html'));w.webContents.setWindowOpenHandler(()=>({action:'deny'}));});app.on('window-all-closed',()=>app.quit());
