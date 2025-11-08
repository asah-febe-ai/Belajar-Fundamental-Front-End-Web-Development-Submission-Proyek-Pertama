// Dummy data (as the "provided" data) - ensure all display
// Dummy data lengkap dari notesData (15 catatan)
const DUMMY = [
  {
    id: 'notes-jT-jjsyz61J8XKiI',
    title: 'Welcome to Notes, Dimas!',
    body: 'Welcome to Notes! This is your first note. You can archive it, delete it, or create new ones.',
    color: '#7c3aed',
    created: new Date('2022-07-28T10:03:12.594Z').getTime(),
    archived: false
  },
  {
    id: 'notes-aB-cdefg12345',
    title: 'Meeting Agenda',
    body: 'Discuss project updates and assign tasks for the upcoming week.',
    color: '#06b6d4',
    created: new Date('2022-08-05T15:30:00.000Z').getTime(),
    archived: false
  },
  {
    id: 'notes-XyZ-789012345',
    title: 'Shopping List',
    body: 'Milk, eggs, bread, fruits, and vegetables.',
    color: '#f59e0b',
    created: new Date('2022-08-10T08:45:23.120Z').getTime(),
    archived: false
  },
  {
    id: 'notes-1a-2b3c4d5e6f',
    title: 'Personal Goals',
    body: 'Read two books per month, exercise three times a week, learn a new language.',
    color: '#ef4444',
    created: new Date('2022-08-15T18:12:55.789Z').getTime(),
    archived: false
  },
  {
    id: 'notes-LMN-456789',
    title: 'Recipe: Spaghetti Bolognese',
    body: 'Ingredients: ground beef, tomatoes, onions, garlic, pasta. Steps:...',
    color: '#7c3aed',
    created: new Date('2022-08-20T12:30:40.200Z').getTime(),
    archived: false
  },
  {
    id: 'notes-QwErTyUiOp',
    title: 'Workout Routine',
    body: 'Monday: Cardio, Tuesday: Upper body, Wednesday: Rest, Thursday: Lower body, Friday: Cardio.',
    color: '#06b6d4',
    created: new Date('2022-08-25T09:15:17.890Z').getTime(),
    archived: false
  },
  {
    id: 'notes-abcdef-987654',
    title: 'Book Recommendations',
    body: "1. 'The Alchemist' by Paulo Coelho\n2. '1984' by George Orwell\n3. 'To Kill a Mockingbird' by Harper Lee",
    color: '#f59e0b',
    created: new Date('2022-09-01T14:20:05.321Z').getTime(),
    archived: false
  },
  {
    id: 'notes-zyxwv-54321',
    title: 'Daily Reflections',
    body: 'Write down three positive things that happened today and one thing to improve tomorrow.',
    color: '#ef4444',
    created: new Date('2022-09-07T20:40:30.150Z').getTime(),
    archived: false
  },
  {
    id: 'notes-poiuyt-987654',
    title: 'Travel Bucket List',
    body: '1. Paris, France\n2. Kyoto, Japan\n3. Santorini, Greece\n4. New York City, USA',
    color: '#7c3aed',
    created: new Date('2022-09-15T11:55:44.678Z').getTime(),
    archived: false
  },
  {
    id: 'notes-asdfgh-123456',
    title: 'Coding Projects',
    body: '1. Build a personal website\n2. Create a mobile app\n3. Contribute to an open-source project',
    color: '#06b6d4',
    created: new Date('2022-09-20T17:10:12.987Z').getTime(),
    archived: false
  },
  {
    id: 'notes-5678-abcd-efgh',
    title: 'Project Deadline',
    body: 'Complete project tasks by the deadline on October 1st.',
    color: '#f59e0b',
    created: new Date('2022-09-28T14:00:00.000Z').getTime(),
    archived: false
  },
  {
    id: 'notes-9876-wxyz-1234',
    title: 'Health Checkup',
    body: 'Schedule a routine health checkup with the doctor.',
    color: '#ef4444',
    created: new Date('2022-10-05T09:30:45.600Z').getTime(),
    archived: false
  },
  {
    id: 'notes-qwerty-8765-4321',
    title: 'Financial Goals',
    body: '1. Create a monthly budget\n2. Save 20% of income\n3. Invest in a retirement fund.',
    color: '#7c3aed',
    created: new Date('2022-10-12T12:15:30.890Z').getTime(),
    archived: false
  },
  {
    id: 'notes-98765-54321-12345',
    title: 'Holiday Plans',
    body: 'Research and plan for the upcoming holiday destination.',
    color: '#06b6d4',
    created: new Date('2022-10-20T16:45:00.000Z').getTime(),
    archived: false
  },
  {
    id: 'notes-1234-abcd-5678',
    title: 'Language Learning',
    body: 'Practice Spanish vocabulary for 30 minutes every day.',
    color: '#f59e0b',
    created: new Date('2022-10-28T08:00:20.120Z').getTime(),
    archived: false
  }
];

