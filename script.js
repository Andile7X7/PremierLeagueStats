
console.log("Script is Running")

let teamData = [
    [
        57,
        "Arsenal FC",
        "https://crests.football-data.org/57.png"
    ],
    [
        58,
        "Aston Villa FC",
        "https://crests.football-data.org/58.png"
    ],
    [
        61,
        "Chelsea FC",
        "https://crests.football-data.org/61.png"
    ],
    [
        62,
        "Everton FC",
        "https://crests.football-data.org/62.png"
    ],
    [
        63,
        "Fulham FC",
        "https://crests.football-data.org/63.png"
    ],
    [
        64,
        "Liverpool FC",
        "https://crests.football-data.org/64.png"
    ],
    [
        65,
        "Manchester City FC",
        "https://crests.football-data.org/65.png"
    ],
    [
        66,
        "Manchester United FC",
        "https://crests.football-data.org/66.png"
    ],
    [
        67,
        "Newcastle United FC",
        "https://crests.football-data.org/67.png"
    ],
    [
        71,
        "Sunderland AFC",
        "https://crests.football-data.org/71.png"
    ],
    [
        73,
        "Tottenham Hotspur FC",
        "https://crests.football-data.org/73.png"
    ],
    [
        76,
        "Wolverhampton Wanderers FC",
        "https://crests.football-data.org/76.png"
    ],
    [
        328,
        "Burnley FC",
        "https://crests.football-data.org/328.png"
    ],
    [
        341,
        "Leeds United FC",
        "https://crests.football-data.org/341.png"
    ],
    [
        351,
        "Nottingham Forest FC",
        "https://crests.football-data.org/351.png"
    ],
    [
        354,
        "Crystal Palace FC",
        "https://crests.football-data.org/354.png"
    ],
    [
        397,
        "Brighton & Hove Albion FC",
        "https://crests.football-data.org/397.png"
    ],
    [
        402,
        "Brentford FC",
        "https://crests.football-data.org/402.png"
    ],
    [
        563,
        "West Ham United FC",
        "https://crests.football-data.org/563.png"
    ],
    [
        1044,
        "AFC Bournemouth",
        "https://crests.football-data.org/bournemouth.png"
    ]
]

function ToggleLoading(){
        document.querySelector(".LoadingScreen").classList.add("toggle")
    setTimeout(()=>{
         document.querySelector(".LoadingScreen").classList.remove("toggle")
        callback();
    }, 2500);
}
function ToggleLoading2(){
        document.querySelector(".LoadingScreen").classList.add("toggle")
    setTimeout(()=>{
         document.querySelector(".LoadingScreen").classList.remove("toggle")
        callback();
    }, 3500);
}
let list1 = document.getElementById("Compare1");
let list2 = document.getElementById("Compare2");
let form = document.getElementById('Form')
for( i = 0; i<teamData.length;i++ ){
    let div1 = document.createElement('div');
    div1.id = teamData[i][0]
    div1.className = 'Input'

    let input1 = document.createElement('input')
    input1.id = teamData[i][1]
    input1.name = 'team'
    input1.type = 'radio'
    input1.className = "inputBox"
    input1.value = teamData[i][1]

    let label1 = document.createElement('label')
    label1.htmlFor = teamData[i][1]
    label1.textContent = teamData[i][1]

    div1.appendChild(label1)
    div1.appendChild(input1)
    form.appendChild(div1)

    let option1 = document.createElement('option');
    option1.value = teamData[i][1];
    option1.textContent = teamData[i][1];
    list1.appendChild(option1);

    let option2 = document.createElement('option');
    option2.value = teamData[i][1];
    option2.textContent = teamData[i][1];
    list2.appendChild(option2);


}
let GoalsScored = [];
let GoalsConceded = [];
let Rates = [];
let Radar = [];

