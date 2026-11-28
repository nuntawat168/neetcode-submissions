class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {

        const ss = s.replace(/[^A-Za-z0-9]/g, '').toLowerCase()
        const lenSS = ss.length
        const halfLenSS = Math.trunc(lenSS/2)

        for(let i = 0; i< halfLenSS; i++) {
            if(ss.at(i) !== ss.at(lenSS - 1 - i)) {
                return false
            }
        }

        return true
    }
}
