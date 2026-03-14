let title = document.getElementById('title');
let prace = document.getElementById('prace');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

//get total 
function getTotal(){
    if(prace.value != ''){
    let result = (+prace.value + +taxes.value + +ads.value) - +discount.value;
    total.innerHTML = result;
    total.style.background = '#040'

   }else{
    total.innerHTML = '';
    total.style.background = '#a00d02'
   }

}




let  dataPro ;
if(localStorage.product !=  null){
   dataPro =  JSON.parse(localStorage.product)

}else{
    dataPro = [];
}


submit.onclick = function(){
    let newPro = {
        title:title.value,
        prace:prace.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }
    dataPro.push(newPro);
     //save  localstorage 
    localStorage.setItem('product',   JSON.stringify(dataPro)    )
   clearData()
   showData()
}


//clear inputs 
function clearData(){
        title.value = '';
        prace.value= '';
        taxes.value= '';
        ads.value= '';
        discount.value= '';
        total.innerHTML= '';
        count.value= '';
        category.value= '';

}
//read

function showData(){
    let table = '';
    for(let i = 0; i < dataPro.length;i++){
        table += ` 
        <tr>
        <td>${i}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].prace}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td><button id="update">update</button></td>
        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
         </tr>`
  
    }
  document.getElementById('tbody').innerHTML = table;
   let btnDelet = document.getElementById('deleteAll');
  if( dataPro.length > 0){
    btnDelet.innerHTML = `
    <button onclick="deleteAll()">delete All</button>
    `
 }else{
    
    btnDelet.innerHTML = '';

 }
}
showData()
//count
//delete
function deleteData(i){
    dataPro.splice(i,1);
    localStorage.product = JSON.stringify(dataPro)
    showData()
}

function deleteAll(){
    localStorage.clear()
    dataPro.splice(0)
    showData()
}




//update
//search 
//clean  data 