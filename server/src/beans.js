import { z } from 'zod'

/**
 * ========================== 基础类定义 ==========================
 * ⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇
 */
export class AuthBean {
    id      = 0
    name    = ""
    ip      = undefined //IP地址
    boss    = false   //是否管理员

    constructor(id=0,name="",ip=undefined, boss=false){
        this.id     = id
        this.name   = name
        this.ip     = ip
        this.boss   = boss == true
    }

    /**
     *
     * @param {Number} id
     * @param {String} ip
     * @returns
     */
    static simple = (id, ip, boss)=>({id, ip, boss})

    get fullName(){
        return `${this.name}(${this.id})`
    }

    hasRole (...role){
        return role.some(r=>this.roles.includes(r))
    }
}

/**
 * ID为数字的通用对象
 */
const IdNumber = z.object({
    id: z.number().default(null)
})
/**
 * ID为字符串的通用对象
 */
const IdString = z.object({
    /**编号 */
    id: z.string().default(null)
})
/**
 * ID + addOn 组合
 */
const IdAndTime = IdString.extend({
    addOn: z.number().default(null)
})
/**
 * ID（数字）+ addON 组合
 */
const IdNumAndTime = IdNumber.extend({
    addOn: z.number().default(null)
})

/**
 * ID + name + addON 组合
 */
const IdAndName = IdAndTime.extend({
    /**名称 */
    name: z.string().default(null)
})

/**
 * ⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆
 * ========================== 基础类定义 ==========================
 */

/**
 * 建表语句，请以 CREATE TABLE IF NOT EXISTS 开头
 */
export const tableSchemas = [
]
export const otherSqls = [
]

export const User = IdAndName.extend({})


/**
 * @typedef {z.infer<typeof User>} UserType
 */