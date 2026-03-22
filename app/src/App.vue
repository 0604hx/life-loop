<script setup>
    import { checkMicroUpdate } from '@U'
    import { useUIStore } from '@/store'

    const uiStore = useUIStore()

    const updateTheme = ({ theme }) => {
        uiStore.setDark(theme == 'dark')
    }

    onLaunch(() => {
        const info = uni.getSystemInfoSync()
        let theme = info.osTheme || info.hostTheme
        updateTheme({ theme })

        uni.onThemeChange(updateTheme)

        nextTick(checkMicroUpdate)
    })
    onShow(() => {
    })
    onHide(() => {
    })
</script>
