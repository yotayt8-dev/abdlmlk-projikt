function Email(){
    let EmailsParms ={
        name: document.getElementById('name').value,
        Email: document.getElementById('name').value,
        message: document.getElementById('name').value,
    }
    const service_ID ='service_0297703';
    const temp_ID ='template_sawoy3m';

    emailjs.send(service_ID,temp_ID,emailjs).then(
        (res)=>{
            document.getElementById('name').value ='';
            document.getElementById('Email').value ='';
            document.getElementById('message').value ='';
            console.log(res);
            alert("message was sent");


        })
    .catch((err) => console.log(err)); 
}
