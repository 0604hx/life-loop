import { defineStore } from 'pinia';

const defaultPriColor = "#ed2b2b"

export const darkTheme = 'dark'
export const lightTheme = 'light'
export const defaultTheme = 'auto'


export const useUIStore = defineStore('ui', {
    state:()=>({
        dark: false,
        color: defaultPriColor,
        largeFont: false
    }),
    actions: {
        setDark (v){
            if(this.dark == v)  return

            this.dark = v
        },
        setColor (v){
            this.color = v
        }
    },
    unistorage: true
})
