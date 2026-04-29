<template>
    <section id="contact-section" class="px-12 lg:px-32 py-16 relative">
        <h1 class="uppercase text-5xl mb-4 font-semibold">
            Say something.
        </h1>

        <div id="container">
            <h1>留言板</h1>
            <div id="input-section">
                <label>
                    <textarea id="input-message"></textarea>
                    <button id="submit-button">提交</button>
                </label>
            </div>
            <div id="messages">
                <!-- 留言将动态插入到这里 -->
            </div>
        </div>
    </section>
</template>

<script>
export default {
    mounted() {
        // ====== 你的JS代码直接复制到这里，只需微调 ======
        const inputMessage = document.getElementById("input-message");
        const submitButton = document.getElementById("submit-button");
        const messagesContainer = document.getElementById("messages");
        var messages = []


        // 加载已有留言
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

        // 提交新留言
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
        // ====== 代码结束 ======
    }
};
</script>

<style>
#container {
    width: 500px;
    margin: 3rem auto 0 auto;
    text-align: center;
}
#container h1 {
    font-size: 1.5rem;
}
#input-section {
    margin-top: 20px;
}

#input-message {
    width: 100%;
    height: 100px;
    padding: 10px;
    font-size: 16px;
    box-sizing: border-box;
    border: 1px solid #ccc;
    border-radius: 5px;
    margin-bottom: 20px;
}

#submit-button {
    padding: 10px 20px;
    font-size: 16px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

#messages {
    margin-top: 20px;
}

.message {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    margin-bottom: 20px;
}
</style>