// --- App State and helpers ---
window.APP = (function(){
  const STORAGE_KEY='notes_app_v1';
  let notes = (function(){
    try {
      const s=localStorage.getItem(STORAGE_KEY);
      return s?JSON.parse(s):DUMMY.slice();
    } catch(e){
      return DUMMY.slice();
    }
  })();

  function persist(){localStorage.setItem(STORAGE_KEY,JSON.stringify(notes));}
  function getAll(){return notes.slice().sort((a,b)=>b.created - a.created)}
  function addNote(n){notes.unshift(n);persist();_refresh();}
  function deleteNote(id){notes=notes.filter(x=>x.id!==id);persist();_refresh();}
  function editNote(id){
    const nd=notes.find(x=>x.id===id);
    if(!nd) return;
    const title=prompt('Edit judul',nd.title);
    if(title!==null){
      nd.title=title;
      const body=prompt('Edit isi',nd.body);
      if(body!==null){
        nd.body=body;
        nd.created=Date.now();
        persist();
        _refresh();
      }
    }
  }
  function countRecent(){
    const cutoff=Date.now()-1000*60*60*24;
    return notes.filter(n=>n.created>cutoff).length
  }

  function _refresh(){
    const list=document.querySelector('note-list');
    if(list) list._render();
    document.getElementById('totalCount').textContent = notes.length;
    document.getElementById('recentCount').textContent = countRecent();
  }

  return { getAll, addNote, deleteNote, editNote, _refresh };
})();

// --- App Bar component ---
class AppBar extends HTMLElement{
  constructor(){
    super();
    const tpl=document.getElementById('app-bar-template').content;
    this.attachShadow({mode:'open'}).appendChild(tpl.cloneNode(true));
  }
  connectedCallback(){
    this.shadowRoot.getElementById('appTitle').textContent=this.getAttribute('title')||'Notes';
    this.shadowRoot.getElementById('appSub').textContent=this.getAttribute('subtitle')||'';
    this._tick();
  }
  _tick(){
    this.shadowRoot.getElementById('timeNow').textContent=new Date().toLocaleString();
    setTimeout(()=>this._tick(),60000)
  }
}
customElements.define('app-bar',AppBar);

