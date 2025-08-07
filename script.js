document.getElementById("Range").addEventListener("input",function()
{
    var para=document.getElementById("password-length");
    para.textContent=this.value;
});
document.getElementById("generate-password").addEventListener("click",function(event){
    event.preventDefault();
    var length=document.getElementById("Range").value;
    var upp="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var low="abcdefghijklmnopqrstuvwxyz";
    var num="1234567890";
    var spec="~!@#$%^&*()[]{}_+<>?-=,.|";
    var allChar="";
    if(document.getElementById("ABC").checked)allChar+=upp;
    if(document.getElementById("abc").checked)allChar+=low;
    if(document.getElementById("123").checked)allChar+=num;
    if(document.getElementById("#$&").checked)allChar+=spec;

    if(allChar===""){
        alert("Please Select Atleat One Charcter Type")
        return;
    }

    var password="";
    for(var i=0;i<length;i++)
    {
        var Index=Math.floor(Math.random()*allChar.length);
        password+=allChar[Index];
    }

    var status="weak"
    if(length<=5)
    {
        status="veryweak";
    }
    else if(length>5 && length<=10)
    {
        status="weak";
    }
    else if(length>10 && length<=15)
    {
        status="Good";
    }
    else if(length>15 && length<=20)
    {
        status="very good";
    }
    else if(length>20 && length<=25)
    {
        status="strong";
    }
    else
    {
        status="very strong";
        document.getElementById("output").style.width="auto";
    }
    var output=document.getElementById("output");
    output.style.display="block"
    output.innerHTML=`
    <h2>Password : ${password}</h2>
    <h4 id="status">Status : ${status}</h4>
    <button id="copy">Copy</button>
    `
    document.getElementById("copy").addEventListener("click",function(event)
    {
        navigator.clipboard.writeText(password).then(function()
        {
            alert("Password was copied sucessfully");
        }).catch(function(err)
        {
            alert("Failed to copy",err);
        });
    });
});

