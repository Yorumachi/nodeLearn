process.stdin.resume()

//如何引入fs
import fs from 'fs';
import fsPromise from 'fs/promises';
import path from 'path';

const items = fs.readdirSync("./folder")
console.log(items)
const folderPath = path.resolve('./folder')
console.log(folderPath)
const mygoFolder = path.join('folder','mygo')
console.log(mygoFolder)
const mujicaFolder = path.join("folder","avemujica")
console.log(mujicaFolder)
const 千早爱音 = path.join(mygoFolder,'千早爱音.js')
console.log(千早爱音)

const checkPoint = (arr,fileName)=>{
    for(let file of arr){
        const exe = path.join(fileName,file)
        console.log(exe)
    }
}
checkPoint(items,folderPath)

const iWantKonw = fs.existsSync('./miku')
const pathes = ['./folder/content1.txt','./folder/mygo/长期素世.js','./folder/avemujica/墨提斯.js']
pathes.map(i=>{console.log(fs.existsSync(i))})

const content = fs.readFileSync("./folder/content1.txt",'utf-8')
console.log(content)

/**const audio = fs.readFileSync("./musics/MyGO!!!!! - 影色舞.mp3")
console.log(audio)**/

const gugugaga = fs.readFileSync("./folder/gugugaga.txt",'utf-8')
console.log(gugugaga)

const text = "🚗1️⃣🆙🦷哦🈶🛞！！！！！！！！"
fs.writeFileSync("./你从丹东来",text)
fs.writeFileSync("./你从丹东来","姑姑嘎嘎!!!!!!!!!!!!!!!!!!!!!!",{flag:'a'})

/**const bin = fs.readFileSync("./musics/MyGO!!!!! - 影色舞.mp3")
fs.writeFileSync("./musics/冰！！！！！.mp3",bin)**/


let makeDir = function(fileName){
    if(!fs.existsSync(fileName)){}
}

/**const wowaka = fs.readFileSync('./musics/wowaka,初音ミク - 日常と地球の額縁.mp3')
const bing = fs.readFileSync("./musics/MyGO!!!!! - 影色舞.mp3")
fs.mkdirSync('./冰/wowaka',{recursive: true})
fs.mkdirSync('./冰/mygo',{recursive: true})
fs.writeFileSync("./冰/wowaka/wowaka冰",wowaka)
fs.writeFileSync("./冰/mygo/mygo冰",bing)
fs.unlinkSync("./musics/wowaka,初音ミク - 日常と地球の額縁.mp3")
fs.unlinkSync("./musics/MyGO!!!!! - 影色舞.mp3")**/

console.log(path.resolve("/"))
114514