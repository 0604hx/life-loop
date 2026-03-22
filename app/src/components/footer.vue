<template>
    <view :style="{
        marginTop: 'auto',
        textAlign: 'center',
        fontSize: props.fontSize,
        color: props.color,
        width: '100%',
        position: 'fixed',
        bottom: props.bottom
    }">
        <text>{{ footText }}</text>
    </view>
</template>

<script setup>
    const props = defineProps({
        name: {type:String, default: '集成显卡'},
        fontSize: {type:String, default: '22rpx'},
        bottom: {type:String, default: '40rpx'},
        color: {type:String, default: '#aaaaaa'}
    })
    
    const footText = `${__APP_VERSION__} · BY ${props.name}`
</script>