let Chart1 = null
let Chart2 = null
let Chart3 = null
let Chart4 = null
function UpdateCharts(GoalsScored,GoalsConceded,Rates,Radar){
    if(Chart1){
        Chart1.destroy()
    }
    if (Chart2) Chart2.destroy();
    if (Chart3) Chart3.destroy();
    if (Chart4) Chart4.destroy();

    const ctx = document.getElementById('Chart1').getContext('2d');

    Chart1 =new Chart(ctx, {
        type: "scatter",
        data:{
            datasets:[{
                label:'goals',
                data: GoalsScored,
                backgroundColor: '#3D195B',
                showLine: true,
                },
            ]
        },
        options:{
            scales:{
            y:{
                title:{
                display:true,
                text: "Goals Scored"
            },
            x:{
                title:{
                    display:true,
                    text:'Games Played'
                }
            }
        }
        },
        hover:{
                mode:"dataset",
                intersect:true,
                animationDuration:500
            
        }
    }
    })
    const ctx2 = document.getElementById('Chart2').getContext('2d');

    Chart2 =new Chart(ctx2, {
        type: "scatter",
        data:{
            datasets:[{
                label:'goals',
                data: GoalsConceded,
                backgroundColor: '#3D195B',
                showLine: true,
                },
            ]
        },
        options:{
            scales:{
            y:{
                title:{
                display:true,
                text: "Goals Scored"
            },
            x:{
                title:{
                    display:true,
                    text:'Games Played'
                }
            }
        }
        },
        hover:{
                mode:"dataset",
                intersect:true,
                animationDuration:500
            
        }
    }
    })

    const ctx3 = document.getElementById("Chart3").getContext("2d")

     Chart3 = new Chart(ctx3, {
        type:'doughnut',
        data:{
            labels: ['Lose','Win','Draw'],
            datasets:[{
                data:Rates,
                backgroundColor:['rgba(255, 0, 0, 0.5)','rgba(0, 128, 0, 0.5)','rgba(128, 128, 128, 0.5)'],
                borderWidth:0,

            }]
        },
        options:{
            hover:{
                mode:"dataset",
                intersect:true,
                animationDuration:500
            
        }
        }
    })

    const ctx4 = document.getElementById("Chart4").getContext('2d')

    Chart4 = new Chart(ctx4, {
        type:'radar',
        data:{
            labels:['Attacking','Defending','Resilience','Consistency','Momentum'],
            datasets:[{
                label:"Team Performance",
                data:Radar,
                borderColor:"#3D195B",
                backgroundColor:"rgba(61, 25, 91, 0.2)",
                pointBackgroundColor:"#3D195B"
            }]
        },
        options:{
            scales:{
                r:{
                    beginAtZero:true,
                    stepSize: 2,
                    max: 10
                }
            },

            hover:{
                mode:"dataset",
                intersect:true,
                animationDuration:500
        }
        }
    })


}



document.getElementById("SelectTeam").addEventListener('click',()=>{
    console.log("clicked")
    ToggleLoading();
    const elements = document.querySelectorAll(".inputBox");
    elements.forEach(el =>{
        if(el.checked){
            CheckedId = el.id;
            // alert("Checked id: " + CheckedId +" Type is : "+ typeof(CheckedId))
            for(let i = 0;i<teamData.length;i++){
                console.log(teamData[i][1] + " teamData[i][0] type is "+typeof(teamData[i][1]))
                console.log(CheckedId +" CheckedID its type is" + typeof(CheckedId))
                if(CheckedId == teamData[i][1]){
                    let Name = teamData[i][1];
                    const object = {
                        id:teamData[i][0],
                        teamName:teamData[i][1]
                    }
                    document.querySelector(".Circle").style.backgroundImage = `url(${teamData[i][2]})`
                    
                    fetch('https://flaskserver-ye62.onrender.com/CallAll', {
                        method:"POST",
                        headers:{
                            'Content-Type':"application/json"
                        },
                        body: JSON.stringify({
                            teamId:object.id,
                            teamName:object.teamName
                        })

                    })
                    .then(Response => Response.json())
                    .then(data =>{
                        console.log("response from server:" + JSON.stringify(data, null, 2))
                    GoalsConceded.length =0;
                    GoalsScored.length=0;
                    Radar.length=0;
                    Rates.length=0;
                    for(let k = 0; k<38;k++){
                        let object1 = {
                            x:data['GoalsConceded']['MatchDayList'][k],
                            y:data['GoalsConceded']['GoalList'][k]
                        }
                        let object2 ={
                            x:data['GoalsConceded']['MatchDayList'][k],
                            y:data['TotalGoals']['GoalList'][k]           
                        }
                        GoalsConceded.push(object1)
                        GoalsScored.push(object2)

                    }
                    Rates.push(data['Rates'].LossRate)
                    Rates.push(data['Rates'].WinRate)
                    Rates.push(data['Rates'].drawRate)
                    document.getElementById('TeamSelected').textContent = "Team Selected: " + Name
                    let attacking = Math.round(((data['TotalGoals']['TotalGoals'] / 91) * 10),2)
                    Radar.push(attacking)
                    let defending = Math.round((((104 - data['GoalsConceded']['GoalsConceded']) / 104) * 10),2)
                    Radar.push(defending)
                    let Resilience = Math.round(((data['CleanSheets']['CleanSheets'] / 18) * 10),2)
                    Radar.push(Resilience)
                    let Consistency = Math.round(((data['Rates'].WinRate + data['Rates'].drawRate) / 10),2)
                    Radar.push(Consistency)
                    let momentum = Math.round(((data['Rates'].WinRate)/ 10),2)
                    Radar.push(momentum)

                    console.log(GoalsConceded)
                    console.log(GoalsScored)
                    console.log(Rates)
                    console.log(Radar)
                    UpdateCharts(GoalsScored,GoalsConceded,Rates,Radar)
                                           

                    })
                    .catch(error =>{
                        console.error('Error ' + error)
                    })
                    break
                }
                else{
                    console.log("FALSE")
                }
            }
        }
    })
})


