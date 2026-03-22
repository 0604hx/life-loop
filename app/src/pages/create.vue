<template>
    <Layout :tabbar="1" :top="0" title="新建记录">
    </Layout>
</template>

<script setup>
    const route = useRoute()
    const router = useRouter()

    onMounted(() => {
        console.log(route.query)
    })
</script>