document.querySelector(".Button").addEventListener("click", ()=> {
let Amount=document.querySelector(".Input").value;
let Apikey="20c7f24b233d2f4056d12ec4";
let BaseCurrency=document.querySelector(".BaseCurrency").value;
let Requiredcurrency=document.querySelector(".Requiredcurrency").value;
console.log(Requiredcurrency)

BaseCurrency = BaseCurrency.toUpperCase();
Requiredcurrency = Requiredcurrency.toUpperCase();
let request= new XMLHttpRequest();
request.open('GET',` https://v6.exchangerate-api.com/v6/${Apikey}/latest/${BaseCurrency}`)
     request.send();
     request.addEventListener("load", () =>{
        let response = request.responseText;
   let data = JSON.parse(response)
   console.log(data); 
   if (data.result=='success'){
      let Requiredcurrencyvalue=data.conversion_rates[Requiredcurrency];
      console.log(Requiredcurrencyvalue, BaseCurrency, Requiredcurrency, Amount)
      let ConvertAmount=Amount*Requiredcurrencyvalue;
   document.querySelector(".Text").textContent=`The amount ${Amount} of ${BaseCurrency} is converted into ${Requiredcurrency} ${ConvertAmount}`;
   }else {
   alert(`Error fetch`);
   }
})
})