let Menu = document.querySelector(".Menu");
let Main = document.querySelector(".Main");
let sideBar = document.querySelector(".SideBar");

Menu.addEventListener("click", ()=>{
    console.log("Clicked Menu")
    if(sideBar.classList.contains('toggle2') && Main.classList.contains("toggle1")){
        sideBar.classList.remove("toggle2")
        Main.classList.remove("toggle1")
        document.getElementById('MenuText').textContent = '≔ Close Menu'
    }
    else{
        sideBar.classList.add("toggle2")
        Main.classList.add("toggle1")
        document.getElementById('MenuText').textContent = '≔ Open Menu'
    }
})

window.addEventListener("resize", ()=>{
if(window.innerWidth > 900){
        sideBar.classList.remove("toggle2")
        Main.classList.remove("toggle1")
}
})


// UPDATE CHARTS 2
function UpdateCharts2(team1,team2,GoalsScored1,GoalsScored2,GoalsConceded1,GoalsConceded2,Rates1,Rates2,Radar1,Radar2){
    if(Chart1){
        Chart1.destroy()
    }
    if (Chart2) Chart2.destroy();
    if (Chart3) Chart3.destroy();
    if (Chart4) Chart4.destroy();

    const ctx = document.getElementById('Chart1').getContext('2d');
    console.log(GoalsScored1)
    Chart1 =new Chart(ctx, {
        type: "scatter",
        data:{
            datasets:[{
                label:'goals scored by' + team1,
                data: GoalsScored1,
                backgroundColor: '#3D195B',
                showLine: true,
                },
                {
                label:'goals scored by' + team2,
                data: GoalsScored2,
                backgroundColor: '#24dd16ff',
                showLine: true,
                },
            ]
        },

        options:{
            scales:{
            y:{
                title:{
                display:true,
                text: "Goals Scored"
            }
        }
        },
        hover:{
                mode:"dataset",
                intersect:true,
                animationDuration:500
            
        }
    }
    })
    const ctx2 = document.getElementById('Chart2').getContext('2d');

    Chart2 =new Chart(ctx2, {
        type: "scatter",
        data:{
            datasets:[{
                label:'goals conceded by ' + team1,
                data: GoalsConceded1,
                backgroundColor: '#3D195B',
                showLine: true,
                },
                {
                label:'goals Conceded by ' + team2,
                data: GoalsConceded2,
                backgroundColor: '#24dd16ff',
                showLine: true,
                }
            ]
        },
        options:{
            scales:{
            y:{
                title:{
                display:true,
                text: "Goals Conceded"
            }
        }
        },
        hover:{
                mode:"dataset",
                intersect:true,
                animationDuration:500
            
        }
    }
    })

    const ctx3 = document.getElementById("Chart3").getContext("2d")

     Chart3 = new Chart(ctx3, {
  type: "bar",
  data: {
    labels: ["Wins", "Losses", "Draws"],
    datasets: [
      {
        label: team1,
        data:Rates1, // example rates
        backgroundColor: "#3D195B"
      },
      {
        label: team2,
        data: Rates2,
        backgroundColor: "#24dd16ff"
      }
    ]
  },
  options: {
    indexAxis: "y", // 🔁 This makes it horizontal
    responsive: true,
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: "Rate (%)"
        }
      },
      y: {
        title: {
          display: true,
          text: "Result Type"
        }
      }
    },
    plugins: {
      legend: {
        position: "top"
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ${context.raw.toFixed(1)}%`;
          }
        }
      }
    }
  }
    })

    const ctx4 = document.getElementById("Chart4").getContext('2d')

    Chart4 = new Chart(ctx4, {
        type:'radar',
        data:{
            labels:['Attacking','Defending','Resilience','Consistency','Momentum'],
            datasets:[{
                label: team1 + " Ratings",
                data:Radar1,
                borderColor:"#3D195B",
                backgroundColor:"rgba(61, 25, 91, 0.2)",
                pointBackgroundColor:"#3D195B"
            },
            {
                label:team2 + " Ratings",
                data:Radar2,
                borderColor:"#24dd16ff",
                backgroundColor:"rgba(55, 255, 0, 0.2)",
                pointBackgroundColor:"#24dd16ff"
            },
        
        ]
        },
        options:{
            scales:{
                r:{
                    beginAtZero:true,
                    stepSize: 2,
                    max: 10
                }
            },

            hover:{
                mode:"dataset",
                intersect:true,
                animationDuration:500
        }
        }
    })


}




let id1
let id2
let teamName1
let teamName2

//DATA FORMATTING FOR GRAPHS
let MatchList = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38]
let GoalsConceded1 = [];
let GoalsScored1= [];
let Radar1 = [];
let Rates1= [];
let GoalsConceded2 =[];
let GoalsScored2 =[];
let Radar2=[];
let Rates2=[];
document.querySelector(".Form2").addEventListener("submit", function(event){
    event.preventDefault()
    ToggleLoading2();
    let team1 = document.getElementById("Compare1").value
    let team2 = document.getElementById("Compare2").value
    console.log(team1+' vs '+team2)
    if(team1 == team2){
        alert("Cannot Compare the same team")
    }
    else{
        console.log(teamData[0][1])
        for(let i = 0; i<teamData.length;i++){
            console.log(teamData[i][1])
            if(team1 == teamData[i][1]){
                 id1 = teamData[i][0]
                 teamName1 = teamData[i][1]
            }
            if(team2 == teamData[i][1]){
                 id2 = teamData[i][0]
                 teamName2 = teamData[i][1]
            }
        }

        fetch('https://flaskserver-ye62.onrender.com/CompareTeams', {
                        method:"POST",
                        headers:{
                            'Content-Type':"application/json"
                        },
                        body: JSON.stringify({
                            id1:id1,
                            teamName1:teamName1,
                            id2:id2,
                            teamName2:teamName2
                        })

                    })
                    .then(Response => Response.json())
                    .then(data =>{
                       console.log("response from server:" + JSON.stringify(data, null, 2))     
                    GoalsConceded1.length =0;
                    GoalsScored1.length=0;
                    Radar1.length=0;
                    Rates1.length=0;
                    GoalsConceded2.length =0;
                    GoalsScored2.length=0;
                    Radar2.length=0;
                    Rates2.length=0;
                    for(let k = 0; k<38;k++){
                        let object1 = {
                            x:MatchList[k],
                            y:data['GoalsConceded1']['GoalList'][k]
                        }
                        // console.log(object1.y)
                        let object2 = {
                            x:MatchList[k],
                            y:data['GoalsConceded2']['GoalList'][k]
                        }
                        // console.log(object2.y)
                        let object3 ={
                            x:MatchList[k],
                            y:data['GoalsScored1']['GoalList'][k]          
                        }
                        // console.log(object3.y)
                        let object4 ={
                            x:MatchList[k],
                            y:data['GoalsScored2']['GoalList'][k]           
                        }
                        // console.log(object4.y)
                        GoalsConceded1.push(object1)
                        GoalsConceded2.push(object2)
                        GoalsScored1.push(object3)
                        GoalsScored2.push(object4)

                    }
                    Rates1.push(data['Rates1'].WinRate)
                    Rates1.push(data['Rates1'].LossRate)
                    Rates1.push(data['Rates1'].drawRate)
                    Rates2.push(data['Rates2'].WinRate)
                    Rates2.push(data['Rates2'].LossRate)
                    Rates2.push(data['Rates2'].drawRate)
                    document.getElementById('TeamSelected').textContent = team1 + " VS "+team2
                    let attacking = Math.round(((data['GoalsScored1']['TotalGoals'] / 91) * 10),2)
                    Radar1.push(attacking)
                    let defending = Math.round((((104 - data['GoalsConceded1']['GoalsConceded']) / 104) * 10),2)
                    Radar1.push(defending)
                    let Resilience = Math.round(((data['CleanSheets1']['CleanSheets'] / 18) * 10),2)
                    Radar1.push(Resilience)
                    let Consistency = Math.round(((data['Rates1'].WinRate + data['Rates1'].drawRate) / 10),2)
                    Radar1.push(Consistency)
                    let momentum = Math.round(((data['Rates1'].WinRate)/ 10),2)
                    Radar1.push(momentum)

                    let attacking1 = Math.round(((data['GoalsScored2']['TotalGoals'] / 91) * 10),2)
                    Radar2.push(attacking1)
                    let defending1 = Math.round((((104 - data['GoalsConceded2']['GoalsConceded']) / 104) * 10),2)
                    Radar2.push(defending1)
                    let Resilience1 = Math.round(((data['CleanSheets2']['CleanSheets'] / 18) * 10),2)
                    Radar2.push(Resilience1)
                    let Consistency1 = Math.round(((data['Rates2'].WinRate + data['Rates2'].drawRate) / 10),2)
                    Radar2.push(Consistency1)
                    let momentum1 = Math.round(((data['Rates2'].WinRate)/ 10),2)
                    Radar2.push(momentum1)

                    UpdateCharts2(team1,team2,GoalsScored1,GoalsScored2,GoalsConceded1,GoalsConceded2,Rates1,Rates2,Radar1,Radar2)
                    })
                    .catch(error =>{
                        console.error("Error " + error)
                    })

        
    }
})

















