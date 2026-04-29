const inputMessage = document.getElementById("input-message");
const submitButton = document.getElementById("submit-button");
const messagesContainer = document.getElementById("messages");
var messages = []

var data1 = [{
    "id": 1,
    "author": "88",
    "content": "我是内容",
    'pub_date': Date()
}];

var xhr = new XMLHttpRequest();
xhr.open("POST", "http://43.138.18.35/kilqueblog/Index/queryDatabase", true);
xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
xhr.onreadystatechange = function () {
    if (this.readyState === XMLHttpRequest.DONE && this.status === 200) {
        var resdata = JSON.parse(this.responseText)
        console.log(resdata)
        messagesContainer.innerHTML = "";
        for (var i = 0; i < resdata.length; i++) {
            const messageElement = document.createElement("div");
            messageElement.classList.add("message");
            messageElement.textContent = resdata[i].content;
            messagesContainer.appendChild(messageElement);
        }
        inputMessage.value = "";
    }
};
xhr.send("data=" + "请求发送成功");




submitButton.addEventListener("click", function () {
    const message = inputMessage.value;
    if (message) {
        messages.push(message)
        console.log(messages)
        var xhr = new XMLHttpRequest();
        xhr.open("POST", "http://43.138.18.35/kilqueblog/Index/addDatabase", true);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.onreadystatechange = function () {
            if (this.readyState === XMLHttpRequest.DONE && this.status === 200) {
                var resdata = JSON.parse(this.responseText)
                console.log(resdata)
                messagesContainer.innerHTML = "";
                for (var i = 0; i < resdata.length; i++) {
                    const messageElement = document.createElement("div");
                    messageElement.classList.add("message");
                    messageElement.textContent = resdata[i].content;
                    messagesContainer.appendChild(messageElement);
                }
                inputMessage.value = "";
            }
        };
        
        xhr.send("data=" + message);




        inputMessage.value = "";

    }
});
