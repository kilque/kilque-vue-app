<template>
	<!-- Main section start -->
	<section class="h-screen px-12 lg:px-32 py-32 mb-8">
		<div class="w-full md:w-1/2 h-full flex flex-col md:justify-center ">
			<!-- Main text start -->
			<h1 class="uppercase text-5xl xl:text-7xl mb-4 font-semibold ">
				Nice to meet you
			</h1>
			<div class="content" id="content">
				<div>
					<h1>
						<a href="#"></a>
					</h1>
				</div>
				<p class="quote-title">每日一言</p>
				<span>「</span>
				<span id="quote"></span>
				<span>」</span>
			</div>
		</div>

		<!-- Photographer image start -->
		<!-- 添加一个缩放容器 --><!-- 这里是右边的内容 -->
		<div class="absolute bottom-20 right-20 overflow-hidden h-1/5 sm:h-1/2 md:h-3/5 lg:h-4/6 -z-50">
			<div class="h-full w-full rounded-full 
                bg-[url('@/assets/image.jpg')] 
                bg-cover bg-center" style="width: 40vw; height: 40vw; max-width: 40vh; max-height: 40vh;">
			</div>
		</div>


		<!--音乐播放器 -->
		<div class="flex justify-center mt-8 music-button">
			<MusicPlayer />
		</div>


		<!-- "More" button start -->
		<div class="w-full h-20 flex justify-start md:justify-center items-center">
			<a href="#about-section">
				<i
					class="fa-solid fa-arrow-down transition text-stone-100 text-xl bg-stone-700 rounded-full shadow p-4 hover:-translate-y-2 hover:shadow-xl"></i>
			</a>
		</div>
		<!-- "More" button end -->

	</section>
	<!-- Main section end -->
</template>

<script>
import MusicPlayer from '@/components/MusicPlayer.vue';
// 在顶部导入JSON文件
import quotesData from '@/assets/quotes.json';  // 关键修改

export default {

	components: {
		MusicPlayer
	},

	mounted() {
		// 修改后的函数
		const getQuote = () => {
			// 直接使用已导入的数据，无需fetch
			let randomIndex = Math.floor(Math.random() * 77) + 1;
			const quotes_index = "quote" + randomIndex;
			const quote = quotesData[quotes_index];  // 直接访问

			// 操作DOM
			const quoteEl = document.getElementById("quote");
			if (quoteEl) {
				quoteEl.innerHTML = quote;
			}
		};

		// 执行
		getQuote();
		// 86400000 毫秒 = 24小时
		this.intervalId = setInterval(getQuote, 86400000);
	},
	beforeUnmount() {
		if (this.intervalId) clearInterval(this.intervalId);
	}
};
</script>

<style>
/* 全局文本大小写重置 */
body,
body * {
	text-transform: none !important;
}

.music-button{
	position: absolute;
	bottom: 20%;
	left: 50%;
	transform: translateX(-50%);

}

/* 这里是动画特效 */
.content_copy {
	width: calc(100% - 200px);
	padding: 20px;
	background-color: #FF69B4;
	border: 2px solid #000000;
	border-radius: 10px;
	padding: 20px;
	text-align: center;
	box-shadow: 5px 5px #696969;
	transition: all 0.5s ease-in-out;
}

.content_copy:hover {
	background-image: url(/src/assets/star.gif);
	background-position: 80% 70%;
}

.content {
	width: calc(100% - 200px);
	margin-top: 1rem;
	padding: 20px;

	/* 这里是动画特效 */
	background-color: #FF69B4;
	border: 2px solid #000000;
	border-radius: 10px;
	padding: 20px;
	text-align: center;
	box-shadow: 5px 5px #696969;
	transition: all 0.5s ease-in-out;
}

.quote-title {
	font-size: 1.3rem;
	text-align: left;
	margin-bottom: 0.5rem;
}

#quote {
	margin-top: 0.5rem;
	text-align: left;
}

.content:hover {
	background-image: url(/src/assets/star.gif);
	background-position: 80% 70%;
	animation: animStar 0.6s ease-in-out infinite alternate;
}

@keyframes animStar {
	from {
		transform: translateY(0%);
	}

	to {
		transform: translateY(-10%);
	}
}

/* 上面是动画特效 */
</style>