let currentCategory = "美食";

// 初始化 LIFF
liff.init({
    liffId: "在此填入你的2009529972-u5tTE1yf" // 重要：請換成你在 LINE Developers 拿到的 ID
}).then(() => {
    console.log("LIFF 初始化成功");
}).catch((err) => {
    console.log("初始化失敗", err);
});

// 切換分頁功能
function switchTab(name, element) {
    currentCategory = name;
    
    // 換標題文字
    document.getElementById('current-title').innerText = name + "專區";
    document.getElementById('category-label').innerText = name;

    // 換分頁顏色
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    element.classList.add('active');
}

// 傳送文字訊息回聊天室
function sendMsg(action) {
    const textToSend = "我想查看 [" + currentCategory + "] 的" + action;
    liff.sendMessages([{
        type: 'text',
        text: textToSend
    }]).then(() => {
        liff.closeWindow(); // 傳完後自動關閉視窗
    }).catch((err) => {
        alert("傳送失敗，請確保在 LINE App 內開啟：" + err);
    });
}

// 開啟官網
function openWeb() {
    // 請把下方的網址換成你的官網
    window.open("https://www.google.com", "_blank");
}
