<template>
	<!-- Footer start -->
	<div class="bg-stone-700 w-full flex justify-center items-center md:justify-evenly flex-col md:flex-row gap-8 p-8">
		<!-- Overview end -->
		<footer class="footer">
			<div class="copyright">
				<p id="copyright_p">
					<span>Copyright © 2022 - 2027 kilque.All Rights Reserved</span>
					<a href="https://beian.miit.gov.cn/" target="_blank" rel="nofollow noopener">蜀ICP备2022011520号-1</a>
				</p>
			</div>
		</footer>
	</div>
	<!-- Footer end -->
</template>

<script>
export default {

}
</script>

<style>
/* 备案号样式 */
.footer {
	line-height: 1.8;
	color: #414141;
	font-size: 12px;
	background: #fff;
	border-top: 1px #eee solid;
	padding: 25px 0;
	background-color: #f5f5f5;
	position: fixed;
	bottom: 0;
	right: 0;
	left: 0;
}

.footer a {
	color: #757575;
}

.footer a:hover {
	text-decoration: underline;
}

#copyright_p {
	color: #777;
	text-align: center;
}
</style>