let product=document.getElementById("product");
let qty=document.getElementById("qty");
let addbtn=document.getElementById("addbtn");
let cartbody=document.getElementById("cartbody");
let grandtotal=document.getElementById("grandtotal");
let total=0;

addbtn.addEventListener("click",function(){
if(product.selectedIndex==0)
{
    alert("select product");
    return;
}
if(qty.value=="" || qty.value<=0)
{
    alert("enter quantity");
    return;
}
let productName=product.value;
let price=Number(product.options[product.selectedIndex].dataset.price);
let quantity=Number(qty.value);
let amount=price*quantity;
total=total+amount;
cartbody.innerHTML+=`
<tr>
<td>${productName}</td>
<td>${price}</td>
<td>${quantity}</td>
<td>${amount}</td>
</tr>`;
grandtotal.innerHTML="Grand Total:"+total;
product.selectedIndex=0;
qty.value=0;

});
