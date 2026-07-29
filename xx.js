/*console.log("Hello, World!");
let name="keerthi";
const roll = 1234;
console.log(name);
console.log(roll);
console.log(typeof name); 
const  CheckLogin=(email,password) =>{
    if (email==="admin@gmail.com" && password==="1234"){
        return "Login Successful";
    }
    else{
        return "Login Failed";

}
}
console.log(CheckLogin("admin@gmail.com", "1234"));
*/
// arrays in js 
const users = ["keerthi","anand","ruthika"];
users.push("priya");
console.log(users);
users.pop();
users.unshift("asha");
console.log(users.includes("keerthi"));
for(const user of users){
    console.log(user);

}


