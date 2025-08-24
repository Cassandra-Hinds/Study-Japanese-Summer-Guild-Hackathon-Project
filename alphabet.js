function loadList(){
   let loadedList = localStorage.getItem("List");
   if(loadedList){
    let questionList = document.getElementById("question-list");
    questionList.innerHTML = loadedList;
   
   }
   else{
    console.log("No questions found");
   }
  
 
}
function submiting(){
   
    let topic = document.getElementById("floatingSelectGrid").value;
    let question = document.getElementById("floatingTextarea2").value;
    
    // getting the list from  the html
    let questionList = document.getElementById("question-list");
    // storing the existing questions in the html
    let existingQuestions = questionList.innerHTML;
    // if confused by syntax, basically the two tags are the type of sting that I'm adding and the the stuff in the ${} are variables. the colon is there for formatting purposes
    let newQuestionList = existingQuestions + 
    ` <li class="list-group-item d-flex justify-content-between align-items-start">
    <div class="ms-2 me-auto">
      <div class="fw-bold" id="heading">${topic}</div>
     <span id="question">${question}</span>
    </div>
    
  </li>`
    // updating the html of question list with the new question
    questionList.innerHTML = newQuestionList;
    saveList(newQuestionList)
}
 
function saveList(list){
    localStorage.setItem("List", list);
}
loadList();