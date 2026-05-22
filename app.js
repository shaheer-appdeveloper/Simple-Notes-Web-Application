var STORAGE_KEY='notes-data';
var notes=[];

function saveNotes(){
    var text=JSON.stringify(notes);
    localStorage.setItem(STORAGE_KEY, text);
}

function loadNotes(){
    var text=localStorage.getItem(STORAGE_KEY);
    if(text){
        notes=JSON.parse(text);
    }
    else{
        notes=[];
    }
}

function clearForm() {
    document.getElementById('notes_id').value='';
    document.getElementById('title').value='';
    document.getElementById('body').value='';
    document.getElementById('save').textContent='Save';
}

function getNoteById(id){
    for(var i=0;i<notes.length;i++){
        if(notes[i].id === id){
            return notes[i];
        }
    }
    return null;
}
//I have used AI TO Genarte this code to store the notes in local storage. Becuase I don't know javascript too much.
function renderNotes(){
    var list=document.getElementById('notes_list');
    list.innerHTML='';

    for (var i=0;i<notes.length;i++) {
        var note=notes[i];
        var item=document.createElement('li');
        item.className ='note_item';

        var header = document.createElement('div');
        header.className = 'note_header';

        var title = document.createElement('div');
        title.className = 'note_title';
        title.textContent = note.title;

        var date = document.createElement('div');
        date.className = 'note_date';
        date.textContent = new Date(note.updated).toLocaleString();

        header.appendChild(title);
        header.appendChild(date);

        var body = document.createElement('p');
        body.className = 'note_text';
        body.textContent = note.body;

        var actions = document.createElement('div');
        actions.className = 'note_actions';

        var editButton = document.createElement('button');
        editButton.className = 'secondary';
        editButton.textContent = 'Edit';
        editButton.addEventListener('click', createEditHandler(note.id));

        var deleteButton = document.createElement('button');
        deleteButton.className = 'danger';
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', createDeleteHandler(note.id));

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        item.appendChild(header);
        item.appendChild(body);
        item.appendChild(actions);

        list.appendChild(item);
    }
}

function createEditHandler(id) {
    return function() {
        editNote(id);
    };
}

function createDeleteHandler(id) {
    return function() {
        deleteNote(id);
    };
}

function addNote(title, body) {
    var now = Date.now();
    notes.push({
        id: now.toString(),
        title: title,
        body: body,
        updated: now
    });
    saveNotes();
    renderNotes();
}

function updateNote(id, title, body) {
    var note = getNoteById(id);
    if (note) {
        note.title = title;
        note.body = body;
        note.updated = Date.now();
        saveNotes();
        renderNotes();
    }
}

function editNote(id) {
    var note = getNoteById(id);
    if (!note) {
        return;
    }
    document.getElementById('notes_id').value = note.id;
    document.getElementById('title').value = note.title;
    document.getElementById('body').value = note.body;
    document.getElementById('save').textContent = 'Update';
}

function deleteNote(id) {
    var newNotes = [];
    for (var i = 0; i < notes.length; i++) {
        if (notes[i].id !== id) {
            newNotes.push(notes[i]);
        }
    }
    notes = newNotes;
    saveNotes();
    renderNotes();
}

function deleteAllNotes() {
    if (confirm('Delete all notes?')) {
        notes = [];
        saveNotes();
        renderNotes();
        clearForm();
    }
}

document.getElementById('notes_form').addEventListener('submit', function(event) {
    event.preventDefault();
    var id = document.getElementById('notes_id').value;
    var title = document.getElementById('title').value.trim();
    var body = document.getElementById('body').value.trim();

    if (title === '') {
        alert('Please enter a title.');
        return;
    }

    if (id === '') {
        addNote(title, body);
    } else {
        updateNote(id, title, body);
    }

    clearForm();
});

document.getElementById('cancel').addEventListener('click', function() {
    clearForm();
});

document.getElementById('clear_all').addEventListener('click', function() {
    deleteAllNotes();
});

loadNotes();
renderNotes();
