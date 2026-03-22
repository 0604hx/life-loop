<template>
    <Layout :top="0" :tabbar="0" :inited :loadingTop="40">
        <view class="header">
            <view class="title">{{ title }}</view>
        </view>

        <Footer />
    </Layout>
</template>

<script setup>
    import { RESULT } from '@U'
    import Footer from '@C/footer.vue'

    const toast = useToast()
    const message = useMessage()
    const router = useRouter()

    const title = __APP_NAME__

    const inited = ref(false)

    const buildShare = ()=>({ title, content: `` })
    onShareAppMessage(res=>buildShare())
    // #ifdef MP-WEIXIN
    onShareTimeline(res=>buildShare())
    // #endif

    onMounted(()=>{
        setTimeout(()=>inited.value = true, 1000)
    })
</script>

<style scoped>
    .header{
        padding: 100rpx 20rpx;
    }
    .title{
        font-size: 48rpx;
    }
</style>
