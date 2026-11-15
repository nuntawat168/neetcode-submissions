class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {

        const result = new Array(nums.length).fill(1)

        for(let i = 0; i < nums.length - 1; i++) {
            result[i+1] = result[i] * nums[i]
        }

        let productSuffix = 1
        for(let i = nums.length - 1; i > 0; i--) {
            productSuffix = productSuffix * nums[i]
            result[i-1] = result[i-1] * productSuffix
        }

        return result
    }
}
