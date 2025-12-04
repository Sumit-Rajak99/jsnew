async function show(){
    let res =await fetch('http://localhost:3000/student')
    let date=await res.json()
 let fina= date.map((e)=>
    `<tr>   
       <td> ${e.id} </td>
       <td> ${e.name} </td>
         <td> ${e.contact} </td>
         <td> ${e.email} </td>
          <td> ${e.age} </td>
           <td> ${e.city} </td>
            <td> <button onclick="mydelete('${e.id}')"> delete </button> </td>
            <td> <button onclick="myedit('${e.id}')">edit</button></td>
            </tr>`
).join("")
    // document.querySelector('#show').innerHTML=final
    document.querySelector('#show1').innerHTML = fina
}
show() 

//post
function frmdata(){
    let frmdata={
        name:document.querySelector("#name").value,
        contact:document.querySelector("#contact").value,
        city:document.querySelector("#city").value,
        age:document.querySelector("#age").value,
        email:document.querySelector("#email").value
    }
    fetch("http://localhost:3000/student",{
        method:"POST",
        headers:{
            'Content-type':'application/json'
        },
        body :JSON.stringify(frmdata)
    }).then(()=>
        alert("data inserted")
    ).catch((e)=>
          console.log(e))
}


// delete data

function mydelete(id){
fetch(`http://localhost:3000/student/${id}`,{
  method:"DELETE"
})
.then(()=>alert("delete data"))
}

// /myedit
 async function myedit(id){
let data= await fetch(`http://localhost:3000/student/${id}`)
let res= await data.json()
let formdata=`
<input type="text" value=${res.id} readonly id="id1"> <br> <br>
<input type="text" value=${res.name} id="name1"> <br> <br>
<input type="text" value=${res.city} id="city1"> <br> <br>
<input type="text" value=${res.contact}  id="contact1"> <br> <br>
<input type="text" value=${res.age} id="age1"> <br> <br>
<input type="text" value=${res.email} id="email1"> <br> <br>
<button onclick="finalupdate('${res.id}')"> update </button>
`
  document.querySelector('#showdata').innerHTML=formdata
}



function finalupdate(id){
    let updatedata={

        id:document.querySelector('#id1').value,
        name:document.querySelector('#name1').value,
        city:document.querySelector('#city1').value,
        contact:document.querySelector('#contact1').value,
        age:document.querySelector('#age1').value,
        email:document.querySelector('#email1').value,

    }

    fetch(`http://localhost:3000/student/${id}`,{
        method:"PUT",
        headers:{
            "Content-type" : "application/json"
        },
        body:JSON.stringify(updatedata)
    })
    .then(()=>alert("data updated..!!!"))
    .catch((e)=>console.log(e))
}