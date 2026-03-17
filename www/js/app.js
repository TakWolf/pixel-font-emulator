import { createApp } from './vue.esm-browser.prod.js'

createApp({
    data() {
        return {
            power: false,
            input: '这时测试文本。Hello World!哦也\n请输入点什么...',
        }
    },
}).mount('#app')
