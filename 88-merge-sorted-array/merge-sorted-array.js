/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything, modify nums1 in-place instead.
 */
var merge = function(n1, m, n2, n) {
    let n3 = n1.slice(0,m) ; 
    let p1 = 0;
    let p2 = 0;
    for(let i=0; i< m+n ; i++){
        if((n3[p1]< n2[p2] && p1 < m ) || p2>=n){
            n1[i] = n3[p1];
            p1++;
        }else{
            n1[i] = n2[p2];
            p2++;
        }

    }
    
};