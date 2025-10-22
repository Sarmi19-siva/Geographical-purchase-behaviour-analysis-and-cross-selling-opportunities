// Login
function loginUser(e){
  e.preventDefault();
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if(user==="admin" && pass==="1234") window.location.href="about.html";
  else alert("Invalid credentials!");
}

// Tabs
function openTab(tabName){
  document.querySelectorAll(".tab-content").forEach(tc=>tc.style.display="none");
  document.getElementById(tabName).style.display="block";
}

// Charts (Fixed Random Data)
function generateCharts(){
  const colors = ["#FF5733","#33FFBD","#335BFF","#E8FF33","#FF33A6"];
  const chartData = [
    {id:"chart1", type:"bar", labels:["North","South","East","West"], data:[12,19,7,14]},
    {id:"chart2", type:"pie", labels:["Electronics","Clothing","Groceries"], data:[20,15,25]},
    {id:"chart3", type:"doughnut", labels:["Product A","Product B","Product C"], data:[5,10,8]},
    {id:"chart4", type:"line", labels:["Week1","Week2","Week3","Week4"], data:[30,45,25,50]},
    {id:"chart5", type:"radar", labels:["Sales","Demand","Cross-sell","Revenue","Popularity"], data:[70,50,60,80,55]}
  ];
  chartData.forEach((c,i)=>{
    new Chart(document.getElementById(c.id),{
      type:c.type,
      data:{labels:c.labels,datasets:[{label:"Metric",data:c.data,backgroundColor:colors[i]}]}
    });
  });
}

// History (50 Fixed Records)
function loadHistory(){
  const tbody = document.getElementById("historyTable");
  for(let i=1;i<=50;i++){
    tbody.innerHTML += `<tr>
      <td>${i}</td>
      <td>${["North","South","East","West"][i%4]}</td>
      <td>Product ${i%10+1}</td>
      <td>Rule ${i%5+1}: A → B</td>
      <td>FP-${i%5+1}</td>
    </tr>`;
  }
}

// Initialize
if(document.getElementById("chart1")) generateCharts();
if(document.getElementById("historyTable")) loadHistory();
