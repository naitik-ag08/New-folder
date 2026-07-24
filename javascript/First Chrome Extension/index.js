let myLeads =[]
const inputEl = document.getElementById("input-el") 
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteEl = document.getElementById("delete-el");
const tabBtn = document.getElementById("tab-btn");

// Local Storage
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))
if(leadsFromLocalStorage) {
   myLeads = leadsFromLocalStorage
   render(myLeads)
}


// Helper function to save and refresh UI (Removes duplicate code)
function saveAndRender() {
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
}

// Input Field
inputBtn.addEventListener("click",function() {
    const inputValue = inputEl.value.trim() // .trim() removes accidental spaces
    if(inputValue) {
        myLeads.push(inputValue)
        inputValue = ""
        saveAndRender()
    }
});

// Tab Grabber
tabBtn.addEventListener("click",function(){
    chrome.tabs.query({active: true , currentWindow: true},function(tabs){
        if (tabs[0] && tabs[0].url) {
            myLeads.push(tabs[0].url)
            saveAndRender()
        }
    })

})

// Rendering
function render(leads) {
    ulEl.innerHTML = leads.map(lead => `
        <li>
            <a target="_blank" href="${lead}">${lead}</a>
        </li>
    `).join("") 
}

// Total Clear
deleteEl.addEventListener('dblclick',function(){
    myLeads = []
    localStorage.clear()
    render(myLeads)
})















