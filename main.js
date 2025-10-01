let notes = [];
      let notesContainer = document.getElementById("notesContainer");
      let searchInput = document.getElementById("searchInput");
      let addBtn = document.getElementById("addNote");
      let noteinput = document.getElementById("noteInput");
      const openModal = document.getElementById("openModal");
      const noteModal = document.getElementById("noteModal");
      const closeModal = document.getElementById("closeModal");
      const longNoteInput = document.getElementById("longNoteInput");

      openModal.addEventListener("click", () => {
        noteModal.style.display = "block";
      });


      closeModal.addEventListener("click", () => {
        noteModal.style.display = "none";
      });


      let saved = localStorage.getItem("notes");
    if(saved){
      notes = JSON.parse(saved).map(n => {
        if(typeof n === "string"){
          return { text: n, pinned: false, createdAt: new Date().toLocaleString() };
        } else {
          return n;
        }
      });
      renderNotes();
    }


      searchInput.addEventListener("input" , function(){
        let keyword = searchInput.value.toLowerCase();
        let allNotes = document.querySelectorAll(".note");

        allNotes.forEach(function(note){
          let text = note.querySelector("p").textContent.toLowerCase();
          if(text.includes(keyword)){
            note.style.display = "block";
          }else{
            note.style.display = "none";
          }
        });
      });

      
      addBtn.addEventListener("click" , function(){
        let value = longNoteInput.value.trim();
       if (value !== "") {
          notes.push({
            text: value,
            pinned: false,
            createdAt: new Date().toLocaleString()

            
    });
      noteModal.style.display = "none";
          localStorage.setItem("notes" , JSON.stringify(notes));
          longNoteInput.value = "";
          renderNotes();
          
        }

      });

      function renderNotes(){
  notesContainer.innerHTML = "";

  notes.forEach(function(note , index){
    let noteElement = document.createElement("div");
    noteElement.classList.add("note");

    if (note.pinned) {
      noteElement.style.border = "2px solid #43a047"; 
    }

    let noteText = document.createElement("p");
    noteText.innerText = note.text;

    let noteTime = document.createElement("small");
    noteTime.innerText = "🕒 " + note.createdAt;
    noteTime.style.display = "block";
    noteTime.style.marginTop = "6px";
    noteTime.style.color = "#666";
    noteTime.style.fontSize = "12px";

    noteElement.appendChild(noteText);
    noteElement.appendChild(noteTime);

    
    let actionsDiv = document.createElement("div");
    actionsDiv.classList.add("actions");

    let editBtn = document.createElement("button");
    editBtn.classList.add("edit-btn");
    editBtn.innerText = "✏️";

    let pinBtn = document.createElement("button");
    pinBtn.classList.add("pin-btn");
    pinBtn.innerText = "📌";

    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.innerText = "🗑";

    
    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(pinBtn);
    actionsDiv.appendChild(deleteBtn);

    noteElement.appendChild(noteText);
    noteElement.appendChild(actionsDiv);
    notesContainer.appendChild(noteElement);

    
    deleteBtn.addEventListener("click" , function(){
      notes.splice(index , 1);
      localStorage.setItem("notes" , JSON.stringify(notes));
      renderNotes();
    });

   
    editBtn.addEventListener("click" , function(){
      let editinput = document.createElement("input");
      editinput.type = "text";
      editinput.value = note.text;

      let saveBtn = document.createElement("button");
      saveBtn.innerText = "✅";
      saveBtn.classList.add("edit-btn");

      noteElement.replaceChild(editinput , noteText);
      actionsDiv.replaceChild(saveBtn , editBtn);

      saveBtn.addEventListener("click" , function(){
        notes[index].text = editinput.value;
        localStorage.setItem("notes" , JSON.stringify(notes));
        renderNotes();
      });
    });

    
    pinBtn.addEventListener("click" , function(){
      note.pinned = !note.pinned;  
      localStorage.setItem("notes" , JSON.stringify(notes));
      sortNotesPinned();
    });
  });

 
}


 function sortNotesPinned(){
    let pinnedNotes = notes.filter(note => note.pinned);
    let unpinnedNotes = notes.filter(note => !note.pinned);

    notes = pinnedNotes.concat(unpinnedNotes);
    localStorage.setItem("notes" , JSON.stringify(notes));
    renderNotes();
  }

