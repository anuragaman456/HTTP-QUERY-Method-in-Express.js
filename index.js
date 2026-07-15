const express= require("express");

const app=express();

const PORT=3000;

app.use(express.json());

const users=[
  {"id":1,"name":"Shivam","age":23,"city":"Bangalore","state":"Karnataka","company":"CRED","department":"Engineering","designation":"SDE-1","salary":3200000,"experience":2,"skills":["Go","Docker","AWS","SQL"]},
  {"id":2,"name":"Rahul","age":27,"city":"Bangalore","state":"Karnataka","company":"Microsoft","department":"Engineering","designation":"SDE-2","salary":2400000,"experience":5,"skills":["C++","Azure","Docker"]},
  {"id":3,"name":"Priya","age":25,"city":"Hyderabad","state":"Telangana","company":"Google","department":"Engineering","designation":"SDE-1","salary":2100000,"experience":3,"skills":["Java","Kubernetes","GCP"]},
  {"id":4,"name":"Amit","age":30,"city":"Pune","state":"Maharashtra","company":"Amazon","department":"Cloud","designation":"SDE-2","salary":2600000,"experience":6,"skills":["Python","AWS","Terraform"]},
  {"id":5,"name":"Neha","age":29,"city":"Mumbai","state":"Maharashtra","company":"Google","department":"Data","designation":"Data Engineer","salary":2300000,"experience":5,"skills":["Python","SQL","Spark"]},
  {"id":6,"name":"Rohan","age":24,"city":"Delhi","state":"Delhi","company":"Flipkart","department":"Engineering","designation":"SDE-1","salary":1500000,"experience":2,"skills":["Java","Redis","Kafka"]},
  {"id":7,"name":"Sneha","age":31,"city":"Bangalore","state":"Karnataka","company":"Google","department":"Engineering","designation":"Senior SDE","salary":3500000,"experience":8,"skills":["Go","Kubernetes","Docker","GCP"]},
  {"id":8,"name":"Karan","age":28,"city":"Noida","state":"Uttar Pradesh","company":"Adobe","department":"Engineering","designation":"SDE-2","salary":2000000,"experience":4,"skills":["C++","Linux","Docker"]},
  {"id":9,"name":"Megha","age":26,"city":"Bangalore","state":"Karnataka","company":"Razorpay","department":"Payments","designation":"Backend Engineer","salary":1800000,"experience":3,"skills":["Go","PostgreSQL","Kafka"]},
  {"id":10,"name":"Vikas","age":32,"city":"Hyderabad","state":"Telangana","company":"Microsoft","department":"Cloud","designation":"Senior Engineer","salary":3200000,"experience":9,"skills":["C#","Azure","Kubernetes"]},
  {"id":11,"name":"Ritika","age":27,"city":"Chennai","state":"Tamil Nadu","company":"Zoho","department":"Engineering","designation":"SDE-2","salary":1700000,"experience":4,"skills":["Java","MySQL","Docker"]},
  {"id":12,"name":"Saurabh","age":35,"city":"Gurgaon","state":"Haryana","company":"Paytm","department":"Payments","designation":"Lead Engineer","salary":4000000,"experience":11,"skills":["Go","Kafka","Redis","AWS"]},
  {"id":13,"name":"Pooja","age":26,"city":"Pune","state":"Maharashtra","company":"Infosys","department":"QA","designation":"QA Engineer","salary":900000,"experience":3,"skills":["Selenium","Java","SQL"]},
  {"id":14,"name":"Arjun","age":29,"city":"Bangalore","state":"Karnataka","company":"Amazon","department":"Cloud","designation":"DevOps Engineer","salary":2800000,"experience":6,"skills":["Docker","Kubernetes","AWS","Terraform"]},
  {"id":15,"name":"Simran","age":24,"city":"Noida","state":"Uttar Pradesh","company":"Adobe","department":"Frontend","designation":"Frontend Engineer","salary":1600000,"experience":2,"skills":["React","TypeScript","CSS"]},
  {"id":16,"name":"Akash","age":33,"city":"Mumbai","state":"Maharashtra","company":"JPMorgan","department":"Backend","designation":"Senior Backend Engineer","salary":3600000,"experience":9,"skills":["Java","Spring","Kafka","Oracle"]},
  {"id":17,"name":"Nisha","age":28,"city":"Hyderabad","state":"Telangana","company":"Oracle","department":"Database","designation":"Database Engineer","salary":2200000,"experience":5,"skills":["Oracle","PLSQL","Linux"]},
  {"id":18,"name":"Harsh","age":25,"city":"Bangalore","state":"Karnataka","company":"PhonePe","department":"Payments","designation":"SDE-1","salary":1900000,"experience":3,"skills":["Go","Redis","MySQL"]},
  {"id":19,"name":"Divya","age":30,"city":"Delhi","state":"Delhi","company":"Google","department":"AI","designation":"ML Engineer","salary":3800000,"experience":7,"skills":["Python","TensorFlow","GCP"]},
  {"id":20,"name":"Yash","age":34,"city":"Pune","state":"Maharashtra","company":"Microsoft","department":"Cloud","designation":"Principal Engineer","salary":5000000,"experience":12,"skills":["Azure","C#","Kubernetes","Docker"]}
];


app.get("/users",(req,res)=>{
    let result=[...users];
    
    if(req.query.company){
        result=result.filter(user=>user.company===req.query.company);
    }
    if(req.query.age){
        result=result.filter(user=>user.age===Number(req.query.age))
    }

    if(req.query.experience){
       result=result.filter(user=>user.experience===Number(req.query.experience))
    }
    
    res.json({
        method:"GET",
        total:result.length,
        user:result
    });
});

app.post("/users/search",(req,res)=>{
    let result=[...users];
    const{
      company,
      minage,
      minsalary,
      minexperience
    }=req.body;
    if(company){
        result=result.filter(user=>user.company===company);
    }
    if(minage){
        result=result.filter(user=>user.age>=Number(minage));
    }    
    if(minsalary){
        result=result.filter(user=>user.salary>=Number(minsalary));
    }
    res.send({
        method:"POST",
        size:result.length,
        result:result
    })
});

app.query("/users",(req,res)=>{
    let result=[...users]
    const{
      company,
      minage,
      minsalary,
    }=req.body||{};
    if(company){
        result=result.filter(user=>user.company===company);
    }
    if(minage){
        result=result.filter(user=>user.age>=Number(minage));
    }    
    if(minsalary){
        result=result.filter(user=>user.salary>=Number(minsalary));
    }
    res.send({
        method:"QUERY",
        size:result.length,
        result:result
    })
});




app.listen(PORT,()=>{});
