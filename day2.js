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


const user = {
    username : "keerthi",

    email: "keerthi@gmail.com"
};
user.username="riya";
delete user.email;
console.log(user)
 */

const products = [
{
    name:"bsicuit",
    price:10
},
    {
        name:"chocolate",
        price:10
    },
    {
        name:"cake",
        price:10
    }
];
/*products[0].id=1;
products[1].id=2;
products[2].id=3;
console.log(products);  
 console.log(products[0].price);

 const product=products.filter(product => product.price===10);
console.log(product);
*/

const product = products.map(product =>product.name);
console.log(product);
const newProduct=products.map(product=> product.price+10);
console.log(newProduct);
products.forEach(product => console.log(product.name));
