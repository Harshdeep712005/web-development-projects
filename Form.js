

document.querySelector(".button").addEventListener("click",() =>{
      let Name=document.querySelector(".name").value;
      let Fathername=document.querySelector(".fathername").value;
      let Email=document.querySelector(".email").value;
      let Phonenumber=document.querySelector(".phnnumber").value;
      let Rollnumber=document.querySelector(".rollnumber").value;
      let mailformat=/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      let Details={Name,Fathername,Email,Phonenumber,Rollnumber} 
      console.log(Details)
      if(Name.length < 8){
        alert("Name must be at least 8 characters long!");
        return;
      }
      if(Fathername.length < 8){
        alert("Father name must be at least 8 characters long!");
        return;
      }
      if(Phonenumber.length>10){
        alert("Invailid Phone number");
        return;
      }
      if(Rollnumber.length>5){
        alert("Rollnumber must be at least 5 charasters long!");
        return;
      }
      
      
      if (Name.length >= 8 && Fathername.length>=8 && Email.match(mailformat) && Phonenumber.length>=10 && Rollnumber.length>=5 );
      alert("Your registration form is submitted successfully!")
    })