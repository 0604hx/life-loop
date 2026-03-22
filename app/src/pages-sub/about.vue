<template>
    <Layout title="关于">
        <wd-card title="🎉 关于本程序">
            本程序为开源项目，任何人可查阅源代码🚀。
        </wd-card>

        <wd-card title="📫 联系我">
            请在 CSDN（专业开发者社区）搜索 <wd-text text="⌈集成显卡⌋" type="primary" /> 私信联系开发者。
            <view class="mt-2">
                也欢迎到我的<wd-text text='👉个人博客👈' type="primary" @click="copyBlog"/>查看相关文章，一起交流学习🤝。
            </view>
        </wd-card>

        <view class="text-center" style="position: fixed; bottom: 40rpx; width: 100%;">
            <wd-text size="22rpx" :text="versionText" />
        </view>
    </Layout>
</template>

<script setup>
    import { isH5, isWeixin, isApp, copyText } from '@U'

    const versionText = `当前版本：${__APP_VERSION__}（运行环境：${isH5?"H5":(isWeixin?"微信小程序":(isApp?"APP":"未知"))}）`

    const copyBlog = ()=>{
        copyText('https://blog.csdn.net/ssrc0604hx?type=blog')
    }
</script>