let myLeads = []
let inputE = document.getElementById("input-el")
const ulEl = document.getElementById("ul-el")
let deleteBtn = document.getElementById("delete-btn")
let Leadslocalstorage = JSON.parse(localStorage.getItem("myLeads"))
let tabBtn = document.getElementById("tab-btn")




if(Leadslocalstorage){
    myLeads = Leadslocalstorage
    render(myLeads)
}

tabBtn.addEventListener("click",function(){
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads",JSON.stringify(myLeads))
        render(myLeads)
    }
)

})

function render(leads){
let listItem = ""
for(let i = 0;i<leads.length;i++){
    listItem += `<li>
     <a href= '${leads[i]}' target='_blank'> ${ leads[i]}  </a> 
     </li>`
    console.log(listItem)
}
ulEl.innerHTML = listItem}

deleteBtn.addEventListener('dblclick',function(){
    localStorage.clear()
    myLeads = []
    render(myLeads)
})

document.getElementById("input-btn").addEventListener("click",function(){
    let inputValue = inputE.value
    myLeads.push(inputValue)
    inputE.value = ""
    localStorage.setItem("myLeads",JSON.stringify(myLeads))
    render(myLeads)
})

