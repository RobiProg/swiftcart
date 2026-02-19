1. undefined
যখন একটি ভেরিয়েবল declare করা হয় কিন্তু কোনো value assign করা হয় না, তখন সেটি undefined হয়।
null
এটি ইচ্ছাকৃতভাবে empty বা “কোনো value নেই” বোঝাতে ব্যবহার করা হয়।

2. forEach()
Array এর প্রতিটি element এর উপর কাজ করে, কিন্তু কিছু return করে না।
map()
Array এর প্রতিটি element এর উপর কাজ করে নতুন একটি array return করে।

3. == 
শুধু value compare করে
type conversion করে |

=== (Strict Equality)
value + type দুটোই compare করে|
type conversion করে না|

4.
.then() এর পরিবর্তে সহজ syntax
Code বেশি পরিষ্কার ও readable |
Error handle করা সহজ (try...catch দিয়ে)|
synchronous এর মতো দেখতে হলেও asynchronous ভাবে কাজ করে|

5.
Global Scope
যেসব variable পুরো program এ ব্যবহার করা যায়।
Function Scope
function এর ভিতরে declare করা variable বাইরে ব্যবহার করা যায় না।
Block Scope
{ } এর ভিতরে declare করা variable (let, const) শুধু ওই block এর ভিতরেই ব্যবহার করা যায়।