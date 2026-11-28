class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {

        const set = new Set(nums)
        let longest = 0
        for(const num of set.values()) {
            if(!set.has(num - 1)) {
                let i = 1
                while(set.has(num + i)){
                    i++
                }
                if(longest<i) longest = i
            }
        }

        return longest
    }
}