// --- Note Form component ---
class NoteForm extends HTMLElement{
  constructor(){
    super();
    const tpl=document.getElementById('note-form-template').content;
    this.attachShadow({mode:'open'}).appendChild(tpl.cloneNode(true));
    this._onInput=this._onInput.bind(this);
  }
  connectedCallback(){
    this.form=this.shadowRoot.querySelector('form');
    this.titleInput=this.shadowRoot.getElementById('title');
    this.bodyInput=this.shadowRoot.getElementById('body');
    this.saveBtn=this.shadowRoot.getElementById('saveBtn');
    this.clearBtn=this.shadowRoot.getElementById('clearBtn');
    this.titleError=this.shadowRoot.getElementById('titleError');
    this.bodyError=this.shadowRoot.getElementById('bodyError');
    this.colorPicker=this.shadowRoot.getElementById('colorPicker');
    this.selectedColor='#7c3aed';

    this.colorPicker.querySelectorAll('.swatch').forEach((s,i)=>{
      s.addEventListener('click',()=>{this._selectSwatch(s)});
      if(i===0){this._selectSwatch(s)}
    });

    this.titleInput.addEventListener('input',this._onInput);
    this.bodyInput.addEventListener('input',this._onInput);
    this.form.addEventListener('submit',(e)=>{
      e.preventDefault();
      if(this._validate()){this._submit();}
    });
    this.clearBtn.addEventListener('click',()=>this._clear());
  }
  _selectSwatch(s){
    this.colorPicker.querySelectorAll('.swatch').forEach(x=>x.removeAttribute('selected'));
    s.setAttribute('selected','');
    this.selectedColor=s.dataset.color
  }
  _onInput(){
    const tval=this.titleInput.value.trim();
    const bval=this.bodyInput   .value.trim();
    if(tval.length<3){this.titleError.textContent='Judul minimal 3 karakter';}else{this.titleError.textContent=''}
    if(bval.length<8){this.bodyError.textContent='Isi minimal 8 karakter';}else{this.bodyError.textContent=''}
    this.saveBtn.disabled=!(tval.length>=3 && bval.length>=8);
  }
  _validate(){return this.titleInput.value.trim().length>=3 && this.bodyInput.value.trim().length>=8}
  _submit(){
    const note={
      id:'n'+Date.now(),
      title:this.titleInput.value.trim(),
      body:this.bodyInput.value.trim(),
      color:this.selectedColor,
      created:Date.now()
    };
    window.APP.addNote(note);
    this._clear();
  }
  _clear(){
    this.titleInput.value='';
    this.bodyInput.value='';
    this.saveBtn.disabled=true;
    this.titleError.textContent='';
    this.bodyError.textContent='';
  }
}
customElements.define('note-form',NoteForm);

// --- Note Card component ---
class NoteCard extends HTMLElement{
  constructor(){
    super();
    const tpl=document.getElementById('note-card-template').content;
    this.attachShadow({mode:'open'}).appendChild(tpl.cloneNode(true));
  }
  static get observedAttributes(){return ['color','title','body','date'];}
  attributeChangedCallback(name,oldVal,newVal){
    if(name==='color'){this.shadowRoot.getElementById('tag').style.background=newVal || 'var(--accent)'}
    if(name==='title'){this.shadowRoot.getElementById('title').textContent=newVal}
    if(name==='body'){this.shadowRoot.getElementById('body').textContent=newVal}
    if(name==='date'){this.shadowRoot.getElementById('date').textContent=newVal}
  }
  connectedCallback(){
    this.shadowRoot.querySelector('.edit').addEventListener('click',()=>this._emit('edit'));
    this.shadowRoot.querySelector('.del').addEventListener('click',()=>this._emit('delete'));
  }
  _emit(e){
    this.dispatchEvent(new CustomEvent(e,{
      bubbles:true,composed:true,
      detail:{id:this.getAttribute('data-id')}
    }))
  }
}
customElements.define('note-card',NoteCard);

// --- Note List host ---
class NoteList extends HTMLElement{
  constructor(){
    super();
    this.innerHTML=`<div class="notes-grid" id="grid"></div>`;
  }
  connectedCallback(){
    this.grid=this.querySelector('#grid');
    this._render();
    this.addEventListener('edit',(ev)=>{window.APP.editNote(ev.detail.id)});
    this.addEventListener('delete',(ev)=>{window.APP.deleteNote(ev.detail.id)});
  }
_render(){
  const items = window.APP.getAll().filter(n => !n.archived); // hanya catatan aktif
  this.grid.innerHTML='';
  if(!items.length){
    this.grid.innerHTML='<div class="empty">Tidak ada catatan. Tambahkan catatan pada kolom kiri.</div>';
    return;
  }
  items.forEach(n=>{
    const c=document.createElement('note-card');
    c.setAttribute('data-id',n.id);
    c.setAttribute('title',n.title);
    c.setAttribute('body',n.body);
    c.setAttribute('date', new Date(n.created).toLocaleString());
    c.setAttribute('color',n.color||'#7c3aed');
    this.grid.appendChild(c);
  });
}
}
customElements.define('note-list',NoteList);

// ensure initial mount after DOM ready
window.addEventListener('DOMContentLoaded',()=>{
  const appbar=document.querySelector('app-bar');
  appbar.setAttribute('title','Notes App');
  appbar.setAttribute('subtitle','Catatan - Web Components');
  document.querySelector('note-form').setAttribute('data-prefix','[MY]');
  window.APP._refresh();
});
    